import type { View } from "@effect/ui";
import { Html } from "@effect/ui/html";
import { Schema } from "effect";

/** A stateless Effect UI component that draws `view`, for a Scene of a view function. */
export const viewHost = (view: (h: Html.H<never>) => View.Input<never>) =>
  Html.component({
    name: "ViewHost",
    model: Schema.Null,
    message: Schema.Never,
  }).make({
    init: () => null,
    update: ($) => $.model,
    view: (h) => h.div.children(view(h)),
  });
