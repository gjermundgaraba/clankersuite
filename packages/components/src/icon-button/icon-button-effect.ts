import { Button as KitButton } from "@effect/ui-kit";
import type { ButtonElement } from "@effect/ui-kit";
import type { Html } from "@effect/ui/html";
import { Glyph } from "@gjermundgaraba/icons";
import type { GlyphName } from "@gjermundgaraba/icons";

import type { KeyHintConfig } from "../button/button.ts";
import { keyLabel } from "../key-hint/key-label.ts";

export type IconButtonOptions<M> = Readonly<{
  glyph: GlyphName;
  /** The button has no visible text: the label is its name and its tip. */
  label: string;
  onPress?: M;
  /** Muted until hovered: row tools and copy buttons. */
  isQuiet?: boolean;
  /** Unavailable but focusable (`aria-disabled`). */
  isDisabled?: boolean;
  /** The key that does the same, printed in the tip after the label (`data-gg-tip-key`): the
   *  button has no words to print it beside. */
  keyHint?: KeyHintConfig;
  /** The caller's `h.button` with a part on it, such as a Dialog's `close`. */
  element?: ButtonElement<M>;
}>;

/** A bare glyph button, 26px square, built on `@effect/ui-kit`'s `Button`. Its label is its
 *  accessible name and its tip, and its key, where it has one, prints in the tip after the
 *  label. Returns the `<button>` builder, so the caller chains an id or other attributes. */
export const IconButton = <M>(
  h: Pick<Html.H<M>, "button" | "svg" | "path">,
  options: IconButtonOptions<M>
) => {
  const {
    glyph,
    label,
    onPress,
    isQuiet = false,
    isDisabled = false,
    keyHint,
    element,
  } = options;

  return KitButton(h, {
    props: { disabled: isDisabled, focusableWhenDisabled: true },
    ...(onPress === undefined ? {} : { onPress }),
    ...(element === undefined ? {} : { element }),
  })
    .class(isQuiet ? "gg-iconbtn gg-quiet" : "gg-iconbtn")
    .attrs({
      "aria-label": label,
      "data-gg-tip": label,
      "data-gg-tip-key":
        keyHint === undefined
          ? undefined
          : keyLabel(keyHint.keys, keyHint.platform),
    })
    .children(Glyph(h, { name: glyph }));
};
