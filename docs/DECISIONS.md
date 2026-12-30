# Decisions (apply to every case)

## Look
- Black on white, Helvetica-style type, sharp corners, no shadows, no gradients.
- Links are not underlined. Hover = tilt -6 degrees around the bottom-left corner, springy.

## Case page
- Standard elements only. A custom effect belongs to its own case.
- Each item once. No duplicates, also not between header and body, no near-duplicates.
- Every case gets one unique creative element. Ten ideas in writing first, wait for her choice, then build.
- Visual storytelling: look at all assets first, build a narrative, end on a strong picture.

## Spacing
- Two gaps: close = clamp(24px, 3vw, 40px) (text to its own image, small groups), standard = clamp(48px, 6vw, 88px) (everything else).
- End of case, fixed: credits flush, then 48 / 8 / 48 (Previous project, Next project, footer line). Same on mobile.

## Tiles
- Tile image does not change on hover. Only the small cursor card appears, showing its image uncropped.
- Largest grid size has no hover swap.

## Images and film
- Every uploaded image is resized first (1000 px details and pairs, 1600-1920 px full width, about q70 progressive; GIF tiles at most 400 px wide).
- First image of a case loads eagerly, the rest lazily.
- Vimeo films always play with sound (click on play, they pause when scrolled out of view).

## Wording
- When reporting changes to artifacts say "created or updated", never "published".

## Work page footer
- The script sets an inline height of 96px on `.foot` so the page is long enough for the footer to open. Never override it in CSS (an `!important` height of auto broke the Untitled footer on 22.12.2026).

## Credits
- The same title is always one line. Several names under one title are joined with " + " (no commas, no "&"). Applies to every case.

## No helper texts
- No hint, caption or label texts on animations or interactive blocks ("Scroll, click", "All seven", font names, "Tap" etc.). The animation speaks for itself. Never add them to any case.

- Elements are never placed slanted/rotated (always straight); no hover effects on case images/mockups unless explicitly asked (23.12.2026).

## Vimeo films (23.12.2026)
- Block: `["vwide", "<vimeo id>", "<privacy hash or empty>", "<label>", "<ratio e.g. 4 / 3>"]`. The ratio must match the film, otherwise black bars show above/below. Without ratio the old 1:1 box is used.
- Player: no Vimeo interface (`controls=0`, title/byline/portrait/badge off, `pip=0`, `keyboard=0`, `dnt=1`, `loop=1`, `autopause=0`, `api=1`).
- Starts automatically with SOUND once about half of the film is in view, pauses when it scrolls away (Vimeo postMessage API: setVolume 1 + play). A click on the film toggles play/pause. Browsers may block autoplay with sound (e.g. Safari); then one click starts it.
- Same behaviour for all Vimeo blocks (`vmFrame` is the shared helper). Unlisted films need the hash from the embed link.
- Both trees (site/js and the publish tree index.html) must get the same change.

- (removed 23.12.2026, builder `rewords` stays unused) ARTE Re: creative element = scroll-driven "Re:" + act/ply/port/gards/consider (brand colours #fa481c, #eeeef1, #001726; Gotham not available, Helvetica Neue Bold stand-in). Only in this case.

## Screen recordings as own videos (23.12.2026)
citizenM: screen recordings are self-hosted muted mp4 (1600 px wide, crf 23, no audio, poster still), builders `rec` / `recs`. Plays once >=45% in view, pauses when scrolled away, click toggles, loops. Not Vimeo (the Vimeo rule is for films with sound).

## Header height (23.12.2026)
All case pages share one header image height: `--hh` on `main.cs-page` = `min(72vh, 720px)` on desktop, `95vw` on mobile (<= 760px). The first block of every case is cut to this height (object-fit: cover, centered). The citizenM header (lips on black) uses the same height. No case may set its own header height.

## Social posts (29.12.2026)
Every social post mockup on the site uses the 4:5 format for its media (video or image): the post mockups in cases and the post cards in the Datamonster scrollytelling. Icons under a post are always the standard set: heart, comment bubble, paper plane. No other post ratio (1:1, 16:9, 9:16) is used inside a post mockup.

## GitHub (30.12.2026)
- Everything goes to GitHub, after every round: site, content, docs and the publish tree (publish/pub27: index.html + abt.css of the draft artifact; its images are the same files as in site/images).
- Check after every push: `git ls-remote origin main` equals `git rev-parse HEAD`.
- Not pushed on purpose: Jubel.otf (trial licence) until it is licensed.
