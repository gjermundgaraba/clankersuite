import { UiSchema } from "@effect/ui";
import { Html } from "@effect/ui/html";
import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";

import { Button } from "./button-effect.ts";

const ToolbarMessage = UiSchema.TaggedEnum({ ClickedSave: {} });

const Toolbar = Html.component({
  name: "Toolbar",
  props: Schema.Struct({ isBusy: Schema.Boolean, isDisabled: Schema.Boolean }),
  model: Schema.Finite,
  message: ToolbarMessage,
}).make({
  init: () => 0,
  update: { ClickedSave: ($) => $.model + 1 },
  view: (h, clicks) =>
    h.div.children(
      Button(h, {
        label: "Save",
        variant: "Primary",
        type: "submit",
        glyph: "save",
        keyHint: { keys: "Mod+S", platform: "Apple" },
        isBusy: h.props.isBusy,
        isDisabled: h.props.isDisabled,
        onPress: ToolbarMessage.ClickedSave(),
      }),
      h.output.children(`${clicks}`)
    ),
});

const save = HtmlLocator.role("button", { name: "Save" });
const clicks = Locator.tag("output");

describe("Button", () => {
  it.effect(
    "prints its variant, named by its words, and sends its Message",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(Toolbar, {
          isBusy: false,
          isDisabled: false,
        });

        scene.expect(save).toHaveAttributes({
          class: "gg-btn gg-primary",
          type: "submit",
          "aria-disabled": false,
          "aria-busy": false,
        });
        scene.expect(Locator.inside(save, Locator.tag("kbd"))).toHaveText("⌘S");
        scene.expect(Locator.inside(save, Locator.tag("svg"))).toExist();
        scene.click(save);
        scene.expect(clicks).toHaveText("1");
      })
  );

  it.effect(
    "holds while busy and says so: unavailable, focusable, a plain button that sends nothing",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(Toolbar, {
          isBusy: true,
          isDisabled: false,
        });

        scene.expect(save).toHaveAttributes({
          "aria-disabled": "true",
          "aria-busy": "true",
          disabled: false,
          type: "button",
        });
        scene
          .expect(Locator.inside(save, Locator.attr("class", "gg-spinner")))
          .toExist();
        scene.click(save).expectIgnored();
      })
  );

  it.effect("stays in the keyboard when disabled", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(Toolbar, {
        isBusy: false,
        isDisabled: true,
      });

      scene.expect(save).toHaveAttributes({
        "aria-disabled": "true",
        "aria-busy": false,
        disabled: false,
        type: "button",
      });
      scene.click(save).expectIgnored();
    })
  );
});
