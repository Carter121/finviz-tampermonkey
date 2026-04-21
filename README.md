# finviz-tampermonkey

Quality-of-life improvements for the [Finviz Elite](https://elite.finviz.com) screener.

## Features

- **Dynamic page title** -- Sets the browser tab title to the currently selected screener preset, making it easy to identify tabs.
- **Full-width view tabs** -- Stretches the view switcher tab bar (Overview, Valuation, Custom, etc.) to be as wide as possible.
- **Truncated news links** -- Long news headlines are truncated with ellipsis and expand on hover, preventing layout issues.

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. [Click here to install the userscript](https://carter121.github.io/finviz-tampermonkey/finviz-tampermonkey.user.js).

The script updates automatically via Tampermonkey when a new version is published.

## Development

```sh
pnpm install
pnpm dev
```

### Building

```sh
pnpm build
```

The built userscript is output to `dist/finviz-tampermonkey.user.js`.

### Stack

- [Svelte 5](https://svelte.dev/) + TypeScript -- currently used minimally, but the project is set up to support full Svelte components for future UI enhancements
- [Vite](https://vitejs.dev/) with [vite-plugin-monkey](https://github.com/lisonge/vite-plugin-monkey)
