import { HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Marker } from "./marker-effect.ts";

describe("Marker", () => {
  it.effect(
    "prints an area square and a goal dot in their colours, hidden from screen readers",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(
          viewHost((h) =>
            h.div.children(
              Marker(h, { colour: "Amber" }).attr("data-testid", "area"),
              Marker(h, { colour: "Sky", kind: "Goal" }).attr(
                "data-testid",
                "goal"
              )
            )
          ),
          {}
        );

        scene.expect(Locator.testId("area")).toHaveAttributes({
          class: "gg-marker gg-amber",
          "aria-hidden": "true",
        });
        scene
          .expect(Locator.testId("goal"))
          .toHaveAttributes({ class: "gg-marker gg-sky gg-round" });
      })
  );
});
