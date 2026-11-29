import type { View } from "@effect/ui";
import type { Html } from "@effect/ui/html";

/** The ground itself, from under the top bar to the window's edges, for a canvas: the main
 *  landmark (`<main id="main">`). It does not scroll; what is on it pans. With `paused` (a
 *  Notice saying why), the work is inert and the reason is on the veil, inside a status that
 *  stays in place while the veil comes and goes. */
export const Stage = <
  M,
  Canvas extends View.Children<M>,
  Paused extends View.Children<M> = readonly [],
>(
  h: Pick<Html.H<M>, "main" | "div">,
  options: Readonly<{ canvas: Canvas; paused?: Paused }>
) => {
  const { canvas, paused } = options;

  return h.main
    .attr("id", "main")
    .class("gg-stage")
    .children(
      h.div
        .class("gg-stage-work")
        .attr("inert", paused === undefined ? undefined : "")
        .children(h.div.class("gg-stage-canvas").children(canvas)),
      h.div
        .attr("role", "status")
        .children(
          paused === undefined
            ? undefined
            : h.div.class("gg-stage-paused").children(paused)
        )
    );
};
