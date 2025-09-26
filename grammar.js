/**
 * @file A tree-sitter parser for the GameMaker Language
 * @author xijnim <xijnin@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "gml",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
