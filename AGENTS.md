# Development guidelines
- Browser-first Vite + TypeScript + Preact; keep static hosting free.
- Creator site is for gaming, not a business portfolio.
- Maintain content in src/content.ts; do not fabricate channel data, stream schedules or uploads.
- Maintain responsive layout, accessible keyboard navigation and reduced-motion support.
- No API secrets in client-side code. Twitch is intentionally loaded automatically in the hero where supported; keep other third-party embeds opt-in.
- Use focused commits, review changes through PRs, and update TASKS.md and ROADMAP.md.
- Run npm run build before considering changes verified.
