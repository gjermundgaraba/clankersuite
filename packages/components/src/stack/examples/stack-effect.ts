import { Html } from "@effect/ui/html";
import { Stack, Note } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "StackExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    Stack(h).children(
      Note(h).children("First part"),
      Note(h).children("Second part")
    ),
});
