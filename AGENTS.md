<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Serve homepage portraits through a picture element with desktop and mobile asset pointers so each layout uses the supplied composition.
- Use constrained, minimum-zero grid columns for chapter and service rows so long service names cannot collide with adjacent copy.
- Store standalone portfolio photos separately from projects and render them through PhotoGallery so real images can appear in category filters without fabricating case studies; the first photo is the category cover.
- Build each gallery figure as a flex column with its caption pinned to the bottom (mt-auto) so captions in a row share one baseline even when photos have different heights.
- Mark photographs with embedded titles in portfolio data so cover and gallery labels render below the uncropped image while the lightbox retains its full caption; this prevents labels colliding with supplied artwork.
- Portfolio watermark is one live overlay component (src/components/site/watermark.tsx) configured in one place and always rendered bottom-right; never bake watermarks into files. Gallery photos open full screen on double-click/double-tap only (photo-gallery.tsx).
- All prices live in src/lib/booking-pricing.ts (serviceCatalog); Services, Retainers, Booking and the contact form read from it so prices never drift.
- Render the single shared Header and Footer only around Outlet in the root route so direct page loads and client navigation cannot diverge.

- Homepage featured photos resolve from the shared portfolio collection; missing named assets are omitted, never replaced with invented photos.
- Public contact and pricing-guide submissions use validated server functions and a private inquiry table; reuse the existing connected Gmail sender for owner and visitor delivery.
- Pricing presentation is independent from serviceCatalog values; the catalog remains the only numerical price source.
