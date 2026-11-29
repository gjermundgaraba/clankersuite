import { HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Loading } from "./loading-effect.ts";

describe("Loading", () => {
  it.effect(
    "says what is on its way with a spinner, and stays in place empty when done",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(
          viewHost((h) =>
            h.div.children(
              Loading(h, { isLoading: true, label: "Loading the items" }).attr(
                "data-testid",
                "busy"
              ),
              Loading(h, { isLoading: false }).attr("data-testid", "done")
            )
          ),
          {}
        );

        scene
          .expect(Locator.testId("busy"))
          .toHaveAttributes({ role: "status", class: "gg-loading" });
        scene.expect(Locator.testId("busy")).toHaveText("Loading the items");
        scene
          .expect(
            Locator.inside(
              Locator.testId("busy"),
              Locator.attr("class", "gg-spinner")
            )
          )
          .toExist();
        scene
          .expect(Locator.testId("done"))
          .toHaveAttributes({ role: "status", class: "gg-loading-idle" });
        scene.expect(Locator.testId("done")).toHaveText("");
      })
  );
});
