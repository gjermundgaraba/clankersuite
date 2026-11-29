import { Html } from "@effect/ui/html";
import { Tag, Wrap } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "WrapExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    Wrap(h)
      .attrs({ role: "group", "aria-label": "Scopes" })
      .children(
        ...["Ops", "Platform", "Billing", "Support", "Research"].map((label) =>
          Tag(h, { label }).key(label)
        )
      ),
});
