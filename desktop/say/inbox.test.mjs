import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rename,
  stat,
  symlink,
  utimes,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { createSayInbox } from "./inbox.mjs";

const NOW = Date.parse("2026-11-29T15:25:20Z");
const exists = (path) =>
  stat(path).then(
    () => true,
    () => false,
  );

async function setup(show) {
  const directory = join(
    await mkdtemp(join(tmpdir(), "blinkling-say-")),
    "say",
  );
  const shown = [];
  const errors = [];
  const timers = [];
  const box = createSayInbox({
    directory,
    now: () => NOW,
    show:
      show ??
      (async (message) => {
        shown.push(message);
        return { result: "timeout" };
      }),
    setTimer: (fn, ms) => (timers.push({ fn, ms }), timers.length),
    clearTimer: (id) => void (timers[id - 1].cleared = true),
    onError: (error) => errors.push(error),
  });
  const put = (id, extra = {}, name = `${id}.json`) =>
    writeFile(
      join(box.inbox, name),
      JSON.stringify({
        v: 1,
        id,
        from: "test",
        text: `line ${id}`,
        buttons: [{ id: "ok", label: "OK" }],
        created: new Date(NOW).toISOString(),
        ...extra,
      }),
    );
  const answerTo = async (id) =>
    JSON.parse(await readFile(join(box.outbox, `${id}.json`), "utf8"));
  return { box, directory, shown, errors, timers, put, answerTo };
}

test("off, nothing is made and nothing is watched", async () => {
  const { box, directory, timers } = await setup();
  assert.equal(box.running, false);
  assert.equal(await exists(directory), false);
  assert.equal(timers.length, 0);
});

test("on, the two folders are made, private, and looked at on a timer; off, the timer stops", async () => {
  const { box, timers, errors } = await setup();
  await Promise.all([box.start(), box.start()]);
  assert.equal(box.running, true);
  assert.equal(timers.length, 1, "two starts make one timer");
  assert.equal(timers[0].ms, 1000);
  for (const folder of [box.inbox, box.outbox]) {
    const info = await stat(folder);
    assert.ok(info.isDirectory());
    if (process.platform !== "win32") assert.equal(info.mode & 0o777, 0o700);
  }
  box.stop();
  assert.equal(box.running, false);
  assert.equal(timers[0].cleared, true);
  assert.deepEqual(errors, []);
});

test("a message is taken out of the inbox, shown, and answered in the outbox", async () => {
  const { box, shown, put, answerTo, errors } = await setup();
  await box.start();
  await put("dots-1");
  await box.pass();
  await box.idle();
  assert.deepEqual(await readdir(box.inbox), [], "taken: that is the receipt");
  assert.deepEqual(shown, [
    {
      id: "dots-1",
      from: "test",
      text: "line dots-1",
      buttons: [{ id: "ok", label: "OK" }],
      mood: "idle",
      ttl: 14,
    },
  ]);
  assert.deepEqual(await answerTo("dots-1"), {
    v: 1,
    id: "dots-1",
    result: "timeout",
    at: "2026-11-29T15:25:20.000Z",
  });
  assert.deepEqual(await readdir(box.outbox), ["dots-1.json"], "no temp file");
  if (process.platform !== "win32")
    assert.equal(
      (await stat(join(box.outbox, "dots-1.json"))).mode & 0o777,
      0o600,
    );
  assert.deepEqual(errors, []);
});

test("the pressed button is reported, and only one that was offered", async () => {
  const outcomes = [
    { result: "button", button: "ok" },
    { result: "button", button: "never-offered" },
  ];
  const { box, put, answerTo } = await setup(async () => outcomes.shift());
  await box.start();
  await put("a");
  await box.pass();
  await box.idle();
  await put("b");
  await box.pass();
  await box.idle();
  assert.deepEqual(
    [(await answerTo("a")).result, (await answerTo("a")).button],
    ["button", "ok"],
  );
  assert.equal((await answerTo("b")).result, "dismissed");
  assert.equal("button" in (await answerTo("b")), false);
});

test("a half-written file is left alone until it has its real name", async () => {
  const { box, shown, put } = await setup();
  await box.start();
  await put("dots-2", {}, "dots-2.json.tmp");
  await box.pass();
  assert.deepEqual(await readdir(box.inbox), ["dots-2.json.tmp"]);
  assert.deepEqual(shown, []);
  assert.deepEqual(await readdir(box.outbox), []);
});

