const assert = require("node:assert/strict");
const { readdirSync, readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const hljs = require("highlight.js");
const zig = require("..");

hljs.registerLanguage("zig", zig);

const markup = join(__dirname, "markup", "zig");
for (const file of readdirSync(markup)) {
  if (!file.endsWith(".txt") || file.endsWith(".expect.txt")) continue;

  test(`markup: ${file}`, () => {
    const source = readFileSync(join(markup, file), "utf8");
    const expected = file.replace(/\.txt$/, ".expect.txt");
    const { value } = hljs.highlight(source, { language: "zig" });
    assert.equal(value, readFileSync(join(markup, expected), "utf8"));
  });
}

const detect = join(__dirname, "detect", "zig");
for (const file of readdirSync(detect)) {
  if (!file.endsWith(".txt")) continue;

  test(`detect: ${file}`, () => {
    const source = readFileSync(join(detect, file), "utf8");
    assert.equal(hljs.highlightAuto(source).language, "zig");
  });
}
