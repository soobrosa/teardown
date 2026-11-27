# devices: query log

Slug: devices. Source: Algolia HN API via WebFetch, `tags=story`, `created_at_i>1735689600` (2025-01-01), `hitsPerPage=100`.

Method notes:
- Device-by-device. Combined queries (noun + hack/firmware/reverse/root/jailbreak/repair) almost always returned fewer than 10 hits at MIN=20, so most were run directly at MIN=5 (a strict superset of the MIN=20 result); MIN=20 is used where a bare noun returned many hits.
- For generic nouns (camera, car, phone, router, printer) the combined forms were used; for distinctive nouns (kobo, synology, bambu, chromecast...) the bare noun was used because it captured every combo.
- "~100 (truncated)" = the page held 100 hits but WebFetch only read part of it; Algolia did not return a numeric nbHits in those cases. Where relevant, a second read at offset 100000 is logged.
- Kept counts are rows newly added from that query (duplicates of earlier rows are not counted again). Duplicate HN submissions of the same story are kept as separate rows (they have different hn_ids).
- search_by_date runs: kindle, printer, bambu, ps5, jailbreak, reverse engineering.
- One fetch (starlink) was rate limited and retried successfully; one (claude code reverse engineered device) was rate limited and replaced by "claude code hardware".

| query | MIN | hits | kept |
|---|---|---|---|
| kindle jailbreak | 20 | 4 | 4 |
| kindle hack | 20 | 3 | 2 |
| kindle | 20 | 100+ (page cut at ~51) | 26 |
| kindle firmware | 5 | 2 | 1 |
| kindle jailbreak | 5 | 10 | 9 |
| kindle hack | 5 | 7 | 3 |
| kindle reverse | 5 | 5 | 1 |
| kindle repair | 5 | 0 | 0 |
| kindle root | 5 | 2 | 0 |
| kobo | 5 | 100+ (truncated, fuzzy noise) | 9 |
| e-reader hack | 5 | 2 | 0 |
| e-ink hack | 5 | 5 | 0 |
| remarkable tablet | 5 | 4 | 0 |
| e-reader firmware | 5 | 3 | 2 |
| e-ink reverse | 5 | 4 | 0 |
| xteink | 5 | 10 | 9 |
| remarkable hack | 5 | 4 | 1 |
| e-reader | 20 | 20 | 7 |
| boox | 5 | ~100 (truncated) | 1 |
| koreader | 5 | 21 | 3 |
| walkman | 5 | ~100 (truncated) | 2 |
| minidisc | 5 | 39 | 1 |
| ipod | 5 | ~100 (2 pages via offset) | 11 |
| rockbox | 5 | 19 | 3 |
| mp3 player firmware | 5 | 1 | 1 |
| ipod hack | 5 | 6 | 0 |
| ipod firmware | 5 | 1 | 0 |
| walkman hack | 5 | 0 | 0 |
| mp3 player reverse | 5 | 1 | 1 |
| camera firmware | 5 | 5 | 4 |
| camera hack | 5 | 31 | 8 |
| camera reverse | 5 | 29 | 3 |
| camera root | 5 | 13 | 0 |
| camera repair | 5 | 4 | 2 |
| gopro | 5 | 47 | 0 |
| insta360 | 5 | 1 | 0 |
| dashcam | 5 | 29 | 2 |
| doorbell | 5 | 32 | 6 |
| baby monitor | 5 | 7 | 0 (1 already kept) |
| ip camera | 5 | 11 | 1 new |
| wyze | 5 | ~100 fuzzy (truncated) | 0 |
| thermostat | 5 | 17 | 11 |
| heat pump hack | 5 | 0 | 0 |
| heat pump | 20 | 18 | 0 |
| inverter | 5 | ~100 (truncated) | 4 |
| home battery | 5 | ~100 (truncated) | 1 |
| ev charger | 5 | 35 | 1 |
| solar inverter reverse | 5 | 0 | 0 |
| solar hack | 5 | 7 | 0 |
| washing machine | 5 | ~100 (truncated) | 3 |
| dishwasher | 5 | 19 | 6 |
| fridge | 5 | ~100 (truncated) | 15 |
| oven | 5 | ~100 (truncated) | 1 |
| coffee machine | 5 | 11 | 1 |
| espresso | 5 | 44 | 2 |
| thermomix | 5 | 6 | 0 |
| air purifier | 5 | 12 | 2 |
| lawn mower | 5 | 10 | 1 new (+Yarbo already) |
| robot vacuum | 5 | 18 | 7 |
| vacuum hack | 5 | 1 | 0 |
| roomba | 5 | 29 | 1 (rest dup/business news) |
| printer | 20 | ~100 (2 offsets) | 17 |
| printer firmware | 5 | 15 | 3 new |
| printer reverse | 5 | 18 | 2 |
| printer hack | 5 | 24 | 5 |
| label printer | 5 | 5 | 1 new |
| ink cartridge | 5 | 35 | 1 new |
| bambu | 5 | ~100 (truncated) | 18 |
| 3d printer firmware | 5 | 8 | 0 new |
| router firmware | 5 | 9 | 3 |
| router hack | 5 | ~100 noisy (truncated) | 0 kept (state botnet news skipped) |
| router reverse | 5 | 8 | 1 |
| openwrt | 5 | ~100 (truncated) | 6 |
| modem | 5 | ~100 (truncated) | 3 |
| nas hack | 5 | ~100 noise | 0 |
| synology | 5 | 24 | 15 |
| kvm | 5 | ~100 (truncated, mostly hypervisor) | 3 |
| starlink | 5 | rate-limited, retried below | - |
| drone hack | 5 | ~100 noise (truncated) | 1 |
| starlink (retry) | 5 | ~100 (truncated) | 2 |
| dji | 5 | ~100 (truncated) | 5 |
| drone firmware | 5 | 8 | 0 new |
| scooter | 5 | ~100 (truncated) | 3 |
| e-bike | 5 | 31 | 1 |
| car hack | 5 | ~100 (truncated) | 13 |
| car reverse engineering | 5 | 2 | 0 |
| car firmware | 5 | 2 | 2 |
| car repair | 5 | 11 | 4 |
| tesla hack | 5 | 11 | 5 new |
| tractor | 5 | ~100 (truncated) | 5 |
| game boy | 20 | ~100 (truncated) | 9 |
| steam deck | 5 | ~100 (truncated) | 3 |
| nintendo switch hack | 5 | 2 | 2 |
| xbox hack | 5 | 17 | 8 |
| playstation jailbreak | 5 | 1 | 1 |
| ps5 | 5 | ~100 (truncated) | 19 |
| handheld firmware | 5 | 3 | 0 |
| controller reverse | 5 | ~100 (truncated) | 1 |
| keyboard firmware | 5 | 8 | 2 |
| mouse reverse engineering | 5 | 2 | 1 |
| headphones reverse | 5 | 1 | 0 |
| airpods | 5 | ~100 (truncated) | 5 |
| hearing aid | 5 | ~100 (truncated) | 1 new |
| headphones | 20 | 17 | 2 |
| smartwatch | 5 | 48 | 8 |
| garmin | 5 | ~100 (truncated) | 4 |
| smart ring | 5 | ~100 (truncated) | 0 |
| fitness tracker | 5 | 19 | 0 |
| peloton | 5 | 293 (fuzzy) | 0 |
| treadmill | 5 | 9 | 2 |
| cgm | 5 | 123k fuzzy | 3 |
| insulin pump | 5 | 6 | 3 |
| cpap | 5 | ~100 fuzzy | 0 |
| medical device | 5 | 23 | 0 |
| pacemaker | 5 | 10 | 1 |
| dexcom | 5 | ~100 (truncated) | 1 new |
| smart tv | 20 | 26 | 19 |
| roku | 5 | ~100 (truncated) | 9 |
| chromecast | 5 | 10 | 7 |
| fire tv | 5 | 8 | 4 |
| sonos | 5 | ~100 (truncated) | 2 |
| smart speaker | 5 | ~100 (truncated) | 3 |
| echo alexa | 5 | 2 | 1 |
| echo recordings amazon | 5 | 1 | 1 |
| bose soundtouch | 5 | 4 | 4 (1 overlap) |
| toy reverse engineering | 5 | ~100 (truncated) | 6 |
| tamagotchi | 5 | 7 | 2 |
| calculator hack | 5 | 6 | 1 |
| ti-84 | 5 | 8 | 3 |
| synthesizer firmware | 5 | 2 | 1 |
| synth reverse engineering | 5 | 1 | 0 new |
| guitar pedal | 5 | 7 | 0 |
| smart lock | 5 | ~100 (truncated) | 0 |
| garage door | 5 | 9 | 5 |
| sprinkler | 5 | 55 | 0 |
| weather station | 5 | ~100 (truncated) | 0 |
| power bank | 5 | ~100 (truncated) | 1 (+1 already) |
| laptop repair | 5 | 9 | 5 |
| laptop firmware | 5 | 7 | 3 |
| chromebook | 5 | 30 | 5 |
| phone repair | 5 | 9 | 2 |
| bootloader unlock | 5 | 13 | 10 |
| pixel root | 5 | 8 | 0 |
| pixel battery | 5 | 20 | 12 |
| iphone repair | 5 | 4 | 2 new |
| iphone jailbreak | 5 | 6 | 3 |
| parts pairing | 5 | 10 | 1 |
| satellite phone | 5 | 5 | 0 |
| radio firmware | 5 | 7 | 0 |
| quansheng | 5 | 1 | 0 |
| sdr reverse engineering | 5 | 1 | 0 new |
| oscilloscope hack | 5 | 1 | 0 |
| oscilloscope | 5 | 22 | 4 |
| multimeter | 5 | 3 | 0 |
| soldering iron | 5 | 2 | 0 |
| flipper zero | 5 | 19 | 5 |
| airtag | 5 | 39 | 3 |
| teardown | 20 | 17 | 13 |
| teardown | 5 | 38 | 9 new |
| search_by_date: kindle | 5 | ~100 (truncated) | 3 new |
| search_by_date: printer | 5 | ~100 (truncated) | 0 new |
| search_by_date: bambu | 5 | ~100 (truncated) | 10 new (incl. backfill from bambu search) |
| search_by_date: ps5 | 5 | ~100 (truncated) | 0 new |
| search_by_date: jailbreak | 5 | ~100 (truncated) | 7 new |
| search_by_date: reverse engineering | 5 | ~100 (truncated, page 1) | 5 new |
| search_by_date: reverse engineering (offset 100000) | 5 | page 1 cont. | 4 |
| reverse engineering my | 5 | ~100 (truncated) | 1 new |
| reverse engineering my (offset) | 5 | page cont. | 0 |
| hacking my | 5 | ~100 (truncated) | 1 new |
| smart plug | 5 | ~100 (truncated) | 0 |
| magic lantern | 5 | 15 | 1 |
| quest jailbreak | 5 | 0 | 0 |
| smart glasses hack | 5 | 3 | 2 |
| meta quest | 5 | ~100 (truncated) | 1 |
| canon camera | 5 | 5 | 3 |
| cloud shutdown bricked | 5 | 0 | 0 |
| bricked | 20 | ~100 (truncated) | 18 |
| end of life servers shut down devices | 5 | 0 | 0 |
| right to repair | 20 | 25 | 14 |
| bricked (offset 100000) | 20 | cont. | 0 |
| unbrick | 5 | ~100 fuzzy (truncated) | 1 |
| custom firmware | 20 | 6 | 1 new |
| custom firmware | 5 | 17 | 1 new |
| open source firmware | 20 | 19 | 2 |
| uart root shell | 5 | 4 | 0 |
| home assistant local control | 5 | 4 | 0 |
| ditch the cloud | 5 | ~100 (truncated) | 0 new |
| ble protocol | 5 | ~100 (truncated) | 0 |
| projector | 5 | ~100 (truncated) | 1 |
| sewing machine | 5 | ~100 (truncated) | 0 new |
| wii homebrew | 5 | 2 | 1 |
| rabbit r1 | 5 | 1 | 0 |
| nintendo ds | 20 | 5 | 4 |
| console mod | 5 | 23 | 0 new |
| dreamcast | 5 | 8 | 3 |
| e-paper | 20 | 16 | 0 (DIY / already kept) |
| scanner driver | 5 | 4 | 0 |
| claude code reverse engineered device | 5 | rate limited | - |
| claude code hardware | 20 | ~100 (truncated) | 0 |

Total queries logged: 199.

Saturation: the last ~25 queries (open source firmware, custom firmware, bricked, right to repair, smart plug, ble protocol, ditch the cloud, projector, sewing machine, wii, console mod, scanner, e-paper, AI-agent hardware) produced mostly duplicates or 0-2 new rows each.
