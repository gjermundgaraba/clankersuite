import { HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { LinkState } from "./link-state-effect.ts";

describe("LinkState", () => {
  it.effect("is a status, with a spinner only while it connects", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          h.div.children(
            LinkState(h, { state: "Online" }).attr("data-testid", "online"),
            LinkState(h, { state: "Reconnecting", label: "Back soon" }).attr(
              "data-testid",
              "back"
            )
          )
        ),
        {}
      );

      scene
        .expect(Locator.testId("online"))
        .toHaveAttributes({ role: "status", class: "gg-link-state" });
      scene
        .expect(
          Locator.inside(
            Locator.testId("online"),
            Locator.attr("class", "gg-spinner")
          )
        )
        .toBeAbsent();
      scene
        .expect(Locator.testId("back"))
        .toHaveAttributes({ class: "gg-link-state gg-reconnecting" });
      scene.expect(Locator.testId("back")).toHaveText("Back soon");
      scene
        .expect(
          Locator.inside(
            Locator.testId("back"),
            Locator.attr("class", "gg-spinner")
          )
        )
        .toExist();
    })
  );
});
