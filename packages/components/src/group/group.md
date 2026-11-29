---
category: layout
---

# Group

One line of components at the small gap, centred on each other, that never wraps: a name and its chip, a pair of buttons. It is space only. A set of chips takes `role="group"` and a name through `attributes`. When the line might not fit, use a Wrap.

::Example{name="name-and-chip"}

## On Effect UI

From `@gjermundgaraba/components/effect`, `Group(h)` returns the line's builder; the caller chains `role="group"`, a name and its children.

::Example{name="group-effect"}
