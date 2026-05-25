# NBA 2K26 Edge — Project Architecture

## Overview
A persistent, self-updating knowledge system for PlayStation-focused NBA 2K26 gameplay advantages. Tracks meta builds, exploits, VC grinds, glitches, and competitive edges across MyCareer, MyTeam, The Rec, Pro-Am, and Park.

## Project Structure
```
nba-2k26-edge/
├── SKILL.md                    # Master skill (load for any 2K26 task)
├── PROJECT.md                  # This file — architecture & roadmap
├── wiki/
│   ├── INDEX.md                # Dashboard: daily hot tips, status, links
│   ├── META.md                 # Current meta builds & settings
│   ├── OFFENSE.md              # Dribble moves, shot timing, animations
│   ├── DEFENSE.md              # Lockdown settings, animations, badges
│   ├── GRINDING.md             # VC farming, badge grinding, locker codes
│   ├── EXPLOITS.md             # Glitches, workarounds, risks
│   ├── ONLINE-DOMINATION.md    # Rec/Park strategies, network edges
│   └── COMMUNITY-INTEL.md      # Verified community sources
├── briefings/                  # Daily/weekly briefing markdown files
│   └── 2026-05-25-daily.md
├── scripts/
│   ├── scrape-meta.sh          # Scrape Reddit/YouTube/X for new intel
│   └── update-wiki.sh          # Merge new findings into wiki
└── archive/                    # Patch notes, deprecated methods
```

## Update Cadence
- **Daily**: Scan Reddit r/NBA2k, X/Twitter, YouTube for fresh tips
- **Weekly**: Full briefing — consolidate changes, update risk levels
- **On-Patch**: Deep dive into balance changes, verify exploit survival

## Risk Classification
| Level | Meaning |
|-------|---------|
| 🟢 LOW | In-game mechanics, settings optimization — zero ban risk |
| 🟡 MEDIUM | Grey-area exploits, timing tricks — possible patch fix |
| 🔴 HIGH | Network manipulation, input scripts — ban/termination risk |

## Sources Monitored
- Reddit: r/NBA2k, r/2kmyteam, r/2kbuilds
- X/Twitter: @NBA2k_Community, @Ronnie2K, build theorycrafters
- YouTube: 2K Labs, official patch notes, exploit creators
- Discord: 2K community servers, build sharing channels
- 2K News/Support: Official patch notes and server status

## Tools Used
- `firecrawl_search` / `firecrawl_scrape` for web research
- `xurl` for X/Twitter intel gathering
- `cronjob` for recurring scans
- `memory` for storing verified meta shifts
