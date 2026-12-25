# Changelog

## 2026-12-09 — branch `site-update` (not live yet)

### Speed: smaller logos and hero photo
- Added AVIF copies of the home-page hero photos and the three logos in `src/assets/optimized/`.
- Browsers that support AVIF (almost all current ones) get the small file; older browsers still get the original.
- Size per load: crest 918 KB → 55 KB, header logo 207 KB → 14 KB, footer/watermark logo 269 KB → 36 KB,
  desktop hero 402 KB → 115 KB, mobile hero 339 KB → 82 KB.
- Measured before (live site, desktop, built-in browser): ~3.1 MB downloaded, largest image visible at ~4.0 s.

### Speed: smaller portfolio photos
- Added AVIF copies of all 12 portfolio photos in use (Invest Fest, Nature, Democracy Got Soul).
- New shared `Photo` component (`src/components/site/photo.tsx`) picks the small copy automatically,
  used by the Work galleries, full-screen viewer, home photo strip, service tiles, category covers and About.
- Biggest wins: The Golden Hour 1,781 KB → 116 KB, The Sun's Signature 997 KB → 54 KB,
  Fourva Tech 340 KB → 118 KB. All portfolio photos together: about 6.7 MB → 2.4 MB.
- To add a new photo's small copy: save it as `src/assets/optimized/<same file name>.avif` (even width and height).

### Fixes found while testing (2026-12-25)
- The Golden Hour and Next Level Motivation small copies had an odd pixel size that Chrome cannot decode,
  so they showed blank. Re-made them trimmed by one pixel row/column, and added a test
  (`src/lib/optimized-images.test.ts`) that fails if an odd-sized AVIF is added again.
- The About page text dropped below the photo on desktop. Fixed in the shared `Photo` component.
- Measured on local builds, home page first load: desktop images 1,796 KB → about 212 KB,
  phone images 1,725 KB → about 180 KB; everything together about 2.6 MB → 1.0 MB.
- Checked 9 pages at phone, tablet and desktop widths against the old version: same layout (within 1 pixel).

### Undo
- Every change is on the `site-update` branch; `main` is untouched at commit `0f63701`.

### Next
- Build and check on a Lovable preview, then measure "after".
- Sign in to GitHub to push the branch.
