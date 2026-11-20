// Run: node --test tests/no-social.test.mjs
// The demo cafe has no social profiles: the rendered page must not link to or mention them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const PARTS = ["Navbar", "Hero", "About", "Menu", "Gallery", "Place", "Contact", "Footer"];

test("rendered page has no Instagram/Facebook, keeps WhatsApp", () => {
  const ctx = vm.createContext({});
  vm.runInContext("var window = this;", ctx);
  for (const f of ["js/data.js", "js/components/Logo.js", ...PARTS.map((p) => `js/components/${p}.js`)]) {
    vm.runInContext(read(f), ctx);
  }
  const html = vm.runInContext(`[${PARTS.join(",")}].map((c) => c(SITE)).join("")`, ctx);
  assert.doesNotMatch(html, /instagram|facebook/i);
  assert.match(html, /wa\.me\/50684304949/);
});

test("static files do not mention Instagram/Facebook", () => {
  for (const f of ["index.html", "js/data.js", "js/app.js", "css/styles.css"]) {
    assert.doesNotMatch(read(f), /instagram|facebook/i, f);
  }
});
