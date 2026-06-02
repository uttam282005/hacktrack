# HackTrack Lite

A lightweight, frontend-only personal hackathon tracker that runs entirely in the browser and stores all data in Local Storage.

## Run

```bash
npm install
npm run build
npm run dev
```

Then open <http://localhost:5173>.

## Features

- Airtable-inspired hackathon CRM with inline editing, search, sorting, filters, saved views, and sticky headers.
- Per-hackathon project tracking, notes, and a drag-and-drop Kanban task board.
- Deadline labels and urgency highlights for registration and submission deadlines.
- Analytics dashboard with totals and lightweight bar charts.
- JSON import/export for backups and restoration.
- Responsive dark/light UI with persistent preferences.

See `ARCHITECTURE.md` for the implementation plan, folder structure, types, and state management design.
