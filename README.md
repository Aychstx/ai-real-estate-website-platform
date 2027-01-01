# AI Real Estate Website Platform — by Ayesha Qaisar

A flagship real estate website and command centre in one system: property search with AI match scoring, agents, site-visit booking with double-booking prevention, a deals pipeline with commission tracking, analytics and a WhatsApp centre. Built as a proper multi-file latest-stack app, not a single HTML file.

**Live demo:** https://aychstx.github.io/ai-real-estate-website-platform/
**GitHub:** https://github.com/Aychstx/ai-real-estate-website-platform

## Who it is for

Real estate agencies, property dealers, developers and overseas-buyer consultants in Pakistan who still manage listings, visits and deals on calls, registers and scattered chats. Buyers search and compare; agents get inquiries on WhatsApp; owners see portfolio value, pipeline and commission in one place.

## Features

- **Overview** — live AI Website Health Score (87/100 on sample data) from live inventory, buyer demand, visit flow, deal progress and agent cover; alerts feed (registry-stage deal, stale listings, upcoming visits, agent on leave); top agents; hottest listings by AI demand score.
- **Property Search** — keyword, city, type, status, max budget (crore PKR) and min beds filters; sort by AI best match, demand or price; every card shows AI match %, demand %, views, inquiries, days listed and agent; feature/unfeature, status change (For Sale → Under Offer → Sold, For Rent → Rented), WhatsApp the agent, and publish new listings.
- **Agents** — team by city with live listing counts, deals closed, ratings, Active/On Leave toggle, WhatsApp contact and add-agent form.
- **Site Visits** — book visits with automatic double-booking prevention for the same agent or property at the same date/time, WhatsApp reminders, complete/cancel flow.
- **Deals Pipeline** — Inquiry → Negotiation → Offer → Token → Registry → Closed with progress bars, commission per deal (1% sample rate), commission earned vs expected, mark lost, WhatsApp buyer updates.
- **Analytics** — live portfolio value (PKR 33.19 crore on sample data), open pipeline (PKR 37.67 crore), commission earned/expected, views-to-inquiries conversion, average AI demand score, bar charts by city, type and deal stage, printable management report.
- **WhatsApp Centre** — personalised templates (new listing alert, visit reminder, price drop, deal update, thank you) with preview, one-tap open in WhatsApp and a message log. Honest demo note: no live WhatsApp Business API is connected in this demo.
- localStorage persistence everywhere, responsive premium navy/cream/peach UI, sample data clearly labelled, credit to Ayesha Qaisar with full-stack positioning.

## Technology

React 19, TypeScript, Vite 6, Tailwind CSS 4, PWA-ready (installable, standalone display, theme #172333, offline shell via service worker). Multi-file architecture: `src/components/` (Header, StatsBar, Overview, Properties, Agents, Visits, Deals, Analytics, WhatsApp, ui), `src/hooks/useLocalStorage.ts`, `src/lib/` (types, seed data, real-estate scoring/pipeline engine).

## Run locally

```bash
npm install
npm run dev
npm run build     # production build into dist/ for GitHub Pages
npm run preview
```

## Custom version and pricing

A custom full-stack version with agent/buyer logins and roles, cloud database, map search, photo galleries, mortgage calculator, online token payments, CRM lead capture and real WhatsApp Business API is a credible **PKR 80,000–150,000+** offer; a smaller agency website setup is **PKR 40,000–80,000**. No sale guarantee is made. For a custom real estate website for your agency, contact **aychstx@gmail.com**.

## Rights

Copyright © 2026 Ayesha Qaisar. All Rights Reserved. No part of this project may be used, copied, reproduced, modified, distributed, published, sold, sublicensed or used commercially without prior written permission from Ayesha Qaisar and clear credit to the author. Viewing the live demo and repository is permitted for evaluation only.