test("what cannot be shown is taken away and answered not_shown", async () => {
  const { box, shown, put, answerTo } = await setup();
  await box.start();
  await put("old", { created: new Date(NOW - 3_600_000).toISOString() });
  await put("v2", { v: 2 });
  await put("liar", { id: "someone-else" });
  await writeFile(join(box.inbox, "broken.json"), "{");
  await writeFile(join(box.inbox, "huge.json"), "x".repeat(20_000));
  await box.pass();
  await box.idle();
  assert.deepEqual(shown, []);
  assert.deepEqual(await readdir(box.inbox), []);
  for (const id of ["old", "v2", "liar", "broken", "huge"])
    assert.equal((await answerTo(id)).result, "not_shown", id);
  assert.equal(await exists(join(box.outbox, "someone-else.json")), false);
});

test("a file whose name is not a safe id is removed and never answered", async () => {
  const { box, shown } = await setup();
  await box.start();
  await writeFile(join(box.inbox, "has space.json"), "{}");
  await writeFile(join(box.inbox, ".json"), "{}");
  await box.pass();
  assert.deepEqual(await readdir(box.inbox), []);
  assert.deepEqual(await readdir(box.outbox), []);
  assert.deepEqual(shown, []);
});

const noLinks = { skip: process.platform === "win32" };
test("a link in the inbox is not followed", noLinks, async () => {
  const { box, directory, shown, put, answerTo } = await setup();
  await box.start();
  const secret = join(directory, "elsewhere.json");
  await put("linked");
  await rename(join(box.inbox, "linked.json"), secret);
  await symlink(secret, join(box.inbox, "linked.json"));
  await box.pass();
  await box.idle();
  assert.deepEqual(shown, []);
  assert.equal((await answerTo("linked")).result, "not_shown");
  assert.equal(await exists(secret), true, "what it pointed at is untouched");
});

test("while one line is on show, another sender is told at once that Blink is taken", async () => {
  let finish;
  const seen = [];
  const { box, put, answerTo } = await setup(
    (message) =>
      new Promise((resolve) => {
        seen.push(message.id);
        finish = resolve;
      }),
  );
  await box.start();
  await put("first");
  await box.pass();
  assert.equal(box.showing, true);
  await put("second");
  await box.pass();
  assert.deepEqual(seen, ["first"]);
  assert.equal((await answerTo("second")).result, "not_shown");
  assert.equal(await exists(join(box.outbox, "first.json")), false);
  finish({ result: "dismissed" });
  await box.idle();
  assert.equal(box.showing, false);
  assert.equal((await answerTo("first")).result, "dismissed");
  await put("third");
  await box.pass();
  assert.deepEqual(seen, ["first", "third"]);
});

test("switched off, a file that was already there is answered not_shown and not shown", async () => {
  const { box, shown, put, answerTo } = await setup();
  await box.start();
  await put("late");
  box.stop();
  await box.pass();
  await box.idle();
  assert.deepEqual(shown, []);
  assert.equal((await answerTo("late")).result, "not_shown");
});

test("a show that fails is answered not_shown and the next line still comes", async () => {
  let calls = 0;
  const { box, put, answerTo, errors } = await setup(async () => {
    if (++calls === 1) throw new Error("no window");
    return { result: "timeout" };
  });
  await box.start();
  await put("a");
  await box.pass();
  await box.idle();
  assert.equal((await answerTo("a")).result, "not_shown");
  assert.equal(errors.length, 1);
  await put("b");
  await box.pass();
  await box.idle();
  assert.equal((await answerTo("b")).result, "timeout");
});

test("answers nobody collected for a day are cleared at the next start", async () => {
  const { box } = await setup();
  await mkdir(box.outbox, { recursive: true });
  const old = join(box.outbox, "old.json");
  const fresh = join(box.outbox, "fresh.json");
  await writeFile(old, "{}");
  await writeFile(fresh, "{}");
  const then = new Date(NOW - 25 * 60 * 60_000);
  await utimes(old, then, then);
  await utimes(fresh, new Date(NOW), new Date(NOW));
  await box.start();
  assert.deepEqual(await readdir(box.outbox), ["fresh.json"]);
});
