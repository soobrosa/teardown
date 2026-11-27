# Gap-filling research plan (v2, 26 November 2026)

## Why round 1 did not fill the gaps

Round 1 (11 sub-agents) took its gap list from COVERAGE.md, which was written from the index's own categories. Agents searched news for "hack / root / firmware / reverse engineering" inside those categories. Everything the editor found afterwards slipped through one of four holes:

| Miss | Hole |
| --- | --- |
| Akai (6 rows, 3 without code), Behringer (1 row) | Coverage was checked per subcategory, never per **brand** |
| Hisense / VIDAA (0 rows) | No list of **platforms** (TV OSes) to check against |
| SampQOL OS | Lives on the author's **own site** and calls itself a "mod"; never matched the query words |
| CleanYourTV (~59k stars, Oct–Nov 2026) | Search followed **press**, not **GitHub momentum** |

The rule for round 2: gaps are measured against lists that come from outside the index, every search is logged, and the method is tested on the items it missed before.

## Step 1. Build the denominator (outside lists, not our categories)

`scripts/coverage.mjs` (new) counts rows and repos per entry on these lists, using an alias table (`coverage/aliases.json`, e.g. `akai|mpc|inmusic`):

1. **Brands by market share**, per category: top 10–25 each (TV makers, car makers sold in EU/US/CN, phone and wearable makers, robot vacuum, appliance, e-bike drive systems, printer and 3D printer, network gear, medical device makers, music gear makers).
2. **Platforms / OSes / chips**: Tizen, webOS, VIDAA, Google TV, Roku OS, Fire OS, Titan OS; MPC OS, Elektron OS; AAOS, Tesla, MIB/CARIAD; Tuya, ESP32, MediaTek, Rockchip, Allwinner, Novatek, Realtek, Nordic.
3. **Community catalogues** used as checklists: awesome-lists (hardware hacking, custom firmware, right to repair, music gear firmware index, car hacking, TV homebrew), webosbrew, OpenWrt, Valetudo supported list, Home Assistant integrations with "local" IoT class, Tasmota/OpenBeken device lists, comma.ai car ports.
4. **Hacker News** (done 27 Nov 2026): `research/hn/HN-SWEEP.md` and the raw rows are the first outside list; 668 stories the index lacks, grouped by category and brand.
5. **GitHub momentum**: repos created or starred most in the last 90 days under topics `reverse-engineering, custom-firmware, firmware, jailbreak, homebrew, android-tv, smart-tv, debloat, can-bus, right-to-repair, sysex, midi-controller, vacuum, printer, ebike`.

First measurement (26 Nov, rough word match) already shows zero rows for: Vizio, Panasonic, Fire TV; Steam Deck, retro handhelds, Analogue (Xbox 1); Ford, BMW, Renault, Rivian; Samsung Galaxy, OnePlus; Shelly, IKEA, Hue, Sonos; Whirlpool; Canon, Epson, Brother (printer ink DRM); Lenovo, Ubiquiti; Synthstrom Deluge, Line 6, Boss, Squarp, Modal.

Output: `COVERAGE.md` is regenerated from this matrix instead of written by hand. A cell is a gap when its weight is high and it has 0–2 rows, or no row newer than 12 months.

## Step 2. Fixed search protocol per cell

Each cell (brand or platform) gets the same query set, across five source types. Every query and its hit count go into `coverage/log/<cell>.md`, so a miss can be traced.

**Query templates** (with the device and brand name):
`custom firmware`, `mod`, `QOL`, `free … mod`, `root`, `jailbreak`, `homebrew`, `sideload`, `debloat`, `teardown`, `reverse engineered`, `sysex` or `protocol` or `API`, `editor`, `open source firmware`, `local control`, `privacy / ACR / telemetry`, `lawsuit / FTC / attorney general`, `right to repair / parts pairing`, `discontinued / shutdown / end of support`.

**Sources** (all five, every cell):
1. GitHub: repo search, topic pages, code search for the device's USB/BLE IDs or SysEx manufacturer ID, and the momentum list.
2. Forums: the brand's main community (XDA, mpc-forums, Elektronauts, gearspace, Tesla Motors Club, Home Assistant community, Reddit subs, endless-sphere, Printer forums).
3. Press: Hackaday, 404 Media, The Verge, Ars, heise/golem, Synthtopia/CDM/gearnews/Synth Anatomy, Electrek, The Record.
4. Authors' own sites: queries without "github", plus "<device> mod download".
5. Legal and regulatory: FTC, state AGs, EU (DMA, Data Act), court filings, CVE / VulnCheck advisories.

**Done** for a cell means all templates were run on all five sources, or the last three queries returned nothing new (saturation). "Nothing found" is recorded with the log, not assumed.

## Step 3. Prove the method before scaling it (recall test)

1. **Regression set, run blind:** Akai MPC mods, Behringer (OpenX32, Pro-800 SysEx), SampQOL OS, Hisense VIDAA (spyware analysis, alvidaa), CleanYourTV. Remove them from the agent's view, run Step 2 on the cells "Akai", "Behringer", "Hisense", "Android TV". Pass: the protocol finds at least 5 of the 6 without hints.
2. **Editor holdout:** the editor gives 10–20 items he knows (like his FM-1 knowledge), sealed. After the run, count how many were found. Target 80%. Misses go back into the templates.
3. Only then scale to all cells.

**Result (27 Nov 2026):** 6 of 8 (75%). Misses were GitHub-only repos; GitHub search (`gh search repos`, `gh search code`) is a required source, not optional. Editor holdout still to do.

## Step 4. Execution

- **Order:** cells sorted by weight × gap (0-row brands with big market share first). First wave ~40 cells: the zero list above plus Samsung TVs/phones, Sony, Xbox, Ford/BMW/VW, printers, Sonos, Synthstrom, Novation, Line 6.
- **Agents:** one sub-agent per 3–5 related cells (e.g. "printers: HP, Canon, Epson, Brother"), same brief as `backfill/BRIEF.md` plus this protocol and the log requirement. Rows, notes and profile updates as before; `merge.js` merges.
- **Verification** unchanged: `check-repos.mjs`, `repo-evidence.mjs` for the AI tag, `repo-health.mjs`, `test-page.mjs` (includes the dead-link crawl).
- **Safety rules** unchanged: theft, emissions, activation locks, paid-feature unlocks, extracted keys and dumps appear as news only; medical without settings; PS5 news-level only.

## Step 5. Keep it from decaying (weekly run)

- The weekly skill runs `scripts/coverage.mjs` first and picks two cells with the worst gap score for its deep dives, instead of rotating a fixed list.
- The momentum sweep (Step 1.4) runs every week; any repo with >1,000 new stars in 30 days that is not in `data.js` becomes an open lead.
- The query log makes "why did we miss X" answerable: either X was not in a cell, or a template or source was missing.

## Constraints

- In this build sandbox the GitHub API, GitLab, Codeberg and some forums are blocked; GitHub momentum and code search (Step 1.4, Step 2 source 1) only work in the GitHub Action or through the web search tool. Run the first wave in the Action, or accept that those two sources are weaker here.
- Brand market-share lists need sources; each list in `coverage/brands/*.json` carries its source and date.

## Cost and size (estimate)

~150 cells × ~20 templates × 5 sources is too much to run in full. In practice: run 8–12 queries per cell, stop at saturation, and go deep only on cells with hits. First wave of 40 cells ≈ 10–12 sub-agents, about the size of round 1. Then 2 cells per weekly run.
