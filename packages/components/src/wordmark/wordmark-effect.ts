import type { Html } from "@effect/ui/html";

/** A name set in the brand face; with `href`, a link home. */
export const Wordmark = <M>(
  h: Pick<Html.H<M>, "span" | "a">,
  options: Readonly<{ label: string; href?: string }>
) => {
  const { label, href } = options;

  return href === undefined
    ? h.span.class("gg-wordmark").children(label)
    : h.a.attr("href", href).class("gg-wordmark").children(label);
};
