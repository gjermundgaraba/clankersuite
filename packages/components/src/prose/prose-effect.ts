import type { Html } from "@effect/ui/html";

/** Authored text at 15/1.65 sans within a 68ch measure; code and tables may run wider. It
 *  styles the plain elements it holds, so rendered Markdown needs no classes. Returns its
 *  builder for the authored elements, styled as `Prose.view` describes. */
export const Prose = <M>(h: Pick<Html.H<M>, "div">) => h.div.class("gg-prose");
