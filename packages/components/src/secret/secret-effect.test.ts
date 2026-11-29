import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Secret } from "./secret-effect.ts";

describe("Secret", () => {
  it.effect(
    "names its code by the label and keeps the caller's actions after it",
    () =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(
          viewHost((h) =>
            Secret(h, { value: "sk-123", label: "API key" }).children(
              h.button.children("Copy")
            )
          ),
          {}
        );

        scene
          .expect(HtmlLocator.role("group", { name: "API key" }))
          .toHaveText("sk-123");
        scene
          .expect(
            Locator.inside(
              Locator.attr("class", "gg-secret"),
              HtmlLocator.role("button", { name: "Copy" })
            )
          )
          .toExist();
      })
  );
});
