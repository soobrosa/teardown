# Thin subcategory research plan (3 December 2026)

## Problem

The index has 94 subcategories across 16 categories. **53 have fewer than 3 listings** (15 with 0 — never rendered, 19 with 1, 19 with 2); only 41 have 3 or more. Two whole categories are nearly empty: E-bikes (3 rows), Farm & Commercial (3 rows). Thin links dilute the directory: a category page whose "Categories" list is mostly `(1)` entries reads as abandoned, and the landing teasers can only surface brands where the rows exist.

This plan decides, per thin subcategory, one of five verdicts — **GROW, MERGE, RENAME, KEEP, RETIRE** — using the same outside-denominator method as `RESEARCH-PLAN.md` (v2). It never relaxes the inclusion rule: a sub is filled by qualifying repos, not by lowering the bar.

## Step 0. Build the inventory (script, not by hand)

`scripts/thin-subs.mjs` (new, jsdom-free) reads `data.js` and emits `research/thin-subs.json`: per subcategory — category, row count, repo count, distinct brands touched, newest row date, sub type, and whether the same sub name exists in another category (e.g. two unrelated "Owner hacks"). Regenerate on every run; this file is the queue.

Current inventory (3 Dec 2026) to seed it:

| Type | Subs | Notes |
| --- | --- | --- |
| 0 rows (15) | PlayStation 5, Vizio/Sony & others, Beds & fitness, Kitchen & fridges, Laws & policy, Research (bikes), Classics, Sleep & breathing, Regulators & law, Leisure & arcade, Public infrastructure, Glitching & side channels, Chips & silicon, Right-to-repair policy, HP | PS5 is deliberate (editorial exclusion); several are news-only by definition (see Step 1) |
| 1 row (19) | Owner hacks (cars), Telematics & security, Roland, The wave, Korg*, Teenage Engineering, Samsung, Roku, Fire TV & boxes, Garden & outdoor, Shutdowns, Owner hacks (bikes), NAS & storage, iPhone & iOS, Fire & other tablets, Canon & Epson, Shops & payments, USB & cloud APIs, Pedals & amps | *Korg has 2; minor count drift acceptable in this table |
| 2 rows (19) | Xbox, Valve, PlayStation classics, Ableton Move, Toys & kids, Air & climate, Motor & battery buses, Laptops & firmware, Open firmware, GPUs & drivers, Peripherals, Phones, Smart glasses & XR, Hearing, Kobo, reMarkable, Brother, Tractors & farm, Radio & BLE | |

## Step 1. Classify every thin sub (one table, five types)

Each thin sub gets exactly one type; the type sets the default verdict, the sub's own name decides little.

| Type | Examples | Default verdict | Rationale |
| --- | --- | --- | --- |
| **Brand sub** | Roland, Samsung, Roku, Kobo, Brother, HP, iPhone & iOS | GROW if denominator ≥3, else MERGE into the category's generic bucket | Brand subs are the landing's currency; a brand sub with 1 row while the brand has a scene is a research miss, not a data shape |
| **Device-type sub** | Beds & fitness, Kitchen & fridges, NAS & storage, Smart glasses & XR | GROW if the device class is big and unowned elsewhere; else MERGE | Follows market-share lists from RESEARCH-PLAN Step 1 |
| **Theme / policy sub** | Laws & policy, Regulators & law, Right-to-repair policy, Data access fights, Shutdowns, Research | RETIRE or KEEP-with-expectation | The inclusion rule (maintained repo an owner can apply) starves news-only themes by design. Verdict: RETIRE the sub and let fight-tagged rows live under the nearest device sub; KEEP only if the editor wants the signpost |
| **Lifecycle sub** | Classics, The wave, PlayStation classics, Shutdowns | MERGE or RENAME | Time-boxed buckets (e.g. "The wave" = autumn 2026 firmware wave) rot when the wave passes; prefer device-type naming |
| **Structural artifact** | Owner hacks (cars vs bikes), Peripherals, Other-style catch-alls | MERGE across or RENAME | Duplicate names and vague catch-alls split small row counts for no navigational gain |

