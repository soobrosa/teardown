# Hacker News sweep: what the index is missing

Swept 27 November 2026. Four parallel sweeps (firmware/root, reverse engineering, repair and control fights, ~100 device nouns), 460 logged queries against the Algolia HN API, stories since 1 January 2025. Logs: `hn/*-queries.md`; raw rows: `hn/*.tsv`.

**1075 unique stories** about retail hardware; **110** already in the index, **297** cover a brand the index has but not this story, **668** are new.

Points are HN points (the highest of duplicate submissions). Limits: WebFetch truncated very large result pages, so low-point stories on broad queries may be missing; `partly`/`no` are the sweeps' own judgement.

## 1. Missing categories (no listing in the index today)

| Category | Stories | Points | Leading brands |
|---|---|---|---|
| e-readers | 53 | 13362 | Amazon, Rakuten Kobo, reMarkable |
| commercial-equipment | 11 | 5609 | bowling scoring system, Worldline |
| farm-equipment | 14 | 3550 | Ursa Ag, John Deere |
| chips | 29 | 3325 | Intel, Apple, Signetics |
| printers | 28 | 2936 | Brother, Open Printer, HP |
| audio | 24 | 2857 | Apple, Airoha, Sonos, Sony |
| right-to-repair-policy | 31 | 2774 | FULU Foundation, Restart Project, Repair Cafe |
| disposable-vapes | 4 | 2679 |  |
| cameras | 12 | 2222 | Canon, Sigma, Nikon |
| locks | 1 | 1587 | Proven Industries |
| public-infrastructure | 6 | 1157 | Flock Safety, Polara, Yutong, Newag |
| toys | 9 | 969 | unbranded, LEGO, Bandai, Tonies |
| power-banks | 2 | 764 | Anker, Haribo |
| sewing-embroidery | 1 | 743 |  |
| garden-robots | 2 | 619 | YardForce, Yarbo |
| drones | 5 | 609 | DJI |
| calculators | 6 | 546 | Texas Instruments, SwissMicros, Casio |
| test-equipment | 8 | 507 | Tektronix, Rohde & Schwarz, X-Rite, RadiaCode |
| workshop-tools | 4 | 342 | Milwaukee, Pine64, Epilog |
| craft-cutters | 1 | 258 | Cricut |
| smart-glasses | 1 | 205 | Even Realities |
| ham-radio | 1 | 162 | Yaesu |
| xr-headsets | 1 | 70 | Magic Leap |
| smart-beds | 4 | 59 | Eight Sleep |
| crypto-wallets | 3 | 52 | Coinkite |
| fitness-equipment | 3 | 49 | Echelon, KingSmith |
| pet-devices | 1 | 34 |  |
| robots | 1 | 8 | Unitree |
| ev-chargers | 1 | 6 |  |
| mocap-gear | 1 | 5 | Rokoko |

### e-readers

