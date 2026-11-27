
NAME : RAJAT SONAR
SRN : 150097926049
FULLSTACK MINI PROJECT



# World Time Converter

A small single-page React app that converts a date and time from your browser's local time zone into London and Pacific time.

Enter a local date and time, hit **Convert Time**, and the app shows the equivalent moment in:

- **London** (`Europe/London`)
- **Pacific Time** (`America/Los_Angeles`)

Both conversions use the browser's `Intl`/`toLocaleString` time zone support, so daylight saving time is handled automatically.

## Getting started

Requires [Node.js](https://nodejs.org/) 18+ and npm.

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Vite prints the local URL (typically <http://localhost:5173>).

Build for production and preview the output:

```bash
npm run build
npm run preview
```

The build artifacts are written to `dist/`.

## Usage

1. Pick a date and time in the **Your local date and time** field. The value is interpreted in your browser's local time zone.
2. Click **Convert Time**.
3. The results appear in two cards showing the same instant in London and Pacific time.
4. Click **Reset** to clear the input and results.

Invalid or empty input shows an inline error instead of a result.

## Project structure

```
.
├── index.html        # HTML entry point, mounts #root
├── src/
│   └── main.jsx      # Entire app: component, styles, and render call
├── dist/             # Production build output
└── package.json      # Scripts and dependencies
```

The whole UI lives in `src/main.jsx` — a single `App` component with inline CSS. There is no separate stylesheet, router, or state library.

## Tech stack

- [React 18](https://react.dev/) with a single functional component and hooks (`useState`)
- [Vite 5](https://vitejs.dev/) for the dev server and bundling
- Native browser APIs for time zone conversion (`Date`, `toLocaleString`)

## Notes

- Times are displayed using `en-GB` formatting for London and `en-US` for Pacific time.
- The "GMT" and "PST" card headings are labels for the two regions; the actual offsets follow each region's current daylight saving rules.
- No backend is involved; everything runs in the browser.
