import { Html } from "@effect/ui/html";
import { LinkState, Wrap } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

export const component = Html.component({
  name: "LinkStateExample",
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    Wrap(h).children(
      LinkState(h, { state: "Online" }),
      LinkState(h, { state: "Connecting" }),
      LinkState(h, { state: "Reconnecting" }),
      LinkState(h, { state: "Offline" })
    ),
});
