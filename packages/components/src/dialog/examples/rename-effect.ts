import { UiSchema } from "@effect/ui";
import { Html } from "@effect/ui/html";
import { Button, Card, Dialog } from "@gjermundgaraba/components/effect";
import { Schema } from "effect";

const RenameMessage = UiSchema.TaggedEnum({
  ClickedRename: {},
  RequestedCloseRename: {},
  ClickedSave: {},
});

export const component = Html.component({
  name: "RenameExample",
  model: Schema.Struct({ isOpen: Schema.Boolean, name: Schema.String }),
  message: RenameMessage,
}).make({
  init: () => ({ isOpen: false, name: "Operations" }),
  update: {
    ClickedRename: ($) => $.evolve({ isOpen: true }),
    RequestedCloseRename: ($) => $.evolve({ isOpen: false }),
    ClickedSave: ($) => $.evolve({ isOpen: false, name: "Platform" }),
  },
  view: (h, model) =>
    h.div.children(
      Button(h, {
        label: `Rename ${model.name}`,
        onPress: RenameMessage.ClickedRename(),
      }),
      Dialog(h, {
        open: model.isOpen,
        onRequestClose: RenameMessage.RequestedCloseRename(),
        content: (dialog) =>
          Card(h, {
            title: "Rename the area",
            meta: model.name,
            dialog,
            isNarrow: true,
            body: [h.p.children("The area becomes Platform.")],
            actions: [
              Button(h, {
                label: "Cancel",
                element: dialog.close(h.button),
              }),
              Button(h, {
                label: "Save",
                variant: "Primary",
                onPress: RenameMessage.ClickedSave(),
              }),
            ],
          }),
      })
    ),
});
