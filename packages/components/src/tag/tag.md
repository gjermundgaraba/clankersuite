---
category: status
---

# Tag

A small muted label on a 1px rule: a count, a group name, a scope.

## Counts and scopes

A tag that is abbreviated or clipped takes its words written out in `full`: screen readers hear `3 in Operations` for `3`, and the application's Tips shows the same words as its tip. With `onClick` a tag is a button.

::Example{name="tags"}

## On Effect UI

`Tag` from `@gjermundgaraba/components/effect` is the same tag as an Effect UI view function: `Tag(h, { label, full, onPress })` returns the tag's builder, so a list sets its `key` by chaining. Lay tags out with that entry's `Wrap`.

::Example{name="tags-effect"}
