import { Html } from "@effect/ui/html";
import { Group, Marker } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "MarkerExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    Group(h).children(
      Marker(h, { colour: "Amber" }),
      "Operations",
      Marker(h, { colour: "Sky", kind: "Goal" }),
      "Ship 1.0"
    ),
});
