/*
Language: Zig
Author: Ash Ametrine <me@ashametrine.dev>
Description: Zig is a general-purpose programming language and toolchain for
maintaining robust, optimal and reusable software.
Category: common
Website: https://ziglang.org
*/

/** @type LanguageFn */
module.exports = function (hljs) {
  const KEYWORDS = {
    keyword:
      "addrspace align allowzero and anyframe anytype asm break callconv " +
      "catch comptime|10 const continue defer else enum errdefer|10 error export " +
      "extern fn for if inline linksection noalias noinline nosuspend opaque " +
      "or orelse packed pub resume return struct suspend switch test " +
      "threadlocal try union unreachable var volatile while",
    literal: "false null true undefined",
    type:
      "anyerror anyopaque|10 bool c_char c_int c_long c_longdouble c_longlong " +
      "c_short c_uint c_ulong c_ulonglong c_ushort comptime_float " +
      "comptime_int f16|2 f32|2 f64|2 f80|2 f128|2 isize|2 noreturn type usize|2 void",
  };

  const INTEGER_TYPE = {
    scope: "type",
    match: /\b[ui]\d+\b/,
    relevance: 2,
  };

  const BUILT_IN = {
    scope: "built_in",
    match: /@[a-zA-Z_]\w*/,
  };

  const MULTILINE_STRING = {
    scope: "string",
    match: /\\\\.*$/,
    relevance: 2,
  };

  const OPERATORS = {
    scope: "operator",
    variants: [
      // C pointer
      { match: /\[\*c\]/ },

      // Arrows, array concatenation and error set merging
      { match: /=>|->|\+\+|\|\|/ },

      // Dereference and ranges
      { match: /\.\*|\.\.\.?/ },

      // Shifts
      { match: /<<\|?=?|>>=?/ },

      // Arithmetic, wrapping and saturating
      { match: /[+*-][%|]?=?|[/%]=?/ },

      // Comparison and assignment
      { match: /[!<>=]=?/ },

      // Bitwise
      { match: /[&^|]=?|~/ },

      // Optional
      { match: /\?/ },
    ],
    relevance: 0,
  };

  const QUOTED_IDENTIFIER = {
    scope: "variable",
    match: /@"(?:[^"\\\r\n]|\\.)+"/,
  };

  const FUNCTION = {
    scope: {
      1: "keyword",
      3: "title.function",
    },
    match: [
      /\bfn\b/,
      /\s*/,
      hljs.regex.either(/[a-zA-Z_]\w*/, QUOTED_IDENTIFIER.match),
    ],
  };

  const NUMBERS = {
    scope: "number",
    variants: [
      // Decimal integers and floats
      { match: /\b\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d[\d_]*)?\b/ },

      // Hexadecimal integers and floats
      { match: /\b0x[\da-fA-F_]+(?:\.[\da-fA-F_]+)?(?:[pP][+-]?\d[\d_]*)?\b/ },

      // Octal
      { match: /\b0o[0-7_]+\b/ },

      // Binary
      { match: /\b0b[01_]+\b/ },
    ],
    relevance: 0,
  };

  return {
    name: "Zig",
    keywords: KEYWORDS,
    contains: [
      hljs.C_LINE_COMMENT_MODE,
      hljs.QUOTE_STRING_MODE,
      hljs.APOS_STRING_MODE,
      MULTILINE_STRING,
      INTEGER_TYPE,
      FUNCTION,
      QUOTED_IDENTIFIER,
      BUILT_IN,
      OPERATORS,
      NUMBERS,
    ],
  };
};
