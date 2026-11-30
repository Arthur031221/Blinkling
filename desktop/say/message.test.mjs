import test from "node:test";
import assert from "node:assert/strict";
import {
  readSay,
  sayReply,
  validSayId,
  SAY_STALE_AFTER,
  SAY_TEXT_LIMIT,
} from "./message.mjs";

const NOW = Date.parse("2026-11-29T15:25:20Z");
const file = (extra = {}, name = "dots-1795965912345") => [
  JSON.stringify({
    v: 1,
    id: name,
    from: "dots",
    text: "A session is waiting for you.",
    buttons: [
      { id: "detail", label: "Details" },
      { id: "mute_1h", label: "Quiet for an hour" },
    ],
    mood: "waiting",
    ttl: 14,
    created: "2026-11-29T23:25:12+08:00",
    ...extra,
  }),
  { name, now: NOW },
];

test("a well formed message is read as it was written", () => {
  assert.deepEqual(readSay(...file()), {
    ok: true,
    message: {
      id: "dots-1795965912345",
      from: "dots",
      text: "A session is waiting for you.",
      buttons: [
        { id: "detail", label: "Details" },
        { id: "mute_1h", label: "Quiet for an hour" },
      ],
      mood: "waiting",
      ttl: 14,
    },
  });
});

test("buttons, mood, sender and time on show are optional", () => {
  const [source, context] = file();
  const bare = JSON.parse(source);
  for (const key of ["buttons", "mood", "from", "ttl"]) delete bare[key];
  const read = readSay(JSON.stringify(bare), context);
  assert.equal(read.ok, true);
  assert.deepEqual(read.message.buttons, []);
  assert.equal(read.message.mood, "idle");
  assert.equal(read.message.from, "");
  assert.equal(read.message.ttl, 14);
});

test("only a name that is safe as a file name is ever answered", () => {
  for (const name of ["a", "dots-1", "A.b_c-9", "x".repeat(64)])
    assert.equal(validSayId(name), true, name);
  for (const name of [
    "",
    ".hidden",
    "..",
    "../up",
    "a/b",
    "a\\b",
    "a b",
    "-dash",
    "ü",
    "a\u0000b",
    "x".repeat(65),
    7,
    null,
    undefined,
  ])
    assert.equal(validSayId(name), false, String(name));
  assert.deepEqual(readSay("{}", { name: "../up", now: NOW }), {
    ok: false,
    id: null,
    reason: "name",
  });
});

test("what cannot be read is refused under the file's own name", () => {
  const name = "dots-1795965912345";
  const refused = (source, reason) =>
    assert.deepEqual(readSay(source, { name, now: NOW }), {
      ok: false,
      id: name,
      reason,
    });
  refused("", "json");
  refused("{", "json");
  refused("null", "shape");
  refused("[]", "shape");
  refused('"text"', "shape");
  refused(file({ v: 2 })[0], "version");
  refused(file({ v: "1" })[0], "version");
  refused(file({ id: "someone-else" })[0], "id");
  refused(file({ id: undefined })[0], "id");
  refused(file({ text: 7 })[0], "text");
  refused(file({ text: "  \n " })[0], "text");
  refused(file({ text: undefined })[0], "text");
});

test("a message is shown only while it is news", () => {
  const made = (ms) => file({ created: new Date(NOW + ms).toISOString() });
  assert.equal(readSay(...made(0)).ok, true);
  assert.equal(readSay(...made(-SAY_STALE_AFTER)).ok, true);
  assert.equal(readSay(...made(-SAY_STALE_AFTER - 1)).reason, "stale");
  assert.equal(readSay(...made(30_000)).ok, true, "a clock a little ahead");
  assert.equal(readSay(...made(3_600_000)).reason, "stale");
  for (const created of [undefined, null, 7, "", "yesterday"])
    assert.equal(readSay(...file({ created })).reason, "created");
});

test("the text is plain: control characters go and it has an end", () => {
  const read = readSay(
    ...file({ text: "one\r\ntwo\tthree\u0007\u001b[31m\u2028<b>four</b>" }),
  );
  assert.equal(read.message.text, "one\ntwo three[31m<b>four</b>");
  const long = readSay(...file({ text: "字".repeat(SAY_TEXT_LIMIT + 50) }));
  assert.equal([...long.message.text].length, SAY_TEXT_LIMIT);
  assert.ok(long.message.text.endsWith("…"));
  const exact = readSay(...file({ text: "😀".repeat(SAY_TEXT_LIMIT) }));
  assert.equal(exact.message.text, "😀".repeat(SAY_TEXT_LIMIT));
});

test("at most three buttons, each with its own safe id and a short label", () => {
  const b = (id, label = "OK") => ({ id, label });
  const read = (buttons) => readSay(...file({ buttons }));
  assert.equal(read([]).ok, true);
  assert.equal(read([b("a"), b("b"), b("c")]).message.buttons.length, 3);
  assert.equal(
    read([b("a", "  a\nlabel that goes on for far too long  ")]).message
      .buttons[0].label,
    "a label that goes on fo…",
  );
  for (const buttons of [
    [b("a"), b("b"), b("c"), b("d")],
    [b("a"), b("a")],
    [b("../a")],
    [b("a b")],
    [b("")],
    [b("a", "")],
    [b("a", "   ")],
    [b("a", 3)],
    [{ id: "a" }],
    ["a"],
    [null],
    "a",
    { 0: b("a") },
  ])
    assert.equal(read(buttons).reason, "buttons", JSON.stringify(buttons));
});

test("the time on show stays between a few seconds and two minutes", () => {
  const ttl = (value) => readSay(...file({ ttl: value })).message.ttl;
  assert.equal(ttl(0), 3);
  assert.equal(ttl(-5), 3);
  assert.equal(ttl(30), 30);
  assert.equal(ttl(100_000), 120);
  assert.equal(ttl("30"), 14);
  assert.equal(ttl(null), 14);
});

test("an unknown mood is the plain one", () => {
  for (const mood of ["furious", 3, null, { a: 1 }])
    assert.equal(readSay(...file({ mood })).message.mood, "idle");
  assert.equal(readSay(...file({ mood: "problem" })).message.mood, "problem");
});

test("the answer names the message, the outcome and the time, and nothing else", () => {
  const { message } = readSay(...file());
  assert.deepEqual(sayReply(message, { result: "timeout" }, NOW), {
    v: 1,
    id: "dots-1795965912345",
    result: "timeout",
    at: "2026-11-29T15:25:20.000Z",
  });
  assert.deepEqual(
    sayReply(message, { result: "button", button: "mute_1h" }, NOW),
    {
      v: 1,
      id: "dots-1795965912345",
      result: "button",
      button: "mute_1h",
      at: "2026-11-29T15:25:20.000Z",
    },
  );
  assert.equal(
    sayReply("dots-1", { result: "not_shown" }, NOW).result,
    "not_shown",
  );
  assert.equal(
    "button" in sayReply(message, { result: "dismissed", button: "detail" }),
    false,
  );
});

test("a button that was never offered, or an outcome Blink does not know, is only a put away", () => {
  const { message } = readSay(...file());
  for (const outcome of [
    { result: "button", button: "delete_everything" },
    { result: "button" },
    { result: "exploded" },
    {},
    null,
    undefined,
  ]) {
    const reply = sayReply(message, outcome, NOW);
    assert.equal(reply.result, "dismissed", JSON.stringify(outcome));
    assert.equal("button" in reply, false);
  }
  // A refused message has no buttons to press.
  assert.equal(
    sayReply("dots-1", { result: "button", button: "detail" }, NOW).result,
    "dismissed",
  );
});
