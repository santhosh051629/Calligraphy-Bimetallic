import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
test("both progressive levels are configured", () => {
  assert.match(html, /name:\s*"The quiet study"/);
  assert.match(html, /name:\s*"The split scroll"/);
});
test("thermal controls and stamping exist", () => {
  for (const id of ['heat','cool','stamp']) assert.ok(html.includes(`id:"${id}"`));
  assert.match(html, /function stamp\(/);
});
test("ink can be removed", () => {
  assert.match(html, /function dab\(/);
  assert.match(html, /S\.blots/);
  assert.match(html, /S\.drops/);
});
test("keyboard and pointer input are wired", () => {
  assert.match(html, /addEventListener\("keydown"/);
  assert.match(html, /addEventListener\("pointerdown"/);
});
