# Rive Preview

> A developer handoff tool for inspecting and interacting with Rive animation files.

Rive Preview allows developers and animators to upload a `.riv` file and instantly inspect all of its contents. Built with a core philosophy: **everything is driven by what the Rive runtime exposes** — no hardcoded assumptions about file contents.

## Features

*   **Drag & Drop Upload:** Instantly preview local `.riv` files entirely client-side.
*   **Artboard Selector:** Switch between multiple artboards within a single file.
*   **Animations & State Machines:** List, select, and play any animation or state machine.
*   **State Machine Inputs:** Interact with your state machines in real-time using generated toggles, sliders, and triggers.
*   **Zoom & Pan:** Easily navigate complex animations with mouse-wheel zoom and middle-click panning.
*   **Playback Controls:** Play, pause, and stop animations manually.
*   **Debug Tree:** View the raw contents of the Rive file as a collapsible JSON tree.

## Built With

*   [Next.js 14+](https://nextjs.org/) (App Router)
*   [TypeScript](https://www.typescriptlang.org/)
*   [Tailwind CSS](https://tailwindcss.com/)
*   [shadcn/ui](https://ui.shadcn.com/)
*   [@rive-app/canvas](https://rive.app/) (Pinned to v2.35.3)

## Running Locally

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/rive-preview.git
    cd rive-preview
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Design Philosophy

The application features an Industrial-Editorial Hybrid design. It pairs a dark, moody interface with sharp contrast, utilizing monospace typography (Geist Mono) for technical precision and refined sans-serif (Geist Sans) for the UI. The layout is designed to feel like a "viewport" surrounded by professional developer tools.

## Versioning

This project follows a strict versioned roadmap to build out features incrementally:

*   `v0.1` — Foundation (File load, live preview, canvas rendering)
*   `v0.2` — Content Discovery (Animations, state machines, playback controls, debug tree)
*   `v0.3` — Interaction Layer (State machine inputs: booleans, numbers, triggers)
*   *Upcoming...* Event Log, Layout Controls, Timeline Scrubber, etc.

## License

MIT
