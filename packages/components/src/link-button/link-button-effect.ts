import type { Html } from "@effect/ui/html";
import { Glyph } from "@gjermundgaraba/icons";
import type { GlyphName } from "@gjermundgaraba/icons";

import { lookClassName } from "../button/button.ts";
import type { Look } from "../button/button.ts";

/** A `Button` that goes somewhere instead of doing something: a link printed the same.
 *  Returns the `<a>` builder. */
export const LinkButton = <M>(
  h: Pick<Html.H<M>, "a" | "svg" | "path">,
  options: Look & Readonly<{ label: string; href: string; glyph?: GlyphName }>
) =>
  h.a
    .attr("href", options.href)
    .class(lookClassName(options))
    .children(
      options.glyph === undefined
        ? undefined
        : Glyph(h, { name: options.glyph }),
      options.label
    );
