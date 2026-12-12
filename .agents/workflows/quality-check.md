---
description: Check rules, performance and SEO before marking a phase done
---

1. `npm run build` and `npm run check` must be clean.
2. List files over 200 lines: `find src -type f | xargs wc -l | sort -n | tail -15`. Split any file over 200.
3. Search for hard-coded business data in components (prices, "DT", phone numbers, social URLs). Move them to `src/data/`.
4. Run Lighthouse (mobile) on `/` and one `/produits/...` page with `npm run preview`. All four scores ≥ 95.
5. Check each page has one h1, a unique title and description, canonical, OG image, and the JSON-LD listed in `docs/SEO.md`.
6. Test the order flow on a 360 px wide screen and with keyboard only.
7. Write the results in the `docs/PROGRESS.md` Log.
