# highlightjs-zig

Zig syntax highlighting for [highlight.js](https://highlightjs.org/).

## Installation

```sh
npm install highlight.js highlightjs-zig
```

## Usage

### Browser

Load the minified version of this module from the `dist` directory after loading highlight.js. The language will register itself automatically.

```html
<link rel="stylesheet" href="/path/to/styles/default.min.css">
<script src="/path/to/highlight.min.js"></script>
<script src="/path/to/highlightjs-zig/dist/zig.min.js"></script>
<script>
  hljs.highlightAll();
</script>
```

This will find and highlight code inside `<pre><code>` tags. If automatic detection doesn’t work, you can specify the language using the `class` attribute:

```html
<pre><code class="language-zig">
const std = @import("std");
</code></pre>
```

### Node.js

Import the language module and register it with highlight.js.

```javascript
import hljs from "highlight.js";
import zig from "highlightjs-zig";

hljs.registerLanguage("zig", zig);
```

## Links

- The official site for the Highlight.js library is <https://highlightjs.org/>.
- The Highlight.js GitHub project: <https://github.com/highlightjs/highlight.js>
- Learn more about Zig: <https://ziglang.org/>

## License

[MIT](LICENSE)
