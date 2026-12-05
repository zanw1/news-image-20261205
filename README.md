# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/zanw1/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/zanw1/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Sum up Saturday 5 December 2026's world news in one image: a newspaper
front page with six verified stories — the mystery leaflet plane over
Havana, 62 killed in Papua unrest, Bolton sentenced to six months, five
dead in the Sarov nuclear-centre blast, the US destroying a second Iranian
sea drone in Hormuz, and Lagarde to chair the World Economic Forum — plus
an ALSO TODAY footer (Epstein-files bill, Kim's return, Japan's same-sex
marriage ruling, Ebola past 12,500 cases). Every story was corroborated
by at least one of Reuters / CNN / WSJ / Al Jazeera / Xinhua / AP; see
research.md for sources.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22+, standard library only) first self-checks `entry.png`
against the contest gate — whole PNG, 1024×1024, under 1 MiB, valid chunk
CRCs, IEND at end of file — then copies it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.png`. Both runs write identical bytes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=vzjxz7cf&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
