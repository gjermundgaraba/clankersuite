import { Html } from "@effect/ui/html";
import { HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect, Record, Schema } from "effect";

import { Glyph } from "./glyph.ts";
import { glyphs } from "./glyphs.ts";

const GlyphHost = Html.component({
  name: "GlyphHost",
  props: Schema.Struct({ name: Schema.Literals(Record.keys(glyphs)) }),
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => Glyph(h, { name: h.props.name }),
});

const svg = Locator.tag("svg");
const path = Locator.tag("path");

describe("Glyph", () => {
  it.effect.each(Record.keys(glyphs))(
    "draws %s as a decorative svg holding a path",
    (name) =>
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(GlyphHost, { name });
        scene.expect(svg).toHaveAttribute("aria-hidden", "true");
        scene.expect(svg).toHaveAttribute("class", "gg-icon");
        scene.expect(path).toExist();
      })
  );

  it.effect("prints 16px in currentColor", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(GlyphHost, { name: "check" });
      scene.expect(svg).toHaveAttributes({
        width: "16",
        height: "16",
        stroke: "currentColor",
      });
    })
  );

  it.effect("fills a solid glyph in currentColor", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(GlyphHost, { name: "dot" });
      scene.expect(path).toHaveAttribute("fill", "currentColor");
    })
  );
});