## Step 2. Denominator per GROW candidate (reuse RESEARCH-PLAN machinery)

For every brand/device-type sub with <3 rows, measure the outside world before promising growth:

1. **Denominator lists** from `RESEARCH-PLAN.md` Step 1 (market-share brands, platform lists, awesome-lists, HN sweep `research/hn/HN-SWEEP.md`, GitHub momentum topics) — count entries belonging to this sub's scope.
2. **Momentum check**: repos created/starred in the last 90 days under the sub's scope; a sub with 1 row and 0 recent momentum is a KEEP (scene died), not a GROW.
3. **Query set**: the fixed templates from RESEARCH-PLAN Step 2, run on the five source types, logged per cell in `coverage/log/<sub>.md`. Saturation rule unchanged.

Verdict rule: denominator ≥3 qualifying repos → **GROW** (cell joins the weekly research queue); 1–2 → **KEEP** (brand just started or scene is small); 0 after saturation → **MERGE/RETIRE**.

## Step 3. Prove the method before scaling (recall test)

1. Run Steps 2 on three cells with *known* outcomes and check the protocol predicts them: Akai (should find ≥5 rows' worth), Hisense/VIDAA (2+), Behringer (1 row but known OpenX32 scene). If the protocol can't see known scenes, fix it before trusting its zeros.
2. **Editor holdout**: 5–10 thin subs the editor knows are genuinely empty (e.g. "Glitching & side channels"); after the run, the protocol must confirm 80% of them.

## Step 4. Decide, with link-integrity constraints

Output: one row per thin sub in `research/thin-subs.json` → verdict + target. Constraints that shape MERGE/RENAME:

- Subcategory names build ids (`sub-<cat>-<slug>`), deep links (`#cat/sub`), `data-s` attributes, home teasers and `all.html` headings. A rename changes all of them; the prerender rebuild and full test suite must run after any data.js restructure.
- No server-side redirects exist (static site): renamed subs must keep the old slug working for one release or be announced in the weekly column.
- Merging subs = editing rows' `s` field in `data.js` (the weekly refresh's file); `check-repos.mjs`, `prerender.mjs`, `test-page.mjs`, `npm test` after.
- Never merge two subs whose union would exceed ~12 rows without splitting the survivor again (category pages get long).

## Step 5. Execute and measure

1. **MERGE/RENAME/RETIRE**: one PR, data.js-only, editor approves the table first. Prerender + tests in CI.
2. **GROW**: thin brand subs enter the weekly refresh queue first (they are the highest row-yield per search hour — the scene exists, we just lack rows). Two deep-dives a week as today; log against `coverage/log/<sub>.md`.
3. **Re-measure after 4 weekly runs**: rerun the census. Success = no rendered subcategory link with <3 rows except brand subs added less than 8 weeks ago, and no category with ≤5 total rows left (E-bikes and Farm & Commercial resolved by growth or merge).
4. **Anti-goal**: row inflation. If filling a sub requires rows that fail the inclusion rule, the sub retires instead.

## Order of work (smallest risk first)

1. Step 0 script + JSON (mechanical, no editorial risk).
2. Step 1 classification (editor reviews the type table — 15 minutes).
3. Step 2 on the ~12 brand/device-type subs that plausibly have scenes (Roland, Samsung, Kobo, Brother, HP, Korg, Teenage Engineering, iPhone & iOS, NAS & storage, Air & climate, Beds & fitness, Smart glasses & XR).
4. Step 3 recall test.
5. Step 4 table → editor sign-off → execution.

## Result (3 December 2026)

Steps 0–2 executed; verdicts in `research/thin-subs-verdicts.json`, merged into `research/thin-subs.json` by `scripts/thin-subs.mjs`.

