import type { Html } from "@effect/ui/html";

/** Fields side by side while they fit, 160px at least each. Returns the grid's builder for
 *  the caller's fields. */
export const FieldGrid = <M>(h: Pick<Html.H<M>, "div">) =>
  h.div.class("gg-field-grid");
