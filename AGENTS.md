# Mobile App Instructions (`mobile/`)

> **Rule:** The user's direct prompt is always the highest source of truth, followed by these `AGENTS.md` instructions.

## Project Overview

This is a **standalone repository** for the cross-platform mobile client (mobile) of a monobrand clothing & fashion e-commerce application (Sinsay-like) built for Android and iOS.
- **Backend Integration**: Works with a **separate backend repository** (ASP.NET Core Web API, Entity Framework Core, PostgreSQL), which is the **single source of truth (contract owner)** for all DTOs, business rules, and Swagger/OpenAPI specifications.

## Living Documentation Rules

- **Self-Updating Documentation:** AI agents are encouraged and expected to update this `AGENTS.md` whenever architectural decisions change, new libraries/integrations are introduced, or important conventions are established.
- **Tracking Implemented Features:** Do not list planned or hypothetical features as completed. Whenever a feature or module is implemented, document its actual behavior, domain rules, and folder structure inside the **Implemented Features Log** below.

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

## Code Style & Formatting

- **Imports:**
  - Separate multiline imports from other imports with blank lines.
  - Group single-line imports together and align their `from` keywords vertically in a column when adjacent. Separating single-line imports into distinct logical groups with blank lines is allowed when it improves readability.
- **Styles:** When a file grows large, extract its styles into a separate styles file (e.g., `*.styles.ts`) alongside the component/screen.
- **Commit Messages:** Follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`). If a commit includes multiple or large changes, leave a blank line after the subject header and list the key changes as bullet points (`- ...`).

## Development Workflow

- **Running Mobile:** Navigate to `mobile/` and run `pnpm start` (or `pnpm expo start`).
- **Local Networking:** Never use `localhost` to reach the ASP.NET API from a physical device or Android emulator. Use the machine's LAN IP (`http://192.168.x.x:<port>`) or `10.0.2.2` (Android Emulator) configured via `EXPO_PUBLIC_API_URL` in `mobile/.env`.

## Implemented Features Log

> *Instruction for AI:* When you finish implementing a new feature or screen, document its folder path, key hooks/screens, and important client-side rules below.

- **Shared API & Server State (`src/shared/api/`):** Configured `openapi-fetch` (`fetchClient`), `openapi-react-query` (`$api`), TanStack `QueryClient` (`queryClient` with `refetchOnWindowFocus: true`, `subscribeFocusManager` binding `focusManager` to `AppState` in `app/_layout.tsx`, and `PersistQueryClientProvider` with `queryPersister`, `gcTime` / `maxAge` of 24h, `buster: '1.0.0'`), `Accept-Language: uk-UA` and Bearer auth middleware reading `inMemoryAuthToken` synchronously. Token is hydrated once at app startup from `expo-secure-store` (`hydrateAuthToken` in `app/_layout.tsx`) and updated on login/logout via `saveAuthToken` / `clearAuthToken`. Includes RFC 7807 `ProblemDetails` helpers (`getApiErrorMessage`, `isProblemDetails`), placeholder `schema.d.ts`, and `pnpm generate:api` script. Base URL is read from `EXPO_PUBLIC_API_URL` (defaults to `http://10.0.2.2:5000`).
- **Key-Value Storage Abstraction (`src/shared/storage/`):** Defined `KeyValueStorage` interface (`keyValueStorage.ts`), `asyncKeyValueStorage` adapter (`asyncStorage.ts` using `@react-native-async-storage/async-storage`), and `appStorage` export (`index.ts`) consumed by `queryPersister` (`src/shared/api/queryPersister.ts`), allowing future migration to `react-native-mmkv` without touching consumers.
- **Navigation (`app/`):** Configured Expo Router (`expo-router/entry` in `package.json`, `scheme: "mobile"` and `typedRoutes: true` in `app.json`). Root `app/_layout.tsx` hydrates auth token and wraps `<Stack>` with `SafeAreaProvider` and `PersistQueryClientProvider`. Bottom tab group `app/(tabs)/_layout.tsx` defines `index` (Головна), `catalog` (Каталог), `favorites` (Обране), `cart` (Кошик), and `profile` (Профіль), plus `app/+not-found.tsx`.
- **Onboarding (`src/features/onboarding/`):** Implemented a three-page introductory flow with horizontal swipe navigation, next/start and skip actions, and an active page indicator. The thin route `app/onboarding.tsx` renders `OnboardingScreen`. Page content and labels are centralized in `onboardingContent.ts`. Reusable feature components include `OnboardingSlide` and `PageIndicator`, with screen styles extracted into `OnboardingScreen.styles.ts`. Completion is persisted through `appStorage` using the `paradise:onboarding:completed` key. The storage module exposes `isOnboardingCompleted`, `completeOnboarding`, `resetOnboarding`, and `subscribeOnboarding`. Root navigation uses Expo Router `Stack.Protected` guards to show onboarding until completion and unlock the main tab group afterward. Startup waits for onboarding state, auth token hydration, and font loading before hiding the splash screen. Current behavior is device-local, one-time onboarding. Completion and skipping temporarily lead to the main tab group until authentication screens are implemented. Uses existing shared theme tokens and temporary image placeholders; final visual assets and copy are pending design approval. No additional dependencies introduced. Functional flow verified on Android emulator.