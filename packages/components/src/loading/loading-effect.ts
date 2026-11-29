import type { Html } from "@effect/ui/html";

/** What a panel says while its content is on the way, centred where the content will be, with
 *  a spinner. A polite status that stays in place with its words swapped: render it before
 *  the content, from before the wait starts, and set `isLoading`. Done, it empties and leaves
 *  the flow. `label` says what is on its way, `"Loading"` by default. Returns the line's
 *  builder, for the id and `tabindex="-1"` that make it a place to send focus. */
export const Loading = <M>(
  h: Pick<Html.H<M>, "div" | "span">,
  options: Readonly<{ isLoading: boolean; label?: string }>
) => {
  const { isLoading, label = "Loading" } = options;

  return h.div
    .attr("role", "status")
    .class(isLoading ? "gg-loading" : "gg-loading-idle")
    .children(
      ...(isLoading
        ? [label, h.span.class("gg-spinner").attr("aria-hidden", "true")]
        : [])
    );
};
