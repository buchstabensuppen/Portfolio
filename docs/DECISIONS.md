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
