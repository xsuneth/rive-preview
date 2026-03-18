# Rive Preview — Project Planning Document

> A developer handoff tool for inspecting and interacting with Rive animation files.
> Everything is driven by what the Rive runtime exposes — no hardcoded assumptions.

---

## Project Overview

**Name:** Rive Preview  
**Purpose:** Upload a `.riv` file and instantly inspect/interact with all contents  
**Stack:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui  
**Runtime:** @rive-app/canvas v2.35.3 (pinned)  
**Deployment:** Vercel (client-side only, no server uploads)

---

## Design Direction

**Aesthetic:** Industrial-Editorial Hybrid
- Dark, moody interface with sharp contrast
- Monospace typography for technical precision (JetBrains Mono / Geist Mono)
- Paired with refined sans-serif for UI (Geist Sans)
- Accent color: Electric cyan (#06b6d4) against deep charcoal
- Grid-based layout with deliberate asymmetry
- Subtle noise textures and ambient gradients
- Micro-interactions that feel mechanical and precise

**Visual Identity:**
- Canvas area feels like a "viewport" or "stage"
- Sidebar panels feel like developer tools / inspectors
- Overall mood: Professional, technical, trustworthy

---

## Version Roadmap

### v0.1 — Foundation (File load + live preview) ✅ CURRENT
- [x] Drag & drop or browse to upload a .riv file
- [x] Load using `buffer: ArrayBuffer` via FileReader
- [x] Render on `<canvas>` using @rive-app/canvas
- [x] Call `r.resizeDrawingSurfaceToCanvas()` on load and resize
- [x] Display active artboard name
- [x] Clean up Rive instance on unmount using `r.cleanup()`
- [x] Show runtime version in footer

### v0.2 — Content Discovery (Inspector sidebar)
- [ ] Read `r.animationNames` — list all animations
- [ ] Read `r.stateMachineNames` — list all state machines
- [ ] Show `r.contents` as collapsible debug tree
- [ ] Display playing/paused status via `r.isPlaying` / `r.isPaused`
- [ ] Play / Pause / Stop controls

### v0.3 — Interaction Layer (State machine controls)
- [ ] Call `r.stateMachineInputs(name)` when SM selected
- [ ] Boolean input → Toggle switch
- [ ] Number input → Slider (0–100 default range)
- [ ] Trigger input → Fire button
- [ ] Real-time value updates

### v0.4 — Event Log
- [ ] Subscribe to `EventType.StateChange` and `EventType.RiveEvent`
- [ ] Scrollable, timestamped event log panel
- [ ] Auto-scroll to latest
- [ ] Clear log button

### v0.5 — Layout & Appearance Controls
- [ ] Fit selector (all Fit enum values)
- [ ] Alignment selector (all Alignment enum values)
- [ ] Background color picker
- [ ] Live layout updates via `r.layout = new Layout({ fit, alignment })`

### v0.6 — Artboard Switcher
- [ ] Detect multiple artboards from `r.contents`
- [ ] Artboard selector dropdown
- [ ] Switch via `r.cleanupInstances()` + `r.reset({ artboard, autoplay: true })`
- [ ] Re-read animations, state machines, inputs after switch

### v0.7 — Timeline Scrubber
- [ ] Show scrubber for linear animations only
- [ ] Use `r.scrub(animationName, seconds)` to seek
- [ ] Display current time / total duration

### v0.8 — Dynamic Text Inspector
- [ ] Detect text runs via `r.contents`
- [ ] Editable text field per named text run
- [ ] Live updates via `r.setTextRunValue(name, value)`
- [ ] Read current via `r.getTextRunValue(name)`

### v0.9 — Code Snippet Generator
- [ ] Auto-generate copy-ready code snippets
- [ ] Tabs: Vanilla JS, React, Flutter, HTML script tag
- [ ] Snippets update live with settings changes
- [ ] Include pinned runtime version in snippets

### v1.0 — Polish & Launch
- [ ] FPS counter via `r.enableFPSCounter(cb)`, toggleable
- [ ] Keyboard shortcuts: Space=play/pause, R=reset, Escape=clear
- [ ] Responsive layout with collapsing sidebar
- [ ] Error states: invalid file, load error, empty file
- [ ] Loading skeleton during Rive init
- [ ] "Open in Rive Editor" deep link
- [ ] Display runtime version prominently
- [ ] Clear file / load new file button

---

## Technical Rules

1. **Never assume file contents** — derive UI from runtime returns
2. **Always call `r.cleanup()`** before unmount or new file load
3. **Use `buffer` (ArrayBuffer)** for loading, not `src` URL
4. **Pin @rive-app/canvas** to exact version (2.35.3)
5. **All processing is client-side** — no backend, no uploads
6. **Strict TypeScript** — no `any` on Rive API interactions
7. **Handle `onLoadError`** — show clear error state

---

## UI Layout

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Header: Rive Preview branding                                          │
├──────────────┬───────────────────────────────────────┬──────────────────┤
│              │                                       │                  │
│  Left Panel  │         Canvas Preview Area           │   Right Panel    │
│   (320px)    │       (fills remaining width)         │    (300px)       │
│              │                                       │                  │
│  - Dropzone  │                                       │  - Event Log     │
│  - Artboard  │                                       │  - Code Snippets │
│  - Anims     │                                       │  - Debug Tree    │
│  - SM Inputs │                                       │  - FPS Counter   │
│  - Text Runs │                                       │                  │
│              ├───────────────────────────────────────┤                  │
│              │  Appearance Controls (Fit/Align/BG)   │                  │
├──────────────┴───────────────────────────────────────┴──────────────────┤
│  Footer: Runtime version • GitHub • Report Issue                        │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## File Structure

```
rive-preview/
├── PLANNING.md
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── components.json          # shadcn config
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/             # shadcn components
│   │   ├── file-dropzone.tsx
│   │   ├── rive-canvas.tsx
│   │   ├── rive-preview.tsx
│   │   └── footer.tsx
│   ├── hooks/
│   │   └── use-rive-file.ts
│   ├── lib/
│   │   └── utils.ts
│   └── types/
│       └── rive.ts
└── .gitignore
```

---

## Dependencies

### Production
- `next`: ^15.x (latest)
- `react`: ^19.x (latest)
- `react-dom`: ^19.x (latest)
- `@rive-app/canvas`: 2.35.3 (PINNED)
- `class-variance-authority`: ^0.7.0
- `clsx`: ^2.1.0
- `tailwind-merge`: ^2.2.0
- `lucide-react`: ^0.400.0

### Development
- `typescript`: ^5.x
- `@types/node`: ^20.x
- `@types/react`: ^19.x
- `@types/react-dom`: ^19.x
- `tailwindcss`: ^4.x
- `postcss`: ^8.x

---

## Notes & Decisions

- **Why ArrayBuffer over URL?** Direct file loading without server round-trip
- **Why pinned version?** Developers need to know exact runtime for debugging
- **Why no backend?** Simplicity, privacy, Vercel edge deployment
- **Canvas sizing:** Use ResizeObserver, not window resize events

---

## Session Log

### Session 1 — Initial Setup
- Created PLANNING.md
- Scaffolded v0.1 foundation
- Implemented: dropzone, canvas, footer, main layout
