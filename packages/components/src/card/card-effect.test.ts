import { UiSchema } from "@effect/ui";
import { Html } from "@effect/ui/html";
import { HtmlLocator, HtmlPlay } from "@effect/ui/html/testing";
import { Locator, TestHost } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";

import { Button } from "../button/button-effect.ts";
import { Dialog } from "../dialog/dialog-effect.ts";
import { Card } from "./card-effect.ts";

const PageMessage = UiSchema.TaggedEnum({
  ClickedRename: {},
  RequestedCloseRename: {},
});

const Page = Html.component({
  name: "Page",
  props: Schema.Struct({ isSaving: Schema.Boolean }),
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
      Button(h, { label: "Rename", onPress: PageMessage.ClickedRename() }),
      Dialog(h, {
        open: model.isOpen,
        onRequestClose: PageMessage.RequestedCloseRename(),
        isCloseHeld: h.props.isSaving,
        content: (dialog) =>
          Card(h, {
            title: "Rename the area",
            meta: "Operations",
            dialog,
            isCloseHeld: h.props.isSaving,
            isNarrow: true,
            body: [h.p.children("A new name for the area.")],
            actions: [Button(h, { label: "Save", variant: "Primary" })],
          }),
      })
    ),
});

const rename = HtmlLocator.role("button", { name: "Rename" });
const close = HtmlLocator.role("button", { name: "Close" });
const dialog = HtmlLocator.role("dialog", { name: "Rename the area" });

describe("Card", () => {
  it.effect(
    "is a dialog's sheet: its title names the dialog, its glyph closes it",
    () =>
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(Page, { isSaving: false });
        yield* play.click(rename);
        yield* play.expect(dialog).toExist();
        yield* play
          .expect(Locator.attr("class", "gg-card gg-narrow"))
          .toExist();
        yield* play
          .expect(Locator.attr("class", "gg-meta"))
          .toHaveText("Operations");
        yield* play
          .expect(
            Locator.inside(
              Locator.attr("data-gg-action-bar"),
              HtmlLocator.role("button", { name: "Save" })
            )
          )
          .toExist();
        yield* play.click(close);
        yield* play.expect(dialog).toBeAbsent();
      }).pipe(Effect.provide(TestHost.layer()))
  );

  it.effect("holds its close glyph while the dialog's ways out are held", () =>
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Page, { isSaving: true });
      yield* play.click(rename);
      yield* play.expect(close).toHaveAttribute("aria-disabled", "true");
      yield* play.click(close);
      yield* play.expectIgnored();
      yield* play.expect(dialog).toExist();
    }).pipe(Effect.provide(TestHost.layer()))
  );
});
