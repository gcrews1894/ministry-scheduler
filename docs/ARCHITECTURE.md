# Architecture

## High level
- **Renderer (React):** UI for auth, data source selection, constraint builder, calendar preview, apply/export.
- **Main (Node):** OAuth PKCE, token storage, PCO HTTP client (rate-limited), filesystem, scheduler orchestration.
- **Preload:** Narrow, typed IPC boundary (renderer ↔ main).

## Data flow
1. User authenticates → main stores refresh token (keytar)
2. Renderer requests domain data via preload API (teams, positions, plans, members, blockouts)
3. User defines constraints + time frame → renderer posts a `Problem` object
4. Main runs deterministic scheduler from `packages/core`, returns result
5. Optional AI pass (same `Problem` + baseline) returns refined plan
6. User applies → main writes assignments to PCO Services Plans/Times

## Domain types (core)
```ts
export type PersonId = string;
export type PositionId = string;

export type Constraint =
  | { type: "pairwise_exclusion"; a: PersonId; b: PersonId }
  | { type: "max_per_period"; person: PersonId; count: number; period: "year"|"quarter"|"month" }
  | { type: "min_weeks_between"; person: PersonId; weeks: number }
  | { type: "max_per_month"; person: PersonId; count: number }
  | { type: "availability"; person: PersonId; includeDates?: string[]; excludeDates?: string[] };

export type HistoryRecord = { person: PersonId; date: string; positionId: PositionId };

export type Slot = { date: string; timeId: string; positionId: PositionId; need: number };

export type Problem = {
  dates: string[];  // "YYYY-MM-DD"
  slots: Slot[];
  people: { id: PersonId; positionIds: PositionId[] }[];
  constraints: Constraint[];
  history: HistoryRecord[];
};

Scheduling approach
- Deterministic: greedy with fairness weighting + backtracking window
- Hard constraints: blockouts, pairwise exclusions, caps, min gap, role fit
- Soft constraints: even distribution, recency‑aware assignments, preferences

Planning Center integration
- Source volunteers via Services (team/position) or People (list/tag)
- Read: team members, plans, times, assignments, blockouts
- Write: assignments into target plans/times/positions

Security
- Keep secrets out of renderer; only short‑lived data over IPC
- Enforce allowlist IPC channels in preload
- CSP; disable Node integration in renderer