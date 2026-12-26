(frontmatter
  (metadata
    ((key) @property
      (#any-of? @property
        "to" "from" "force" "unless_exists" "inject" "after" "skip_if" "sh" "before" "prepend"
        "append" "at_line"))))

(frontmatter
  (metadata
    (value
      (string_value) @string)))

(frontmatter
  "---" @punctuation.delimiter)

(frontmatter
  (metadata
    ":" @punctuation.delimiter))

(comment_directive) @comment

(frontmatter
  (comment) @comment)

(metadata
  (string_value) @string)

[
  "<%#"
  "<%"
  "<%="
  "<%_"
  "<%-"
  "%>"
  "-%>"
  "_%>"
] @keyword

(frontmatter
  (metadata
    (value
      [
        (true)
        (false)
      ] @boolean)))

(frontmatter
  (metadata
    (value
      (number) @number)))
