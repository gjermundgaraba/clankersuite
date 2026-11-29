import { Button } from "@effect/ui-kit";
import type { Html } from "@effect/ui/html";

export type TagOptions<M> = Readonly<{
  /** The tag as printed: a count, a group name, a scope. */
  label: string;
  /** The tag written out, when it is abbreviated or clipped ("3 in Operations" for "3"): its
   *  name for screen readers and its tip for everyone else. */
  full?: string;
  /** Makes the tag a button that sends this message. */
  onPress?: M;
}>;

/** A small muted label on a 1px rule. With `full`, screen readers hear the full words and
 *  the eye gets them as a tip; with `onPress`, a button built on `@effect/ui-kit`'s Button.
 *  Returns the root builder, so a caller sets its `key` by chaining. */
export const Tag = <M>(
  h: Pick<Html.H<M>, "span" | "button">,
  options: TagOptions<M>
) => {
  const { label, full, onPress } = options;

  if (onPress !== undefined) {
    return Button(h, { onPress })
      .class("gg-tag")
      .attrs({ "data-gg-tip": full, "aria-label": full })
      .children(h.span.children(label));
  }

  return h.span
    .class("gg-tag")
    .attr("data-gg-tip", full)
    .children(
      ...(full === undefined
        ? [label]
        : [
            h.span.attr("aria-hidden", "true").children(label),
            h.span.class("sr-only").children(full),
          ])
    );
};
