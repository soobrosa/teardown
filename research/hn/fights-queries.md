# fights — query log

Endpoint: hn.algolia.com/api/v1/search (or search_by_date), tags=story, hitsPerPage=100, created_at_i>1735689600 (2025-01-01). After the first few queries, typoTolerance=false was added to most queries to cut fuzzy noise (noted as tf). Where a page was larger than one WebFetch window, I read only the first window or two ("partial"); for broad terms I had WebFetch filter to device-related hits. The kept count is the number of new rows a query added; the same story found by several queries is counted once. In total, 443 rows were kept, deduplicated by HN id and by URL (the highest-points copy was kept). Military right-to-repair stories (about 10) were dropped as not retail hardware.

| query | endpoint | MIN points | hits | kept (new) |
|---|---|---|---|---|
| right to repair | search | 20 | 25 | 21 |
| repairability | search | 20 | 6 | 5 |
| parts pairing | search | 20 | 14 | 0 |
| bricked | search | 20 | >100 (fuzzy, partial read) | 21 |
| parts pairing (typoTolerance=false) | search | 5 | 6 | 1 |
| bricking | search | 20 | 5 | 2 |
| remotely disabled | search | 20 | 2 | 1 |
| serialized parts | search | 5 | 1 | 0 |
| end of life | search | 20 | >100 (partial read, filtered) | 1 |
| shutting down servers | search | 5 | 6 | 0 |
| cloud shutdown | search | 5 | 2 | 0 |
| discontinued | search | 20 | 22 | 2 |
| subscription heated seats | search | 5 | rate-limited | - |
| heated seats | search | 5 | 4 | 1 |
| subscription hardware | search | 5 | 17 | 0 |
| printer ink | search | 5 | >100 (partial read) | 23 |
| HP ink | search | 5 | 7 | 2 |
| third-party cartridges | search | 5 | 3 | 0 (dups) |
| DMCA 1201 | search | 5 | 3 | 1 |
| DMCA exemption | search | 5 | 3 | 1 |
| FTC | search | 20 | 53 | 4 |
| attorney general TV | search | 5 | 1 | 1 |
| smart TV (typoTolerance=false) | search | 20 | 26 | 23 |
| smart TV | search_by_date | 5 | 47 | 13 new |
| ACR | search | 5 | >100 (prefix noise "across", partial read) | 1 |
| "automatic content recognition" | search | 5 | 1 | 1 |
| telemetry | search | 20 | 24 | 3 |
| spying | search | 20 | 43 | 11 |
| spyware TV | search | 5 | 2 | 1 |
| TV ads | search | 20 | 9 | 2 |
| Roku | search | 5 | 26 | 12 |
| enshittification | search | 20 | 21 | 0 |
| John Deere | search | 5 | 13 | 6 new (+3 dup) |
| tractor | search | 5 | 16 | 5 |
| iFixit | search | 20 | 14 | 8 new |
| teardown | search | 20 | 15 | 11 |
| Apple repair | search | 5 | 14 | 7 |
| repair | search | 50 | ~60 (2 pages via offset) | 15 new |
| repair | search | 20-49 | 44 | 8 new |
| locked down | search | 20 | 19 (partial) | 2 |
| anti-repair | search | 5 | 4 | 0 (dups) |
| e-waste | search | 20 | 6 | 5 |
| forced update | search | 5 | >100 (partial, filtered) | 2 |
| Pixel 4a battery | search | 5 | 10 | 6 new |
| firmware downgrade | search | 5 | 1 | 1 |
| vendor lock-in | search | 5 | >100 (partial, filtered) | 0 new |
| stop working | search | 20 | >100 (partial, filtered) | 1 new |
| end of support | search | 5 | >100 (partial, filtered) | 2 |
| Nest thermostat | search | 5 | 12 | 9 new |
| shutting down | search | 20 | 50 | 1 |
| servers offline devices | search | 5 | partial | 0 |
| iRobot | search | 20 | 5 | 2 |
| Roomba | search | 5 | 19 | 4 new |
| Bambu Lab | search | 20 | 7 | 6 new |
| Bambu | search_by_date | 5 | 45 | 27 new |
| Sonos | search | 20 | 5 | 1 |
| Wemo | search | 5 | 2 | 1 |
| Humane AI Pin | search | 5 | >100 (fuzzy, partial) | 4 |
| Car Thing | search | 5 | partial | 1 |
| Logitech | search | 20 | 8 | 6 |
| Eight Sleep | search | 5 | 7 | 3 new |
| Kindle | search | 20 | 38 | 22 new |
| Chromecast | search | 20 | 4 | 2 new |
| Tesla | search | 50 | >100 (partial, filtered) | 13 |
| car data | search | 20 | 20 | 3 new |
| modem | search | 20 | 18 | 2 |
| router | search | 50 | >100 (partial, filtered) | 11 new |
| Nintendo brick | search | 5 | 4 | 2 |
| Switch 2 | search | 20 | >100 (partial, filtered) | 9 |
| Pebble | search | 50 | 24 | 7 (product launches skipped) |
| Rebble | search | 20 | 3 | 1 new |
| hearing aids | search | 20 | 2 | 1 |
| medical device repair | search | 5 | 0 | 0 |
| wheelchair | search | 5 | 13 | 3 |
| FULU | search | 5 | 7 | 4 new |
| Rossmann | search | 5 | 15 | 3 new |
| Ring doorbell | search | 20 | 2 | 1 new |
| Ring | search | 50 | 51 | 10 new |
| Alexa | search | 30 | 52 | 3 |
| subscription | search | 50 | >100 (3 offsets read) | 6 |
| subscription | search | 10-49 | partial | 2 new |
| cease and desist | search | 10 | 23 | 1 |
| reverse engineering lawsuit | search | 5 | 0 | 0 |
| DisplayLink | search | 5 | 4 | 2 new |
| sued | search | 30 | 17 | 1 |
| lawsuit | search | 30 | >100 (partial, filtered) | 2 new |
| inverter | search | 20 | 7 | 3 |
| dishwasher | search | 5 | 17 | 2 (dups skipped) |
| fridge | search | 10 | 42 | 16 |
| washing machine | search | 10 | 11 | 4 |
| appliances | search | 20 | 11 | 2 new |
| smart home | search | 30 | 31 | 6 new |
| Bose | search | 10 | 4 | 2 |
| graveyard smart | search | 5 | 4 | 0 new |
| right to repair | search_by_date | 5 | 53 | 9 new (military items dropped as non-retail) |
| bricked | search_by_date | 5 | 28 | 9 new |
| repair | search_by_date (since 2025-12-01) | 5 | >100 (partial) | 3 new |
| subscription | search_by_date | 5 | >100 (partial, first page) | 2 new |
| warranty | search | 20 | 7 | 1 new |
| e-bike | search | 20 | 10 | 1 |
| Meta Quest | search | 20 | partial | 0 |
| Garmin | search | 20 | 12 | 0 (software/MCP only) |
| kill switch | search | 20 | 21 | 2 |
| ownership | search | 30 | 41 | 2 |
| sideloading | search | 100 | 9 | 6 |
| bootloader unlock | search | 20 | 7 | 6 |
| Flipper Zero | search | 20 | 8 | 2 |
| printer firmware | search | 5 | 15 | 2 new |

Saturation: the last ~10 queries (dealer only, Philips Hue, Garmin, Meta Quest, kill switch, ownership, warranty, e-bike, cease and desist, reverse engineering lawsuit) added 0-2 new rows each.

Queries from the brief that were folded into others: "spyware TV"/"tracking smart TV"/"smart TV ads" (smart TV, TV ads, spying), "enshittification hardware" (enshittification), "abandoned device"/"discontinued app" (discontinued, stop working, end of support, shutting down), "FTC device" (FTC), "Apple repair", "iFixit", "tractor repair" (tractor), "e-waste update" (e-waste), "vendor lock-in device" (vendor lock-in).
