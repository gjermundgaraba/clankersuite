import { Html } from "@effect/ui/html";
import { Meta, Note, Stack } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "TextExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    Stack(h).children(
      h.p.children("Operations ", Meta(h).children("12 open")),
      Note(h).children("No matching tasks.")
    ),
});
