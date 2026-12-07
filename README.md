# KingCosmic creator hub

Gaming-first personal site. Separate from austynstuddard.com.

## Development
Node 22 recommended. Run `npm install`, `npm run dev`, and `npm run build`. Static output is `dist/`.

## Content
Edit `src/content.ts` to confirm the Twitch handle, set the YouTube channel URL, add featured YouTube video IDs and revise game interests. The Twitch player loads at the top of the page with muted autoplay where supported and uses the actual hostname as its parent parameter. Twitch requires a 400×300 minimum player size; narrow screens link directly to Twitch. Player events provide live/offline status, and chat is optional. A configured first YouTube video can be opened from the offline message. Automatic VOD discovery and title/game metadata require a server-side integration. YouTube embeds are also opt-in. No invented live status, audience counts, or videos.

## Hosting
Render static site: build `npm install && npm run build`, publish `dist`, branch `creator-site`. Existing default branch is left intact. Connect a custom domain only after owner approval and DNS setup.
