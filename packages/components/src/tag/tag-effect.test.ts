import { UiSchema } from "@effect/ui";
import { Html } from "@effect/ui/html";
import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";

import { Tag } from "./tag-effect.ts";

const TagsMessage = UiSchema.TaggedEnum({ ClickedTag: {} });

const Tags = Html.component({
  name: "Tags",
  model: Schema.Finite,
  message: TagsMessage,
}).make({
  init: () => 0,
  update: { ClickedTag: ($) => $.model + 1 },
  view: (h, clicks) =>
    h.div.children(
      Tag(h, { label: "3", full: "3 in Operations" }),
      Tag(h, {
        label: "ops",
        full: "Operations",
        onPress: TagsMessage.ClickedTag(),
      }),
      Tag(h, { label: "draft" }).attr("data-testid", "draft"),
      h.output.children(`${clicks}`)
    ),
});

const abbreviated = Locator.attr("data-gg-tip", "3 in Operations");
const operations = HtmlLocator.role("button", { name: "Operations" });

describe("Tag", () => {
  it.effect(
    "reads an abbreviated tag in full, its short words for the eye and its tip",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(Tags, {});
        scene.expect(abbreviated).toHaveAttribute("class", "gg-tag");
        scene
          .expect(Locator.inside(abbreviated, Locator.attr("class", "sr-only")))
          .toHaveText("3 in Operations");
        scene
          .expect(Locator.inside(abbreviated, Locator.attr("aria-hidden")))
          .toHaveText("3");
        scene
          .expect(Locator.testId("draft"))
          .toHaveAttributes({ class: "gg-tag", "data-gg-tip": false });
        scene.expect(Locator.testId("draft")).toHaveText("draft");
      })
  );

  it.effect("is a button named in full when it acts", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(Tags, {});
      scene
        .expect(operations)
        .toHaveAttributes({ class: "gg-tag", type: "button" });
      scene.click(operations);
      scene.expect(Locator.tag("output")).toHaveText("1");
    })
  );
});
