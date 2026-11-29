import type { Html } from "@effect/ui/html";

/** One line of components at the small gap, centred on each other, that never wraps: a name
 *  and its chip, a pair of buttons. When the line might not fit, use a Wrap. Returns the
 *  line's builder: the caller chains `role="group"` and a name for a set of chips. */
export const Group = <M>(h: Pick<Html.H<M>, "div">) =>
  h.div.class("gg-group gg-gap-s");
