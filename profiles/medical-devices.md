# Medical devices (diabetes, sleep and breathing, hearing)

Profile last deep-dived: 2026-11-26. Depth: partial (18 searches, 14 page reads, 20 repos verified with git, commit history of 14 repos). Diabetes and hearing are covered in depth; ResMed and Philips data access is thin.

Safety scope: this profile lists projects and news only. It gives no dosing, settings, build or modification instructions.

| Field | What we know | Sources |
|---|---|---|
| Diabetes: insulin automation | Loop (LoopKit, iOS), Trio (iOS, OpenAPS algorithm; FreeAPS X → iAPS → Trio; v1.0 on 2026-09-15, 1.0.2 on 2026-10-07), AndroidAPS (4.0.0 on 2026-10-31, adds CareLevo pump and Instara CGM), OpenAPS oref0 (reference algorithm, no commits since 2022). Loop's README: "highly experimental" and "not approved for therapy". | github.com/LoopKit/LoopWorkspace, github.com/nightscout/Trio, github.com/nightscout/AndroidAPS/releases |
| Diabetes: CGM readers | xDrip+ (Android, tagged several times a month), xDrip4iOS (7.2.1, 2026-11-11), Juggluco (Android; Libre 2/2+/3/3+, Dexcom G7/ONE+, Sibionics GS1, Accu-Chek SmartGuide, CareSens Air, Aidex X; sends to Nightscout, Health Connect, LibreView). LoopKit driver repos: G7SensorKit, LibreTransmitter, CGMBLEKit. | repo READMEs and tags |
| Diabetes: data and remote follow | Nightscout cgm-remote-monitor (15.0.9, 2026-10-21), nightscout-connect, LoopFollow (Loop and Learn; 4.0 added remote commands). Libre users had to accept new LibreLinkUp terms to keep data flowing into Nightscout (Oct 2025). | loopandlearn news 2025-10-15 |
| Diabetes: makers | Abbott: its terms treat reverse engineering as "immediate, irreparable harm", and it accused Juggluco of using its libraries and encryption (per Kühn, SFC, Nov 2025). Insulet and Medtronic were Tidepool Loop development partners but not launch partners; Dexcom stayed with Tidepool. Tidepool Loop cleared Jan 2023 (ages 6+, T1). | sfconservancy.org 2025-11-06, medtechdive 2023-04-03 |
| Sleep and breathing | OSCAR 2.0 (Jun 2026; SQLite, CSV export, profile sharing, direct DB access), 2.1.1 (2026-10-31; GPL-3.0; source gitlab.com/CrimsonNape/OSCAR-SQL, not verifiable from here). Supports ResMed AirSense 11, Löwenstein Prisma, BMC/React Health, Yuwell and others; the release page does not mention Philips. Philips Respironics consent decree (Apr 2024): no new US CPAP/BiPAP sales until terms are met; servicing and parts continue. | cpaptalk.com, sleepfiles.com/OSCAR, philips.com 2024-04-10 |
| Hearing | OTC hearing-aid rule Oct 2022. Apple AirPods Pro Hearing Aid Feature, De Novo, 2024-09-12; Samsung Galaxy earbuds cleared Aug 2026. Open projects: LibrePods (AirPods protocol on Android/Linux, incl. hearing-aid customisation), EarFix (audiogram correction plugin), openMHA 4.18.1 (Jun 2026), Tympan open hardware. | fda.gov, hackaday 2026-08-18, repo READMEs |
| Regulators and law | FDA warning against unauthorized diabetes devices (2019-05-17). FDA final premarket cybersecurity guidance under section 524B (FR 2025-06-27). DMCA 1201: medical-device repair exemption (2021, renewed 2024) upheld in MITA v. LOC (D.C. Cir. 2026). Medical-device data exemption renewal petition for 2027 (filed 2026-08-24; Campos, Sandler, Radcliffe, Zahiri). | fda.gov, govinfo.gov, copyright.gov |
| AI evidence (commit co-author lines) | xDrip+ 148/9951, AndroidAPS 86/23482, Trio 31/11139, LoopFollow 5/1878, Nightscout 3/7389, Loop 1/2691; 0 for LoopWorkspace, xDrip4iOS, Juggluco, LibrePods, EarFix, oref0, openMHA, Tympan_Library. No `ai` tags given: the shares are 0–1.5%. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | Loop and Learn (news editions, Facebook groups), Trio Discord, AndroidAPS docs (readthedocs), CPAPtalk and Apnea Board, HearingTracker forum. | |

## Open questions

- ResMed's own position on SD-card and myAir data access: the ResMed knowledge page would not render its body. Find a readable source.
- Philips owners: no 2025–26 source found yet on how DreamStation owners get their data (DreamMapper, OSCAR support). Philips investor FAQs (2026-05-06, 2026-11-03) were found but not read.
- Dexcom's stance on third-party G7 readers, and any 2025–26 encryption change on Libre 3 or G7: not confirmed from a primary source.
- Omnipod's current stance on DIY use of Dash and Omnipod 5: not found beyond the 2023 Tidepool partnership exit.
- The text of the 2024 expanded medical-device data exemption, and whether the 2027 renewal is granted.
- Did Tidepool Loop ever launch with a pump partner?

## Watchlist (check every deep dive)

- loopandlearn.github.io/news (new editions)
- github.com/nightscout/Trio and github.com/nightscout/AndroidAPS tags
- github.com/NightscoutFoundation/xDrip and github.com/j-kaltes/Juggluco (sensor support, maker disputes)
- sleepfiles.com/OSCAR (releases) and the CPAPtalk OSCAR announcements
- copyright.gov/1201/2027 (medical device comments, the Register's recommendation)
- fda.gov press announcements (OTC hearing software, interoperable AID parts, cybersecurity)
- github.com/kavishdevar/librepods (hearing features)
