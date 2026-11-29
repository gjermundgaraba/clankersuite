import type { Html } from "@effect/ui/html";

/** A value shown once (a key, a token): code in a head-tinted box, named by `label` ("API
 *  key"), since a `<code>` may not be named, it is a `role="group"`, which may. Returns the
 *  box's builder: the caller adds its CopyButton after the code. */
export const Secret = <M>(
  h: Pick<Html.H<M>, "div" | "code">,
  options: Readonly<{ value: string; label: string }>
) =>
  h.div
    .class("gg-secret")
    .children(
      h.code
        .attrs({ role: "group", "aria-label": options.label })
        .children(options.value)
    );
