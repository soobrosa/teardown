# Protocol techniques: radio, BLE, USB and cloud/app interception

Profile last deep-dived: 2026-11-26. Depth: partial (17 searches, 14 page reads, tag dates of 12 repos, commit history of 5 repos).

| Field | What we know | Sources |
|---|---|---|
| Scope | How owners work out and replace a device's app or cloud: sniff the radio or USB link, intercept the app's HTTPS, decompile the app, then write a local client. For interoperability with your own devices only. | |
| BLE sniffing | nRF Sniffer for Bluetooth LE (nRF52840 dongle/DKs, nRF Util); Sniffle (TI CC26x2/CC1352, Sonoff CC2652P, CatSniffer; BT5 all PHYs, three advertising channels at once; v1.11.0 Jul 2025). Many 2026 write-ups skip sniffing and go straight to decompiling the app. | nordicsemi.com, github.com/nccgroup/Sniffle |
| Zigbee / Thread | nRF Sniffer for 802.15.4 (nRF52840 + Wireshark extcap). Sniffle-compatible CC2652 dongles double as 802.15.4 hardware. | github.com/NordicSemiconductor/nRF-Sniffer-for-802.15.4 |
| Sub-GHz / SDR | rtl_433 (25.02, 25.12) for known sensor protocols; URH (v2.10.0 Dec 2025) for unknown ones, with automatic modulation detection and field inference. | merbanan/rtl_433, jopohl/urh |
| Flipper | News only. Firmware development resumed Jul 2026 under vote-driven feature requests, public QA tests and stricter review of AI-generated code. Flipper One (Linux multi-tool, May 2026) seen in search results only, not read. | helpnetsecurity 2026-07-06 |
| USB, software | usbmon (Linux), USBPcap (Windows), XHC20 (macOS) into Wireshark. Captures host-side transfers, not bus packets; the VM-on-Linux-host trick is common. | wiki.wireshark.org/CaptureSetup/USB |
| USB, hardware | Cynthion (LUNA FPGA) + Packetry (Rust/GTK 4, v0.5.0 Sep 2025); Facedancer 3.x (3.1.3 May 2026) for device emulation; GSG's PS5-controller sniff-then-emulate training videos (Feb 2025). | greatscottgadgets/packetry, facedancer, greatscottgadgets.com 2025-02-07 |
| Cloud/app interception | mitmproxy 12 (Apr 2025; editable Protobuf/gRPC/MsgPack views; 12.3.1 Oct 2026) and android-unpinner (no root, Frida gadget over JDWP); HTTP Toolkit's Frida interception-and-unpinning scripts (NLnet NGI Zero funded); Frida 17 (May 2025, broke the old APIs and moved the bridges out of the runtime); objection 1.12.5 (Jun 2026). | mitmproxy.org, frida.re, github READMEs |
| App decompiling | jadx 1.5.7 (18 Nov 2026); Apktool 3.x (3.0.0 Feb 2026, 3.0.3 Jul 2026). | skylot/jadx, iBotPeaches/Apktool |
| Agent-assisted reversing (2026 trend) | GhidraMCP (11.8k stars, 2.0 Oct 2026), pyghidra-mcp, mrexodia ida-pro-mcp, then Hex-Rays' official IDA MCP server (Sep 2026), JADX-AI-MCP, and Claude Code skills (wshobson protocol-reverse-engineering, widely copied). Owner write-ups: Amaran lights (Claude Code /goal, 3.5 h, ~$91), Xiaomi Jimny RC car (jadx + Claude Code). Also already in the directory: 3i G10+ vacuum, EcoPlug pool pump, Viking VoIP phone. | wesbos.com, mattcree.github.io, hex-rays.com |
| AI evidence (commit co-author lines) | ida-pro-mcp 14/601, pyghidra-mcp 2/282, GhidraMCP 0/64, jadx-ai-mcp 0/257, HexRaysSA/ida-mcp 0/113. The `ai` tag on the MCP rows rests on the tools' stated purpose (built for LLM clients), not on co-authorship. | scripts/repo-evidence.mjs, 2026-11-26 |
| Makers' countermeasures | Certificate pinning and certificate transparency (answered by the unpinning scripts); Play Integrity hardware-backed verdicts by default from May 2025 (bootloader-unlocked phones fail stricter checks); Tuya-style per-device local keys (protocols 3.1–3.5) that are only obtainable through the maker's cloud account. | androidauthority.com, jasonacox/tinytuya |
| Communities | Wireshark wiki; GSG docs and Discord; Home Assistant community (BLE device threads); r/flipperzero; mcpservers.org and skill marketplaces for agent tooling. | |

## Open questions

- mattcree/jimnyctrl, linked from the Jimny post, does not resolve: renamed, private or deleted?
- The Amaran post has no absolute date ("7 months ago" as of Nov 2026, so about Apr 2026) and no repo.
- No primary page read for iOS-side countermeasures (App Attest, iOS pinning) or Matter/Thread's encrypted local commissioning. Worth a row each.
- HTTP Toolkit's NLnet-funded work: the outcome post wasn't found (only the 2023 announcement).
- nRF Sniffer for BLE: the current version and release date aren't on the product page.
- Flipper One launch (TechCrunch 2026-05-21, BleepingComputer) was not read; a news row could be added.

## Watchlist (check every deep dive)

- github.com/mrexodia/ida-pro-mcp, HexRaysSA/ida-mcp, LaurieWired/GhidraMCP (releases; co-author counts)
- frida.re/news and mitmproxy.org/posts (major releases that break unpinning recipes)
- github.com/nccgroup/Sniffle, merbanan/rtl_433, jopohl/urh tags
- greatscottgadgets.com blog (Cynthion/Packetry/Facedancer releases)
- developer.android.com Play Integrity changelog (verdict changes)
- Skill marketplaces for new protocol-reversing skills; dev.to and Hacker News for "reverse engineered with Claude" BLE write-ups
