# Amazon Kindle

Profile last deep-dived: 2026-11-27. Depth: partial (12 searches on Kindle, 16 page reads, commit history of 9 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Linux e-readers (Paperwhite, basic Kindle, Oasis, Scribe, Colorsoft). Third-generation Scribes (incl. Scribe Colorsoft) had no jailbreak as of Aug 2026. | blog.the-ebook-reader.com 2026-08-11 |
| Firmware and updates | OTA updates patch each jailbreak: 5.18.1 killed WinterBreak; 5.18.5 (Sep 2025) added an account-bound DRM layer on 11th/12th gen, Scribe and Colorsoft; Oasis got it in Aug 2026. Current jailbreaks block OTA files after install. | kindlemodding.org, ebook-reader 2025-09-23, androidauthority 2026-08-19 |
| Recovery | Not researched. Jailbreaks are software-only and reversible per guides; no bricking or serial-recovery story found. | androidauthority 3669128 |
| Protocols and docs | KindleModding wiki (jailbreaks, Jailbreaking Wizard, Kindle SDK page). Display via `/dev/fb0` and `eips`; touch via `/dev/input/event1`; SSH via USBNetwork. | kindlemodding.org, sverre.me, mariannefeng.com |
| RE tools | Jailbreaks: WinterBreak (Hackerdude, Jan 2025), AdBreak (WebKit bug, Oct 2025), WinterBreak2 (Scam.Net, Penguins184), Nosebleed, SpiderCat (5.16.3–5.19.5), Véra (Ava, sparklerfish; up to 5.20.2.0.1, Aug 2026), Shadow (Ava, USB ROP chain, Oct 2026); legacy LanguageBreak and NiLuJe jailbreaks. Post-jailbreak: Hotfix, KUAL, MRPI, renameotabin, KOReader, FBInk. | kindlemodding.org nav, github.com/KindleModding |
| Maker stance | Hostile, with one exception. Removed USB Download & Transfer (26 Feb 2025); hardened DRM (5.18.5, Oasis); closed the Libby airplane-mode trick; cut off pre-2013 Kindles and early Fires from 20 May 2026 (20% coupon). Exception: KDP authors can sell DRM-free EPUB/PDF from 20 Jan 2026. | Hackaday 2025-02-18, theregister 2026-04-08, techcrunch 2025-12-10 |
| Ecosystem size | About 9 current and 7 legacy jailbreaks on the wiki; KOReader is the main payload; homebrew includes Tailscale KUAL, dashboards (bus times, clocks), Rust/Slint backend, KWebBrew. | kindlemodding.org, tailscale.com blog |
| AI evidence (commit co-author lines) | Winterbreak2 0/9, AdBreak 0/13, WinterBreak 0/104, SpiderCat 0/6, Shadow 0/10, tailscale_kual 0/46, kindle-hax 0/31, kindle-ssh-guide 0/3, kindle-for-whoop 0/5. No AI-written Kindle tool verified. | scripts/repo-evidence.mjs, 2026-11-27 |
| Communities | kindlemodding.org (+ its Discord, not checked), MobileRead Kindle Developer's Corner, r/kindle, r/kindlejailbreak (not checked). | |
| Spread | Legal: DeShazo v. Amazon class action (filed 23 Jul 2026, 2:26-cv-3079) over the old-Kindle cutoff. PIRG lists 13 early Kindles in its 2026 e-waste graveyard. Web reader obfuscation defeated by pixelmelt (Oct 2025; news only). | classaction.org, pirg.org |

## Open questions

- Sanctuary, Nosebleed and SpringBreak: dates, authors, firmware ranges (Liliputing page failed).
- Does Shadow cover the third-generation Scribe and firmware 5.20+?
- What was the "Amazon typo" root (korben.info, page failed)?
- Status of DeShazo v. Amazon after filing; any Amazon response.
- Has anyone published a Kindle tool with AI co-author lines? None found.

## Watchlist (check every deep dive)

- kindlemodding.org/jailbreaking/ nav (new jailbreak pages) and github.com/KindleModding (new repos)
- blog.the-ebook-reader.com (firmware and jailbreak news, Nathan Groezinger)
- github.com/koreader/koreader/releases
- MobileRead Kindle Developer's Corner (latest threads)
- classaction.org DeShazo v. Amazon docket
