import { UiSchema } from "@effect/ui";
import { Html } from "@effect/ui/html";
import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";

import { IconButton } from "./icon-button-effect.ts";

const RowMessage = UiSchema.TaggedEnum({ ClickedRemove: {} });

const Row = Html.component({
  name: "Row",
  props: Schema.Struct({ isDisabled: Schema.Boolean }),
  model: Schema.Finite,
  message: RowMessage,
}).make({
  init: () => 0,
  update: { ClickedRemove: ($) => $.model + 1 },
  view: (h, clicks) =>
    h.div.children(
      IconButton(h, {
        glyph: "trash",
        label: "Remove",
        isQuiet: true,
        isDisabled: h.props.isDisabled,
        keyHint: { keys: "Mod+Backspace", platform: "Other" },
        onPress: RowMessage.ClickedRemove(),
      }),
      h.output.children(`${clicks}`)
    ),
});

const remove = HtmlLocator.role("button", { name: "Remove" });

describe("IconButton", () => {
  it.effect(
    "is named by its label, which is also its tip with the key after it",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(Row, { isDisabled: false });
        scene.expect(remove).toHaveAttributes({
          class: "gg-iconbtn gg-quiet",
          type: "button",
          "data-gg-tip": "Remove",
          "data-gg-tip-key": /Ctrl/u,
          "aria-disabled": false,
        });
        scene.expect(Locator.inside(remove, Locator.tag("svg"))).toExist();
        scene.click(remove);
        scene.expect(Locator.tag("output")).toHaveText("1");
      })
  );

  it.effect("stays focusable and sends nothing while disabled", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(Row, { isDisabled: true });
      scene
        .expect(remove)
        .toHaveAttributes({ "aria-disabled": "true", disabled: false });
      scene.click(remove).expectIgnored();
    })
  );
});
