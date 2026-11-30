/** One line another program on this computer asks Blink to say, and what Blink
 * tells it back. A message is a small JSON file; everything in it is data. The
 * text is shown as plain text and nothing here is run, parsed as a command or
 * sent to a model. See docs/SAY-INBOX.md for the whole exchange. */
export const SAY_VERSION = 1;
export const SAY_TEXT_LIMIT = 300;
export const SAY_LABEL_LIMIT = 24;
export const SAY_BUTTONS = 3;
/** A message made longer ago than this is not shown: it is old news. */
export const SAY_STALE_AFTER = 5 * 60_000;
/** A message dated further ahead than this has a clock Blink cannot trust. */
const AHEAD = 60_000;
const TTL = Object.freeze({ least: 3, most: 120, usual: 14 });
const MOODS = Object.freeze([
  "idle",
  "working",
  "waiting",
  "success",
  "problem",
]);
export const SAY_RESULTS = Object.freeze([
  "button",
  "dismissed",
  "timeout",
  "not_shown",
]);

// A name that is also safe as a file name: no separators, no leading dot.
const ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
const BUTTON_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/;
export const validSayId = (id) => typeof id === "string" && ID.test(id);
export const validSayButton = (id) =>
  typeof id === "string" && BUTTON_ID.test(id);

/** Control characters go, except the line break; a tab is a space. */
const plain = (value) =>
  value
    .replace(/\r\n?/g, "\n")
    .replace(/\t/g, " ")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u2028\u2029]/g, "");
/** At most `limit` characters, counted as the reader sees them. */
function clip(value, limit) {
  const letters = [...value];
  return letters.length <= limit
    ? value
    : `${letters.slice(0, limit - 1).join("")}…`;
}
const refuse = (id, reason) => ({ ok: false, id, reason });

/** Read the text of the file `<name>.json` from the inbox.
 * Returns {ok: true, message} for a line Blink may show, or {ok: false, id,
 * reason}: `id` is the name to answer "not_shown" under, or null when even the
 * file name is not one Blink will write an answer for. */
export function readSay(source, { name, now = Date.now() } = {}) {
  const id = validSayId(name) ? name : null;
  if (!id) return refuse(null, "name");
  let raw;
  try {
    raw = JSON.parse(source);
  } catch {
    return refuse(id, "json");
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return refuse(id, "shape");
  if (raw.v !== SAY_VERSION) return refuse(id, "version");
  // The file name is the id: a message cannot answer under another's name.
  if (raw.id !== id) return refuse(id, "id");
  const made = typeof raw.created === "string" ? Date.parse(raw.created) : NaN;
  if (!Number.isFinite(made)) return refuse(id, "created");
  if (now - made > SAY_STALE_AFTER || made - now > AHEAD)
    return refuse(id, "stale");
  if (typeof raw.text !== "string") return refuse(id, "text");
  const text = clip(plain(raw.text).trim(), SAY_TEXT_LIMIT);
  if (!text) return refuse(id, "text");
  const listed = raw.buttons ?? [];
  if (!Array.isArray(listed) || listed.length > SAY_BUTTONS)
    return refuse(id, "buttons");
  const buttons = [];
  for (const button of listed) {
    if (!button || typeof button !== "object" || Array.isArray(button))
      return refuse(id, "buttons");
    if (!validSayButton(button.id) || typeof button.label !== "string")
      return refuse(id, "buttons");
    const label = clip(
      plain(button.label).replace(/\n/g, " ").trim(),
      SAY_LABEL_LIMIT,
    );
    if (!label || buttons.some((b) => b.id === button.id))
      return refuse(id, "buttons");
    buttons.push({ id: button.id, label });
  }
  const from =
    typeof raw.from === "string"
      ? clip(plain(raw.from).replace(/\n/g, " ").trim(), 40)
      : "";
  const ttl = Number.isFinite(raw.ttl)
    ? Math.min(TTL.most, Math.max(TTL.least, raw.ttl))
    : TTL.usual;
  return {
    ok: true,
    message: {
      id,
      from,
      text,
      buttons,
      mood: MOODS.includes(raw.mood) ? raw.mood : "idle",
      ttl,
    },
  };
}

/** What Blink writes back. A button that was never offered, or an outcome that
 * is not one of the four, is not passed on: the line was simply put away. */
export function sayReply(message, outcome, now = Date.now()) {
  const id = typeof message === "string" ? message : message.id;
  const offered = typeof message === "string" ? [] : message.buttons;
  const at = new Date(now).toISOString();
  const result = SAY_RESULTS.includes(outcome?.result)
    ? outcome.result
    : "dismissed";
  if (result !== "button") return { v: SAY_VERSION, id, result, at };
  return offered.some((b) => b.id === outcome.button)
    ? { v: SAY_VERSION, id, result, button: outcome.button, at }
    : { v: SAY_VERSION, id, result: "dismissed", at };
}
