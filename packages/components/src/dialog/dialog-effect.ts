import type { Component, View } from "@effect/ui";
import { Mount } from "@effect/ui";
import { Dialog as KitDialog } from "@effect/ui-kit";
import type { Html } from "@effect/ui/html";
import { Effect, Stream } from "effect";

import { moveActionFocus } from "./dialog.ts";
import type { Placement } from "./dialog.ts";

const ACTION_BAR_ATTRIBUTE = "data-gg-action-bar";

/** The action bar's keys: h or ←, and l or →, move focus between its actions. It moves focus
 *  itself and sends nothing. */
export const BindActionKeys = Mount.makeStream(
  "BindActionKeys",
  {},
  (node: HTMLElement) =>
    Stream.callback<never>((_queue) =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const onKeydown = (event: KeyboardEvent): void => {
            moveActionFocus(node, event);
          };

          node.addEventListener("keydown", onKeydown);

          return onKeydown;
        }),
        (onKeydown) =>
          Effect.sync(() => {
            node.removeEventListener("keydown", onKeydown);
          })
      )
    )
);

type KitParts = Component.Headless.Parts<typeof KitDialog>;

/** The parts a dialog hands its content: the kit's `title`, `description`, `initialFocus` and
 *  `close`, and `actionBar`, which gives a card's action bar its arrow keys. */
export type DialogParts = Pick<
  KitParts,
  "title" | "description" | "initialFocus" | "close"
> &
  Readonly<{
    actionBar: <M, R>(
      element: Html.Element<M, R, Html.EventsOf<"div">, HTMLDivElement, "div">
    ) => Html.Element<M, R, Html.EventsOf<"div">, HTMLDivElement, "div">;
  }>;

export type DialogOptions<M, RV> = Readonly<{
  /** Names the dialog among its parent's dialogs, when the parent has more than one. */
  key?: string;
  /** Whether it is open. The parent owns it: it opens the dialog by setting it, and closes it
   *  on `onRequestClose` or when its work is done. */
  open: boolean;
  /** What the reader closing it sends: Escape, a press on the veil, the `close` part. */
  onRequestClose: M;
  /** The reader may not walk away from the work running now (a save whose failure must land
   *  in this dialog): a close the reader asks for sends nothing. */
  isCloseHeld?: boolean;
  /** The dialog's name when no heading in it says it (a command palette): printed for
   *  screen readers only. Otherwise the content's heading names it, through `title`. */
  label?: string;
  /** An alert dialog: a question that interrupts, such as a confirm. */
  isAlert?: boolean;
  placement?: Placement;
  /** The dialog's content, one Card, drawn from the parts. */
  content: (parts: DialogParts) => View.Content<M, RV>;
}>;

/**
 * A modal dialog on a dimmed backdrop, built on `@effect/ui-kit`'s Dialog: it sits in the top
 * layer, makes the page behind inert, keeps focus inside, closes on Escape and a press on the
 * veil, and gives focus back when it closes. The page's live regions and toasts stay
 * reachable while it is open, so it needs no place for them inside it.
 */
export const Dialog = <M, RV = never>(
  h: Pick<Html.H<M>, "div" | "h2"> & View.Helper<M, unknown>,
  options: DialogOptions<M, RV>
) => {
  const {
    open,
    onRequestClose,
    isCloseHeld = false,
    label,
    isAlert = false,
    placement = "Top",
    content,
  } = options;

  return KitDialog<M, RV>(h, {
    ...(options.key === undefined ? {} : { key: options.key }),
    props: { open, topLayer: true },
    onEmit: {
      RequestedOpen: () => undefined,
      RequestedClose: () => (isCloseHeld ? undefined : onRequestClose),
      Settled: () => undefined,
    },
    view: (dialog) =>
      h.div.children(
        dialog.portal(h.div)?.children(
          dialog.backdrop(h.div.class("gg-veil-backdrop")),
          dialog.viewport(h.div.class("gg-veil")).children(
            dialog
              .popup(
                h.div.class(
                  placement === "Top" ? "gg-veil-pad gg-top" : "gg-veil-pad"
                )
              )
              .forward((node) =>
                isAlert ? node.attr("role", "alertdialog") : node
              )
              .children(
                label === undefined
                  ? undefined
                  : dialog.title(h.h2.class("sr-only")).children(label),
                content({
                  title: dialog.title,
                  description: dialog.description,
                  initialFocus: dialog.initialFocus,
                  close: dialog.close,
                  actionBar: (element) =>
                    element
                      .attr(ACTION_BAR_ATTRIBUTE, "")
                      .onMount(BindActionKeys()),
                })
              )
          )
        )
      ),
  });
};
