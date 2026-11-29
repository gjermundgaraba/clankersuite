import type { Html } from "@effect/ui/html";

import type { State } from "./link-state.ts";

/** The connection word, in a top bar or a status bar; `label` is the state's name by
 *  default. It is a status, so a change of state is read out; while it connects it prints a
 *  spinner. */
export const LinkState = <M>(
  h: Pick<Html.H<M>, "span">,
  options: Readonly<{ state: State; label?: string }>
) => {
  const { state, label = state } = options;
  const isWorking = state === "Connecting" || state === "Reconnecting";

  return h.span
    .attr("role", "status")
    .class(
      `gg-link-state${state === "Online" ? "" : ` gg-${state.toLowerCase()}`}`
    )
    .children(
      label,
      isWorking
        ? h.span.class("gg-spinner").attr("aria-hidden", "true")
        : undefined
    );
};
