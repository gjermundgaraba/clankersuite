import { Html } from "@effect/ui/html";
import { Secret } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "SecretExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => Secret(h, { value: "sk-live-4f2a9c1e", label: "API key" }),
});
