import type { Html } from "@effect/ui/html";

import type { Space } from "./stack.ts";

/** A column of components a gap apart, `M` (the gap inside a panel's body) by default; each
 *  takes the column's width. Space only: no surface, border or shadow. Put buttons and chips
 *  in a Group or a Wrap inside it, so they keep their own width. Returns the column's
 *  builder: the caller chains an id, a name or a `tabindex`, and its children. */
export const Stack = <M>(
  h: Pick<Html.H<M>, "div">,
  options: Readonly<{ gap?: Space }> = {}
) => h.div.class(`gg-stack ${options.gap === "L" ? "gg-gap-l" : "gg-gap-m"}`);
