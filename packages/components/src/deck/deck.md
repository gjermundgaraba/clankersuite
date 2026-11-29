---
category: layout
---

# Deck

The body of a page: a centred column no wider than `size.maxWidth.deck`, with `space.page.*` above and beside its content, holding a PageHead and then the page's groups and panels, `space.gutter` apart; groups of rows keep their own `space.group`. This page sits in one.

## Usage

A deck is the page's main landmark, `<main id="main">`, the skip link's target, so it has no example here: a second one inside this page would be a second `<main>`. Render it after the top bar.

```ts
body: [
  SkipLink.view(h),
  TopBar.view({ ... }, h),
  Deck.view(
    {
      body: [
        PageHead.view({ title: "Field notes", meta: "12 items" }, h),
        Panel.view({ id: "queue", title: "Queue", body: [...] }, h),
      ],
    },
    h
  ),
]
```

Beside a Rail, the deck is what the rail's `toDeckView` returns, with the rail's open button first in it.

## On Effect UI

`Deck(h)` from `@gjermundgaraba/components/effect` returns the same `main` builder, for a PageHead first, then the page's groups and panels.
