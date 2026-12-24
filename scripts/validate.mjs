import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const mode = process.argv[2] ?? "all";
function check(ok, label) {
  console.log(`${ok ? "PASS" : "FAIL"}: ${label}`);
  if (!ok) process.exitCode = 1;
}
if (mode === "all" || mode === "html") {
  check(/<!doctype html>/i.test(html), "HTML doctype");
  check(/<canvas\b[^>]*id=["']game["']/i.test(html), "game canvas");
  check(/<meta\s+name=["']viewport["']/i.test(html), "mobile viewport metadata");
  check(/requestAnimationFrame\(loop\)/.test(html), "animation loop");
}
if (mode === "all" || mode === "project") {
  check(/const LEVELS\s*=\s*\[/.test(html), "level configuration");
  check(/function stamp\(/.test(html), "stamp action");
  check(/function update\(/.test(html), "simulation update");
  check(/function draw\(/.test(html), "rendering function");
  check(/pointerdown/.test(html) && /keydown/.test(html), "pointer and keyboard input");
}
if (mode === "all" || mode === "syntax") {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  check(scripts.length > 0, "embedded game script");
  for (const [i, match] of scripts.entries()) {
    try { new Function(match[1]); check(true, `embedded script ${i+1} parses`); }
    catch (e) { check(false, `embedded script ${i+1}: ${e.message}`); }
  }
}
if (!["all","html","project","syntax"].includes(mode)) {
  console.error("Usage: node scripts/validate.mjs [all|html|project|syntax]");
  process.exitCode = 2;
}
