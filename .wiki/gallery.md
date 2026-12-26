# Galleries and night mode

- Gallery data lives in `src/data/projects/data.ts`. Each media item has `url` (day) and an optional `darkUrl` (night).
- In dark mode `ThemeImage` shows `darkUrl` when there is one, otherwise the day photo. So every gallery shows the same number of photos day and night. Use `darkUrl` only for a night photo of the same subject that is still true.
- Each item has `alt` in `en` and `es`; write one for every new photo.
- Galleries sort by `date`, newest first. Exterior has the newest date so that the pool comes first.
- Night photos live in `public/assets/images_night/<Gallery>/`. A night photo with no day partner is its own item and shows in both themes (kitchen counter, en-suite sink, lit arbour).

## What the photos must show (since December 2026)
The gallery matches the Airbnb listing. Do not bring back older photos that contradict this:
- Private heated pool beside the pergola; black barbecue (was grey concrete); grey weathered pergola (was orange).
- Living room with two white sofas and a black coffee table; rectangular dining table and white chair covers (was red-seat chairs, round table, brown leather sofas).
- Bedroom 1 king, Bedroom 2 two single beds (low desk), Bedroom 3 queen (tall shelf beside the desk). Folders match these numbers. Until December 2026 the galleries for 2 and 3 were the other way round. The multicolour rug in Bedroom 3 is gone.
- The stone path on the front lawn is real.
- The house has no smoke or carbon monoxide alarms: never list them.

Removed photos are in git history before branch `anibal/pool-photos-2026-12`.

Front page: `frontpage/facade_pool.webp` by day, `facade_dusk.webp` by night. Both are the edited Airbnb versions. The interior and garden in `facade_pool` are an approved edit. `facade_dusk` still shows the old dining chairs, small, through the window. `og_facade_pool.jpg` (1200x630) is the share image for the whole site.

Photos still needed: pool, terrace, living room, dining room and Bedroom 2 at night; the real facade with the doors open; the dusk facade with the current chairs; guest toilet with the lid closed; garden chair with cushions. The floor plan (`/planos`) has no pool.

## Image quality (2026-11-01 audit)
- 50 gallery photos were rebuilt from the iPhone originals in Photos: same crop as before (found by feature matching), 2560 px long edge, WebP q86, true iPhone color. The earlier files were small 810-1920 px copies, many brightened/warmed for Airbnb and re-encoded, which left them smeared.
- Originals are found by GPS: every Photos asset within ~300 m of the house (~2,760 photos). Export needs a GUI terminal (SSH cannot drive Photos); `~/Downloads/export-sanvicente-all.command` on the Mac does it, launched with `open`.
- Kept as is, on purpose: `dorm1_closet_towels` (perspective-corrected Airbnb version) and `night_bathroom_IMG_8452/8454` (already decent).
- December 2026 photos: 2336x1752 originals, WebP q86, same size.
