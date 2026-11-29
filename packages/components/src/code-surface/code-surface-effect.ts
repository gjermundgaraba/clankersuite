import type { Html } from "@effect/ui/html";

/** Code to read: a head-tinted block in the system monospace. It wraps rather than scrolls,
 *  and takes focus, so a keyboard reader can reach it and a screen reader names it by `label`
 *  (a file name, `"Response body"`): a `<pre>` may not be named, so it is a `role="group"`,
 *  which may. Returns the block's builder for the code: a string, or a highlighter's spans. */
export const CodeSurface = <M>(
  h: Pick<Html.H<M>, "pre">,
  options: Readonly<{ label: string }>
) =>
  h.pre.class("gg-code-surface").attrs({
    tabindex: "0",
    role: "group",
    "aria-label": options.label,
  });
