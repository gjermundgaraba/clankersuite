import { Html } from "@effect/ui/html";
import { Prose } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "ProseExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    Prose(h).children(
      h.h2.children("Release notes"),
      h.p.children("Tasks now keep their place when you reorder a list."),
      h.ul.children(
        h.li.children("Faster search"),
        h.li.children("Quieter toasts")
      )
    ),
});
