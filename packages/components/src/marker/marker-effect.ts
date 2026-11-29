import type { Html } from "@effect/ui/html";

import type { Colour, Kind } from "./marker.ts";

/** A small shape in an area's or a goal's colour, before its name: an area prints a square, a
 *  goal a dot. It only repeats the name beside it, so it is hidden from screen readers. */
export const Marker = <M>(
  h: Pick<Html.H<M>, "span">,
  options: Readonly<{ colour: Colour; kind?: Kind }>
) => {
  const { colour, kind = "Area" } = options;

  return h.span
    .attr("aria-hidden", "true")
    .class(
      `gg-marker gg-${colour.toLowerCase()}${kind === "Goal" ? " gg-round" : ""}`
    );
};
