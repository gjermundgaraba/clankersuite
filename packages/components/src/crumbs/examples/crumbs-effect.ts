import { Html } from "@effect/ui/html";
import { Crumbs } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "CrumbsExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    Crumbs(h, {
      crumbs: [
        { label: "Home", href: "/" },
        { label: "Areas", href: "/areas" },
        { label: "Operations" },
      ],
    }),
});
