import { Html } from "@effect/ui/html";
import { Loading } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "LoadingExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => Loading(h, { isLoading: true, label: "Loading the items" }),
});
