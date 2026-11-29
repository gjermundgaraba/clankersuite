import type { Html } from "@effect/ui/html";

/** The page body: a centred column, its head then its groups and panels, `space.gutter` apart.
 *  It is the main landmark (`<main id="main">`), the skip link's target. Returns its builder
 *  for a PageHead first, then the page's groups and panels. */
export const Deck = <M>(h: Pick<Html.H<M>, "main">) =>
  h.main.attr("id", "main").class("gg-deck");
