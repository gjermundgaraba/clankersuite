import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { CodeSurface } from "./code-surface-effect.ts";

describe("CodeSurface", () => {
  it.effect("is a named, focusable block of code", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          CodeSurface(h, { label: "config.json" }).children("{}")
        ),
        {}
      );

      scene
        .expect(HtmlLocator.role("group", { name: "config.json" }))
        .toHaveAttributes({ tabindex: "0", class: "gg-code-surface" });
      scene
        .expect(HtmlLocator.role("group", { name: "config.json" }))
        .toHaveText("{}");
    })
  );
});
