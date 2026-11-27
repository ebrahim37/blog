---
title: How every page of this site became a single HTML file
subtitle: Prerendering React at build time, inlining CSS, fonts and scripts, and shipping no framework JavaScript.
timestamp: 1796860800000
wip: true
---

This post will be a write-up of how I rebuilt this site so that each page is one self-contained HTML
file. It's built with [Vike](https://vike.dev/) on [Vite](https://vite.dev/), and React only runs at
build time. A page's CSS, fonts, icons and the few scripts it needs are all inside it, so apart from a post's
images, the HTML file is the only request a page needs to render. That's about 40 KB compressed, and most of that is the two fonts. The source is
[on GitHub](https://github.com/ebrahim37/blog).

## Where it started

The previous version was a SolidJS app on Vike. Each page loaded its HTML, a JSON file with the page's
data, a JavaScript entry and its chunks, a handful of CSS files, and Geist from Google Fonts. Then it
hydrated a framework to make a theme toggle and a few copy buttons work.

## What the post will cover

- **React only at build time:** every page is prerendered with `react-dom/static`, and the browser gets
  static HTML with no framework runtime or hydration.
- **Islands without a framework:** an interactive component exports a small `client` function next to
  its JSX. It's inlined once into the pages that use it and runs on each element marked with
  `data-client`. The theme toggle, code block buttons and relative dates ("in 2 months") work this way.
- **One file per page:** a small Vite plugin moves each page's stylesheets into a `<style>` tag after
  prerendering. Fonts and the favicon become data URLs too.
- **Fonts without a flash:** self-hosted Geist, subset to Latin and inlined. The page stays hidden for
  the moment it takes the fonts to load, so text never reflows from a fallback font.
- **No flash of the wrong theme:** the saved or system theme is applied in `<head>` before first paint,
  with colours defined once using CSS `light-dark()`.
- **Navigation that feels instant:** a small router prefetches a page when you hover over a link, then
  swaps the `<body>` inside a view transition. Browsers without view transitions just load the page normally.
- **Work done at build time:** syntax highlighting with Shiki, icons from Lucide drawn as inline SVG,
  image captions, and the RSS feed are all generated during the build.
- **What it cost:** the trade-offs of inlining everything, such as fonts being downloaded again on every
  full page load, and why it's still worth it for a small site.
