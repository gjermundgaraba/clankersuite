---
category: layout
---

# Stack

A column of components a gap apart, each taking the column's width. It is space only: no surface, border or shadow. Put buttons and chips in a Group or a Wrap inside it, so they keep their own width. A column that needs an id, a name or a `tabindex` takes them through `attributes`.

## Inside a body

The gap is `M` by default: the parts of one panel's body.

::Example{name="body"}

## Between surfaces

`L`, 24px, sets whole surfaces apart, panel to panel.

::Example{name="surfaces"}

## On Effect UI

`Stack(h, { gap })` from `@gjermundgaraba/components/effect` returns the column's builder, `M` by default.

::Example{name="stack-effect"}
