# Phase 0 - Detailed Implementation Plan

## Overview
Set up the foundational project structure for the Ministry Scheduler Electron app with proper tooling, configurations, and development environment.

## Project Structure Setup

### 1. Monorepo Configuration (Turborepo + pnpm)
**Goal**: Create a scalable monorepo structure for the three main packages

**Tasks**:
- [x] Initialize root `package.json` with workspace configuration
- [x] Configure `turbo.json` with build/dev/lint/test pipelines
- [x] Set up `pnpm-workspace.yaml`
- [x] Create `.nvmrc` with Node.js version requirement
- [x] Configure `.gitignore` for monorepo (node_modules, dist, .env, etc.)

**File Structure**:
```
/
├── turbo.json
├── package.json (workspace root)
├── pnpm-workspace.yaml
├── .nvmrc
├── apps/
│   └── desktop/           # Electron app
├── packages/
│   ├── core/              # Scheduling engine + types
│   └── pco-sdk/           # Planning Center API client
```

### 2. TypeScript Configuration
**Goal**: Unified TypeScript setup with proper module resolution and build targets

**Tasks**:
- [x] Root `tsconfig.json` with base configuration
- [x] Package-specific `tsconfig.json` files extending base config
- [x] Configure path mapping for internal packages (`@ministry-scheduler/core`, etc.)
- [x] Set up proper build outputs (`dist/`, `lib/`, etc.)
- [x] Enable strict mode and modern ES target

**Key Configs**:
- Strict TypeScript settings
- Path mapping for monorepo packages
- Proper module resolution for Electron contexts

### 3. Core Package Structure (`packages/core`)
**Goal**: Shared types and scheduling engine foundation

**Tasks**:
- [x] Initialize package with TypeScript
- [x] Create domain types from ARCHITECTURE.md
- [x] Set up export structure (`index.ts`)
- [x] Basic scheduling engine interface (no implementation yet)

**Initial Files**:
```
packages/core/
├── package.json
├── tsconfig.json
├── src/
│   ├── types/
│   │   ├── domain.ts      # PersonId, PositionId, Constraint, etc.
│   │   ├── scheduling.ts  # Problem, Slot, HistoryRecord
│   │   └── index.ts
│   ├── scheduler/
│   │   └── index.ts       # Interface only for Phase 0
│   └── index.ts
```

### 4. PCO SDK Package (`packages/pco-sdk`)
**Goal**: Planning Center API client foundation

**Tasks**:
- [x] Initialize package with TypeScript
- [x] Set up Axios with JSON:API headers
- [x] Basic client structure (no implementation yet)
- [x] Type definitions for PCO API responses

**Initial Files**:
```
packages/pco-sdk/
├── package.json
├── tsconfig.json
├── src/
│   ├── client.ts          # Axios setup
│   ├── types/
│   │   ├── api.ts         # PCO API response types
│   │   └── index.ts
│   └── index.ts
```

### 5. Electron App Setup (`apps/desktop`)
**Goal**: Vite-powered Electron app with proper security configuration

**Tasks**:
- [x] Initialize Electron app with Vite
- [x] Configure main process (`src/main/`)
- [x] Configure preload script (`src/preload/`)
- [x] Configure renderer (React) (`src/renderer/`)
- [x] Set up proper IPC channels structure
- [x] Configure CSP and security headers
- [x] Set up development vs production builds

**Structure**:
```
apps/desktop/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── electron.vite.config.ts
├── src/
│   ├── main/
│   │   ├── main.ts        # Main process
│   │   └── window.ts      # Window management
│   ├── preload/
│   │   └── preload.ts     # IPC bridge
│   └── renderer/
│       ├── src/
│       │   ├── App.tsx    # React root
│       │   ├── main.tsx   # React entry
│       │   └── components/
│       ├── index.html
│       └── vite.config.ts
```

## Development Tooling

### 6. Code Quality Setup
**Goal**: Consistent code formatting and linting across all packages

**Tasks**:
- [x] Configure ESLint with React and TypeScript rules
- [x] Set up Prettier with consistent formatting
- [x] Create `.editorconfig` for IDE consistency
- [x] Configure lint-staged and husky for pre-commit hooks
- [x] Add lint/format scripts to all packages

**Tools**:
- ESLint with TypeScript and React plugins
- Prettier for code formatting
- EditorConfig for cross-IDE consistency

### 7. Environment Configuration
**Goal**: Secure environment variable handling

**Tasks**:
- [ ] Create `.env.example` with required PCO OAuth variables
- [ ] Set up environment validation in main process
- [ ] Configure different environments (dev/prod)
- [ ] Ensure `.env` is properly gitignored

**Required Variables**:
```
PCO_CLIENT_ID=
PCO_CLIENT_SECRET=
PCO_REDIRECT_URI=http://localhost:3000/auth/callback
```

### 8. GitHub Actions CI
**Goal**: Automated testing and building on push/PR

**Tasks**:
- [ ] Set up Node.js CI workflow
- [ ] Configure pnpm caching
- [ ] Run lint/typecheck/test across all packages
- [ ] Set up build verification
- [ ] Configure different workflows for different package changes

**Workflow Structure**:
- Lint and typecheck all packages
- Run tests (when implemented)
- Build all packages
- Cache pnpm dependencies

## Development Scripts

### 9. Package Scripts
**Goal**: Streamlined development commands

**Root Scripts**:
- `dev`: Start Electron app in development
- `build`: Build all packages
- `lint`: Lint all packages
- `typecheck`: TypeScript checking
- `clean`: Clean all build outputs

**Package-specific Scripts**:
- Core: `build`, `dev`, `typecheck`
- PCO SDK: `build`, `dev`, `typecheck`
- Desktop: `dev`, `build`, `preview`

## Security Foundation

### 10. Security Configuration
**Goal**: Proper Electron security from the start

**Tasks**:
- [ ] Configure CSP in renderer
- [ ] Disable Node integration in renderer
- [ ] Set up context isolation in preload
- [ ] Configure allowlist for IPC channels
- [ ] Set up secure defaults in main process

**Key Security Measures**:
- No direct Node.js access in renderer
- Strict CSP headers
- Context isolation enabled
- IPC channel allowlisting

## Exit Criteria
- [ ] All packages build successfully
- [ ] Electron app starts and shows basic React UI
- [ ] TypeScript compilation works across all packages
- [ ] Linting and formatting work consistently
- [ ] CI pipeline runs successfully
- [ ] Development workflow is smooth (`pnpm dev` works)
- [ ] Monorepo package imports work correctly

## Next Phase Dependencies
Phase 0 completion enables:
- Phase 1: OAuth2 implementation in main process
- Phase 1: API client implementation in pco-sdk
- Phase 1: IPC bridge implementation in preload
- Phase 2: React UI development in renderer