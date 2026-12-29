# Mobile App Instructions (`mobile/`)

> **Rule:** The user's direct prompt is always the highest source of truth, followed by these `AGENTS.md` instructions.

## AI Execution & Token Optimization Workflow

- **Plan Before Coding:** Before creating or modifying any feature module (`src/features/<feature-name>/`) or route (`app/`), always begin with a concise text plan. List the files to be created or changed (screens/routes in `app/`, components, hooks, styles `*.styles.ts`, shared utilities/types in `src/shared/`) with a single-line summary of each file's responsibility. **Do not generate code until the user explicitly approves the plan.**
- **Single-Pass Generation:** Once the plan is approved, generate all planned files, wire up the routes/components, and update the relevant `docs/*.md` file(s) and `README.md` (and `AGENTS.md` if core rules change) in a single continuous execution cycle without mid-task pauses.
- **Concise Completion Summary:** After generating the code, output only a brief bulleted list of created/modified files and key reminders (e.g., pending `pnpm generate:api`, type-check, or manual verification steps). Do not write line-by-line code explanations unless explicitly requested.

## Project Overview

This is a **standalone repository** for the cross-platform mobile client (mobile) of a monobrand clothing & fashion e-commerce application (Sinsay-like) built for Android and iOS.
- **Backend Integration**: Works with a **separate backend repository** (ASP.NET Core Web API, Entity Framework Core, PostgreSQL), which is the **single source of truth (contract owner)** for all DTOs, business rules, and Swagger/OpenAPI specifications.

## Reference Documentation (`docs/`)

To keep context minimal, detailed project documentation lives in `docs/`. **Read the relevant file(s) before making changes in that area, and update them whenever your changes make them outdated:**

- [`docs/architecture.md`](docs/architecture.md) — Tech stack (`pnpm`, Expo, TypeScript, Expo Router, TanStack Query, `openapi-fetch`), directory structure (`app/`, `src/shared/`, `src/features/`), API contract rules (`schema.d.ts`, `camelCase`, `ProblemDetails`), localization (`uk-UA`), and currency (`UAH`).
- [`docs/design-system.md`](docs/design-system.md) — Design system and theme constants (`src/shared/theme/`: spacing, `Antonio` typography presets, color palette).
- [`docs/development.md`](docs/development.md) — Local development commands, `.env` setup, and local networking rules (`EXPO_PUBLIC_API_URL`, LAN IP / `10.0.2.2`).
- [`docs/implemented-features.md`](docs/implemented-features.md) — Log of already implemented modules, folder paths, key hooks/screens, and client-side rules.

## Living Documentation Rules

- **Consult Before Editing:** Before implementing a feature, changing UI theme values, modifying API integration, or touching local setup, read the corresponding file in `docs/` instead of guessing conventions.
- **Self-Updating Documentation:** Update the appropriate file in `docs/` whenever architectural decisions change, new libraries/integrations are introduced, theme tokens change, or development workflow changes. Update `AGENTS.md` only for agent behavior rules or top-level instructions.
- **Keeping `README.md` Up to Date:** Always update [`README.md`](README.md) whenever a new feature module (`src/features/`), route (`app/`), technology/dependency, setup step, or major client-side behavior is introduced or changed.
- **Tracking Implemented Features:** Do not list planned or hypothetical features as completed. Whenever a feature or module is implemented or materially changed, document its actual behavior, domain rules, and folder structure inside [`docs/implemented-features.md`](docs/implemented-features.md).

## Code Style & Formatting

- **Imports:**
  - Separate multiline imports from other imports with blank lines.
  - Group single-line imports together and align their `from` keywords vertically in a column when adjacent. Separating single-line imports into distinct logical groups with blank lines is allowed when it improves readability.
- **Styles:** When a file grows large, extract its styles into a separate styles file (e.g., `*.styles.ts`) alongside the component/screen.
- **Feature / Page Structure:** Follow the container/presentational layout documented in [`docs/architecture.md`](docs/architecture.md#feature--page-structure-convention): `<Feature>Page.tsx` holds API queries, route params (synced via `useEffect` for tab screens), local state, and callbacks; `components/<SectionName>/` contains `index.ts`, `<SectionName>.tsx`, `<SectionName>.styles.ts`, and optional scoped `components/`. Display localized DTO strings as `en || uk`.
- **Commit Messages:** Follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`). If a commit includes multiple or large changes, leave a blank line after the subject header and list the key changes as bullet points (`- ...`).