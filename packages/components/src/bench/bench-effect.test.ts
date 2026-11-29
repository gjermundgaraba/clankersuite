import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Bench } from "./bench-effect.ts";

describe("Bench", () => {
  it.effect("is the main landmark with its head above the work", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) => Bench(h, { head: ["Head"], work: ["Work"] })),
        {}
      );

      scene
        .expect(HtmlLocator.role("main"))
        .toHaveAttributes({ id: "main", class: "gg-bench" });
      scene.expect(Locator.attr("class", "gg-bench-head")).toHaveText("Head");
      scene.expect(Locator.attr("class", "gg-bench-work")).toHaveText("Work");
    })
  );
});
