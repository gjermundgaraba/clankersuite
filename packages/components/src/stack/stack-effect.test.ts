import { HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Stack } from "./stack-effect.ts";

describe("Stack", () => {
  it.effect("is a column at the M gap unless given L", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          h.div.children(
            Stack(h).attr("data-testid", "body"),
            Stack(h, { gap: "L" }).attr("data-testid", "surfaces")
          )
        ),
        {}
      );

      scene
        .expect(Locator.testId("body"))
        .toHaveAttributes({ class: "gg-stack gg-gap-m" });
      scene
        .expect(Locator.testId("surfaces"))
        .toHaveAttributes({ class: "gg-stack gg-gap-l" });
    })
  );
});
