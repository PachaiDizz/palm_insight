# Session Recap — Kerja-Kerja Lain V3 (Delete + Dashboard All Blocks)

_Status: complete. Committed & pushed to `main` (`df4bb28`)._

## Summary
Two changes this session, on top of the earlier Kerja-Kerja Lain work:

1. **KERJA-KERJA LAIN** jobs can now be deleted, with a confirmation step and a
   recoverable local backup so an accidental delete can be undone.
2. **Dashboard** now defaults to **Semua Blok** (all blocks combined), while keeping the
   existing per-block options (Block 01, Block 04, …) in the selector.

Typecheck passes and all 20 tests pass. (`npm run lint` still reports many pre-existing
errors elsewhere in the repo, unrelated to these changes.)

## Previous sessions
- `KERJA_LAIN_RECAP.md` — original feature (schema, page, dashboard card, trip baja, v2 form).
- `SESSION_RECAP_KERJA_LAIN.md` — creatable options, membaja trips, mencuci tempoh/pusingan (`1ec7ce5`).
- `SESSION_RECAP_KERJA_LAIN_V2.md` — options comboboxes, TAMBAH KERJA rework (`e22ed6a`).
- Status tab / status colour map / OptionTabs / free-text contractor (`cced5a2`).

## 1. Kerja-Kerja Lain — delete with backup/undo

### UI
- `src/components/kerja-lain/JobCard.tsx`
  - New optional `onDelete?: (job: OtherWork) => void` prop.
  - Red `Trash2` button sits next to View (`Eye`) and Edit (`Pencil`) on each card.
- `src/app/kerja-lain/page.tsx`
  - Delete confirmation `Modal` (title "Padam Kerja", danger **Padam** + **Batal**,
    loading state while deleting).
  - **Recoverable backup banner** ("Kerja dipadam baru-baru ini") shown above the tabs when
    backups exist, listing up to 3 recent deletes with **Pulihkan** and dismiss (X).
  - Deletes/restores invalidate both `otherWorks` and `otherWorkCounts` queries.
  - Toasts: "Kerja dipadam" / "Kerja dipulihkan" / uppercase error on failure.
- All `JobCard` usages (scheduled, running, completed, all) now pass `onDelete`.

### Data layer — `src/lib/otherWorks.ts`
- `deleteOtherWork(id)` — Supabase delete by id.
- `restoreOtherWork(job)` — re-inserts the saved row (strips the joined `plantations`).
- Local backup helpers persisted in `localStorage` under
  `palminsight_deleted_other_works` (max 20, newest first):
  - `readDeletedBackups()`, `pushDeletedBackup(job)`, `removeDeletedBackup(id)`.
- Backups survive reloads, so recovery works even after leaving the page.

## 2. Dashboard — default to all blocks combined

### Behaviour
- A plantation is a block in this app. The dashboard selector now has a top
  **"Semua Blok (N)"** entry, and the default state is `"all"`.
- Individual blocks are still selectable exactly as before.
- When `"all"` is active the data hooks aggregate every block; selecting a block filters
  to it again.
- **Today Pulse** stays visible for `"all"` (it previously required a single plantation).
- The compact summary shows **Semua Blok · N blok · total ha** for the combined view, or
  the usual rancangan/block/area/peringkat for a single block.

### Data hooks (`src/lib/queries.ts`, `src/lib/otherWorks.ts`, `src/lib/onboarding.ts`)
- `plantationId` is now `string | null | undefined`; `null` means **all blocks**.
- Queries only add `.eq("plantation_id", …)` when a block id is provided; otherwise they
  return the combined set. React Query keys use `"all"` for the aggregate.
- Updated: `useDashboardMonthEntries`, `useDashboardRecentEntries`, `useTodayPulse`,
  `usePlantationTeamLeaders`, `useOtherWorks`, `useOtherWorkCounts`,
  and `fetchOtherWorks` / `fetchOtherWorkCounts`.
- `getUserTeamLeaders(userId, plantationId?)` filters by block only when given one.

### Dashboard page — `src/app/dashboard/page.tsx`
- State `selectedPlantationId: "all" | string` defaulting to `"all"`.
- Derived `isAllBlocks`, `selectedPlantation` (null for all), `activePlantationId`
  (`null` for all), and `totalArea` across blocks.
- Header dropdown adds **Semua Blok**; single-block accounts show their block directly.
- `OtherWorksCard` accepts `plantationId?: string | null` so it also aggregates.

## Files changed
- `src/app/dashboard/page.tsx`
- `src/app/kerja-lain/page.tsx`
- `src/components/dashboard/OtherWorksCard.tsx`
- `src/components/kerja-lain/JobCard.tsx`
- `src/lib/onboarding.ts`
- `src/lib/otherWorks.ts`
- `src/lib/queries.ts`

## Verified
- `npm run typecheck` — pass
- `npm run test` — 20/20 pass

## Commit
- `df4bb28` — `kerja-lain: delete with recoverable backup; dashboard: default all blocks`

## Note
No database migration was needed for these changes. Deletion uses the existing
`other_works` delete policy; restores re-insert the same row (including its original id).
