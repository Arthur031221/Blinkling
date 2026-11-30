import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
const shell = read("../main/shell.mjs");
const renderer = read("../renderer/index.mjs");
/** Everything main does with a line, from its state to the command handler. */
const mainPart = shell.slice(
  shell.indexOf("let sayLine = null;"),
  shell.indexOf('ipcMain.handle("blinkling:shell"'),
);
/** Everything Blink's window does to put a line up and take it away. */
const windowPart = renderer.slice(
  renderer.indexOf('const sayNode = document.querySelector("#say");'),
  renderer.indexOf('.addEventListener("click", () => endSay("dismissed"));'),
);

test("the inbox is off until the stored switch is a real true", () => {
  assert.ok(mainPart.length > 0);
  assert.match(
    shell,
    /if \(settings\.store\.get\(\)\.sayInbox === true\) sayInboxChanged\(true\);/,
  );
  // Nothing else starts it: the only start is the one the switch calls.
  assert.equal(shell.match(/sayInbox\.start\(\)/g).length, 1);
  assert.match(mainPart, /if \(on\) return void sayInbox\.start\(\);/);
});

test("turned off or quitting, the folders stop being looked at and a line that is up is answered", () => {
  assert.match(
    mainPart,
    /sayInbox\.stop\(\);\s*sayHide\(\);\s*sayEnd\(\{ result: "not_shown" \}\);/,
  );
  const quit = shell.slice(shell.lastIndexOf('app.on("before-quit"'));
  assert.match(
    quit,
    /sayInbox\.stop\(\);\s*sayEnd\(\{ result: "not_shown" \}\);/,
  );
});

test("the folders live with the other user data", () => {
  assert.match(
    mainPart,
    /directory: join\(app\.getPath\("userData"\), "say"\)/,
  );
});

test("a line goes to Blink's own window and to nothing that talks to a model", () => {
  assert.match(mainPart, /blink\.webContents\.send\("blinkling:shell", \{/);
  assert.doesNotMatch(
    mainPart,
    /session|chatSay|composer|companionHost|bridge|\bsend\(\{/,
  );
  // Only what the window needs to draw it.
  const sent = mainPart.slice(
    mainPart.indexOf('type: "say-line",\n        line: {'),
  );
  assert.match(
    sent,
    /line: \{\s*id: message\.id,\s*text: message\.text,\s*buttons: message\.buttons,\s*ttl: message\.ttl,\s*\}/,
  );
});

test("only Blink's window can say how a line ended, and only the line that is up", () => {
  const handler = shell.slice(shell.indexOf('command.type === "say-line"'));
  assert.match(
    handler,
    /^command\.type === "say-line"\) \{\s*if \(!fromBlink\) throw new Error/,
  );
  assert.match(handler, /if \(sayLine\?\.id === command\.id\)/);
});

test("a line is never shown over an open card or by a hidden Blink", () => {
  assert.match(
    mainPart,
    /if \(quitting \|\| blink\.isDestroyed\(\) \|\| !blink\.isVisible\(\) \|\| chatOpen\)\s*return settle\(\{ result: "not_shown" \}\);/,
  );
});

test("in the window the text and the labels are text, never markup", () => {
  assert.ok(windowPart.length > 0);
  assert.match(windowPart, /sayText\.textContent = line\.text;/);
  assert.match(windowPart, /button\.textContent = label;/);
  assert.doesNotMatch(
    windowPart,
    /innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(/,
  );
});

test("a line ends by a button, the close button or its time, not by a click elsewhere", () => {
  assert.match(windowPart, /endSay\("button", id\)/);
  assert.match(
    renderer,
    /if \(saying && now >= saying\.until\) endSay\("timeout"\);/,
  );
  const cleared = renderer.slice(
    renderer.indexOf('event.type === "bubbles-clear"'),
  );
  assert.doesNotMatch(
    cleared.slice(0, cleared.indexOf("return;")),
    /endSay/,
    "a press anywhere else on the screen is not an answer",
  );
  assert.match(
    renderer,
    /\.addEventListener\("click", \(\) => endSay\("dismissed"\)\);/,
  );
  // While a line is up the idle thought stays away.
  assert.match(renderer, /saying !== null \|\|/);
});
