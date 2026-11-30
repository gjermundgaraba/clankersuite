import { UiSchema } from "@effect/ui";
import { Html } from "@effect/ui/html";
import { HtmlLocator, HtmlPlay } from "@effect/ui/html/testing";
import { Locator, TestHost } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";

import { Dialog } from "./dialog-effect.ts";

const PageMessage = UiSchema.TaggedEnum({
  ClickedRename: {},
  RequestedCloseRename: {},
});

const Page = Html.component({
  name: "Page",
  props: Schema.Struct({ isSaving: Schema.Boolean, isAlert: Schema.Boolean }),
  model: Schema.Struct({ isOpen: Schema.Boolean }),
  message: PageMessage,
}).make({
  init: () => ({ isOpen: false }),
  update: {
    ClickedRename: ($) => $.evolve({ isOpen: true }),
    RequestedCloseRename: ($) => $.evolve({ isOpen: false }),
  },
  view: (h, model) =>
    h.div.children(
      h.button.on("click", PageMessage.ClickedRename()).children("Rename"),
      Dialog(h, {
        open: model.isOpen,
        onRequestClose: PageMessage.RequestedCloseRename(),
        isCloseHeld: h.props.isSaving,
        isAlert: h.props.isAlert,
        content: (dialog) =>
          h.div.children(
            dialog.title(h.h2).children("Rename the area"),
            dialog
              .actionBar(h.div)
              .children(dialog.close(h.button).children("Cancel"))
          ),
      })
    ),
});

const rename = HtmlLocator.role("button", { name: "Rename" });
const cancel = HtmlLocator.role("button", { name: "Cancel" });

const titled = (role: "dialog" | "alertdialog") =>
  HtmlLocator.role(role, { name: "Rename the area" });

describe("Dialog", () => {
  it.effect(
    "opens when its parent opens it, named by its title, on the veil",
    () =>
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(Page, {
          isSaving: false,
          isAlert: false,
        });

        yield* play.expect(titled("dialog")).toBeAbsent();
        yield* play.click(rename);
        yield* play.expect(titled("dialog")).toHaveAttributes({
          class: "gg-veil-pad gg-top",
          "aria-modal": "true",
        });
        yield* play.expect(Locator.attr("class", "gg-veil-backdrop")).toExist();
        yield* play.expect(Locator.attr("data-gg-action-bar")).toExist();
      }).pipe(Effect.provide(TestHost.layer()))
  );

  it.effect("tells its parent when the reader closes it", () =>
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Page, {
        isSaving: false,
        isAlert: false,
      });

      yield* play.click(rename);
      yield* play.click(cancel);
      yield* play.expect(titled("dialog")).toBeAbsent();
    }).pipe(Effect.provide(TestHost.layer()))
  );

  it.effect("stays open while its close is held", () =>
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Page, {
        isSaving: true,
        isAlert: false,
      });

      yield* play.click(rename);
      yield* play.click(cancel);
      yield* play.expect(titled("dialog")).toExist();
    }).pipe(Effect.provide(TestHost.layer()))
  );

  it.effect("is an alert dialog when it asks a question", () =>
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Page, {
        isSaving: false,
        isAlert: true,
      });

      yield* play.click(rename);
      yield* play.expect(titled("alertdialog")).toExist();
      yield* play.expect(titled("dialog")).toBeAbsent();
    }).pipe(Effect.provide(TestHost.layer()))
  );
});
