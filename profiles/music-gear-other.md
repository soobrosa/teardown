# Other music gear (Roland, Akai/inMusic, Korg, Teenage Engineering, Ableton Move, Polyend, pedals, others)

Profile last deep-dived: 2026-11-26. Depth: partial (20 searches, 13 page reads, READMEs of 12 repos, commit history of 25 repos).

| Field | What we know | Sources |
|---|---|---|
| Scope | Custom firmware and reverse engineering of music gear, excluding Elektron, the M-VAVE FM-1 and DJ gear, which have their own profiles. | |
| Roland | DOOM OS: a patched SP-404MKII 5.52 firmware, v0.7.4 on 2026-11-13, installed with a web patcher. Aira switcher: Scooper, Demora, Torcido and Bitrazer differ by one byte. JE-8086: JP-8000 DSP emulated in gearmulator. No TR-8S project found. | Klangfeld-Labs/DOOM-OS, synthtopia ?p=154646, synthanatomy 2026-01 |
| Roland stance | Silent. No statement on DOOM OS; Synthtopia notes it is unofficial. | synthtopia 2026-10-28 |
| Akai/inMusic | Most open of the big makers. MPC OS 3.10.1 has an External Plugin Support switch. Official MPC Plugin SDK (2026-10-24 on) builds plugins with an AI agent, from MPC X to Live III, and knob FX on MPC Sample (fw 1.4.0). ADC26 preview: SSH, Linux terminal, switch back to stock. Sample Key units given to modders. Creator Lab at NAMM 2027 (22 products). Community: Open MPC catalogue, Open500 (MPC500), MPC2000 Mods. | sonicstate 2026-11-12, inmusic-software/mpc-plugin-builder-sdk, the-gadgeteer 2026-11-09, synthtopia 2026-11-06 |
| Moog | Under inMusic, but no Moog-specific opening announced as of 2026-11-26. | synthtopia 2026-11-06 |
| Korg | Semi-open. The logue SDK covers prologue, minilogue xd, NTS-1/mkII, NTS-3, microKORG2 and drumlogue, with a unit index and browser websim. Volca Drum firmware mod (hj-oja/vdcf). The Volca FM2 "hack" is the Rithmatic librarian, not firmware. | korginc/logue-sdk, sonicstate 2026-08-20, gearnews Aug 2026 |
| Teenage Engineering | OP-1 Mod by Justin Joe on OS 246, the last OG release, with no source published. op1repacker (2016 on) unpacks and repacks OP-1 firmware. No OP-Z mods found. | synthtopia ?p=155522, op1hacks/op1repacker |
| Ableton Move | Move Anything: the root hack, CC BY-NC-SA, bans AI contributions. Schwung (ex-Move Everything): MIT, a Shadow UI beside stock Move, module catalogue at schwung.dev, mostly agent-written. Movy: a 16-track sequencer. Ableton does not endorse any of them. DFU restore is the recovery path. | charlesvestal/schwung, bobbydigitales/move-anything |
| Polyend | Tracker CE 1.0 (2026-11-05): firmware source with SDKs and a recovery button; synth libraries closed. Endless pedal (NAMM 2026, $299): C++ SDK, plus Playground text-to-effect at a token cost. | synthtopia ?p=155829, polyend/tracker-ce, musicradar |
| Pedals & amps | ZoomMultistompZDL: 35 effects from a reverse-engineered .ZDL format, NAM captures and cab IRs, a Web MIDI editor, featured by The Verge. nam-to-zoom for MS Plus pedals. ZoomPedalFun research since 2021. | themanro/ZoomMultistompZDL |
| Others | Behringer KICK: AGPL source before shipping. Erica Synths LXR-02 opened 2026-10-23. Prophet Rev4 arp/sequencer mod. Arturia MicroFreak SuperFreaker (closed patcher). Novation Circuit Tracks hacks. 1010music Blackbox Mod. | synthtopia ?p=155579, gearnews ?p=262272 |
| AI evidence (commit co-author lines) | Schwung 2315/3326, Open MPC 1187/2252, ZoomMultistompZDL 183/319, prophet-rev4-mods 108/110, Akai SDK 35/45, Open500 30/32, blackbox-mod 17/19, KICK 6/14, aira-switcher 1/13. Zero: DOOM OS 0/15, tracker-ce 0/254, logue-sdk 0/303, move-anything 0/78, vdcf 0/5, nam-to-zoom 0/33. | scripts/repo-evidence.mjs, 2026-11-26 |
| Indexes | The ~260-project GitHub directory (launched 2026-10-11, 19 brands) is mentioned by Dubspot and TimeToHouse but not named. Candidates: modwerk.app, altstrument.org. Others: logue SDK unit index, schwung.dev catalog, open-mpc.github.io. | blog.dubspot.com |
| Communities | Elektronauts thread 245998 (Schwung), Open MPC Discord, MusicTribe Discord, op-forums custom-firmware thread, Polyend Discord. | |

## Open questions

- Which GitHub repo is the ~260-project directory? The Verge's own text could not be fetched.
- Does Roland have any stance on DOOM OS, through support or legal?
- Will any Moog product be open at NAMM 2027?
- Where is the Polyend Endless SDK repo?
- Where is Movy's source, if it has any?
- Amp modellers (Line 6, Neural DSP, Boss) have not been researched.

## Watchlist (check every deep dive)

- github.com/Klangfeld-Labs/DOOM-OS releases
- github.com/inmusic-software (new SDKs, Sample Key) and the NAMM 2027 Creator Lab
- github.com/charlesvestal/schwung and schwung.dev/catalog.html
- github.com/polyend/tracker-ce releases; any Endless SDK repo
- github.com/MusicTribeOpenSource (KICK and more)
- github.com/themanro/ZoomMultistompZDL
- synthtopia tag "open firmware" and the synthanatomy tag "custom firmware"
