---
category: layout
---

# Bench

A page whose work is the window: its head at its own height, then the work in all the height left, from under the top bar to the window's bottom and edge to edge (beside a Rail, from the rail's edge). For a workspace of windows in a Reel.

## Usage

A bench is the page's main landmark, `<main id="main">`, the skip link's target, and fixed to the window, so its example runs as a page of its own, in a frame.

::Page{name="workbench"}

```ts
Bench.view(
  {
    head: [
      openButton,
      PageHead.view({ title: "Write the brief", meta: "In progress" }, h),
      Notice.view({ title: "Behind main", body: ["Two commits landed on main."] }, h),
    ],
    body: [
      h.submodel({ slotId: model.reel.id, model: model.reel, view: Reel.view, ... }),
      stopConfirmView(model, h),
    ],
  },
  h
)
```

The head holds a PageHead, notices and a Rail's open button. Keys that act differently in the head find it by a hook the application passes in `headAttributes`. The body is the work, never shorter than a reel pane and the reel's room above and below it: a Reel, which fills it, and the page's dialogs.

## Scrolling

The page does not scroll. The work scrolls itself where it must, as a reel's columns scroll sideways, and on a short window the head scrolls in what the work's floor leaves it.

## On Effect UI

`Bench(h, { head, work })` from `@gjermundgaraba/components/effect` is the same page, with the head and the work as its two children.
