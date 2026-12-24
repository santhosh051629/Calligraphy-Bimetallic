import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
test("entry point and core docs exist", () => {
  for (const path of ["index.html","README.md","docs/CONTROLS.md","docs/GAMEPLAY.md"]) {
    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
  }
});
test("project has no runtime or development dependencies", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.deepEqual(pkg.dependencies ?? {}, {});
  assert.deepEqual(pkg.devDependencies ?? {}, {});
});
