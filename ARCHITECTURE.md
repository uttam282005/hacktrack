# HackTrack Lite Architecture

HackTrack Lite is a frontend-only, single-user hackathon operating system. It runs entirely in the browser, has no backend, exposes no APIs, and persists application data through a storage adapter backed by Local Storage.

## Folder structure

```text
src/
  data/                  # Persistence defaults and storage adapters
  features/
    analytics/           # Dashboard metrics and chart rendering
    hackathons/          # CRM table, saved views, filtering, sorting, deadline logic
    projects/            # One-project-per-hackathon tracking panel
    settings/            # JSON import/export and backup workflows
    tasks/               # Drag-and-drop Kanban task board
  shared/                # DOM helpers and shared UI constants
  appState.ts            # State management and business mutations
  main.ts                # Application composition and render loop
  types.ts               # Strict shared domain types
```

## Type definitions

All core domain models live in `src/types.ts`: `Hackathon`, `Project`, `Task`, status unions, saved-view preferences, and the generic `StorageAdapter<T>` abstraction.

## State management design

`Store` in `src/appState.ts` owns the in-memory `AppState`, publishes subscriptions to re-render the app, and immediately saves every mutation. UI renderers receive state and callbacks only; business mutations remain in the store and feature logic modules.

## Data layer design

The data layer is abstracted behind `StorageAdapter<T>`. `LocalStorageAdapter` currently implements the adapter, which keeps the UI independent from the persistence mechanism so it can later be replaced by IndexedDB, Supabase, PostgreSQL, Firebase, or another storage backend without rewriting UI components.
