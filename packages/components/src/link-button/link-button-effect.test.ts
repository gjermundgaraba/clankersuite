import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { LinkButton } from "./link-button-effect.ts";

describe("LinkButton", () => {
  it.effect("is a link printed as a button of its look", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          LinkButton(h, {
            label: "Docs",
            href: "/docs",
            glyph: "book",
            variant: "Ghost",
            isSmall: true,
          })
        ),
        {}
      );

      const docs = HtmlLocator.role("link", { name: "Docs" });
      scene
        .expect(docs)
        .toHaveAttributes({ href: "/docs", class: "gg-btn gg-ghost gg-small" });
      scene.expect(Locator.inside(docs, Locator.tag("svg"))).toExist();
    })
  );
});
