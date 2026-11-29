import { Html } from "@effect/ui/html";
import { FieldGrid } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "FieldGridExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    FieldGrid(h).children(
      h.label.children("First name", h.input.attr("name", "first")),
      h.label.children("Last name", h.input.attr("name", "last"))
    ),
});
