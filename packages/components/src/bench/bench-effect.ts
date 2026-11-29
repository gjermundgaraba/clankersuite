import type { View } from "@effect/ui";
import type { Html } from "@effect/ui/html";

/** A page whose work is the window: `head` at its own height, then `work` in all the height
 *  left, from under the top bar to the window's bottom and edge to edge. The main landmark
 *  (`<main id="main">`). The page does not scroll: the work scrolls itself where it must. */
export const Bench = <
  M,
  Head extends View.Children<M>,
  Work extends View.Children<M>,
>(
  h: Pick<Html.H<M>, "main" | "div">,
  options: Readonly<{
    /** A PageHead, notices, and a Rail's open button first. */
    head: Head;
    /** A Reel, which fills it, and the page's dialogs. */
    work: Work;
  }>
) =>
  h.main
    .attr("id", "main")
    .class("gg-bench")
    .children(
      h.div.class("gg-bench-head").children(options.head),
      h.div.class("gg-bench-work").children(options.work)
    );
