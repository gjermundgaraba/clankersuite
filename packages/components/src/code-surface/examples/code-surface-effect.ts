import { Html } from "@effect/ui/html";
import { CodeSurface } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "CodeSurfaceExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    CodeSurface(h, { label: "config.json" }).children('{ "port": 4774 }'),
});
