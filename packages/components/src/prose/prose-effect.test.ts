import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Prose } from "./prose-effect.ts";

describe("Prose", () => {
  it.effect("holds authored elements without classes of their own", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          Prose(h).children(h.h2.children("Heading"), h.p.children("Words"))
        ),
        {}
      );

      scene
        .expect(
          Locator.inside(
            Locator.attr("class", "gg-prose"),
            HtmlLocator.role("heading", { name: "Heading" })
          )
        )
        .toHaveAttributes({ class: false });
    })
  );
});