**Recall test (Step 3):** with single-brand queries the protocol finds the known scenes — Akai (dozens of active MPC/Force plugin and firmware repos), Hisense/VIDAA (`carteakey/alvidaa` ★117) — but **missed Behringer's OpenX32 even with relaxed queries**, matching the earlier round's lesson: GitHub repo search alone is not a source, the full five-source protocol (topics, code search, awesome-lists) is required before any zero is trusted.

**Protocol lesson added:** `gh search repos` ANDs all terms; "behringer x32 open" returned nothing while the scene exists. Query = brand name alone or brand + one qualifier.

**Verdicts:** 53 thin subs → **11 GROW, 7 RETIRE, 1 MERGE, 34 KEEP**.

- GROW (verified scenes, enter the weekly research queue first): Roland, Korg, Teenage Engineering, Samsung TVs, Beds & fitness (Eight Sleep / BedJet), NAS & storage (Xpenology), iPhone & iOS, Smart glasses & XR (Brilliant Labs Halo), Kobo, reMarkable, Brother.
- RETIRE (7, of which 5 have zero rows): The wave, Vizio/Sony & others, Classics, Research (bikes), Laws & policy, Regulators & law, Right-to-repair policy — all policy/lifecycle buckets the repo-only inclusion rule starves by construction.
- MERGE (1): cars/Telematics & security → CAN bus & diagnostics.
- KEEP (34): signposts worth keeping; 12 carry queue candidates (Xbox, Valve, Roku, Fire TV, robot mowers, OSCAR/CPAP, John Deere, Fire tablets, Ableton Move, Galaxy bootloader, arcade, AC local control).

**Awaiting editor sign-off:** the data surgery is small — 4 rows move, 8 subs leave `data.js`. GROW cells join the weekly queue via the standing instructions in `journal.md`.

## Result (3 December 2026)

Steps 0-2 executed; verdicts in `research/thin-subs-verdicts.json`, merged into `research/thin-subs.json` by `scripts/thin-subs.mjs`.

**Recall test (Step 3):** with single-brand queries the protocol finds the known scenes - Akai (dozens of active MPC/Force plugin and firmware repos), Hisense/VIDAA (`carteakey/alvidaa` star 117) - but **missed the Behringer OpenX32 scene even with relaxed queries**, matching the earlier round's lesson: GitHub repo search alone is not a source; the full five-source protocol (topics, code search, awesome-lists) is required before any zero is trusted.

**Protocol lesson added:** `gh search repos` ANDs all terms; "behringer x32 open" returned nothing while the scene exists. Query = brand name alone or brand + one qualifier.

**Verdicts:** 53 thin subs -> **11 GROW, 7 RETIRE, 1 MERGE, 34 KEEP**.

- GROW (verified scenes, enter the weekly research queue first): Roland, Korg, Teenage Engineering, Samsung TVs, Beds & fitness (Eight Sleep / BedJet), NAS & storage (Xpenology), iPhone & iOS, Smart glasses & XR (Brilliant Labs Halo), Kobo, reMarkable, Brother.
- RETIRE (7, of which 5 have zero rows): The wave, Vizio/Sony & others, Classics, Research (bikes), Laws & policy, Regulators & law, Right-to-repair policy - all policy/lifecycle buckets the repo-only inclusion rule starves by construction.
- MERGE (1): cars/Telematics & security -> CAN bus & diagnostics.
- KEEP (34): signposts worth keeping; 12 carry queue candidates (Xbox, Valve, Roku, Fire TV, robot mowers, OSCAR/CPAP, John Deere, Fire tablets, Ableton Move, Galaxy bootloader, arcade, AC local control).

**Awaiting editor sign-off:** the data surgery is small - 4 rows move, 8 subs leave `data.js`. GROW cells join the weekly queue via the standing instructions in `journal.md`.
