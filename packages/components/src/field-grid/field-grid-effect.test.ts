import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { FieldGrid } from "./field-grid-effect.ts";

describe("FieldGrid", () => {
  it.effect("lays its fields in the grid", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          FieldGrid(h).children(h.input.attr("aria-label", "First"))
        ),
        {}
      );

      scene
        .expect(
          Locator.inside(
            Locator.attr("class", "gg-field-grid"),
            HtmlLocator.role("textbox", { name: "First" })
          )
        )
        .toExist();
    })
  );
});
