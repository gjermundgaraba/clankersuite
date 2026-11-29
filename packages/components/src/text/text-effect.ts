import type { Html } from "@effect/ui/html";

/** Quiet words beside a title or a name, at label size: an address, a count,
 *  "shown once". Returns a `span` builder; a meta line of its own goes in the caller's `p`. */
export const Meta = <M>(h: Pick<Html.H<M>, "span">) => h.span.class("gg-meta");

/** A line of quiet prose under or between parts, kept to a note's measure:
 *  "No matching tasks", a hint under a form. Returns a `p` builder. */
export const Note = <M>(h: Pick<Html.H<M>, "p">) => h.p.class("gg-note-line");
