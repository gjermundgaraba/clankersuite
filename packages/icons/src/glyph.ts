import type { Html } from "@effect/ui/html";

import { glyphs } from "./glyphs.ts";
import type { GlyphName } from "./glyphs.ts";

const DRAWN_GRID = 24;
const PRINTED_SIZE = 16;
const LINE_WIDTH_PX = 1.5;

/** One glyph from the inventory: a 16px line drawing in `currentColor`. Decorative: label the
 *  control that holds it. Returns the `<svg>` builder, so a caller can chain on it. */
export const Glyph = <M>(
  h: Pick<Html.H<M>, "svg" | "path">,
  options: { readonly name: GlyphName }
) => {
  const { stroke, fill } = glyphs[options.name];

  return h.svg
    .class("gg-icon")
    .attrs({
      viewBox: `0 0 ${DRAWN_GRID} ${DRAWN_GRID}`,
      width: `${PRINTED_SIZE}`,
      height: `${PRINTED_SIZE}`,
      fill: "none",
      stroke: "currentColor",
      "stroke-width": `${(LINE_WIDTH_PX * DRAWN_GRID) / PRINTED_SIZE}`,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    })
    .children(
      stroke === undefined ? undefined : h.path.attr("d", stroke),
      fill === undefined
        ? undefined
        : h.path.attrs({ d: fill, fill: "currentColor" })
    );
};
