import type { View } from "@effect/ui";
import type { Html } from "@effect/ui/html";

import type { DialogParts } from "../dialog/dialog-effect.ts";
import { IconButton } from "../icon-button/icon-button-effect.ts";
import { Meta } from "../text/text-effect.ts";

export type CardOptions<
  M,
  Body extends View.Children<M>,
  Actions extends View.Children<M>,
  Lead extends View.Children<M>,
  Head extends View.Children<M>,
> = Readonly<{
  /** The title, in the title bar. Without one there is no title bar: name the card's Dialog
   *  by what is in it, such as its `head`'s field. */
  title?: string;
  meta?: string;
  /** A line across the card's top, under the title bar if there is one: a Field in its
   *  `Sheet` look, the line a quick capture is typed in. */
  head?: Head;
  body: Body;
  /** The foot, a strip on the sunken ground: `lead`, then these pushed right. The
   *  committing one is `Primary`. */
  actions?: Actions;
  /** In the action bar before the push: a flash word, a quiet button. */
  lead?: Lead;
  /** Narrower (`size.maxWidth.cardNarrow`): confirms, settings, sign-in. */
  isNarrow?: boolean;
  /** The Dialog the card is the sheet of: its title names the dialog, its close glyph closes
   *  it, and its action bar takes the arrow keys. */
  dialog?: DialogParts;
  /** The dialog's ways out are held: the close glyph prints held and closes nothing. */
  isCloseHeld?: boolean;
}>;

const isPresent = (children: readonly unknown[] | undefined): boolean =>
  children !== undefined && children.length > 0;

/** The floating surface: a rounded box on a soft shadow, under a title bar, over a sunken
 *  foot. In a Dialog it is the sheet. */
export const Card = <
  M,
  Body extends View.Children<M>,
  Actions extends View.Children<M> = readonly [],
  Lead extends View.Children<M> = readonly [],
  Head extends View.Children<M> = readonly [],
>(
  h: Html.H<M>,
  options: CardOptions<M, Body, Actions, Lead, Head>
) => {
  const {
    title,
    meta,
    head,
    body,
    actions,
    lead,
    isNarrow = false,
    dialog,
    isCloseHeld = false,
  } = options;

  const titleBar =
    title === undefined
      ? undefined
      : h.header.class("gg-card-tb").children(
          dialog === undefined
            ? h.h2.children(title)
            : dialog.title(h.h2).children(title),
          meta === undefined ? undefined : Meta(h).children(meta),
          dialog === undefined
            ? undefined
            : IconButton(h, {
                glyph: "cross",
                label: "Close",
                isDisabled: isCloseHeld,
                ...(isCloseHeld ? {} : { element: dialog.close(h.button) }),
              })
        );

  const bar = h.div.class("gg-card-actions");

  const foot =
    isPresent(lead) || isPresent(actions)
      ? (dialog === undefined ? bar : dialog.actionBar(bar)).children(
          lead,
          isPresent(actions)
            ? h.span.class("gg-card-acts").children(actions)
            : undefined
        )
      : undefined;

  return h.div
    .class(isNarrow ? "gg-card gg-narrow" : "gg-card")
    .children(titleBar, head, h.div.class("gg-card-body").children(body), foot);
};
