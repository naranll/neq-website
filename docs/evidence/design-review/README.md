# Design review evidence

Captured on 2026-12-18 in headless Chrome on Windows against the existing local Wrangler server at `http://127.0.0.1:8787/`.

## Screenshots

| View | Desktop 1440 × 900 | Phone 390 × 844 |
| --- | --- | --- |
| Homepage | [Desktop](homepage-desktop.png) | [Phone](homepage-phone.png) |
| K-730M overview | [Desktop](k-730m-desktop.png) | [Phone](k-730m-phone.png) |
| K-730M cabin | [Desktop](k-730m-cabin-desktop.png) | [Phone](k-730m-cabin-phone.png) |

## Browser checks

- Homepage carousel controls, arrow-key selection, active progress segments and reduced-motion behavior passed.
- The four category links were present. Tractor selection displayed one matching model and an active category. The sprayer category displayed the empty state. Browser Back restored the tractor category selection.
- K-730M cabin gallery updated the selected image, description and button state with keyboard and touch input. The desktop arrow-key interaction moved focus to the selected button. Scrolling updated the persistent section navigator.
- PRIMA detail, K-730M direct reload, desktop navigation, mobile menu disclosure and contact page passed. The phone anchor used `tel:+97688106336`. Messenger led to the contact page with the pending-address message.
- No horizontal overflow at the tested widths or application JavaScript exceptions. Final `npm run typecheck` and `npm run build` passed.

## Mobile performance check

One run per version in Chrome DevTools Protocol at 390 × 844 CSS pixels, device scale factor 1, browser cache disabled, 4× CPU slowdown, emulated 150 ms latency, 1.6 Mbit/s download and 0.75 Mbit/s upload. Each run reloaded the homepage and observed resources and layout shifts through 2.5 seconds after the load event. Both versions used the same layout and server, with the second using the responsive hero and compressed category/card photos.

| Metric | Before photo sizing | After photo sizing |
| --- | ---: | ---: |
| Total transfer | 1,009,921 bytes | 347,579 bytes |
| Image transfer | 987,427 bytes | 325,001 bytes |
| Largest Contentful Paint | 3,820 ms | 2,184 ms |
| Load event end | 6,018 ms | 2,696 ms |
| Cumulative Layout Shift | 0 | 0 |

The measured reduction in total transfer was approximately 66%. The results describe the two local throttled trials.
