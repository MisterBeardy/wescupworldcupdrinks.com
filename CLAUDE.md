@AGENTS.md

## Design system
Uses @misterbeardy/design-system (github.com/MisterBeardy/design-system).
- Installed via: github:MisterBeardy/design-system#v1.7.1
- Pre-deploy: switch to the latest pinned tag (file: breaks cloud builds)
- Accent: hue 95, chroma 0.15 (key "wescup" in app-registry.js), pasted in
  app/globals.css
- Dark mode bridge: an inline script in app/layout.tsx sets data-theme on
  <html> from prefers-color-scheme, before first paint, and follows changes
- Framework bridge: Tailwind 4 `@theme inline` in app/globals.css (bg-bg,
  bg-surface, text-ink, text-muted, border-border, accent/success/warning/danger)
- Type: page text in var(--font-display) (Space Grotesk), numbers and data in
  var(--font-mono) (JetBrains Mono, tabular) via the `.num` class. No other
  faces loaded. Tailwind: --font-sans → var(--font-display); --font-mono stays
  out of @theme.
- Styles imported: styles.css, from app/layout.tsx before globals.css
- Settings/list/stats UI uses Group/Row/GlyphTile/Segmented/Switch/StatStrip.
  Colour goes on the glyph tile, never on the card surface. Data colour never
  collapses into the accent. Team flags are the only per-team colour.
- CI runs `npx --no -- ds-check` (.github/workflows/ci.yml); ds-check.json holds the
  baseline of hard-coded colours, Tailwind palette classes, font sizes and
  radii. Lower it, never raise
  it: after lowering a count, run `npx --no -- ds-check --update` and commit the file.
- Before UI work, read node_modules/@misterbeardy/design-system/readme.md —
  especially "Visual language" — and the .prompt.md beside each component used.
- Never copy tokens; never hardcode a color that exists as a token.

## Dev notes
Uses `@misterbeardy/dev-notes` (github.com/MisterBeardy/dev-notes), a devDependency pinned to `github:MisterBeardy/dev-notes#v0.3.0`. Read `node_modules/@misterbeardy/dev-notes/README.md` (the "Any page: Next.js and others" section) before changing any of this.
- In `npm run dev`, **Alt+N** takes a picture of the window and asks for one line; the note lands as a `.png` and a `.json` in `.devnotes/` (git-ignored). `/notes` in Claude Code (`.claude/commands/notes.md`) works through them; `npm run notes` lists them, `npm run notes:done -- <name> "<what was done>"` marks one handled.
- The widget is mounted by `components/DevNotes.tsx` (rendered in `app/layout.tsx`) with `button: false`: its Note button's corner is where Next's own dev badge sits, so Alt+N is the only way in. Notes are taken by `app/api/dev-notes/route.ts` (`handleNoteRequest`). Types for the package's JavaScript are in `types/dev-notes.d.ts`.
- **The dev server binds loopback only: `"dev": "next dev -H 127.0.0.1"`.** The route passes `allowUnknownRemote: true`, which is safe only because of that flag (a `Request` has no caller address, and Next listens on every address by default). Never drop `-H 127.0.0.1`; open the app at `http://127.0.0.1:3000` or `http://localhost:3000`. A phone on the LAN can no longer reach `npm run dev`.
- **Keep every import of the package a dynamic `import()` INSIDE `if (process.env.NODE_ENV === 'development') { … }`**, never a static import and never after an early return: that is what keeps it out of a production build (`next build` + `next start`). CI runs `npm run check-build` (`dev-notes check-build` over `.next/static` and `.next/server`) after `npm run build` and fails if any of the widget got in. The route also answers 404 in production.
