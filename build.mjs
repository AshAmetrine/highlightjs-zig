import { mkdirSync, writeFileSync } from "node:fs";
import { minify } from "terser";
import zig from "./src/languages/zig.js";

const { code } = await minify(`hljs.registerLanguage("zig", ${zig});`, {
  ecma: 2015,
  format: { max_line_len: 80 },
});

mkdirSync("dist", { recursive: true });
writeFileSync("dist/zig.min.js", code);
