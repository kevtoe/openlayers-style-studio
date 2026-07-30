<p align="center">
  <img src="docs/assets/openlayers-style-studio-cover.jpg" alt="OpenLayers Style Studio map and vector styling interface" width="100%">
</p>

<h1 align="center">OpenLayers Style Studio</h1>

<p align="center">
  <strong>Design vector styles directly on the map.</strong><br>
  Draw, import, organise and refine geospatial geometry in one browser workspace.
</p>

<p align="center">
  <a href="https://openlayers-style-studio.vercel.app"><strong>Open the live demo</strong></a>
</p>

<p align="center">
  <a href="https://openlayers-style-studio.vercel.app"><img alt="Live demo" src="https://img.shields.io/badge/live-demo-5b3df5"></a>
  <a href="https://github.com/kevtoe/openlayers-style-studio/actions/workflows/quality.yml"><img alt="Quality checks" src="https://github.com/kevtoe/openlayers-style-studio/actions/workflows/quality.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-blue.svg"></a>
  <img alt="OpenLayers 10" src="https://img.shields.io/badge/OpenLayers-10-1f6b75">
  <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-black">
</p>

---

OpenLayers Style Studio is a desktop-first visual workbench for exploring how
vector geometry should look and behave before those decisions are embedded in a
larger mapping product.

Instead of editing style objects blind, you can draw or import geometry, stack
multiple visual layers, tune strokes and fills, add patterns and arrows, and see
the result immediately on a real OpenStreetMap base map.

## What you can explore

- Draw and modify lines, Bézier curves, polygons, circles and rectangles.
- Drag in GeoJSON or SVG files and fit the map to the imported geometry.
- Search, rename, group, reorder, hide and multi-select feature layers.
- Build compound styles from multiple strokes, offsets, fills and hatch patterns.
- Add start, end or repeating arrows to line geometry.
- Copy, paste and apply the underlying style JSON.
- Save session presets and apply them across multiple selected features.
- Simplify detailed styles automatically as the map zooms out.
- Undo and redo drawing and geometry changes.

## Quick start

Try the [hosted demo](https://openlayers-style-studio.vercel.app), or run it
locally with Node.js 22.13 or newer and pnpm.

```sh
git clone https://github.com/kevtoe/openlayers-style-studio.git
cd openlayers-style-studio
corepack enable
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables
or external service credentials are required.

## A two-minute tour

1. Open the left panel to see layers, presets and tool guidance.
2. Choose a drawing tool from the bottom toolbar and add geometry.
3. Switch back to Select, click a feature and use the right panel to style it.
4. Add extra style layers to create outlines, offsets or compound line symbols.
5. Expand Style JSON to copy the portable configuration.

You can also drop a GeoJSON or SVG file anywhere on the map. Imported data is
processed in the browser and is not uploaded by this project.

![The running studio with a polygon drawn over central Melbourne](docs/assets/interface-reference.jpg)

## Architecture

```mermaid
flowchart LR
    A["Preset JSON"] --> B["Next.js page"]
    B --> C["React studio state"]
    C --> D["OpenLayers runtime adapter"]
    D --> E["OpenLayers map and vector source"]
    C --> F["Layer, preset and styling panels"]
    F --> C
```

The application keeps its experimental state in the browser. A small runtime
adapter exposes the specific OpenLayers and ol-ext modules used by the original
interaction layer, without checked-in vendor bundles or runtime CDN scripts.

## Project structure

```text
app/                 Next.js page, metadata and built-in presets
components/          Map workspace, controls and focused UI primitives
hooks/               OpenLayers interactions, layers, breakpoints and history
lib/                 Style engine, SVG processing, runtime adapter and types
types/               Narrow declarations for the ol-ext modules in use
```

## Quality checks

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

`pnpm check` runs the complete release gate. Pull requests run the same checks
in GitHub Actions.

## Scope and limitations

This is a focused interaction and styling playground, not a full GIS editor.

- The workspace is designed for larger screens.
- Drawings and custom presets currently last for the browser session.
- The OpenStreetMap base layer requires network access.
- GeoJSON and SVG import are supported; project export is not yet implemented.
- Imported files should be treated as untrusted input and reviewed before use.

## Provenance

Kevin To created this as an independent exploration of visual geospatial tooling.
The first interface scaffold was generated with v0, then extended and refined
through hands-on implementation and AI-assisted development. The interaction
model, OpenLayers integration, compound styling, layer management and public
release treatment are part of that continuing build.

[OpenLayers](https://openlayers.org/) is BSD-2-Clause licensed. Selected
[ol-ext](https://github.com/Viglino/ol-ext) interactions are BSD-3-Clause
licensed. The remaining source in this repository is available under the MIT
licence.

## Contributing

Focused fixes and experiments are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md)
before opening a pull request and use [SECURITY.md](SECURITY.md) for sensitive
reports.

## Licence

[MIT](LICENSE) © 2026 Kevin To.
