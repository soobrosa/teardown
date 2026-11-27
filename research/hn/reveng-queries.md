# reveng query log

All queries go to `hn.algolia.com/api/v1/search` (or `search_by_date` where noted), with `tags=story` and `created_at_i>1735689600` (1 Jan 2025). Once WebFetch began truncating at about 100k characters, I added `attributesToHighlight=[]&attributesToRetrieve=...`, and sometimes `restrictSearchableAttributes=title`, to make each hit smaller. Some full lists were too long and WebFetch cut them off. In those cases I either asked the extraction prompt to return only device-related hits or reran the query with a different points band.

"Hits" is nbHits when the response gave it; otherwise it is the number of hits I could see. "Kept" counts the new rows this query added to reveng.tsv. Rows already found by an earlier query are not counted again.

| # | Query | Endpoint / options | MIN (points) | Hits | Kept (new) |
|---|---|---|---|---|---|
| 1 | reverse engineering | search, p0 | >=20 | 100+ (truncated) | 47 |
| 2 | reverse engineering | search, p1 | >=20 | ~50 visible (tail is body-text noise) | 2 |
| 3 | reverse engineering | search, title-agnostic, band 5-19 | 5-19 | 97 | 14 |
| 4 | reverse engineered | search, p0 | >=20 | 100+ (truncated) | 14 |
| 5 | reverse engineered | search, band 5-19 | 5-19 | 91 | 9 |
| 6 | reverse-engineering the | search | >=20 | ~60 visible | 4 |
| 7 | reverse engineer | search, title only | >=10 | 170 | 0 |
| 8 | reverse engineering protocol | search | >=20 | 2 | 0 |
| 9 | Bluetooth protocol reverse | search | >=5 | 0 | 0 |
| 10 | BLE reverse engineering | search | >=5 | 17 | 1 |
| 11 | bluetooth reverse | search | >=5 | 8 | 3 |
| 12 | bluetooth | search | >=20 | 55 | 14 |
| 13 | USB protocol | search | >=5 | ~19 visible | 1 |
| 14 | teardown | search | >=20 | 17 | 13 |
| 15 | teardown | search, band 5-19 | 5-19 | 21 | 11 |
| 16 | tear down | search | >=20 | same as teardown | 0 |
| 17 | decapping | search | >=5 | 12 (all noise) | 0 |
| 18 | die shot | search | >=5 | ~35 visible | 4 |
| 19 | inside the | search, device filter | >=20 | truncated | 3 |
| 20 | Ghidra | search | >=5 | 19 | 1 |
| 21 | firmware | search p0 + offset | >=20 | 103 | 49 |
| 22 | firmware | search p1 | >=20 | 103 | 0 |
| 23 | firmware | search, band 5-19 | 5-19 | 107 | 30 |
| 24 | hacking my | search | >=20 | truncated | 1 |
| 25 | hacked my | search | >=20 | truncated | 5 |
| 26 | hacking the | search | >=20 | truncated | 14 |
| 27 | hacking | search, device filter | >=30 | 407 | 17 |
| 28 | hacking | search, band 5-29 | 5-29 | 965 | 15 |
| 29 | hacked | search, device filter | >=30 | 511 | 9 |
| 30 | hacked | search, band 5-29 | 5-29 | 1249 | 4 |
| 31 | hack | search p0, device filter | >=30 | 916 | 5 |
| 32 | hack | search p1, device filter | >=30 | 916 | 3 |
| 33 | local API | search | >=20 | truncated | 0 |
| 34 | local control | search | >=5 | truncated | 1 |
| 35 | cloud | search, title only, p0-p3 | >=50 | 309 | 7 |
| 36 | cloud | search, title only, band 10-49 | 10-49 | 400 | 2 |
| 37 | without the cloud | search | >=5 | 281 | 1 |
| 38 | replaced the cloud | search | >=5 | 37 | 0 |
| 39 | protocol documentation | search | >=5 | 22 | 0 |
| 40 | open source app for | search | >=20 | 305 | 0 |
| 41 | driver | search, title only | >=20 | 458 | 15 |
| 42 | sysex | search | >=5 | 3 | 1 |
| 43 | CAN bus | search | >=5 | 710 (typo-tolerant noise) | 2 |
| 44 | OBD | search | >=5 | 3075 (matched "old", noise) | 9 (old-device stories) |
| 45 | Show HN reverse engineered | search | >=5 | 49 | 2 |
| 46 | reversing | search, title only | >=5 | 107 | 3 |
| 47 | protocol | search | >=20 | 269 | 5 |
| 48 | UART | search | >=5 | 4374 (noise) | 6 |
| 49 | JTAG | search | >=5 | 1336 (noise) | 7 |
| 50 | glitching | search | >=5 | 15 | 8 |
| 51 | dumping firmware | search | >=5 | 2 | 0 |
| 52 | custom firmware | search | >=5 | 17 | 3 |
| 53 | Home Assistant | search | >=10 | 58 | 7 |
| 54 | jailbreak | search | >=5 | 104 | 26 |
| 55 | rooting | search | >=5 | 700 | 1 |
| 56 | Flipper Zero | search | >=5 | 19 | 3 |
| 57 | SDR | search | >=10 | 4362 | 1 |
| 58 | OpenWrt | search | >=10 | 397 | 0 |
| 59 | doorbell | search, title only | >=5 | 18 | 8 |
| 60 | humidifier | search, title only | >=5 | 3 | 0 (enrichment) |
| 61 | dishwasher | search, title only | >=5 | 15 | 1 |
| 62 | Windows 365 Link | search | >=5 | 4 | 0 (enrichment) |
| 63 | buses China | search | >=5 | 9 | 0 (enrichment) |
| 64 | Qualcomm NPU / QMI VoLTE / SysEx librarian | search | >=5 / any | 3 / 1 / 1 | 0 (enrichment) |
| 65 | old | search, title only | >=200 | n/a (used to look up comments and dates) | 0 |
| 66 | reverse engineering | search_by_date | >=5 | 272 | 0 |
| 67 | firmware | search_by_date | >=5 | 210 | 0 |
| 68 | hacking | search_by_date | >=5 | 1106 | 2 |
| 69 | teardown | search_by_date | >=5 | 38 | 0 |
| 70 | reverse engineered | search_by_date | >=5 | 338 | 1 |

Notes
- The search_by_date reruns of the five most productive queries (1, 21, 27, 14, 4) added only 3 new rows, which means the sweep had saturated for those terms.
- Several starting queries matched almost nothing useful: "Bluetooth protocol reverse" (0 hits), "decapping" (matched "decamping/decaying"), "OBD" (typo-matched "old"), "local API", "replaced the cloud", "protocol documentation" and "open source app for". Shorter terms (bluetooth, driver, protocol, jailbreak, doorbell) found far more.
- I tried to fetch several stories by ID in one request with `tags=(story_x,...)`, but the API ignored the filter. The shell cannot reach Algolia or the Firebase API (403). So I filled in comment counts and dates by rerunning title-restricted queries.
- Total rows in reveng.tsv: 389 (in_index: 45 yes, 57 partly, 287 no).
