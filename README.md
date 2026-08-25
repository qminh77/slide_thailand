# Thailand — Field Notes

An extensible TypeScript web presentation designed as a 16:9 slide deck.

## Current slides

- Slide 01: multilingual editorial gallery with all 17 photos and 7 videos from the source folder
- Slide 02: multilingual O–U–C–A reflection about cultural habits, empathy, and adapting to Thai traffic
- Slide 03: multilingual O–U–C–A reflection about accents, active listening, and communication in global IT teams
- Slide 04: multilingual O–U–C–A reflection connecting the Zoom game, Triple Bottom Line, the 17 SDGs, and a cross-major UMT port sustainability club
- Slide 05: cinematic multilingual closing chapter summarizing Adapt, Listen, Connect, and Sustain, with a replay journey action
- Interactive 24-item viewer with desktop gallery pages, thumbnails, keyboard arrows, and mobile swipe navigation
- Covered slide handoff: the next slide changes only while the transition curtain fully hides the deck
- Responsive presentation layout for desktop, mobile portrait, mobile landscape, and fullscreen display
- Videos pause when the tab is hidden or reduced motion is enabled
- Keyboard transition preview with `→` or `Space`; fullscreen with `F`
- Motion is automatically reduced when the device requests it

## Extending the deck

Keep shared language and deck controls in `app/page.tsx`, and reuse the existing transition and keyboard-navigation system for future slides.

Original private media stays in `images/` and is intentionally excluded from publishing. Add only optimized derivatives to `public/images/`; prefer WebP for photos and compressed MP4 for video to keep presentation playback smooth.

## Local development

```bash
npm run dev
```

Build and verify with:

```bash
npm test
```

## Deployment

The default `build` script produces the Sites/Cloudflare runtime bundle. Vercel uses the native Next.js adapter through `vercel.json` and `npm run build:vercel`; no output-directory override is required.
