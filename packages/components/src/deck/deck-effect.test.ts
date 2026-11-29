import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Deck } from "./deck-effect.ts";

describe("Deck", () => {
  it.effect("is the main landmark the skip link targets", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) => Deck(h).children("body")),
        {}
      );

      scene
        .expect(HtmlLocator.role("main"))
        .toHaveAttributes({ id: "main", class: "gg-deck" });
      scene.expect(HtmlLocator.role("main")).toHaveText("body");
    })
  );
});
