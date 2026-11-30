import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, stat, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createSettingsStore } from "./store.mjs";
import { startWithClaudeCode } from "../../plugin/desktop/launcher.mjs";

const home = () => mkdtemp(join(tmpdir(), "blinkling-settings-"));

test("start with Claude Code is on until the user turns it off", async () => {
  const dir = await home();
  const store = createSettingsStore(join(dir, "settings.json"));
  assert.deepEqual(store.get(), {
    startWithClaudeCode: true,
    language: "system",
    costumeEffects: true,
    idleGrumble: true,
    sayInbox: false,
  });
});

test("costume effects are on until turned off, and the choice is kept", async () => {
  const dir = await home();
  const file = join(dir, "settings.json");
  assert.equal(createSettingsStore(file).get().costumeEffects, true);
  createSettingsStore(file).set({ costumeEffects: false });
  assert.equal(createSettingsStore(file).get().costumeEffects, false);
  assert.throws(() => createSettingsStore(file).set({ costumeEffects: "no" }));
  assert.equal(createSettingsStore(file).get().costumeEffects, false);
});

test("the idle chatter is on until turned off, and the choice is kept", async () => {
  const dir = await home();
  const file = join(dir, "settings.json");
  assert.equal(createSettingsStore(file).get().idleGrumble, true);
  createSettingsStore(file).set({ idleGrumble: false });
  assert.equal(createSettingsStore(file).get().idleGrumble, false);
  assert.throws(() => createSettingsStore(file).set({ idleGrumble: "no" }));
  assert.equal(createSettingsStore(file).get().idleGrumble, false);
  // A file written before the switch existed keeps Blink as it was.
  await writeFile(file, '{"schemaVersion":1,"startWithClaudeCode":false}');
  assert.equal(createSettingsStore(file).get().idleGrumble, true);
});

test("lines from other apps are off until turned on, and the choice is kept", async () => {
  const dir = await home();
  const file = join(dir, "settings.json");
  assert.equal(createSettingsStore(file).get().sayInbox, false);
  createSettingsStore(file).set({ sayInbox: true });
  assert.equal(createSettingsStore(file).get().sayInbox, true);
  assert.throws(() => createSettingsStore(file).set({ sayInbox: 1 }));
  assert.equal(createSettingsStore(file).get().sayInbox, true);
  // Only a real `true` in the file turns it on.
  for (const text of ['{"sayInbox":"true"}', '{"sayInbox":1}', "{", "null"]) {
    await writeFile(file, text);
    assert.equal(createSettingsStore(file).get().sayInbox, false, text);
  }
});

test("a change is written where the launcher reads it", async () => {
  const dir = await home();
  const store = createSettingsStore(join(dir, "settings.json"));
  assert.equal(await startWithClaudeCode(dir), true);
  store.set({ startWithClaudeCode: false });
  assert.equal(await startWithClaudeCode(dir), false);
  store.set({ startWithClaudeCode: true });
  assert.equal(await startWithClaudeCode(dir), true);
  const saved = JSON.parse(await readFile(join(dir, "settings.json"), "utf8"));
  assert.deepEqual(saved, {
    schemaVersion: 1,
    startWithClaudeCode: true,
    language: "system",
    costumeEffects: true,
    idleGrumble: true,
    sayInbox: false,
  });
});

test("the choice survives a restart", async () => {
  const dir = await home();
  const file = join(dir, "settings.json");
  createSettingsStore(file).set({ startWithClaudeCode: false });
  assert.equal(createSettingsStore(file).get().startWithClaudeCode, false);
});

test("the file is private and no temporary file is left behind", async () => {
  const dir = await home();
  const file = join(dir, "settings.json");
  createSettingsStore(file).set({ startWithClaudeCode: false });
  if (process.platform !== "win32")
    assert.equal((await stat(file)).mode & 0o777, 0o600);
  assert.deepEqual(await readdir(dir), ["settings.json"]);
});

test("a damaged or foreign file never switches Blink off", async () => {
  const dir = await home();
  const file = join(dir, "settings.json");
  for (const text of ["", "{", "[]", '{"startWithClaudeCode":"no"}', "null"]) {
    await writeFile(file, text);
    assert.equal(
      createSettingsStore(file).get().startWithClaudeCode,
      true,
      text,
    );
  }
});

test("only known settings with the right type are accepted", async () => {
  const dir = await home();
  const store = createSettingsStore(join(dir, "settings.json"));
  assert.throws(
    () => store.set({ startWithClaudeCode: "yes" }),
    /startWithClaudeCode/,
  );
  assert.throws(() => store.set({ launchAtLogin: true }), /launchAtLogin/);
  assert.equal(store.get().startWithClaudeCode, true);
});

test("a write that fails keeps the setting in memory and reports it", async () => {
  const dir = await home();
  const errors = [];
  await writeFile(join(dir, "blocked"), "a file, not a directory");
  const store = createSettingsStore(join(dir, "blocked", "settings.json"), {
    onError: (e) => errors.push(e),
  });
  store.set({ startWithClaudeCode: false });
  assert.equal(store.get().startWithClaudeCode, false);
  assert.equal(errors.length, 1);
});

test("the language is the computer's or one of the nine shipped", async () => {
  const dir = await home();
  const file = join(dir, "settings.json");
  const store = createSettingsStore(file);
  for (const language of ["ja", "pt-BR", "system"]) {
    store.set({ language });
    assert.equal(createSettingsStore(file).get().language, language);
  }
  for (const language of ["xx", "", "EN", 3, null])
    assert.throws(() => store.set({ language }), /language/, String(language));
  await writeFile(file, '{"language":"klingon"}');
  assert.equal(createSettingsStore(file).get().language, "system");
});
