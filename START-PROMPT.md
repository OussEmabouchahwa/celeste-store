# Kifech testa3mel el kit

1. Fta7 el dossier `celeste-store` kemel fi **Antigravity** (File › Open Folder).
2. Antigravity ya9ra `AGENTS.md` wa7dou. El kit fih zeda `.agents/workflows/` (zouz workflows: `/handoff` w `/quality-check`).
3. Kopi el prompt elli louta w 7ottou fil chat mta3 Antigravity (mode Agent / Planning).
4. Ki Antigravity yebda yewsel lel limite mte3ou, 9ollou: **"Run /handoff"**, bech yekteb win wsel fi `docs/PROGRESS.md`.
5. Ba3d, fta7 nafs el dossier fi **Claude Code** w 9ollou: **"Continue from docs/PROGRESS.md"**. Claude Code ya9ra `CLAUDE.md` w ykammel men blasa elli wa9fet fiha Antigravity.
6. Ba3d kol phase, 9ol l agent: **"Run /quality-check"**.

Ma tnassach: el numéro WhatsApp, el liens mta3 Instagram/Facebook/TikTok, el email w el domaine, t7ottehom fi `src/data/site.ts` (wala 3tihom l agent). El site ykhabbi kol lien fergh.

---

## Prompt lel Antigravity (kopi men louta)

```
You are building the online store for Céleste Professional in this folder.

1. Read AGENTS.md completely, then docs/PROJECT.md, docs/ARCHITECTURE.md, docs/DESIGN.md, docs/SEO.md and docs/PROGRESS.md.
2. Open reference/prototype/index.html in the browser and study it: it is the approved design (3D product orbit with an arched photo, leaves and water drops, product grid, photo packs, cart drawer, WhatsApp order form). Rebuild it as a clean multi-page Astro site; do not copy it as one file.
3. Before coding, show me a short implementation plan for Phase 1 and Phase 2 from docs/PROGRESS.md.
4. Then work through docs/PROGRESS.md in order. Respect the hard rules: no file over 200 lines, all business data in src/data/, no invented contact info or claims, performance budget, SEO on every page.
5. After each task: npm run build, npm run check, tick the task, add a line to the Log in docs/PROGRESS.md, commit.
6. If you are about to hit your usage limit, run the /handoff workflow first so another agent can continue exactly where you stopped.

Also research current best practice where useful (Astro image optimisation, Product JSON-LD for Google merchant listings, llms.txt) and write any decision in the Log.
```
