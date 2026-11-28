# @gjermundgaraba/icons

The glyphs of the gjermundgaraba design system: 16px line icons, one weight with round ends, rendered as Effect UI view functions in `currentColor`. Most are adapted from [Lucide](https://lucide.dev) (ISC; see `THIRD_PARTY_NOTICES.md`), the rest drawn to match.

## Use

```ts
import { Glyph } from "@gjermundgaraba/icons";

Glyph(h, { name: "caret-down" });
```

A glyph is decorative: label the control that holds it. `Glyph` returns the `<svg>` builder, so the caller can chain on it. `GlyphName` is every name in the set.
