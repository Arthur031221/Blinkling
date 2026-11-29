import { constants } from "node:fs";
import {
  mkdir,
  open,
  readdir,
  rename,
  stat,
  unlink,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";

import { readSay, sayReply, validSayId } from "./message.mjs";

/** A message file larger than this is not read. */
const MOST_BYTES = 16 * 1024;
/** Files looked at in one pass; the rest wait for the next. */
const MOST_FILES = 20;
/** An answer nobody collected is removed after this long. */
const KEEP_ANSWERS = 24 * 60 * 60_000;
const SUFFIX = ".json";

/** The say inbox: two folders under `directory`.
 *
 * Another program puts `inbox/<id>.json` there (written as `<id>.json.tmp` and
 * renamed, so a half-written file is never seen). Blink reads it, deletes it,
 * which is how the sender knows it was taken, shows the line, and writes what
 * happened to `outbox/<id>.json`.
 *
 * Nothing is made or watched until `start()`, and `stop()` ends the watching.
 * `show(message)` resolves to {result, button?}; while it is pending, any other
 * message is answered "not_shown" at once. Messages are data: this module only
 * moves them between the folders and the one `show` it was given. */
export function createSayInbox({
  directory,
  show,
  now = Date.now,
  every = 1000,
  setTimer = setInterval,
  clearTimer = clearInterval,
  onError = () => {},
}) {
  const inbox = join(directory, "inbox");
  const outbox = join(directory, "outbox");
  let timer = null;
  let passing = false;
  let showing = false;
  let shown = Promise.resolve();

  /** The file's text, or null when it is not a small plain file. */
  async function take(file) {
    // A link is not followed: the inbox holds files, not pointers elsewhere.
    const handle = await open(
      file,
      constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0),
    );
    try {
      const info = await handle.stat();
      if (!info.isFile() || info.size > MOST_BYTES) return null;
      return await handle.readFile("utf8");
    } finally {
      await handle.close();
    }
  }

  async function answer(message, outcome) {
    const reply = sayReply(message, outcome, now());
    const file = join(outbox, `${reply.id}${SUFFIX}`);
    const temporary = `${file}.tmp`;
    await writeFile(temporary, JSON.stringify(reply), { mode: 0o600 });
    await rename(temporary, file);
  }

  async function one(entry) {
    const name = entry.slice(0, -SUFFIX.length);
    const file = join(inbox, entry);
    let source = null;
    try {
      source = await take(file);
    } catch {
      // Unreadable, or a link: it is removed below and answered "not_shown".
    }
    // Taking the file away is the receipt. If it cannot be taken away it
    // would be read again on the next pass, so it is not shown at all.
    await unlink(file);
    if (!validSayId(name)) return;
    const read =
      source === null
        ? { ok: false, id: name }
        : readSay(source, { name, now: now() });
    if (!read.ok) return answer(read.id, { result: "not_shown" });
    // Taken, or switched off while this pass was already reading.
    if (showing || timer === null)
      return answer(read.message, { result: "not_shown" });
    showing = true;
    // The line stays up for as long as the reader takes; later passes go on
    // and tell any other sender that Blink is taken.
    shown = (async () => {
      let outcome = { result: "not_shown" };
      try {
        outcome = await show(read.message);
      } catch (error) {
        onError(error);
      }
      showing = false;
      await answer(read.message, outcome).catch(onError);
    })();
  }

  async function pass() {
    if (passing) return;
    passing = true;
    try {
      const entries = (await readdir(inbox))
        .filter((entry) => entry.endsWith(SUFFIX))
        .sort()
        .slice(0, MOST_FILES);
      for (const entry of entries) await one(entry).catch(onError);
    } catch (error) {
      onError(error);
    } finally {
      passing = false;
    }
  }

  /** Answers nobody came for do not pile up. */
  async function sweep() {
    for (const entry of await readdir(outbox)) {
      const file = join(outbox, entry);
      const info = await stat(file).catch(() => null);
      if (info && now() - info.mtimeMs > KEEP_ANSWERS)
        await unlink(file).catch(() => {});
    }
  }

  return {
    inbox,
    outbox,
    get running() {
      return timer !== null;
    },
    get showing() {
      return showing;
    },
    async start() {
      if (timer !== null) return;
      // Claimed before the first await, so two starts make one timer.
      timer = setTimer(() => void pass(), every);
      timer?.unref?.();
      try {
        await mkdir(inbox, { recursive: true, mode: 0o700 });
        await mkdir(outbox, { recursive: true, mode: 0o700 });
        await sweep();
      } catch (error) {
        onError(error);
      }
    },
    stop() {
      if (timer === null) return;
      clearTimer(timer);
      timer = null;
    },
    /** One look at the inbox now; the timer calls this. */
    pass,
    /** Settles when the line on show, if any, has been answered. */
    idle: () => shown,
  };
}
