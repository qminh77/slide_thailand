# Thailand — Field Notes

An extensible TypeScript web presentation designed as a 16:9 slide deck.

## Current slide

- Slide 01: multilingual editorial gallery with two videos and nine photo moments
- Interactive 11-item viewer with captions, thumbnails, keyboard arrows, and mobile swipe navigation
- Responsive presentation layout for desktop, mobile portrait, mobile landscape, and fullscreen display
- Videos pause when the tab is hidden or reduced motion is enabled
- Keyboard transition preview with `→` or `Space`; fullscreen with `F`
- Motion is automatically reduced when the device requests it

## Adding the remaining slides

Keep shared language and deck controls in `app/page.tsx`, then add each new slide as a focused React component. The transition curtain is already prepared to hand off to slide 02; update the active slide index and render the new component beneath it.

Original private media stays in `images/` and is intentionally excluded from publishing. Add only optimized derivatives to `public/images/`; prefer WebP for photos and compressed MP4 for video to keep presentation playback smooth.

## Local development

```bash
npm run dev
```

Build and verify with:

```bash
npm test
```
