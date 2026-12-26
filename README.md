# tree-sitter-hygen-template

[![CI](https://github.com/grammar-grove/tree-sitter-hygen-template/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-hygen-template/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for [Hygen](https://github.com/jondot/hygen) templates, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

The grammar starts from the source files of
[Hdoc1509/tree-sitter-hygen-template](https://github.com/Hdoc1509/tree-sitter-hygen-template) at commit
`9581578ed87e63ffe1fb4be279169f3ff26b567c`. Upstream history holds a snippet adapted from a forum comment without a
license, so it was not carried over, and the tests here were written anew. The repository is not a fork: do not merge
upstream into it.

It extends [tree-sitter-embedded-template](https://github.com/grammar-grove/tree-sitter-embedded-template), vendored as
`grammar/embedded_template.js`.

## Known limitations

Frontmatter values are read line by line, not as YAML. See the
[open issues](https://github.com/grammar-grove/tree-sitter-hygen-template/issues) for input that does not parse yet.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE). The copyright lines cover the upstream grammar (Héctor Ochoa), the vendored embedded-template grammar
(Max Brunsfeld) and the changes made here.
