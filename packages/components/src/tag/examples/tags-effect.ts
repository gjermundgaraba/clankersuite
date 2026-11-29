import { Html } from "@effect/ui/html";
import { Tag, Wrap } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "TagsExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    Wrap(h).children(
      Tag(h, { label: "Ops" }),
      Tag(h, { label: "3", full: "3 in Operations" })
    ),
});
