import { Button as KitButton } from "@effect/ui-kit";
import type { ButtonElement } from "@effect/ui-kit";
import type { Html } from "@effect/ui/html";
import { Glyph } from "@gjermundgaraba/icons";
import type { GlyphName } from "@gjermundgaraba/icons";

import { KeyHint } from "../key-hint/key-hint-effect.ts";
import { lookClassName } from "./button.ts";
import type { KeyHintConfig, Look } from "./button.ts";

export type ButtonOptions<M> = Look &
  Readonly<{
    label: string;
    onPress?: M;
    /** Working: a spinner turns in place of the words, which keep their room unseen, so the
     *  button keeps its width. The button is held and says so (`aria-busy`). */
    isBusy?: boolean;
    /** Unavailable: the button is held. It stays focusable (`aria-disabled`), so focus never
     *  falls to the page and Tab still finds it. */
    isDisabled?: boolean;
    keyHint?: KeyHintConfig;
    /** `submit` makes it its form's submit button while it is not held. */
    type?: "button" | "submit";
    glyph?: GlyphName;
    /** The caller's `h.button` with a part on it, such as a Dialog's `close`. */
    element?: ButtonElement<M>;
  }>;

/**
 * A command the reader gives: a word in a rounded 1px box that shrinks a little while it is
 * pressed, built on `@effect/ui-kit`'s `Button`. Held while busy or disabled, it prints
 * unavailable (`aria-disabled`), sends nothing, keeps its place in the keyboard, and renders
 * as `type="button"`, so a held submit button submits nothing. Returns the `<button>`
 * builder, so the caller chains an id or other attributes.
 */
export const Button = <M>(
  h: Pick<Html.H<M>, "button" | "span" | "kbd" | "svg" | "path">,
  options: ButtonOptions<M>
) => {
  const {
    label,
    onPress,
    isBusy = false,
    isDisabled = false,
    type = "button",
    glyph,
    keyHint,
    element,
  } = options;

  const isHeld = isBusy || isDisabled;

  return KitButton(h, {
    props: {
      disabled: isHeld,
      focusableWhenDisabled: true,
      type: isHeld ? "button" : type,
    },
    ...(onPress === undefined ? {} : { onPress }),
    ...(element === undefined ? {} : { element }),
  })
    .class(lookClassName(options))
    .attr("aria-busy", isBusy ? "true" : undefined)
    .children(
      glyph === undefined ? undefined : Glyph(h, { name: glyph }),
      label,
      keyHint === undefined ? undefined : KeyHint(h, keyHint),
      isBusy
        ? h.span.class("gg-spinner").attr("aria-hidden", "true")
        : undefined
    );
};
