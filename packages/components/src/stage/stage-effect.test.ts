import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Stage } from "./stage-effect.ts";

const work = Locator.attr("class", "gg-stage-work");

describe("Stage", () => {
  it.effect("keeps the canvas live with an empty status while not paused", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) => Stage(h, { canvas: ["Canvas"] })),
        {}
      );

      scene
        .expect(HtmlLocator.role("main"))
        .toHaveAttributes({ id: "main", class: "gg-stage" });
      scene.expect(work).toHaveAttributes({ inert: false });
      scene.expect(HtmlLocator.role("status")).toHaveText("");
    })
  );

  it.effect("makes the work inert and says why while paused", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) => Stage(h, { canvas: ["Canvas"], paused: ["Offline"] })),
        {}
      );

      scene.expect(work).toHaveAttribute("inert");
      scene.expect(HtmlLocator.role("status")).toHaveText("Offline");
    })
  );
});
