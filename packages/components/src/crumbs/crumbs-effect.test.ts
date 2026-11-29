import { HtmlLocator, HtmlScene } from "@effect/ui/html/testing";
import { Locator } from "@effect/ui/testing";
import { describe, it } from "@effect/vitest";
import { Effect } from "effect";

import { viewHost } from "../test/effect-host.ts";
import { Crumbs } from "./crumbs-effect.ts";

describe("Crumbs", () => {
  it.effect("links up the path and marks the last step current", () =>
    Effect.gen(function* () {
      const scene = yield* HtmlScene.make(
        viewHost((h) =>
          Crumbs(h, {
            crumbs: [
              { label: "Home", href: "/" },
              { label: "Areas" },
              { label: "Ops", href: "/areas/ops" },
            ],
          })
        ),
        {}
      );

      scene
        .expect(HtmlLocator.role("navigation", { name: "Breadcrumb" }))
        .toExist();
      scene
        .expect(HtmlLocator.role("link", { name: "Home" }))
        .toHaveAttribute("href", "/");
      scene.expect(HtmlLocator.role("link", { name: "Areas" })).toBeAbsent();
      scene.expect(HtmlLocator.role("link", { name: "Ops" })).toBeAbsent();
      scene.expect(Locator.text("Ops")).toHaveAttribute("aria-current", "page");
    })
  );
});
