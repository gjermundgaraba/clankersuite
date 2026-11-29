import type { Html } from "@effect/ui/html";

import type { Crumb } from "./crumbs.ts";

const Step = <M>(
  h: Pick<Html.H<M>, "span" | "a">,
  { label, href }: Crumb,
  isLast: boolean
) => {
  if (isLast) {
    return h.span.attr("aria-current", "page").children(label);
  }

  return href === undefined
    ? h.span.children(label)
    : h.a.attr("href", href).children(label);
};

/** The path to where you are, split by muted slashes: a navigation landmark named
 *  "Breadcrumb", its steps an ordered list, the last `aria-current="page"`. Every crumb but
 *  the last links up the path; a crumb's link, else its words, is unique in the path. */
export const Crumbs = <M>(
  h: Pick<Html.H<M>, "nav" | "ol" | "li" | "span" | "a">,
  options: Readonly<{ crumbs: readonly Crumb[] }>
) => {
  const lastIndex = options.crumbs.length - 1;

  return h.nav
    .attr("aria-label", "Breadcrumb")
    .class("gg-crumbs")
    .children(
      h.ol.children(
        options.crumbs.map((crumb, index) =>
          h.li
            .key(crumb.href ?? crumb.label)
            .children(Step(h, crumb, index === lastIndex))
        )
      )
    );
};
