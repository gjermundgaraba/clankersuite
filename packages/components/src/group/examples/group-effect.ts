import { Html } from "@effect/ui/html";
import { Group, Tag } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "GroupExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => Group(h).children("Operations", Tag(h, { label: "3" })),
});
