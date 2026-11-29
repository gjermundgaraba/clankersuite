import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Group } from "./group-effect.ts";

describe("Group", () => {
  it.effect(
    "is one line at the small gap, taking the caller's group name",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(
          viewHost((h) =>
            Group(h)
              .attrs({ role: "group", "aria-label": "Actions" })
              .children("a")
          ),
          {}
        );

        scene
          .expect(HtmlLocator.role("group", { name: "Actions" }))
          .toHaveAttributes({ class: "gg-group gg-gap-s" });
      })
  );
});
