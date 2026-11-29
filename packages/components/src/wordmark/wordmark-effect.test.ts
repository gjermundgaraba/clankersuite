import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Wordmark } from "./wordmark-effect.ts";

describe("Wordmark", () => {
  it.effect("is plain words without a link and a link home with one", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          h.div.children(
            Wordmark(h, { label: "wtf" }),
            Wordmark(h, { label: "home", href: "/" })
          )
        ),
        {}
      );

      scene
        .expect(Locator.text("wtf"))
        .toHaveAttributes({ class: "gg-wordmark" });
      scene
        .expect(HtmlLocator.role("link", { name: "home" }))
        .toHaveAttributes({ href: "/", class: "gg-wordmark" });
    })
  );
});
