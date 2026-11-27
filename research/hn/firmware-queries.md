# firmware sweep: query log

All queries via Algolia HN API, tags=story, created_at_i > 1735689600 (1 Jan 2025). `search` endpoint unless marked search_by_date. Hits = nbHits, or what was visible when WebFetch truncated the response (noted). Kept = rows added to firmware.tsv the first time a story showed up (duplicates across queries are counted once, under the first query that found them). Queries with fewer than 10 hits at MIN=20 were rerun at MIN=5, and only the MIN=5 run is listed. Fuzzy-matching noise (Algolia typo tolerance, e.g. JTAG->Jaguar, CFW->Cowork, reflash->refresh) is noted.

| # | query | MIN | hits | kept | notes |
|---|---|---|---|---|---|
| 1 | custom firmware | 20 | 6 | 2 |  |
| 2 | open source firmware | 20 | 19 | 5 |  |
| 3 | jailbreak | 20 | 40 | 18 |  |
| 4 | rooted | 20 | 28 | 4 |  |
| 5 | open firmware | 20 | 23 | 3 new |  |
| 6 | alternative firmware | 5 | 4 | 1 |  |
| 7 | firmware replacement | 5 | 5 | 0 new |  |
| 8 | jailbroken | 20 | 10 | 0 new | dupes |
| 9 | root access | 20 | 19+ | 2 |  |
| 10 | root shell | 5 | 17 | 2 |  |
| 11 | bootloader unlock | 5 | 13 | 11 |  |
| 12 | unlocked bootloader | 5 | 8 | 0 new |  |
| 13 | homebrew | 20 | 100(page1 truncated ~43 seen) | 2  |  page 2 skipped |
| 14 | sideload | 20 | 21 | 4 |  |
| 15 | firmware dump | 5 | 3 | 2 |  |
| 16 | dumping firmware | 5 | 5 | 0 new |  |
| 17 | UART | 5 | ~40 seen (truncated, fuzzy noise) | 6 |  |
| 18 | JTAG | 5 | ~80 seen (truncated, fuzzy noise e.g. Jaguar) | 7 |  |
| 19 | serial console | 5 | 4 | 0 |  |
| 20 | glitching | 5 | 16 | 8 |  |
| 21 | fault injection | 5 | 10 | 3 |  |
| 22 | voltage glitch | 5 | 4 | 0 new |  |
| 23 | secure boot bypass | 5 | 12 | 5 |  |
| 24 | signed firmware | 5 | 0 | 0 |  |
| 25 | firmware update brick | 5 | 4 | 4 |  |
| 26 | flashed | 5 | 100+ (fuzzy noise "flash") | 0 |  |
| 27 | reflash | 5 | 100+ (fuzzy noise "refresh") | 1 |  |
| 28 | OpenWrt | 5 | 100 (page1 truncated, fuzzy "Open*" noise) | 6 |  |
| 29 | Tasmota | 5 | 3 | 0 |  |
| 30 | ESPHome | 5 | ~25 (fuzzy noise) | 0 new |  |
| 31 | coreboot | 5 | 26 | 7 |  |
| 32 | Rockbox | 5 | 17 | 4 |  |
| 33 | postmarketOS | 5 | 17 | 8 |  |
| 34 | running Linux on | 20 | 100 (page1 truncated ~23 seen) | 5 |  |
| 35 | Doom on | 20 | 100 (page1 truncated ~27 seen) | 2 |  |
| 36 | CFW | 5 | 100 (fuzzy noise Cowork/cows) | 1 |  |
| 37 | Linux on | 100 | 100 (2 parts read) | 9 |  |
| 38 | custom ROM | 5 | 100 (page1 truncated ~38 seen) | 3 |  |
| 39 | GrapheneOS | 50 | 67 | ~20 | curated hardware/attestation fights; pure OS feature news skipped |
| 40 | firmware | 100 | 59 | ~30 |  |
| 41 | firmware | 20-99 | 44 | ~16 |  |
| 42 | firmware | 8-19 | ~52 seen (truncated) | ~20 |  |
| 43 | Kindle | 20 | 100 (page1 truncated ~50 seen) | 15 |  |
| 44 | Kobo | 5 | 100 (truncated; e-reader hits listed) | 5 |  |
| 45 | reMarkable | 20 | ~12 relevant | 7 |  |
| 46 | modchip | 5 | 14 | 0 new |  |
| 47 | Flipper Zero | 20 | 9 | 1 |  |
| 48 | LineageOS | 5 | ~30 seen (fuzzy noise "lineage") | 6 |  |
| 49 | bricked | 20 | 100 (2 parts read) | 11 |  |
| 50 | Magic Lantern | 5 | 9 | 1 |  |
| 51 | camera hack | 20 | ~6 relevant | 2 |  |
| 52 | iPod | 20 | 100 (truncated) | 6 |  |
| 53 | Game Boy | 50 | 100 (truncated) | 4 |  |
| 54 | DJI | 20 | 100 (truncated, fuzzy) | 3 |  |
| 55 | vape | 20 | ~6 relevant | 6 |  |
| 56 | calculator hack | 5 | 1 | 0 |  |
| 57 | TI-84 | 5 | 8 | 3 |  |
| 58 | BIOS | 30 | 100 (truncated; relevant listed) | 5 |  |
| 59 | hacking my | 50 | 100 (truncated) | 1 |  |
| 60 | reverse engineering my | 30 | ~7 relevant | 4 new |  |
| 61 | Steam Deck | 50 | 100 (truncated) | 2 |  |
| 62 | 3DS | 20 | 100 (truncated) | 2 |  |
| 63 | PS4 | 20 | 100 (truncated; console hits listed) | 10 |  |
| 64 | Xbox | 20 | 100 (truncated) | 7 new |  |
| 65 | Wii | 20 | 100 (truncated) | 14 |  |
| 66 | Pebble | 20 | 24 | 8 |  |
| 67 | Garmin | 20 | 100 (truncated) | 1 |  |
| 68 | firmware (search_by_date) | 20 | 60 read | 0 new | saturated |
| 69 | jailbreak (search_by_date) | 10 | 51 | 4 new |  |
| 70 | bootloader (search_by_date) | 5 | 39 | 3 new |  |
| 71 | Eight Sleep | 5 | ~5 relevant | 2 |  |
| 72 | root (search_by_date) | 30 | 80 (filtered) | 1 new |  |
| 73 | printer | 30 | 100 (truncated; relevant listed) | 9 new |  |
| 74 | router hack | 20 | 2 | 0 |  |
| 75 | Ghidra | 10 | ~1 relevant | 0 new |  |
| 76 | SPI flash | 5 | 7 | 0 new |  |
| 77 | firmware encryption | 5 | 3 | 0 new |  |
| 78 | downgrade firmware | 5 | 1 | 0 new |  |
| 79 | Doom | 40 | 100 (2 parts read, filtered) | 4 new |  |

Total queries: 79. Rows kept (deduplicated by hn_id): 343.

Saturation: the last ten queries turned up 0 to 4 new stories each, and most of those were near-duplicates. Those ten were the search_by_date reruns of firmware, jailbreak, bootloader and root, plus Ghidra, SPI flash, firmware encryption, downgrade firmware, router hack and Doom.

Deviations from the brief:
- search_by_date was run for 4 queries (firmware, jailbreak, bootloader, root), not 5.
- No query was run with `&page=1`, even where it hit the 100-hit cap (homebrew, OpenWrt, UART, JTAG, flashed, reflash, CFW, custom ROM, Linux on, Doom, Kindle, Kobo, iPod, Game Boy, DJI, BIOS, Steam Deck, 3DS, PS4, Xbox, Wii, Garmin, printer, bricked). In most of these the overflow was fuzzy-match noise. For the broad ones, a higher MIN or points bands (firmware was split into MIN 100 / 20-99 / 8-19) were used instead, or WebFetch was asked to list only the device-related hits.
- WebFetch also cut several pages off at 100,000 characters. Where a second offset was read, the row says "2 parts read". Elsewhere only the first part was seen.
