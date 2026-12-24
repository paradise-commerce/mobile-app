# Mobile App Instructions (`mobile/`)

> **Rule:** The user's direct prompt is always the highest source of truth, followed by these `AGENTS.md` instructions.

## AI Execution & Token Optimization Workflow

- **Plan Before Coding:** Before creating or modifying any feature module (`Features/<FeatureName>/`), always begin with a concise text plan. List the files to be created or changed (`Entities/`, `Dtos/`, `Services/`, `Controllers/`, `<FeatureName>Module.cs`, migrations) with a single-line summary of each file's responsibility. **Do not generate code until the user explicitly approves the plan.**
- **Single-Pass Generation:** Once the plan is approved, generate all planned files, register the module, and update `AGENTS.md` in a single continuous execution cycle without mid-task pauses.
- **Concise Completion Summary:** After generating the code, output only a brief bulleted list of created/modified files and key reminders (e.g., pending EF Core migration commands). Do not write line-by-line code explanations unless explicitly requested.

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

## Design System & Theme Constants (`src/shared/theme/`)

Use constants from `@/shared/theme` instead of hardcoding colors, spacing, or font styles.

- **Spacing (`spacing.ts`):**
  - `screenHorizontal`: `8` (`8px` — відступи по краях)
  - `verticalGap`: `16` (`16px` — відступи між об'єктами по вертикалі)
- **Typography (`fonts.ts` — шрифт `Antonio`):**
  - `antonio1`: `Regular` (`Antonio_400Regular`, `400`), `56px` — великі заголовки / банер
  - `antonio2`: `Regular` (`Antonio_400Regular`, `400`), `40px` — заголовки категорій (`man`, `women`, `limited`)
  - `antonio3`: `Regular` (`Antonio_400Regular`, `400`), `28px` — заголовки категорій
  - `antonio4`: `Regular` (`Antonio_400Regular`, `400`), `14px` — назва товару
  - `antonio5`: `Bold` (`Antonio_700Bold`, `700`), `12px` — ціна
- **Colors (`colors.ts`):**
  - **WARM CREAM** (`warmCream`): `#F2EFE8` (`RGB: 242 / 239 / 232`, `CMYK: 0 / 1 / 4 / 5`)
  - **DEEP BLACK** (`deepBlack`): `#151617` (`RGB: 21 / 22 / 23`, `CMYK: 9 / 4 / 0 / 91`)
  - **GOLDEN YELLOW** (`goldenYellow`): `#EDB745` (`RGB: 237 / 183 / 69`, `CMYK: 0 / 23 / 71 / 7`)
  - **LIGHT GRAY** (`lightGray`): `#DDDDDD` (`RGB: 221 / 221 / 221`, `CMYK: 0 / 0 / 0 / 13`)

## Development Workflow

- **Running Mobile:** Navigate to `mobile/` and run `pnpm start` (or `pnpm expo start`).
- **Local Networking:** Never use `localhost` to reach the ASP.NET API from a physical device or Android emulator. Use the machine's LAN IP (`http://192.168.x.x:<port>`) or `10.0.2.2` (Android Emulator) configured via `EXPO_PUBLIC_API_URL` in `mobile/.env`.

## Implemented Features Log

> *Instruction for AI:* When you finish implementing a new feature or screen, document its folder path, key hooks/screens, and important client-side rules below.

- **Shared API & Server State (`src/shared/api/`):** Configured `openapi-fetch` (`fetchClient`), `openapi-react-query` (`$api`), TanStack `QueryClient` (`queryClient` with `refetchOnWindowFocus: true`, `subscribeFocusManager` binding `focusManager` to `AppState` in `app/_layout.tsx`, and `PersistQueryClientProvider` with `queryPersister`, `gcTime` / `maxAge` of 24h, `buster: '1.0.0'`), `Accept-Language: uk-UA` and Bearer auth middleware reading `inMemoryAuthToken` synchronously. Token is hydrated once at app startup from `expo-secure-store` (`hydrateAuthToken` in `app/_layout.tsx`) and updated on login/logout via `saveAuthToken` / `clearAuthToken`. Includes RFC 7807 `ProblemDetails` helpers (`getApiErrorMessage`, `isProblemDetails`), placeholder `schema.d.ts`, and `pnpm generate:api` script. Base URL is read from `EXPO_PUBLIC_API_URL` (defaults to `http://10.0.2.2:5000`).
- **Key-Value Storage Abstraction (`src/shared/storage/`):** Defined `KeyValueStorage` interface (`keyValueStorage.ts`), `asyncKeyValueStorage` adapter (`asyncStorage.ts` using `@react-native-async-storage/async-storage`), and `appStorage` export (`index.ts`) consumed by `queryPersister` (`src/shared/api/queryPersister.ts`), allowing future migration to `react-native-mmkv` without touching consumers.
- **Navigation (`app/`):** Configured Expo Router (`expo-router/entry` in `package.json`, `scheme: "mobile"` and `typedRoutes: true` in `app.json`). Root `app/_layout.tsx` hydrates auth token and wraps `<Stack>` with `SafeAreaProvider` and `PersistQueryClientProvider`. Bottom tab group `app/(tabs)/_layout.tsx` defines `index` (Головна), `catalog` (Каталог), `favorites` (Обране), `cart` (Кошик), and `profile` (Профіль), plus `app/+not-found.tsx`.
- **Theme Constants (`src/shared/theme/`):** Added `spacing.ts` (`screenHorizontal`, `verticalGap`), updated `colors.ts` (`palette` with `warmCream`, `deepBlack`, `goldenYellow`, `lightGray` + semantic `colors`), updated `fonts.ts` (`fonts` and `typography` presets `antonio1`–`antonio5`), and added barrel export `index.ts`. Applied theme colors/spacing in `app/(tabs)/_layout.tsx`, `app/+not-found.tsx`, and tab placeholder screens.
- **Home Feature (`src/features/home/`):** Implemented `HomePage` fetching the active drop via `$api.useQuery('get', '/api/drops/current')` and connected it in `app/(tabs)/index.tsx`. Added modular `HeroSection` (`HeroBackground` with SVG top-left cutout overlay and image loading/fallback state, `HeroTitle` displaying `NEW DROP` with `releaseDateUtc` formatted as `DD/MM`, `HeroActions` with favorite/notification circular buttons, and `HeroSection.styles.ts`). Added `CategoriesSection` (`CategoryCard` with blurred background image, subtle dark overlay, fallback surface color, and `typography.antonio2` / `colors.textPrimary` label; row layout with `gap: spacing.screenHorizontal` for `MAN`, `WOMAN`, `LIMITED`).