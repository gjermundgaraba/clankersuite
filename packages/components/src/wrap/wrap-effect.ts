import type { Html } from "@effect/ui/html";

/** A line of buttons or chips that wraps onto the next line when it runs out of room, the
 *  same small gap across and down. Returns the line's builder: the caller chains its
 *  attributes, such as `role="group"` and a name for a set of chips, and its children. */
export const Wrap = <M>(h: Pick<Html.H<M>, "div">) =>
  h.div.class("gg-wrap gg-gap-s");
