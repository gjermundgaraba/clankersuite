import type { Html } from "@effect/ui/html";
import type { KeySequence } from "foldkit/dom";

import { keyLabel } from "./key-label.ts";
import type { KeyPlatform } from "./key-label.ts";

/** A key printed small beside the words of a control, for the eye only: the control's
 *  accessible name stays its words. */
export const KeyHint = <M>(
  h: Pick<Html.H<M>, "kbd">,
  options: Readonly<{ keys: KeySequence; platform: KeyPlatform }>
) =>
  h.kbd
    .class("gg-key-hint")
    .attr("aria-hidden", "true")
    .children(keyLabel(options.keys, options.platform));
