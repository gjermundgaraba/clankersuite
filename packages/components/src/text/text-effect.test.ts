import { HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Meta, Note } from "./text-effect.ts";

describe("Meta and Note", () => {
  it.effect("print quiet words in a span and a quiet line in a p", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          h.div.children(
            Meta(h).children("3 tasks"),
            Note(h).children("Nothing yet")
          )
        ),
        {}
      );

      scene.expect(Locator.tag("span")).toHaveAttributes({ class: "gg-meta" });
      scene.expect(Locator.tag("span")).toHaveText("3 tasks");
      scene
        .expect(Locator.tag("p"))
        .toHaveAttributes({ class: "gg-note-line" });
      scene.expect(Locator.tag("p")).toHaveText("Nothing yet");
    })
  );
});
