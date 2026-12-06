# KingCosmic creator hub

Gaming-first personal site. Separate from austynstuddard.com.

## Development
Node 22 recommended. Run `npm install`, `npm run dev`, and `npm run build`. Static output is `dist/`.

## Content
Edit `src/content.ts` to confirm the Twitch handle, set the YouTube channel URL, add featured YouTube video IDs and revise game interests. The Twitch player loads only on visitor interaction and passes the actual hostname as the Twitch parent parameter. YouTube embeds are also opt-in. No invented live status, audience counts, or videos.

## Hosting
Render static site: build `npm install && npm run build`, publish `dist`, branch `creator-site`. Existing default branch is left intact. Connect a custom domain only after owner approval and DNS setup.
