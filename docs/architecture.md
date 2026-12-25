# Architecture & Tech Stack

## Tech Stack & Core Libraries

- **Package Manager:** `pnpm` (do not use `npm` or `yarn`).
- **Framework:** Expo (React Native) with TypeScript (strict mode).
- **Navigation:** Expo Router (file-based routing in `app/`).
- **Server State & API Client:** TanStack Query (`@tanstack/react-query`) + `openapi-fetch` + `openapi-react-query` with types auto-generated via `openapi-typescript`.
- **UI & Assets:** Handle image loading states, placeholders/fallbacks, and caching for remote media URLs.
- **Notifications:** Expo Push Notifications (when implemented).

## Architecture & Directory Structure

- **Separation of Concerns:** Keep business logic, validation, calculations, and state transitions strictly on the backend (`api/`). The mobile app focuses exclusively on UI/UX, client state, caching, and API consumption.
- **Thin Routing (`app/`):** Keep Expo Router screens thin — they should primarily compose components from `src/features/` and handle route parameters.
- **Shared Layer (`src/shared/`):** Place cross-cutting and reusable building blocks here:
  - `src/shared/api/` — Base `openapi-fetch` client, auth/localization middleware, `$api` query client, query persister, and auto-generated `schema.d.ts`.
  - `src/shared/storage/` — Backend-agnostic `KeyValueStorage` interface and active `appStorage` adapter (currently `@react-native-async-storage/async-storage`, swappable for `react-native-mmkv`).
  - `src/shared/components/` — Reusable UI primitives (buttons, inputs, modals, loaders).
  - `src/shared/hooks/` — Global utility hooks (e.g., `useDebounce`, `useNetworkStatus`).
  - `src/shared/utils/` — Formatters (e.g., `UAH` currency formatting, dates) and helpers.
- **Feature Modules (`src/features/<feature-name>/`):** Keep domain-specific logic, feature components, feature hooks, and local state strictly isolated per feature module to avoid merge conflicts. Features may import from `src/shared/`, but should avoid tight cross-imports between different features.

## API Contract & Data Rules

- **Backend as Contract Owner:** Backend DTOs and Swagger/OpenAPI specifications in `api/` define all data structures. Do not manually write TypeScript interfaces for backend DTOs. Regenerate `src/shared/api/schema.d.ts` from the backend Swagger/OpenAPI spec whenever API contracts change.
- **Naming Conventions:** ASP.NET endpoints serialize JSON in `camelCase` by default — use generated types directly without manual case mappers.
- **Error Handling:** Backend returns standard `ProblemDetails` (RFC 7807) for validation and domain errors. Parse these error responses from `$api` queries/mutations consistently to display user-friendly messages.
- **Localization & Currency:** Default UI language is Ukrainian (`uk-UA`), and default currency is `UAH` (₴). Keep UI strings organized and never hardcode UI strings or currency symbols inside logic.
