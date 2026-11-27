# LG webOS TVs

Profile last deep-dived: 2026-11-26. Depth: partial (sub-agent research, about 50 tool calls; root/exploit section kept high-level).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Various LG SoCs across model years; not profiled in depth. | |
| Firmware and updates | EPK update images, unpackable with epk2extract; LG patches each public root method. | github.com/openlgtv/epk2extract |
| Recovery | Not researched. | |
| Protocols and docs | webosbrew docs; developer mode as the official route for sideloading. | webosbrew.org |
| RE tools | epk2extract; Dev Manager. | |
| Maker stance | Patches roots; denied the Gamers Nexus findings (Sep 2026); settled with Texas over ACR (May 2026); bans residential-proxy SDKs (Jul 2026). | tomshardware, natlawreview, krebsonsecurity |
| Ecosystem size | Homebrew Channel, apps-repo, youtube-webos, hyperion-webos, PicCap, Moonlight, VNC, blocklists, lg-debloat. | webosbrew.org |
| AI evidence | dev-manager-desktop 43/826, apps-repo 69/497 Claude co-authored commits; others 0. | repo-evidence.mjs |
| Communities | webosbrew Discord and site, Level1Techs forum, r/webos. | |
| Spread | Same ACR and privacy questions raised for Samsung, Sony, Hisense and TCL (Texas suit). | therecord.media |

## Open questions

- Which root method works on webOS 10.2.1 (Level1Techs' test set)?
- Have the bugs behind the Gamers Nexus findings been disclosed and patched?
- Bloomberg Law reports that Texas withdrew its claims against LG. Confirm and reconcile with the May settlement.

## Watchlist

- webosbrew.org/rooting (root status table)
- github.com/webosbrew (new releases)
- Level1Techs LG threads; Gamers Nexus follow-ups
