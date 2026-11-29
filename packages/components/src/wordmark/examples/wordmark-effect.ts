import { Html } from "@effect/ui/html";
import { Wordmark } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "WordmarkExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => Wordmark(h, { label: "clankersuite", href: "/" }),
});
