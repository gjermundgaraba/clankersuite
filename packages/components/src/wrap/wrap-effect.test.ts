import { Html } from "@effect/ui/html";
import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";

import { Wrap } from "./wrap-effect.ts";

const Line = Html.component({
  name: "Line",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    h.div.children(
      Wrap(h).attr("data-testid", "plain").children("a", "b"),
      Wrap(h)
        .attrs({ role: "group", "aria-label": "Status filters" })
        .children("c")
    ),
});

describe("Wrap", () => {
  it.effect("wraps its line at the small gap", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(Line, {});
      scene
        .expect(Locator.testId("plain"))
        .toHaveAttribute("class", "gg-wrap gg-gap-s");
      scene.expect(Locator.testId("plain")).toHaveText("ab");
    })
  );

  it.effect(
    "takes the caller's attributes, a named group, its classes kept",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(Line, {});
        scene
          .expect(HtmlLocator.role("group", { name: "Status filters" }))
          .toHaveAttribute("class", "gg-wrap gg-gap-s");
      })
  );
});
