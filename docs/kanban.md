---
title: "Kanban Board"
updated: "May 25, 2026"
type: kanban
---

# 📋 Kanban Board

> **Kanban DB:** `./kanban.db` · **CLI:** `/opt/hermes/.venv/bin/hermes kanban`

---

## Board Status

```
✅ DONE
├── T4 — Entity Search Logic (Bot searches PA DOS by entity ID)

⛔ BLOCKED
├── T5 — Annual Report Filing Flow (Chromium install timeout on VPS)

📋 TO DO
├── T6 — Payment Automation (Card injection for state fee)
├── T7 — Receipt Extraction + DB Update (Mark filed, email receipt)
└── T8 — Queue Processor (Cron to trigger pending filings)
```

## Task Details

### T4: Entity Search Logic ✅
- **ID:** `t_b5b1293a`
- **Profile:** default
- **Status:** Done
- **Output:** `~/projects/pa-dos-bot/scripts/filing-bot.ts` — search logic appended

### T5: Annual Report Filing Flow ⛔ BLOCKED
- **ID:** `t_b0eddafe`
- **Profile:** default
- **Status:** Blocked
- **Blocker:** Chromium headless browser install times out on Hostinger VPS (resource constraints)
- **Workaround needed:** Swap Playwright for lighter approach (curl-based form POST, or use gov-site-scraping skill for serverless)
- **Depends on:** T4
- **Output:** Navigation + wizard completion logic

### T6: Payment Automation ⬜
- **ID:** `t_a7c66e0c`
- **Profile:** default
- **Status:** Queued
- **Depends on:** T5
- **Output:** Card details injection, payment submission

### T7: Receipt + DB Update ⬜
- **ID:** `t_33a41f73`
- **Profile:** default
- **Status:** Queued
- **Depends on:** T6
- **Output:** Receipt scraping, Supabase status update

### T8: Queue Processor ⬜
- **ID:** `t_14571105`
- **Profile:** default
- **Status:** Queued
- **Depends on:** T7
- **Output:** Cron job for polling pending filings

---

## CLI Commands

```bash
# View all tasks
hermes kanban list

# Watch a specific task
hermes kanban tail <task_id>

# Create new task
hermes kanban create --title "Task name" --profile default

# Summary
hermes kanban summary
```

---

*Updated: May 25, 2026*
