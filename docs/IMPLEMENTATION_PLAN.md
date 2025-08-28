# Implementation Plan

## Phase 0 — Project setup
- Monorepo (Turborepo), pnpm, TypeScript configs
- Electron scaffold (Vite) with main/preload/renderer
- .editorconfig, lint, prettier, GitHub Actions CI

## Phase 1 — Auth + API plumbing
- OAuth2 Authorization Code + PKCE in main
- Keytar for refresh token; in-memory access token
- Axios client: JSON:API accept header, retry/backoff, rate-limit headers
- Preload bridge with typed methods: login, getTeams, getPositions, getPlans, getMembers, getBlockouts, getAssignments

## Phase 2 — Data modeling + UI basics
- `packages/core` types and validation
- Fetch source entities (Services team/positions) and render selectable list
- Date range picker; generate slots from plans/times

## Phase 3 — Constraints & scheduling
- Constraint builder UI (pairwise exclusions, caps, min-gap)
- Deterministic scheduler; produce baseline schedule; diff view
- Lock/swap interactions

## Phase 4 — Apply + persistence
- Write assignments back to Services
- Local DB (SQLite) for history cache, rules, last scheduled map
- Export CSV / printable PDF report

## Phase 5 — AI refinement (optional)
- Structured prompts with strict JSON schema
- Validate AI output against hard constraints; show justification

## Phase 6 — Polish
- Error states, empty states, onboard screens
- Telemetry (optional, local-only)
- Packaging for macOS/Windows

## Milestones & Exit Criteria
- M1: Auth + read volunteers, plans/times
- M2: Constraint builder + baseline schedule generated
- M3: Apply to PCO + CSV export
- M4: AI refinement + fairness report