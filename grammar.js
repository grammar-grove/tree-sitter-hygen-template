/**
 * @file Hygen template grammar for tree-sitter-cli
 * @author Héctor Ochoa <hector.ochoa.dev@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const embedded_template = require("./grammar/embedded_template");

module.exports = grammar(embedded_template, {
  name: "hygen_template",

  rules: {
    template: ($) => choice(seq($.frontmatter, optional($.body)), $.body),

    frontmatter: ($) =>
      seq(
        token(prec(1, "---")),
        $._newline,
        repeat1(choice($.metadata, alias($._frontmatter_comment, $.comment), $._newline)),
        "---",
        optional($._newline),
      ),

    _newline: () => /\r?\n/,
    _frontmatter_comment: () => /#[^\r\n]*/,

    // Indented lines continue the value, as in a YAML block scalar ~keep
    metadata: ($) =>
      prec.right(
        seq(
          field("key", $.key),
          ":",
          optional(field("value", $.value)),
          $._newline,
          repeat(seq(alias($._continuation, $.string_value), $._newline)),
        ),
      ),
    _continuation: () => /[ \t]+[^ \t\r\n][^\r\n]*/,
    key: () => /[\w-]+/,
    value: ($) => seq(repeat1(choice($.directive, $.output_directive, $.string_value, $.true, $.false, $.number))),
    true: () => /\s*?true/,
    false: () => /\s*?false/,
    number: () => /\s*?\d+/,
    // A "<" that does not open a directive is part of the value ~keep
    string_value: () => /([^<\r\n]|<[^%\r\n])+|</,

    body: ($) =>
      repeat1(
        // same as `template` rule of `embedded_template` but without
        // $.graphql_directive node
        choice($.directive, $.output_directive, $.comment_directive, $.content),
      ),
  },
});
