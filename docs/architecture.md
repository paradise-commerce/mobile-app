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

## Feature & Page Structure Convention

Every page/feature module inside `src/features/<feature-name>/` follows a consistent container/presentational layout (established by `src/features/home/` and `src/features/catalog/`):

```text
src/features/<feature-name>/
├── index.ts                        # Public barrel export (e.g. export { CatalogPage } from './screens/CatalogPage')
├── screens/                        # Page/screen containers and their styles
│   ├── <Feature>Page.tsx           # Page container: safe area, route params, API queries, local state, callbacks
│   └── <Feature>Page.styles.ts     # Extracted page-level styles
├── hooks/                          # Feature-specific hooks (e.g. form hooks)
├── validation/                     # Feature-specific client-side form validation
├── assets/                         # Optional feature-specific static assets
└── components/
    └── <SectionName>/
        ├── index.ts                # Barrel export for the section/component
        ├── <SectionName>.tsx       # Presentational component receiving data and callbacks via props
        ├── <SectionName>.styles.ts # Co-located StyleSheet using @/shared/theme tokens
        └── components/             # Optional subcomponents scoped strictly to this section
            ├── <SubComponent>.tsx
            └── <SubComponent>.styles.ts
```

- **Data & Callback Flow:** API queries (`$api.useQuery`), route params (`useLocalSearchParams`), and shared filter/search state live inside `<Feature>Page.tsx`. Child components receive data and emit events strictly via callback props (`onCategorySelect`, `onSearchChange`, `onFilterPress`, `onSortPress`, etc.).
- **Route Param Sync in Tabs:** Because Expo Router tab screens stay mounted between visits, synchronize route params (e.g. `categorySlug`) into local state via `useEffect`, not just `useState(initialParam)`.
- **Localized DTO Display Order:** When rendering `LocalizedTextDto` fields (`{ en, uk }`) in UI components, display `en` first with fallback to `uk` (`field.en || field.uk`).

## API Contract & Data Rules

- **Backend as Contract Owner:** Backend DTOs and Swagger/OpenAPI specifications in `api/` define all data structures. Do not manually write TypeScript interfaces for backend DTOs. Regenerate `src/shared/api/schema.d.ts` from the backend Swagger/OpenAPI spec whenever API contracts change.
- **Naming Conventions:** ASP.NET endpoints serialize JSON in `camelCase` by default — use generated types directly without manual case mappers.
- **Error Handling:** Backend returns standard `ProblemDetails` (RFC 7807) for validation and domain errors. Parse these error responses from `$api` queries/mutations consistently to display user-friendly messages.
- **Localization & Currency:** Default UI language is Ukrainian (`uk-UA`), and default currency is `UAH` (₴). Keep UI strings organized and never hardcode UI strings or currency symbols inside logic.

## Authentication & Session Management

- `sessionStorage.ts` stores access and refresh tokens and their expiration timestamps in Expo SecureStore.
- `sessionManager.ts` manages the current session, startup hydration, serialized storage operations and session subscriptions.
- `sessionRefresh.ts` refreshes access tokens before expiration and deduplicates concurrent refresh requests.
- Session revision checks prevent stale refresh responses from replacing a newer local session.
- API middleware obtains a valid access token before authenticated requests.
- `src/features/auth/` contains authentication API wrappers, form validation, reusable UI components, hooks and authentication services.
- Expo Router protected stacks control client-side navigation. Backend authorization remains the authoritative security boundary.
- Client-side validation improves UX; backend validation remains authoritative.
- Logout attempts local session and user query cache cleanup even when server logout cannot be confirmed.

## Query Cache Privacy

- Only successful public queries explicitly marked with `meta.persist: true` may be persisted.
- Private account queries and mutations must not be persisted.
- Authentication transitions clear the query cache and persisted cache.
- The current cache buster is `2.0.0`.

## Guest Session Management

- guestStorage.ts stores opaque guest session tokens and expiration timestamps in SecureStore.
- guestSessionManager.ts manages hydration, subscriptions and serialized storage operations.
- Guest sessions are separate from authenticated JWT sessions.
- Guest entry and authentication share a serialized operation queue.
- Login and registration include the current guest token for backend-managed merging.
- Guest tokens must not be used as Bearer access tokens.
- Guest navigation permits access to public shop screens while keeping authentication routes available.
- Guest-specific API transport and feature-level data migration must follow future backend contracts.


## Temporary Local Cart

- The cart feature uses appStorage for temporary client-side persistence.
- Cart ownership is isolated by authenticated user ID or guest session ID.
- Product variant IDs identify individual cart lines.
- Prices and available quantities are snapshots from the catalog.
- Client-side totals are estimates, not authoritative checkout calculations.
- The backend remains responsible for final prices, stock validation, discounts and order creation.
- Server synchronization and guest cart migration require a future cart API contract.
