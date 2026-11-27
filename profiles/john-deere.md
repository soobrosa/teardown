# John Deere (tractors, combines, displays; repair tools and the right-to-repair fight)

Profile last deep-dived: 2026-11-27. Depth: partial (37 searches logged, 9 Deere/farm page reads, commit history of 4 repos; per-OEM queries for Kubota/CNH/AGCO cut short by the search budget).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Gen 4 / 2630 / 4240 cab displays (Linux), controllers on J1939 and ISOBUS (ISO 11783) CAN buses, JDLink telematics, StarFire GPS receivers. | thedrive 2022-08-17, tractorhacking.github.io |
| Firmware and updates | Controller software is reprogrammed by dealers through Service ADVISOR, now replaced by Operations Center PRO Service. The 2023+ PRO Service may need an electronic data link for reprogramming. Offline reprogramming and diagnostics are promised by 31 Dec 2026 under the class settlement. | thepacker 2025-07-31, theregister 2026-04-09 |
| Recovery / emissions | Emissions shutdowns ("limp mode") need dealer tools to clear. EPA guidance (1 Feb 2026) allows temporary overrides for repair, and the FTC order requires owners to be able to restart after emissions shutdowns. AGCO shipped softer derate software in Aug 2026. Overrides stay news only here. | epa.gov 2026-02, ftc.gov 2026-07-08, news.agcocorp.com 2026-08-26 |
| Protocols and docs | J1939 / Deere CAN notes and the PolyCAN tool (Cal Poly + iFixit, 2017–19). AgIsoStack++ for ISOBUS (72/984 commits Claude). Deere's own developer.deere.com APIs (Operations Center, offline SDK) not reviewed. | tractorhacking.github.io, Open-Agriculture/AgIsoStack-plus-plus |
| RE tools | Sick Codes' 2022 DEF CON root of 2630/4240 displays (no public repo). TractorHacking/PolyCAN. Open alternatives on the guidance side: AgOpenGPS (+ Boards), AgIsoStack++. No 2025–26 public Deere display jailbreak found. | thedrive 2022, GitHub |
| Maker stance | Against, then forced to open up. 2023 AFBF MOU (CNH, AGCO and Kubota signed similar ones, about 70% of US sales). PRO Service launched Jul 2025 ($195/machine/year for owners, $5,995 for independents). $99M class settlement, Apr 2026. FTC + IL, AZ, MI, MN, WI stipulated order, 8 Jul 2026: dealer-equivalent tools for 10 years, future tools once over 50% of dealers have them. Deere-sponsored press now promotes PRO Service. | theregister, ftc.gov, farms.com 2023-05-23, farmprogress 2026-08-25 |
| Law | Colorado farm R2R law (2023, the only one as of Feb 2026). Iowa HSB 751 cleared House Ag committee 18–5 (Feb 2026). Bills seen in RI, WV, FL, KS, MI (not read). EPA guidance Feb 2026. | theregister 2026-02-24, coloradosun 2026-07-15 |
| AI evidence (commit co-author lines) | AgOpenGPS 159/3,894; AgIsoStack++ 72/984; TractorHacking/PolyCAN not counted. | scripts/repo-evidence.mjs, 2026-11-27 |
| Counter-market | Ursa Ag (Alberta) mechanical 12-valve Cummins tractors at C$129,900–199,900, more than 1,000 inquiries from about 30 countries, fewer than 100 built (Jun 2026). Monarch Tractor's collapse (Apr 2026, assets to Caterpillar) left cloud-tied tractors dead. | thedrive 2026-04-20, 404media 2026-06-03, vinepair 2026-07-21 |
| Communities | iFixit (repair advocacy), r/farming, tractorbynet forums, AgOpenGPS forum (discourse), PIRG. Not read in depth. | |

## Open questions

- Did Deere actually ship offline reprogramming in PRO Service by 31 Dec 2026? Check in January 2027.
- Wired's Sep 2026 hands-on ("Farmers aren't sold") was not readable here. What did it find missing?
- Did the $99M class settlement get final approval? What is the status of the June 2026 second class action (Techdirt; blocked)?
- Is there any public 2025–26 jailbreak or custom firmware for Gen 4 / G5 displays? None found.
- Kubota, CNH and AGCO: no hacking or tool-release stories found (search budget ran out). Needs a dedicated pass.
- Does Ursa Ag sell in the US yet, and how does it meet emissions rules? Not covered in the sources read.

## Watchlist (check every deep dive)

- ftc.gov Deere case page and compliance reports; the N.D. Illinois class settlement docket
- deere.com PRO Service release notes (offline mode, reprogramming coverage)
- github.com/AgOpenGPS-Official (Avalonia rewrite), github.com/Open-Agriculture
- iFixit News (repair), 404 Media (Koebler), The Register (farm R2R bills)
- ursa-ag.com and producer.com (Ursa Ag production and US dealers)
- State bills: Iowa HSB 751 and successors; any new state farm R2R law