- **1758** [How I bypassed Amazon's Kindle web DRM](https://blog.pixelmelt.dev/kindle-web-drm/) ([HN](https://news.ycombinator.com/item?id=45610226)), Amazon *(news only)*
- **1377** [All Kindles can now be jailbroken](https://kindlemodding.org/jailbreaking/WinterBreak/) ([HN](https://news.ycombinator.com/item?id=43073969)), Amazon
- **919** [Your ePub Is fine](https://andreklein.net/your-epub-is-fine-kobo-disagrees-blame-adobe/) ([HN](https://news.ycombinator.com/item?id=48533848)), Rakuten Kobo
- **752** [KOReader](https://koreader.rocks/) ([HN](https://news.ycombinator.com/item?id=49095865)), various
- **726** [FreeInk: Open ecosystem for e-readers](https://freeink.org/) ([HN](https://news.ycombinator.com/item?id=48996318)), various
- **706** [I spent $266 and four AI models to own my tablet. GLM-5.3 finished it in a day](https://ericpardee.github.io/fire-hd-ownership/) ([HN](https://news.ycombinator.com/item?id=49409073)), Amazon
- **662** [Kobo can run apps now](https://bandarlabs.github.io/Cobalt/) ([HN](https://news.ycombinator.com/item?id=49390427)), Rakuten Kobo
- **633** [Fable turned reMarkable into Tom Riddle's diary from Harry Potter](https://github.com/MaximeRivest/Riddle) ([HN](https://news.ycombinator.com/item?id=48811591)), reMarkable

### commercial-equipment

- **2935** [Show HN: I replaced a $120k bowling center system with $1,600 in ESP32s](https://news.ycombinator.com/item?id=48968606) ([HN](https://news.ycombinator.com/item?id=48968606)), bowling scoring system (unnamed vendor)
- **918** [Hackers activate automatic defrosting in supermarket fridges across Europe](https://www.tomshardware.com/tech-industry/cyber-security/unprecedented-cyberattack-cripples-supermarket-fridges-across-europe-as-hackers-activate-automatic-defrosting-delivery-and-store-prices-also-impacted-by-incident) ([HN](https://news.ycombinator.com/item?id=50055304)), unknown *(news only)*
- **840** [Root shell on a credit card terminal](https://stefan-gloor.ch/yomani-hack) ([HN](https://news.ycombinator.com/item?id=44150803)), Worldline
- **401** [I think the military commissary's freezers were hacked](https://signalandsilence.substack.com/p/i-think-someone-hacked-the-commissary) ([HN](https://news.ycombinator.com/item?id=49508506)), unknown
- **372** [Edit store price tags using Flipper Zero](https://github.com/i12bp8/TagTinker) ([HN](https://news.ycombinator.com/item?id=47822978)), (ESL vendors, e.g. SES-imagotag/Pricer) *(news only)*
- **48** [Dolla dolla bill, y'all: Reverse engineering a banknote validator](https://something.fromnothing.blog/posts/dolla-dolla-bill-yall/) ([HN](https://news.ycombinator.com/item?id=43973167)), unbranded
- **43** [Reverse-engineering infrared-based electronic shelf labels](https://www.furrtek.org/?a=esl) ([HN](https://news.ycombinator.com/item?id=47858982)), various
- **22** [Hacking Pinball High Scores](https://gwern.net/blog/2025/pinball-hacking) ([HN](https://news.ycombinator.com/item?id=44122943)), various

### farm-equipment

- **2320** [Alberta startup sells no-tech tractors for half price](https://wheelfront.com/this-alberta-startup-sells-no-tech-tractors-for-half-price/) ([HN](https://news.ycombinator.com/item?id=47865868)), Ursa Ag
- **399** [John Deere to pay $99M in right-to-repair settlement](https://www.thedrive.com/news/john-deere-to-pay-99-million-in-monumental-right-to-repair-settlement) ([HN](https://news.ycombinator.com/item?id=47696035)), John Deere *(brand partly covered)*
- **196** [EPA Advances Farmers' Right to Repair](https://www.epa.gov/newsreleases/epa-advances-farmers-right-repair-their-own-equipment-saving-repair-costs-and) ([HN](https://news.ycombinator.com/item?id=46859118)), John Deere *(brand partly covered)*
- **178** [Iowa farmers are leading the fight for repair](https://www.ifixit.com/News/115722/iowa-farmers-are-leading-the-fight-for-repair) ([HN](https://news.ycombinator.com/item?id=47131506)), John Deere *(brand partly covered)*
- **146** [I fixed a tractor using John Deere's self-repair service. Farmers aren't sold](https://www.wired.com/story/i-fixed-a-tractor-john-deere-self-repair-service/) ([HN](https://news.ycombinator.com/item?id=49658672)), John Deere *(brand partly covered)*
- **80** [Demand Is Booming for New No Tech, Repairable Tractor](https://www.404media.co/demand-is-booming-for-ursa-ag-new-no-tech-repairable-tractor/) ([HN](https://news.ycombinator.com/item?id=48391136)), Ursa Ag
- **67** [FTC Sues John Deere over Its Repair Monopoly](https://www.404media.co/ftc-sues-john-deere-over-its-repair-monopoly/) ([HN](https://news.ycombinator.com/item?id=42714907)), John Deere *(brand partly covered)*
- **60** [A hacker broke into John Deere and SharkNinja with an army of AI agents](https://www.theverge.com/ai-artificial-intelligence/1013643/ai-agents-hack-john-deere-shark-ninja-cummins) ([HN](https://news.ycombinator.com/item?id=50152877)), John Deere / SharkNinja / Cummins *(brand partly covered)*

### chips

- **376** [Inside the M4 Apple Neural Engine, Part 1: Reverse Engineering](https://maderix.substack.com/p/inside-the-m4-apple-neural-engine) ([HN](https://news.ycombinator.com/item?id=47208573)), Apple
- **374** [The Pentium contains a complicated circuit to multiply by three](https://www.righto.com/2025/03/pentium-multiplier-adder-reverse-engineered.html) ([HN](https://news.ycombinator.com/item?id=43233143)), Intel
- **314** [A CT scanner reveals surprises inside the 386 processor's ceramic package](https://www.righto.com/2025/08/intel-386-package-ct-scan.html) ([HN](https://news.ycombinator.com/item?id=44848293)), Intel
- **241** [Retrospectively Reverse-Engineering Apple's Neural Engine](https://eiln.github.io/posts/ane.html) ([HN](https://news.ycombinator.com/item?id=49670032)), Apple
- **226** [Die shots of as many CPUs and other interesting chips as possible](https://commons.wikimedia.org/wiki/User:Birdman86) ([HN](https://news.ycombinator.com/item?id=45620330)), various
- **170** [Reverse engineering the 386 processor's prefetch queue circuitry](http://www.righto.com/2025/05/386-prefetch-circuitry-reverse-engineered.html) ([HN](https://news.ycombinator.com/item?id=43946824)), Intel
- **151** [Reverse Engineering the Constants in the Pentium FPU](http://www.righto.com/2025/01/pentium-floating-point-ROM.html) ([HN](https://news.ycombinator.com/item?id=42604350)), Intel
- **143** [Apple A19 SoC die shot](https://chipwise.tech/our-portfolio/apple-a19-dieshot/) ([HN](https://news.ycombinator.com/item?id=45351437)), Apple

### printers

- **553** [Inkjet printer with DRM-free ink will be launched via a crowdfunding campaign](https://www.notebookcheck.net/Open-Printer-is-an-open-source-inkjet-printer-with-DRM-free-ink-and-roll-paper-support.1126929.0.html) ([HN](https://news.ycombinator.com/item?id=45423404)), Open Printer
- **538** [Brother accused of locking down third-party printer ink cartridges](https://www.tomshardware.com/peripherals/printers/brother-accused-of-locking-down-third-party-printer-ink-cartridges-via-firmware-updates-removing-older-firmware-versions-from-support-portals) ([HN](https://news.ycombinator.com/item?id=43261933)), Brother
- **269** [Firmware update bricks HP printers, makes them unable to use HP cartridges](https://arstechnica.com/gadgets/2025/03/firmware-update-bricks-hp-printers-makes-them-unable-to-use-hp-cartridges/) ([HN](https://news.ycombinator.com/item?id=43323923)), HP *(brand partly covered)*
- **246** [Installing a Let's Encrypt TLS certificate on a Brother printer with Certbot](https://owltec.ca/Other/Installing+a+Let%27s+Encrypt+TLS+certificate+on+a+Brother+printer+automatically+with+Certbot+(%26+Cloudflare)) ([HN](https://news.ycombinator.com/item?id=47542644)), Brother
- **230** [Rescuing old printers with an in-browser Linux VM bridged to WebUSB over USB/IP](https://printervention.app/details) ([HN](https://news.ycombinator.com/item?id=47677885)), (various)
- **188** [Show HN: Driverless print server for legacy printers, profit goes to open-source](https://printserver.ink/) ([HN](https://news.ycombinator.com/item?id=43888157)), (various)
- **186** [Getting debug access on a Brother printer over Telnet](https://inventor7777.github.io/blog/2026/10/22/debug-access-on-brother/) ([HN](https://news.ycombinator.com/item?id=50243757)), Brother
- **143** [Procolored printer drivers contained malware](https://www.neowin.net/news/this-printer-company-served-you-malware-for-months-and-dismissed-it-as-false-positives/) ([HN](https://news.ycombinator.com/item?id=44012283)), Procolored

### audio

- **551** [Bluetooth Headphone Jacking: A Key to Your Phone [video]](https://media.ccc.de/v/39c3-bluetooth-headphone-jacking-a-key-to-your-phone) ([HN](https://news.ycombinator.com/item?id=46453204)), Airoha (various brands)
- **441** [Sonos CEO steps down after app update debacle](https://www.reuters.com/business/retail-consumer/sonos-ceo-patrick-spence-steps-down-after-app-update-debacle-2025-01-13/) ([HN](https://news.ycombinator.com/item?id=42687932)), Sonos
- **280** [Porting Rockbox to an undocumented $9 Aliexpress 'YP3' MP3 Player with LLMs](https://jayd.ml/2026/11/14/rockbox-on-yp3.html) ([HN](https://news.ycombinator.com/item?id=50624446)), (AliExpress no-name)
- **266** [All clickwheel iPod games have now been preserved for posterity](https://arstechnica.com/gaming/2025/09/all-54-lost-clickwheel-ipod-games-have-now-been-preserved-for-posterity/) ([HN](https://news.ycombinator.com/item?id=45171733)), Apple
- **223** [Why Sony can't bring back its classic Walkman models](https://obsoletesony.substack.com/p/why-sony-cant-bring-back-classic-walkman) ([HN](https://news.ycombinator.com/item?id=49025766)), Sony
- **167** [16GB iPod Nano 3G Upgrade](https://tuckerosman.com/projects/16gb-ipod-nano) ([HN](https://news.ycombinator.com/item?id=49826087)), Apple
- **162** [iPod Classic 6G in QEMU](https://www.reddit.com/r/emulation/s/VL4Au2HGxq) ([HN](https://news.ycombinator.com/item?id=49611240)), Apple
- **150** [Freeing the iPod Nano 5G](https://viktorkrapivin.com/blog/nano5g-priv-prvd) ([HN](https://news.ycombinator.com/item?id=50620721)), Apple

### right-to-repair-policy

- **502** [Right to Repair laws have now been proposed in all U.S. states](https://www.ifixit.com/News/108371/right-to-repair-laws-have-now-been-introduced-in-all-50-us-states) ([HN](https://news.ycombinator.com/item?id=43161777)), Various
- **434** [The Right to Repair Is Law in Washington State](https://www.eff.org/deeplinks/2025/06/right-repair-law-washington-state) ([HN](https://news.ycombinator.com/item?id=44181421)), Various
- **262** [New EU-wide product repair rules come into force](https://www.rte.ie/news/business/2026/0824/1588931-repair-rules/) ([HN](https://news.ycombinator.com/item?id=49415621)), Various
- **210** [Louis Rossmann: We've started a foundation to bring back ownership [video]](https://www.youtube.com/watch?v=WBG6Vw3nxZs) ([HN](https://news.ycombinator.com/item?id=44214311)), FULU Foundation
- **185** [Ask HN: How do I learn practical electronic repair?](https://news.ycombinator.com/item?id=44142224) ([HN](https://news.ycombinator.com/item?id=44142224)), Various
- **182** [Fixfest is a global gathering of repairers, tinkerers, and activists](https://fixfest.therestartproject.org/) ([HN](https://news.ycombinator.com/item?id=47312329)), Restart Project
- **182** [Repair Cafe – Fix Your Broken Items](https://www.repaircafe.org/) ([HN](https://news.ycombinator.com/item?id=49339097)), Repair Cafe
- **162** [Open Repair Data Standard](https://openrepair.org/open-data/open-standard/) ([HN](https://news.ycombinator.com/item?id=48375150)), Open Repair Alliance

### disposable-vapes

- **1415** [Hosting a website on a disposable vape](https://bogdanthegeek.github.io/blog/projects/vapeserver/) ([HN](https://news.ycombinator.com/item?id=45252817)), (generic)
- **758** [There's a ridiculous amount of tech in a disposable vape](https://blog.jgc.org/2026/01/theres-ridiculous-amount-of-tech-in.html) ([HN](https://news.ycombinator.com/item?id=46591810)), (generic)
- **269** [Building a 2.5kWh battery from disposable vapes to power my workshop [video]](https://www.youtube.com/watch?v=dy-wFixuRVU) ([HN](https://news.ycombinator.com/item?id=45803601)), (generic)
- **237** [Website is hosted on a disposable vape](http://ewaste.fka.wtf/) ([HN](https://news.ycombinator.com/item?id=45243800)), (generic)

### cameras

- **1051** [Canon wants us to pay for using our own camera as a webcam](https://romanzipp.com/blog/no-you-cant-use-your-6299-canon-camera-as-a-webcam) ([HN](https://news.ycombinator.com/item?id=42735393)), Canon
- **501** [Magic Lantern Is Back](https://www.magiclantern.fm/forum/index.php?topic=27315.0) ([HN](https://news.ycombinator.com/item?id=45078315)), Canon
- **258** [The intracies of modern camera lens repair (2024)](https://salvagedcircuitry.com/sigma-45mm.html) ([HN](https://news.ycombinator.com/item?id=48420148)), Sigma
- **125** [Bring Back MiniDV with This Raspberry Pi FireWire Hat](https://www.jeffgeerling.com/blog/2026/minidv-with-raspberry-pi-firewire-hat/) ([HN](https://news.ycombinator.com/item?id=47558101)), various
- **94** [Control your Canon Camera wirelessly](https://github.com/JulianSchroden/cine_remote) ([HN](https://news.ycombinator.com/item?id=45504604)), Canon
- **48** [Show HN: Nikon F100 Film Camera Repair Notes](https://github.com/enthdegree/f100) ([HN](https://news.ycombinator.com/item?id=49306415)), Nikon
- **47** [Show HN: Reversing a Cinema Camera's Peripherals Port](https://3nt3.de/blog/reversing-fs7-comms) ([HN](https://news.ycombinator.com/item?id=45888805)), Sony
- **40** [Reverse-engineering Fujitsu M7MU RELC hardware compression](https://op-co.de/blog/posts/fujitsu_relc_compression/) ([HN](https://news.ycombinator.com/item?id=43896944)), Samsung / Fujitsu

### locks

- **1587** [10M people watched a YouTuber shim a lock; the lock company sued him – bad idea](https://arstechnica.com/tech-policy/2025/10/suing-a-popular-youtuber-who-shimmed-a-130-lock-what-could-possibly-go-wrong/) ([HN](https://news.ycombinator.com/item?id=45720376)), Proven Industries *(news only)*

### public-infrastructure

- **586** [Hackers Got Inside a Flock Camera](https://www.wired.com/story/hackers-flock-camera-data-shows-how-system-works/) ([HN](https://news.ycombinator.com/item?id=49726586)), Flock Safety *(brand partly covered)*
- **490** [Silicon Valley crosswalk buttons apparently hacked to imitate Musk, Zuck voices](https://www.paloaltoonline.com/technology/2025/04/12/silicon-valley-crosswalk-buttons-apparently-hacked-to-imitate-musk-zuckerberg-voices/) ([HN](https://news.ycombinator.com/item?id=43669151)), Polara *(news only)*
- **33** [Flock cameras are also computers – and perfectly hackable](https://neuburger.substack.com/p/flock-camera-vulnerability-its-worse) ([HN](https://news.ycombinator.com/item?id=46146104)), Flock Safety *(brand partly covered)*
- **22** [Polish Train Maker Is Suing the Hackers Who Exposed Its Anti-Repair Tricks](https://www.ifixit.com/News/112008/polish-train-maker-is-suing-the-hackers-who-exposed-its-anti-repair-tricks) ([HN](https://news.ycombinator.com/item?id=44718160)), Newag
- **19** [Norway's Public Buses Can Be Shut Down Remotely from China](https://www.carscoops.com/2025/11/norways-public-buses-can-be-shut-down-remotely-from-china/) ([HN](https://news.ycombinator.com/item?id=45805373)), Yutong
- **7** [Oslo electric buses can be stopped and switched off from China (Norwegian)](https://www.nrk.no/stor-oslo/ruters-egne-tester-viser_-oslos-elbusser-kan-fjernstyres-1.17629321) ([HN](https://news.ycombinator.com/item?id=45730622)), Yutong

### toys

- **272** [How does a pull-back car work? Illustrated teardown](https://mechanical-pencil.com/products/car) ([HN](https://news.ycombinator.com/item?id=48712289)), unbranded
- **248** [Dumping Lego NXT firmware off of an existing brick (2025)](https://arcanenibble.github.io/dumping-lego-nxt-firmware-off-of-an-existing-brick.html) ([HN](https://news.ycombinator.com/item?id=47271988)), LEGO
- **98** [Reverse engineering a 27MHz RC toy communication using RTL SDR](https://nitrojacob.wordpress.com/2025/09/03/reverse-engineering-a-27mhz-rc-toy-communication-using-rtl-sdr/) ([HN](https://news.ycombinator.com/item?id=45593213)), unbranded
- **90** [Hacking a Toniebox](https://www.schafe-sind-bessere-rasenmaeher.de/tech/hack-all-the-things-toniebox/) ([HN](https://news.ycombinator.com/item?id=44627211)), Tonies
- **71** [Show HN: Tamagotchi P1 for FPGAs](https://github.com/agg23/fpga-tamagotchi) ([HN](https://news.ycombinator.com/item?id=45737872)), Bandai
- **69** [Reverse Engineering ME2's USB with a Heat Gun and a Knife](https://github.com/coremaze/ME2-Writeup) ([HN](https://news.ycombinator.com/item?id=47816146)), unknown
- **50** [Reverse engineering a Beyblade launch tracker](https://blog.simone.computer/reverse-beyblade-launch-tracker) ([HN](https://news.ycombinator.com/item?id=50208628)), Hasbro/Takara Tomy
- **38** [My Tamagotchi is an RL agent playing Slither.io](https://nkasmanoff.github.io/#/blog/tamagotchi-rl-slitherio) ([HN](https://news.ycombinator.com/item?id=46509307)), Bandai

### power-banks

- **504** [What went wrong inside recalled Anker PowerCore 10000 power banks?](https://www.lumafield.com/article/what-went-wrong-inside-these-recalled-power-banks) ([HN](https://news.ycombinator.com/item?id=44638580)), Anker
- **260** [What's Hiding Inside Haribo's Power Bank and Headphones?](https://www.lumafield.com/first-article/posts/whats-hiding-inside-haribos-power-bank-and-headphones) ([HN](https://news.ycombinator.com/item?id=46071317)), Haribo (promo)

### sewing-embroidery

- **743** [Show HN: My $300 embroidery machine needed a subscription, so I built my own app](https://github.com/simpsoka/zigzag) ([HN](https://news.ycombinator.com/item?id=50470488)), Unknown ($300 embroidery machine)

## 2. Gaps inside existing categories

### phones: 79 new stories, 10058 points (50 more on brands already covered)

Uncovered brands: Apple (2834), Google (1099), Samsung (846), Volkswagen (786), Fairphone (508), Garmin (390), Casio (248), Meta (179), Pine64 (172)

- **1123** [Today, we hacked what we'd set out to hack: the iPhone](https://blog.calif.io/p/iphone) ([HN](https://news.ycombinator.com/item?id=50211474)), Apple
- **846** [Samsung embeds IronSource spyware app on phones across WANA](https://smex.org/open-letter-to-samsung-end-forced-israeli-app-installations-in-the-wana-region/) ([HN](https://news.ycombinator.com/item?id=44334167)), Samsung
- **786** [Volkswagen started blocking GrapheneOS users](https://discuss.grapheneos.org/d/35949-volkswagen-app?page=3) ([HN](https://news.ycombinator.com/item?id=48571526)), Volkswagen
- **537** [Run full iOS 16.5 firmware on Android Devices](https://github.com/oosexgang/hackios-xnu-kernel) ([HN](https://news.ycombinator.com/item?id=50196718)), Apple/Android
- **464** [Leaker reveals which Pixels are vulnerable to Cellebrite phone hacking](https://arstechnica.com/gadgets/2025/10/leaker-reveals-which-pixels-are-vulnerable-to-cellebrite-phone-hacking/) ([HN](https://news.ycombinator.com/item?id=45766501)), Google *(news only)*
- **438** [Doom has been ported to an earbud](https://doombuds.com) ([HN](https://news.ycombinator.com/item?id=46753484)), (see site)
- **360** [iFixit iPhone Air teardown](https://www.ifixit.com/News/113171/iphone-air-teardown) ([HN](https://news.ycombinator.com/item?id=45319690)), Apple
- **337** [Show HN: Rotary Phone Dial Linux Kernel Driver](https://gitlab.com/sephalon/rotary_dial_kmod) ([HN](https://news.ycombinator.com/item?id=44080803)), various
- **326** [GarminDB](https://github.com/tcgoetz/GarminDB) ([HN](https://news.ycombinator.com/item?id=42912515)), Garmin
- **324** [iOS 26.3 brings AirPods-like pairing to third-party devices in EU under DMA](https://www.macrumors.com/2025/12/22/ios-26-3-dma-airpods-pairing/) ([HN](https://news.ycombinator.com/item?id=46362927)), Apple

### pcs: 126 new stories, 21919 points (31 more on brands already covered)

Uncovered brands: Apple (3962), Nvidia (1484), Lenovo (1341), Synology (1037), Logitech (1030), Synaptics (746), Creative (700), AMD (631), Asus (597)

- **1037** [Synology reverses policy banning third-party HDDs](https://www.guru3d.com/story/synology-reverses-policy-banning-thirdparty-hdds-after-nas-sales-plummet/) ([HN](https://news.ycombinator.com/item?id=45513485)), Synology
- **929** [Using Claude Code to modernize a 25-year-old kernel driver](https://dmitrybrant.com/2025/09/07/using-claude-code-to-modernize-a-25-year-old-kernel-driver) ([HN](https://news.ycombinator.com/item?id=45163362)), various
- **859** [Defeating a 40-year-old copy protection dongle](https://dmitrybrant.com/2026/02/01/defeating-a-40-year-old-copy-protection-dongle) ([HN](https://news.ycombinator.com/item?id=46849567)), unknown
- **840** [What I run on my $10 USD OpenStick homelab](https://blog.bosscher.ch/posts/openstick/) ([HN](https://news.ycombinator.com/item?id=50406670)), (generic Qualcomm)
- **700** [Pwnd Blaster: Hacking your PC using your speaker without ever touching it](https://blog.nns.ee/2026/06/03/katana-badusb/) ([HN](https://news.ycombinator.com/item?id=48382310)), Creative
- **617** [Nvidia RTX Spark encrypted firmware slows inference speed to 35% on Linux](https://www.mindstudio.ai/blog/linux-nvidia-rtx-spark-laptop) ([HN](https://news.ycombinator.com/item?id=50362905)), Nvidia
- **563** [Asahi Linux on M3](https://asahilinux.org/2026/09/m2-episode-1/) ([HN](https://news.ycombinator.com/item?id=49586698)), Apple
- **527** [Apple approves driver that lets Nvidia eGPUs work with Arm Macs](https://twitter.com/__tinygrad__/status/2039213719155310736) ([HN](https://news.ycombinator.com/item?id=47640380)), Apple / Nvidia
- **520** [Lenovo's new ThinkPads score 10/10 for repairability](https://www.ifixit.com/News/115827/new-thinkpads-score-perfect-10-repairability) ([HN](https://news.ycombinator.com/item?id=47240694)), Lenovo
- **493** [Synaptics patent claims stop work on DisplayLink drivers](https://lwn.net/SubscriberLink/1102549/acbc92e00cee3a3f/) ([HN](https://news.ycombinator.com/item?id=50443824)), Synaptics

### consoles: 31 new stories, 6347 points (50 more on brands already covered)

Uncovered brands: Valve (2394), Nintendo (2281), Sega (739), Sony (285), Lego (273), Atari (208), Anbernic (156), Microsoft (5)

- **1747** [Valve releases Steam Controller CAD files under Creative Commons license](https://www.digitalfoundry.net/news/2026/05/valve-releases-steam-controller-cad-files-under-creative-commons-license) ([HN](https://news.ycombinator.com/item?id=48037555)), Valve
- **869** [I replaced Animal Crossing's dialogue with a live LLM by hacking GameCube memory](https://joshfonseca.com/blogs/animal-crossing-llm) ([HN](https://news.ycombinator.com/item?id=45192655)), Nintendo
- **367** [Nintendo announces new product revisions in Europe with replaceable batteries](https://www.nintendo.com/en-gb/Support/Nintendo-Switch-2/Information-about-upcoming-battery-related-revisions-to-some-Nintendo-products-3132901.html) ([HN](https://news.ycombinator.com/item?id=48804193)), Nintendo
- **308** [Bento: A Steam Deck in a Keyboard](https://github.com/lunchbox-computer/bento) ([HN](https://news.ycombinator.com/item?id=44313379)), Valve
- **305** [The Steam Deck is software-freedom friendly](https://isomorphism.xyz/blog/2024/steam-deck/) ([HN](https://news.ycombinator.com/item?id=43567923)), Valve
- **285** [Original Sony PlayStation 2 security chip 'broken wide open' after 26 years](https://www.tomshardware.com/video-games/playstation/26-year-old-sony-ps2-security-chip-broken-wide-open-after-four-years-of-effort-reverse-engineering-enthusiast-successfully-unlocks-cxp102064-mechacon-chip) ([HN](https://news.ycombinator.com/item?id=49725356)), Sony
- **273** [I turned the Lego Game Boy into a working Game Boy](https://blog.nataliethenerd.com/i-turned-the-lego-game-boy-into-a-working-game-boy-part-1/) ([HN](https://news.ycombinator.com/item?id=45463319)), Lego/Nintendo
- **243** [Introduction to Nintendo DS Programming](https://www.patater.com/files/projects/manual/manual.html) ([HN](https://news.ycombinator.com/item?id=47685644)), Nintendo
- **240** [Libgodc: Write Go Programs for Sega Dreamcast](https://github.com/drpaneas/libgodc) ([HN](https://news.ycombinator.com/item?id=46420672)), Sega
- **215** [Linux for the Sega MegaDrive](https://github.com/LinuxMD/linuxmd) ([HN](https://news.ycombinator.com/item?id=48720186)), Sega

### cars: 33 new stories, 4986 points (40 more on brands already covered)

Uncovered brands: Renault (950), Subaru (548), Honda (414), BMW (355), Tata Motors (273), Volkswagen (186), Toyota (135), Jeep (125), Ford (107)

- **950** [Jailbreaking my car's navigation system just so I can change the time](https://blog.nns.ee/2026/11/02/renault-hack/) ([HN](https://news.ycombinator.com/item?id=50339288)), Renault
- **828** [New York Bans Subscription and Post-Purchase Fees on Cars](https://www.governor.ny.gov/news/money-your-pockets-governor-hochul-signs-bill-restricting-exploitative-vehicle-subscription) ([HN](https://news.ycombinator.com/item?id=50622774)), Various
- **548** [Hacking Subaru: Tracking and controlling cars via the admin panel](https://samcurry.net/hacking-subaru) ([HN](https://news.ycombinator.com/item?id=42803279)), Subaru
- **414** [Honda Civics and the Evil Valet](https://juniperspring.org/posts/honda-evil-valet/) ([HN](https://news.ycombinator.com/item?id=48523080)), Honda *(news only)*
- **273** [Hacking India's largest automaker: Tata Motors](https://eaton-works.com/2025/10/28/tata-motors-hack/) ([HN](https://news.ycombinator.com/item?id=45741569)), Tata Motors
- **266** [Malware infects Android-based automotive head unit firmware](https://securelist.com/android-head-unit-malware/121106/) ([HN](https://news.ycombinator.com/item?id=49408550)), (aftermarket Android)
- **186** [Volkswagen locks horsepower behind paid subscription](https://www.autoexpress.co.uk/volkswagen/367566/forget-netflix-volkswagen-locks-horsepower-behind-paid-subscription) ([HN](https://news.ycombinator.com/item?id=44921945)), Volkswagen *(news only)*
- **164** [BMW's Newest "Innovation" Is a Logo-Shaped Middle Finger to Right to Repair](https://www.ifixit.com/News/115528/bmws-newest-innovation-is-a-logo-shaped-middle-finger-to-right-to-repair) ([HN](https://news.ycombinator.com/item?id=46896427)), BMW
- **135** [Toyota runs a car-hacking event to boost security (2024)](https://toyotatimes.jp/en/spotlights/1061.html) ([HN](https://news.ycombinator.com/item?id=45470206)), Toyota
- **115** [House vote keeps federal "kill switch" vehicle mandate](https://reclaimthenet.org/house-vote-keeps-federal-kill-switch-vehicle-mandat) ([HN](https://news.ycombinator.com/item?id=46736048)), Various

### home: 22 new stories, 1754 points (36 more on brands already covered)

Uncovered brands: IKEA (291), Chamberlain (228), no-name (144), Logitech (138), Withings (94), Kmart (92), Futurehome (86), Dreo (64), Hanwha (31), Ubiquiti (13)

- **318** [Hacking a Smart Home Device (2024)](https://jmswrnr.com/blog/hacking-a-smart-home-device) ([HN](https://news.ycombinator.com/item?id=43688658)), unknown
- **291** [Show HN: Remote-Controlled IKEA Deathstar Lamp](https://gitlab.com/sephalon/deathstar_lamp) ([HN](https://news.ycombinator.com/item?id=43809841)), IKEA
- **172** [Dumping an AES key from a MyQ garage opener to stop rebooting when offline](https://kusha.me/blog/stop_myq_homebridge_819lmb_rebooting/) ([HN](https://news.ycombinator.com/item?id=50525260)), Chamberlain (MyQ)
- **137** [Taking another shot at the cheap IP camera, part 2](https://ericswpark.com/blog/2026/2026-11-09-ip-camera-pt2/) ([HN](https://news.ycombinator.com/item?id=50426294)), no-name
- **125** [I hacked my clock to control my focus](https://www.paepper.com/blog/posts/how-i-hacked-my-clock-to-control-my-focus.md/) ([HN](https://news.ycombinator.com/item?id=43958082)), unknown
- **94** [I Connected My Withings Body+ to Home Assistant with an ESP32](https://didac.dev/blog/i-made-my-withings-scale-sync-to-home-assistant-without-the-cloud) ([HN](https://news.ycombinator.com/item?id=49550436)), Withings
- **93** [Logitech Harmony IR code online database archive](https://github.com/pickysysadmin/logitech-harmony-ir-archive) ([HN](https://news.ycombinator.com/item?id=50519778)), Logitech
- **92** [Kmart lied to me, so I hacked their lamp [video]](https://www.youtube.com/watch?v=E_6Y1iip3p0) ([HN](https://news.ycombinator.com/item?id=43666949)), Kmart (Anko)
- **87** [Show HN: I turned my iPhone and a $20 smart plug into an f-stop timer](https://peterszentkiralyi.eu/darkplug/) ([HN](https://news.ycombinator.com/item?id=49978595)), unknown
- **86** [Futurehome smart hub owners must pay new $117 subscription or lose access](https://arstechnica.com/gadgets/2025/07/bankrupt-futurehome-suddenly-makes-its-smart-home-hub-a-subscription-service/) ([HN](https://news.ycombinator.com/item?id=44726000)), Futurehome

### orphans: 25 new stories, 4737 points (14 more on brands already covered)

Uncovered brands: Bose (2545), Google (492), Amazon (461), Motorola (238), Nintendo (114), TRMNL (99), Monarch Tractor (10), Google Nest (10)

- **2532** [Bose has released API docs and opened the API for its EoL SoundTouch speakers](https://arstechnica.com/gadgets/2026/01/bose-open-sources-its-soundtouch-home-theater-smart-speakers-ahead-of-eol/) ([HN](https://news.ycombinator.com/item?id=46541892)), Bose
- **487** [Right to root access](https://medhir.com/blog/right-to-root-access) ([HN](https://news.ycombinator.com/item?id=42677835)), (general)
- **359** [Google breaks promise to provide 10 years of updates to Chromebooks](https://www.osnews.com/story/146052/google-breaks-promise-to-provide-10-years-of-updates-to-chromebooks/) ([HN](https://news.ycombinator.com/item?id=49920997)), Google
- **238** [Motorola effectively bricked its entire line of WiFi routers without explanation](https://mashable.com/tech/motorola-wifi-routers-stop-working-motosync-plus-app-down) ([HN](https://news.ycombinator.com/item?id=48425611)), Motorola (Minim)
- **234** [Kindle loyalists scramble as Amazon turns page on old e-readers](https://www.reuters.com/business/retail-consumer/kindle-loyalists-scramble-amazon-turns-page-old-e-readers-2026-05-19/) ([HN](https://news.ycombinator.com/item?id=48194645)), Amazon
- **179** [Bringing a decade old bicycle navigator back to life with open source software](https://raymii.org/s/blog/Bringing_a_Decade_Old_Bicycle_Navigator_Back_to_Life_with_Open_Source_Software_and_DOOM.html) ([HN](https://news.ycombinator.com/item?id=44693129)), (see post)
- **114** [Patching the Wii News Channel to serve local news (2025)](https://raulnegron.me/2025/wii-news-pr/) ([HN](https://news.ycombinator.com/item?id=46645941)), Nintendo
- **99** [The Unbrickable Pledge](https://usetrmnl.com/blog/the-unbrickable-pledge) ([HN](https://news.ycombinator.com/item?id=43097747)), TRMNL
- **78** [Got an Old Kindle? It Might Not Work Anymore](https://www.nytimes.com/wirecutter/reviews/older-kindle-support-ending/) ([HN](https://news.ycombinator.com/item?id=47828427)), Amazon
- **72** [Kindle to end store downloads and registering for 1st-5th gen kindles in May](https://www.reddit.com/r/kindle/s/xg8uCdAWU3) ([HN](https://news.ycombinator.com/item?id=47678320)), Amazon

### tvs: 23 new stories, 1200 points (36 more on brands already covered)

Uncovered brands: Amazon (303), Roku (278), Vizio (271), unbranded Chinese (89), TCL (59), Sony (16)

- **182** [Newly purchased Vizio TVs now require Walmart accounts to use smart features](https://arstechnica.com/gadgets/2026/03/newly-purchased-vizio-tvs-now-require-walmart-accounts-to-use-smart-features/) ([HN](https://news.ycombinator.com/item?id=47530981)), Vizio / Walmart
- **179** [Making a dumb TV just smart enough](https://qsantos.fr/2026/11/19/making-a-dumb-tv-just-smart-enough/) ([HN](https://news.ycombinator.com/item?id=50622934)), unknown
- **139** [Roku LT Operating System open source distribution](https://blog.roku.com/developer/roku-lt-os) ([HN](https://news.ycombinator.com/item?id=48378495)), Roku
- **102** [Fire TV: Amazon to block piracy apps in the future](https://www.heise.de/en/news/Fire-TV-Amazon-to-block-piracy-apps-in-the-future-10964878.html) ([HN](https://news.ycombinator.com/item?id=45774284)), Amazon
- **95** [Amazon won't release Fire Sticks that support sideloading anymore](https://arstechnica.com/gadgets/2026/04/amazon-wont-release-fire-sticks-that-support-sideloading-anymore/) ([HN](https://news.ycombinator.com/item?id=47816954)), Amazon
- **95** [Amazon has launched a major global crackdown on Fire Stick piracy](https://www.the-sun.com/tech/15422622/amazon-fire-tv-stick-dodgy-apps-block-piracy-streaming/) ([HN](https://news.ycombinator.com/item?id=45794455)), Amazon
- **89** [Reverse engineering Android malware from popular Chinese projectors](https://zanestjohn.com/blog/reing-with-claude-code) ([HN](https://news.ycombinator.com/item?id=48174465)), unbranded Chinese
- **88** [Awful: Roku tests autoplaying ads loading before the home screen](https://arstechnica.com/gadgets/2025/03/roku-says-unpopular-autoplay-ads-are-just-a-test/) ([HN](https://news.ycombinator.com/item?id=43392929)), Roku
- **62** [$20M in Fines and Vizio Smart TVs Opt Out of Spying Option Does Nothing](https://pcper.com/2026/11/20-million-in-fines-and-still-vizio-smart-tvs-opt-out-of-spying-option-does-nothing/) ([HN](https://news.ycombinator.com/item?id=50357236)), Vizio
- **59** [Show HN: Autonomous root for Tcl Android TV via CVE-2022-22706](https://gitlab.com/c4psu13/mali-pagecache-root) ([HN](https://news.ycombinator.com/item?id=50220042)), TCL

### appliances: 32 new stories, 4765 points (5 more on brands already covered)

Uncovered brands: Samsung (1837), Coway (806), Xiaomi (156), LG (112), Whirlpool (35), Dyson (34), APsystems (17), Marstek (16)

- **962** [Man discovers his parents' coffee machine used 1TB of data in 10 days](https://www.dexerto.com/entertainment/man-discovers-his-parents-coffee-machine-used-1tb-of-data-in-10-days-3416399/) ([HN](https://news.ycombinator.com/item?id=49995495)), unknown
- **806** [Reverse engineering my Coway air purifier to ditch the cloud](https://scottjg.com/posts/2026-11-11-reverse-engineering-my-coway-air-purifier-to-ditch-the-cloud/) ([HN](https://news.ycombinator.com/item?id=50474959)), Coway
- **629** [Samsung makes ads on smart fridges official with upcoming software update](https://arstechnica.com/gadgets/2025/10/samsung-makes-ads-on-3499-smart-fridges-official-with-upcoming-software-update/) ([HN](https://news.ycombinator.com/item?id=45737338)), Samsung
- **543** [Schizophrenia sufferer mistakes smart fridge ad for psychotic episode](https://old.reddit.com/r/LegalAdviceUK/comments/1pc7999/my_schizophrenic_sister_hospitalised_herself/) ([HN](https://news.ycombinator.com/item?id=46171425)), Samsung
- **371** [I hacked my washing machine](https://nexy.blog/2025/07/27/how-i-hacked-my-washing-machine/) ([HN](https://news.ycombinator.com/item?id=44704270)), unknown
- **247** [Samsung accidentally freezes its smart fridges with a software update](https://www.androidauthority.com/samsung-accidentally-freezes-its-smart-fridges-with-a-software-update-3714472/) ([HN](https://news.ycombinator.com/item?id=49815381)), Samsung
- **156** [Freeing a Xiaomi humidifier from the cloud](https://0l.de/blog/2025/11/xiaomi-humidifier/) ([HN](https://news.ycombinator.com/item?id=46241368)), Xiaomi
- **127** [Microwave Oven Failure: Spontaneously turned on by its LED display (2024)](https://blog.stuffedcow.net/2024/06/microwave-failure-spontaneously-turns-on/) ([HN](https://news.ycombinator.com/item?id=46979936)), unknown
- **126** [Samsung confirms its smart fridges will start showing you ads](https://www.androidauthority.com/samsung-confirms-smart-refrigerator-ads-are-coming-3598848/) ([HN](https://news.ycombinator.com/item?id=45291107)), Samsung
- **112** [Homeowner baffled after washing machine uses 3.6GB of internet data a day (2024)](https://www.newsweek.com/homeowner-baffled-washing-machine-uses-3-6gb-internet-1862675) ([HN](https://news.ycombinator.com/item?id=45368210)), LG

### tools: 17 new stories, 3058 points (5 more on brands already covered)

Uncovered brands: Apple (1080), Espressif (844), Flipper Devices (275), Flipper (244), Qualcomm (242), ST (6)

- **505** [Turning a Bluetooth device into an Apple AirTag without root privileges](https://nroottag.github.io/) ([HN](https://news.ycombinator.com/item?id=43196207)), Apple
- **459** [Openhaystack: Build 'AirTags' – track Bluetooth devices via Apple's network](https://github.com/seemoo-lab/openhaystack) ([HN](https://news.ycombinator.com/item?id=42835772)), Apple
- **371** [Undocumented backdoor found in Bluetooth chip used by a billion devices](https://www.bleepingcomputer.com/news/security/undocumented-backdoor-found-in-bluetooth-chip-used-by-a-billion-devices/) ([HN](https://news.ycombinator.com/item?id=43301369)), Espressif
- **326** [More than 135 open hardware devices flashable with your own firmware](https://openhardware.directory) ([HN](https://news.ycombinator.com/item?id=47369883)), (various)
- **270** [Flipper Zero Geiger Counter](https://kasiin.top/blog/2025-08-04-flipper_zero_geiger_counter_module/) ([HN](https://news.ycombinator.com/item?id=45289453)), Flipper Devices
- **244** [NYC Mayoral Inauguration bans Raspberry Pi and Flipper Zero alongside explosives](https://blog.adafruit.com/2025/12/30/nyc-mayoral-inauguration-bans-raspberry-pi-and-flipper-zero-alongside-explosives/) ([HN](https://news.ycombinator.com/item?id=46438828)), Flipper / Raspberry Pi
- **242** [The hidden JTAG in a Qualcomm/Snapdragon device's USB port](https://www.linaro.org/blog/hidden-jtag-qualcomm-snapdragon-usb/) ([HN](https://news.ycombinator.com/item?id=44426428)), Qualcomm
- **225** [ESP32 Undocumented Bluetooth Commands: Clearing the Air](https://developer.espressif.com/blog/2025/03/esp32-bluetooth-clearing-the-air/) ([HN](https://news.ycombinator.com/item?id=43330331)), Espressif
- **155** [Liberating Bluetooth on the ESP32](https://exquisite.tube/w/mEzF442Q4hUXnhQ8HmfZuq) ([HN](https://news.ycombinator.com/item?id=46406098)), Espressif
- **116** [Show HN: Undetectag, track stolen items with AirTag](https://undetectag.com/) ([HN](https://news.ycombinator.com/item?id=43996251)), Apple

### medical: 11 new stories, 1841 points (5 more on brands already covered)

Uncovered brands: Tandem (504), Dexcom (31), Permobil (17), WHILL (7)

- **620** [My smart sleep mask broadcasts users' brainwaves to an open MQTT broker](https://aimilios.bearblog.dev/reverse-engineering-sleep-mask/) ([HN](https://news.ycombinator.com/item?id=47015294)), (see post)
- **504** [My insulin pump controller uses the Linux kernel. It also violates the GPL](https://old.reddit.com/r/linux/comments/1puojsr/the_device_that_controls_my_insulin_pump_uses_the/) ([HN](https://news.ycombinator.com/item?id=46395184)), Tandem/Insulet (controller)
- **349** [I didn't reverse-engineer the protocol for my blood pressure monitor in 24 hours](https://james.belchamber.com/articles/blood-pressure-monitor-reverse-engineering/) ([HN](https://news.ycombinator.com/item?id=45893095)), (see post)
- **196** [Having your insulin pump die while you're on vacation](https://blog.lauramichet.com/what-its-like-to-have-the-machine-that-keeps-you-alive-die-while-youre-on-vacation/) ([HN](https://news.ycombinator.com/item?id=48313427)), unknown
- **59** [Code and Trust: Vibrators to Pacemakers](https://punkx.org/jackdoe/code-and-trust.html) ([HN](https://news.ycombinator.com/item?id=44484579)), various
- **51** [Patching Pulse Oximeter Firmware](https://stefan-gloor.ch/pulseoximeter-hack) ([HN](https://news.ycombinator.com/item?id=46107897)), (see post) *(news only)*
- **26** [Dexcom forces ToS\Privacy Policy acceptance to see glucose levels](https://www.reddit.com/r/diabetes_t1/comments/1x4lwdl/dexcom_apps_new_terms_and_conditions/) ([HN](https://news.ycombinator.com/item?id=50105419)), Dexcom
- **17** [Wheelchair Users Are Finally Winning the Right to Repair](https://www.motherjones.com/politics/2025/08/power-wheelchair-duopoly-right-repair-law/) ([HN](https://news.ycombinator.com/item?id=44838451)), Permobil / Sunrise
- **7** [Hacking Wheelchairs over Bluetooth](https://www.securityweek.com/researchers-expose-whill-wheelchair-safety-risks-via-remote-hacking/) ([HN](https://news.ycombinator.com/item?id=46630076)), WHILL *(news only)*
- **7** [Louis Rossman – Wheelchairs have paywalls and digital locks now [video]](https://www.youtube.com/watch?v=5yWcXPDJQ7k) ([HN](https://news.ycombinator.com/item?id=46445567)), Various

### music: 3 new stories, 547 points (6 more on brands already covered)

Uncovered brands: Yamaha (100)

- **299** [Ask HN: Fable hacked my piano, can I release the results?](https://news.ycombinator.com/item?id=49577129) ([HN](https://news.ycombinator.com/item?id=49577129)), unknown
- **148** [Patching my guitar amp's firmware](https://mforney.org/blog/2026-05-28-patching-my-guitar-amps-firmware.html) ([HN](https://news.ycombinator.com/item?id=48349404)), (see post)
- **100** [Hacking the Yamaha DX9 to Turn It into a DX7 (2023)](https://ajxs.me/blog/Hacking_the_Yamaha_DX9_To_Turn_It_Into_a_DX7.html) ([HN](https://news.ycombinator.com/item?id=42762161)), Yamaha

### bikes: 2 new stories, 280 points (3 more on brands already covered)

Uncovered brands: unbranded (201), Lyft (79)

- **201** [I hacked into the worst e-bike and fixed it [video]](https://www.youtube.com/watch?v=hPrtVGimBYs) ([HN](https://news.ycombinator.com/item?id=48479957)), unbranded
- **79** [Reverse engineering Lyft Bikes for fun (and profit?)](https://ilanbigio.com/blog/lyft-bikes.html) ([HN](https://news.ycombinator.com/item?id=46721703)), Lyft

## 3. The 40 biggest stories the index does not have

- **2935** [Show HN: I replaced a $120k bowling center system with $1,600 in ESP32s](https://news.ycombinator.com/item?id=48968606) ([HN](https://news.ycombinator.com/item?id=48968606)), bowling scoring system (unnamed vendor) · commercial-equipment
- **2532** [Bose has released API docs and opened the API for its EoL SoundTouch speakers](https://arstechnica.com/gadgets/2026/01/bose-open-sources-its-soundtouch-home-theater-smart-speakers-ahead-of-eol/) ([HN](https://news.ycombinator.com/item?id=46541892)), Bose · orphans
- **2320** [Alberta startup sells no-tech tractors for half price](https://wheelfront.com/this-alberta-startup-sells-no-tech-tractors-for-half-price/) ([HN](https://news.ycombinator.com/item?id=47865868)), Ursa Ag · farm-equipment
- **1758** [How I bypassed Amazon's Kindle web DRM](https://blog.pixelmelt.dev/kindle-web-drm/) ([HN](https://news.ycombinator.com/item?id=45610226)), Amazon *(news only)* · e-readers
- **1747** [Valve releases Steam Controller CAD files under Creative Commons license](https://www.digitalfoundry.net/news/2026/05/valve-releases-steam-controller-cad-files-under-creative-commons-license) ([HN](https://news.ycombinator.com/item?id=48037555)), Valve · consoles
- **1587** [10M people watched a YouTuber shim a lock; the lock company sued him – bad idea](https://arstechnica.com/tech-policy/2025/10/suing-a-popular-youtuber-who-shimmed-a-130-lock-what-could-possibly-go-wrong/) ([HN](https://news.ycombinator.com/item?id=45720376)), Proven Industries *(news only)* · locks
- **1415** [Hosting a website on a disposable vape](https://bogdanthegeek.github.io/blog/projects/vapeserver/) ([HN](https://news.ycombinator.com/item?id=45252817)), (generic) · disposable-vapes
- **1377** [All Kindles can now be jailbroken](https://kindlemodding.org/jailbreaking/WinterBreak/) ([HN](https://news.ycombinator.com/item?id=43073969)), Amazon · e-readers
- **1123** [Today, we hacked what we'd set out to hack: the iPhone](https://blog.calif.io/p/iphone) ([HN](https://news.ycombinator.com/item?id=50211474)), Apple · phones
- **1051** [Canon wants us to pay for using our own camera as a webcam](https://romanzipp.com/blog/no-you-cant-use-your-6299-canon-camera-as-a-webcam) ([HN](https://news.ycombinator.com/item?id=42735393)), Canon · cameras
- **1037** [Synology reverses policy banning third-party HDDs](https://www.guru3d.com/story/synology-reverses-policy-banning-thirdparty-hdds-after-nas-sales-plummet/) ([HN](https://news.ycombinator.com/item?id=45513485)), Synology · pcs
- **962** [Man discovers his parents' coffee machine used 1TB of data in 10 days](https://www.dexerto.com/entertainment/man-discovers-his-parents-coffee-machine-used-1tb-of-data-in-10-days-3416399/) ([HN](https://news.ycombinator.com/item?id=49995495)), unknown · appliances
- **950** [Jailbreaking my car's navigation system just so I can change the time](https://blog.nns.ee/2026/11/02/renault-hack/) ([HN](https://news.ycombinator.com/item?id=50339288)), Renault · cars
- **929** [Using Claude Code to modernize a 25-year-old kernel driver](https://dmitrybrant.com/2025/09/07/using-claude-code-to-modernize-a-25-year-old-kernel-driver) ([HN](https://news.ycombinator.com/item?id=45163362)), various · pcs
- **919** [Your ePub Is fine](https://andreklein.net/your-epub-is-fine-kobo-disagrees-blame-adobe/) ([HN](https://news.ycombinator.com/item?id=48533848)), Rakuten Kobo · e-readers
- **918** [Hackers activate automatic defrosting in supermarket fridges across Europe](https://www.tomshardware.com/tech-industry/cyber-security/unprecedented-cyberattack-cripples-supermarket-fridges-across-europe-as-hackers-activate-automatic-defrosting-delivery-and-store-prices-also-impacted-by-incident) ([HN](https://news.ycombinator.com/item?id=50055304)), unknown *(news only)* · commercial-equipment
- **869** [I replaced Animal Crossing's dialogue with a live LLM by hacking GameCube memory](https://joshfonseca.com/blogs/animal-crossing-llm) ([HN](https://news.ycombinator.com/item?id=45192655)), Nintendo · consoles
- **859** [Defeating a 40-year-old copy protection dongle](https://dmitrybrant.com/2026/02/01/defeating-a-40-year-old-copy-protection-dongle) ([HN](https://news.ycombinator.com/item?id=46849567)), unknown · pcs
- **846** [Samsung embeds IronSource spyware app on phones across WANA](https://smex.org/open-letter-to-samsung-end-forced-israeli-app-installations-in-the-wana-region/) ([HN](https://news.ycombinator.com/item?id=44334167)), Samsung · phones
- **840** [Root shell on a credit card terminal](https://stefan-gloor.ch/yomani-hack) ([HN](https://news.ycombinator.com/item?id=44150803)), Worldline · commercial-equipment
- **840** [What I run on my $10 USD OpenStick homelab](https://blog.bosscher.ch/posts/openstick/) ([HN](https://news.ycombinator.com/item?id=50406670)), (generic Qualcomm) · pcs
- **828** [New York Bans Subscription and Post-Purchase Fees on Cars](https://www.governor.ny.gov/news/money-your-pockets-governor-hochul-signs-bill-restricting-exploitative-vehicle-subscription) ([HN](https://news.ycombinator.com/item?id=50622774)), Various · cars
- **806** [Reverse engineering my Coway air purifier to ditch the cloud](https://scottjg.com/posts/2026-11-11-reverse-engineering-my-coway-air-purifier-to-ditch-the-cloud/) ([HN](https://news.ycombinator.com/item?id=50474959)), Coway · appliances
- **786** [Volkswagen started blocking GrapheneOS users](https://discuss.grapheneos.org/d/35949-volkswagen-app?page=3) ([HN](https://news.ycombinator.com/item?id=48571526)), Volkswagen · phones
- **758** [There's a ridiculous amount of tech in a disposable vape](https://blog.jgc.org/2026/01/theres-ridiculous-amount-of-tech-in.html) ([HN](https://news.ycombinator.com/item?id=46591810)), (generic) · disposable-vapes
- **752** [KOReader](https://koreader.rocks/) ([HN](https://news.ycombinator.com/item?id=49095865)), various · e-readers
- **743** [Show HN: My $300 embroidery machine needed a subscription, so I built my own app](https://github.com/simpsoka/zigzag) ([HN](https://news.ycombinator.com/item?id=50470488)), Unknown ($300 embroidery machine) · sewing-embroidery
- **726** [FreeInk: Open ecosystem for e-readers](https://freeink.org/) ([HN](https://news.ycombinator.com/item?id=48996318)), various · e-readers
- **706** [I spent $266 and four AI models to own my tablet. GLM-5.3 finished it in a day](https://ericpardee.github.io/fire-hd-ownership/) ([HN](https://news.ycombinator.com/item?id=49409073)), Amazon · e-readers
- **700** [Pwnd Blaster: Hacking your PC using your speaker without ever touching it](https://blog.nns.ee/2026/06/03/katana-badusb/) ([HN](https://news.ycombinator.com/item?id=48382310)), Creative · pcs
- **662** [Kobo can run apps now](https://bandarlabs.github.io/Cobalt/) ([HN](https://news.ycombinator.com/item?id=49390427)), Rakuten Kobo · e-readers
- **653** [Synology Lost the Plot with Hard Drive Locking Move](https://www.servethehome.com/synology-lost-the-plot-with-hard-drive-locking-move/) ([HN](https://news.ycombinator.com/item?id=43734706)), Synology · pcs (NAS)
- **633** [Fable turned reMarkable into Tom Riddle's diary from Harry Potter](https://github.com/MaximeRivest/Riddle) ([HN](https://news.ycombinator.com/item?id=48811591)), reMarkable · e-readers
- **629** [Samsung makes ads on smart fridges official with upcoming software update](https://arstechnica.com/gadgets/2025/10/samsung-makes-ads-on-3499-smart-fridges-official-with-upcoming-software-update/) ([HN](https://news.ycombinator.com/item?id=45737338)), Samsung · appliances
- **620** [My smart sleep mask broadcasts users' brainwaves to an open MQTT broker](https://aimilios.bearblog.dev/reverse-engineering-sleep-mask/) ([HN](https://news.ycombinator.com/item?id=47015294)), (see post) · medical
- **617** [Nvidia RTX Spark encrypted firmware slows inference speed to 35% on Linux](https://www.mindstudio.ai/blog/linux-nvidia-rtx-spark-laptop) ([HN](https://news.ycombinator.com/item?id=50362905)), Nvidia · pcs
- **609** [OpenMower – An open source lawn mower](https://github.com/ClemensElflein/OpenMower) ([HN](https://news.ycombinator.com/item?id=44946996)), YardForce · garden-robots
- **563** [Asahi Linux on M3](https://asahilinux.org/2026/09/m2-episode-1/) ([HN](https://news.ycombinator.com/item?id=49586698)), Apple · pcs
- **553** [Inkjet printer with DRM-free ink will be launched via a crowdfunding campaign](https://www.notebookcheck.net/Open-Printer-is-an-open-source-inkjet-printer-with-DRM-free-ink-and-roll-paper-support.1126929.0.html) ([HN](https://news.ycombinator.com/item?id=45423404)), Open Printer · printers
- **551** [Bluetooth Headphone Jacking: A Key to Your Phone [video]](https://media.ccc.de/v/39c3-bluetooth-headphone-jacking-a-key-to-your-phone) ([HN](https://news.ycombinator.com/item?id=46453204)), Airoha (various brands) · audio
