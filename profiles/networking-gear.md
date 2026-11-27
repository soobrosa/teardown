# Networking gear (routers, mesh Wi-Fi, ISP boxes, Starlink)

Profile last deep-dived: 2026-11-26. Depth: partial (15 searches, 16 page reads, commit history of 7 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | OpenWrt One: MediaTek MT7981B, Wi-Fi 6 (MT7976C), 2.5G WAN, USB-C serial console, NAND/NOR boot switch, by Banana Pi, $89 (Dec 2024). OpenWrt Two proposal: MT7988, tri-band Wi-Fi 7, 10G SFP, GL.iNet, about $250. Fibre sticks: WAS-110 / FS.com XGS-PON, RTL960x GPON sticks. | tomshardware 2024-12-01, openwrt-devel 2025-10 |
| Firmware and updates | OpenWrt 25.12.0 (5 Mar 2026; 25.12.4 by May): apk replaces opkg, attended sysupgrade by default, 2,200+ devices. The release notes say nothing about Wi-Fi 7. Nest Wifi got its first router update in 18 months in Apr 2026. | openwrt-devel 2026-03, techradar 2026-04-30 |
| ISP lock-in | Fibre ONTs are proprietary and often contract-locked. The 8311 firmware and the Hack GPON wiki let owners replace the ISP ONT with an SFP stick. Router Freedom laws exist in FI, BE, DE, NL (IT and GR mixed, AT weakened). The FSFE wants an EU-wide default in the Digital Networks Act. | fsfe.org 2026-02-18, hack-gpon.org, djGrrr/8311-was-110-firmware-builder |
| Mesh and cloud | Google Wifi lost its own app in 2021 and moved to Google Home. Nest Wifi is managed through Google Home. Eero: no 2025–26 source found. | androidcentral 2021, techradar 2026 |
| Regulation | FCC Covered List: new foreign-produced consumer routers barred from 23 Mar 2026 unless granted conditional approval. Firmware updates for existing models are allowed by waiver only until 1 Mar 2027. TP-Link federal ban reportedly shelved in Feb 2026; Texas suing. | fenwick.com 2026-04-01, 9to5mac 2026-02-18 |
| Botnets (news only) | Aisuru and Kimwolf: one operator, record DDoS in late 2025, residential proxies, 2M+ devices (mainly Android TV boxes). TP-Link-heavy Quad7 network (Microsoft): seen in search only. | krebsonsecurity 2026-01-08 |
| Starlink | KU Leuven fault-injection modchip (2022), Quarkslab tools (emulator, IPC fuzzing), starlink-grpc-tools for owner telemetry (location removed from gRPC May 2026), DARKNAVY claim on the Standard Actuated dish (Sep 2026). | github.com/quarkslab/starlink-tools, sparky8512 README, thestar 2026-09-05 |
| AI evidence (commit co-author lines) | hack-gpon wiki 79/761, RTL960x 3/685, 8311 builder 0/147, 8311-xgspon-bypass 0/42, fs_xgspon_mod 0/21, starlink-grpc-tools 0/312, starlink-tools 0/1. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | forum.openwrt.org, openwrt-devel list, Hack GPON Telegram, pon.wiki (8311), forum.banana-pi.org. | |

## Open questions

- Wi-Fi 7 under OpenWrt: what is the state of MT7996/mt76 and MLO, and are ports like the Asus ZenWiFi BT8 and BPI-R4 merged?
- Did the OpenWrt Two ship, and at what price?
- Does the FCC firmware waiver, or the Covered List ban on modification, touch owner-flashed OpenWrt? After 1 Mar 2027, can makers still patch existing routers?
- Eero and other mesh systems: are they account-only, and what local fallback is there?
- What will DARKNAVY publish, and how will SpaceX respond?
- ISP gateways: Speedport Smart 4 (no progress since Aug 2026). AT&T 802.1X bypass (pfatt, eap_proxy) needs a current source.

## Watchlist (check every deep dive)

- lists.openwrt.org openwrt-announce (new releases, Wi-Fi 7 notes) and the OpenWrt Two threads
- github.com/hack-gpon/hack-gpon.github.io and github.com/djGrrr (new sticks, 8311 releases)
- FCC Covered List docket (DA-26-286, DA-26-454) and conditional approvals; the March 2027 waiver deadline
- TP-Link: Texas suit, any Commerce action
- krebsonsecurity.com botnet tags
- DARKNAVY site; github.com/sparky8512/starlink-grpc-tools README changes
- fsfe.org Router Freedom news (DNA progress)
