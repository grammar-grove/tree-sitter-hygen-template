(frontmatter
  (metadata
    ((key) @key
      (#eq? @key "sh"))
    (value
      ((string_value) @injection.content
        (#set! injection.language "bash")))))

(frontmatter
  (metadata
    ((key) @key
      (#any-of? @key "after" "before" "skip_if"))
    (value
      ((string_value) @injection.content
        (#set! injection.language "regex")))))

((metadata
  (key) @_key
  (string_value) @injection.content)
  (#eq? @_key "sh")
  (#set! injection.language "bash"))

((code) @injection.content
  (#set! injection.language "javascript")
  (#set! injection.combined))
