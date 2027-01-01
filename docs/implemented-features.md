# Implemented Features Log

> *Instruction for AI:* When you finish implementing a new feature or screen, document its folder path, key hooks/screens, and important client-side rules below. Do not list planned or hypothetical features as completed.

- **Shared API & Server State (`src/shared/api/`):** Configured `openapi-fetch`, `openapi-react-query`, generated OpenAPI types, localization and Bearer authentication middleware. Access and refresh tokens are stored together in `expo-secure-store` through `sessionStorage.ts`. `sessionManager.ts` manages session hydration, persistence, subscriptions and serialized updates. `sessionRefresh.ts` provides automatic token refresh with concurrent request deduplication and session revision checks. TanStack Query uses a 24h cache lifetime, cache buster `2.0.0`, and explicit persistence opt-in via `meta.persist: true` for public queries only. Mutations are not persisted. Base URL is configured through `EXPO_PUBLIC_API_URL`, defaulting to `http://10.0.2.2:5095`. Includes RFC 7807 error helpers and `pnpm generate:api`.
- **Key-Value Storage Abstraction (`src/shared/storage/`):** Defined `KeyValueStorage` interface (`keyValueStorage.ts`), `asyncKeyValueStorage` adapter (`asyncStorage.ts` using `@react-native-async-storage/async-storage`), and `appStorage` export (`index.ts`) consumed by `queryPersister` (`src/shared/api/queryPersister.ts`), allowing future migration to `react-native-mmkv` without touching consumers.
- **Navigation (`app/`):** Expo Router with thin routes and protected stacks. Root layout waits for fonts, session hydration and onboarding state. First launch opens onboarding, completed onboarding without a session opens login, and authenticated users can access the main tabs and `product/[idOrSlug]`. Bottom tabs use the shared custom `TabBar`: index, search, catalog, cart and profile. Logout removes access to protected routes.
- **Theme Constants (`src/shared/theme/`):** Added `spacing.ts` (`screenHorizontal`, `verticalGap`), updated `colors.ts` (`palette` with `warmCream`, `deepBlack`, `goldenYellow`, `lightGray` + semantic `colors`), updated `fonts.ts` (`fonts` and `typography` presets `antonio1`–`antonio5`), and added barrel export `index.ts`. Applied theme colors/spacing in `app/(tabs)/_layout.tsx`, `app/+not-found.tsx`, and tab placeholder screens.
- **Home Feature (`src/features/home/`):** Implemented `HomePage` fetching the active drop via `$api.useQuery('get', '/api/drops/current')` and connected it in `app/(tabs)/index.tsx`. Added modular `HeroSection` (`HeroBackground` with SVG top-left cutout overlay and image loading/fallback state, `HeroTitle` displaying `NEW DROP` with `releaseDateUtc` formatted as `DD/MM`, `HeroActions` with favorite/notification circular buttons, and `HeroSection.styles.ts`). Added `CategoriesSection` (`CategoryCard` with blurred background image, subtle dark overlay, fallback surface color, and `typography.antonio2` / `colors.textPrimary` label; row layout with `gap: spacing.screenHorizontal` for `MAN`, `WOMAN`, `LIMITED`).
- **Shared Hooks & Icons (`src/shared/hooks/`, `src/shared/ui/icons/`):** Added `useDebounce` hook (`src/shared/hooks/useDebounce.ts` with barrel export `index.ts`). Added `BagIcon`, `FilterIcon`, `SortIcon`, and `GiftIcon` SVG icons and exported them from `src/shared/ui/icons/index.ts`.
- **Shared Components (`src/shared/components/`):** Added reusable `AppHeader` (`src/shared/components/AppHeader/`) with default left `ArrowIcon` + router back callback (`router.canGoBack() ? router.back() : router.replace('/')`), default title `'PARADISE'`, permanent non-overridable `BrandLogo`, no bottom border, and no right icon/callback by default; supports overriding `title`, `leftIcon`, `onLeftPress`, `leftAccessibilityLabel`, `rightIcon`, `onRightPress`, and `rightAccessibilityLabel`. Added universal `AccordionItem` (`src/shared/components/AccordionItem/`) accepting `title`, optional `children`, `defaultExpanded`, controlled `expanded`, and `onToggle`, toggling an `ArrowIcon` between `down` and `up`. `ProductCard` (`src/shared/components/ProductCard/`) is wrapped in `memo`, accepts `product: ProductListItemDto` directly, computes `firstImage`, `title` (`en || uk`), and `priceText` internally, and invokes `onPress(product)` / `onFavoritePress(product)` via `useCallback`.
- **Catalog Feature (`src/features/catalog/`):** Implemented `CatalogPage` and wired it into `app/(tabs)/catalog.tsx` (`app/(tabs)/search.tsx` left untouched). Synchronizes incoming `categorySlug` route param into local state via `useEffect` (since tab screens stay mounted), fetches categories via `$api.useQuery('get', '/api/categories')` and products via `$api.useQuery('get', '/api/catalog/products')` with debounced `Search` and `CategorySlug` query params, and renders `en || uk` for localized DTO fields. Category switching highlights the selected chip immediately while deferring `appliedCategorySlug` to the next animation frame and keeping pull-to-refresh (`isManualRefreshing`) separate from background fetches (`isFetching`), so `ProductsGrid` shows the centered `ActivityIndicator` even when cached products exist. Composed of shared `AppHeader` (configured with `title="CATALOG"`, `BagIcon` right icon, `onRightPress` navigating to `/cart`, and default left back arrow) plus `CatalogControls` (search `TextInput` with `warmCream` background, `deepBlack` icon/text, and `'Search PARADISE...'` placeholder; extracted memoized `CategoryChips` subcomponent in `CatalogControls/components/CategoryChips/` rendering horizontal text-only category buttons in `typography.antonio3` (`28px`) where the active category is highlighted in `goldenYellow` and wrapped in square brackets `[ ... ]`; `{totalCount} PRODUCTS` counter; and stubbed `onFilterPress`/`onSortPress` buttons), and memoized `ProductsGrid` (2-column `FlatList` reusing shared `ProductCard` with memoized `renderEmpty`/module-level `keyExtractor` and stabilized props/callbacks from `CatalogPage`, centered loading state for both empty and cached transitions, error/retry/empty states, pull-to-refresh, `useTabBarInset()` bottom padding, and `maxWidth` cell constraint so an odd last card does not stretch).
- **Product Details Feature (`src/features/product-details/`):** Implemented `ProductDetailsPage` and wired it into `app/product/[idOrSlug].tsx` (registered in `app/_layout.tsx` and linked from `CatalogPage` and `HomePage` `BestSellersSection`). Fetches product details via `$api.useQuery('get', '/api/catalog/products/{idOrSlug}')`, reuses `AppHeader` (with `CartIcon` navigating to `/cart`), and renders `ProductImageGallery` (horizontal `FlatList` carousel with `pagingEnabled`, `bounces={false}`, `overScrollMode="never"`, and interactive pagination dots colored `goldenYellow` when active / `warmCream` otherwise), `ProductInfo` (title `en || uk` and price respecting `priceOverride`), `ProductVariantSelector` (single component for color swatches and union of all size labels across all colors; unavailable colors are dimmed/crossed out yet remain clickable, unavailable sizes are dimmed/crossed out and disabled; switching color keeps the selected size if available or resets it to `null`), three empty expandable `AccordionItem` rows (`SIZE GUIDE`, `DETAILS & FIT`, `MATERIAL & CARE`), and sticky footer `ProductActionsBar` (`ADD TO CART` disabled initially until a size is selected + circular favorite button).

- **Onboarding (`src/features/onboarding/`):** Three branded introductory screens based on Figma designs, with five local WebP images, shared PARADISE logo, Antonio typography, feature descriptions, page indicators and a fixed NEXT button. Supports horizontal swipe navigation and vertical scrolling on smaller screens. `app/onboarding.tsx` renders `OnboardingScreen`. Content is centralized in `onboardingContent.ts`. Completion is stored through `appStorage` using `paradise:onboarding:completed`. `onboardingStorage.ts` provides completion, reset and subscription functions. Onboarding is device-local and normally shown once. Completion opens login unless an authenticated session already exists. Visual layout and persistence verified on Android emulator. Images extracted from design previews and can be replaced with original assets later.
- **Authentication (`src/features/auth/`):** Implemented login UI with reusable `AuthInput` and `AuthButton`, email/password validation, password visibility control, submission protection and user-friendly error messages. `authApi.ts` wraps generated backend endpoints. `authService.ts` coordinates session establishment, logout and query cache cleanup. `useLoginForm.ts` manages login form state. `authNotice.ts` and `useAuthNotice.ts` deliver a dismissible warning when server logout cannot be confirmed. Registration, password recovery, social authentication and guest UI are not implemented yet.
- **Profile (`src/features/profile/`):** Initial authenticated profile screen with logout confirmation, loading state and local session cleanup. `useSignOut.ts` prevents duplicate submissions. The profile route remains thin. Personal information editing, addresses, orders and other profile sections are not implemented yet.

### Email Registration

- Added a dedicated registration screen and protected route.
- Reuses existing AuthInput, AuthButton and authentication services.
- Supports optional first and last names, email, password and password confirmation.
- Includes client-side validation, submission locking and error handling.
- Successful registration establishes a persistent authenticated session.
- Registration uses provisional styling consistent with the login screen.
- Email confirmation UI is planned separately.
- Core runtime integration scenarios verified on Android emulator.

### Guest Mode

- Creates guest sessions through POST /api/auth/guest.
- Stores guest tokens separately from authenticated JWT sessions in SecureStore.
- Restores valid guest sessions during application startup.
- Allows guests to browse public shop screens.
- Provides a dedicated guest profile with login, registration and session exit actions.
- Passes the active guest token during email login and registration.
- Clears guest session state after successful authentication.
- Feature-specific guest data migration depends on backend merge handlers.
- Core runtime integration scenarios verified on Android emulator.


## Local Shopping Cart

- Product details integration using selected color and size.
- Variant-based cart lines.
- Quantity adjustment and item removal.
- Preliminary stock limits and currency-specific subtotals.
- Local persistence separated by user and guest session.
- Empty cart state and product navigation.
- Checkout is disabled until backend support is implemented.
- Core runtime integration scenarios verified on Android emulator.

## Gift Card (`src/features/gift-card/`)

- Implemented a single two-screen module registered in `app/_layout.tsx` via `app/gift-card/index.tsx` and `app/gift-card/checkout.tsx`.
- Page containers and their styles live in `screens/` (`GiftCardSelectionPage.tsx`, `GiftCardCheckoutPage.tsx` and matching `*.styles.ts`).
- Both screens reuse the global `AppHeader` and keep the bottom action button with top divider line inline in the screen component.
- **Selection screen (`GIFT CARD`):** `GiftCardInfoSection` (headline, subtitle, empty image placeholder with `GiftIcon`), `GiftCardAmountSection` (`25$`, `50$`, `100$`, `CUSTOM` with conditional validated custom amount input), and `GiftCardDeliverySection` (`email` / `physical`, each row rendered by `components/DeliveryMethodOption.tsx`).
- **Checkout screen (`GIFT CARD CHECKOUT`):** Summary card button displaying the selected amount and edition (navigates back to edit), `GiftCardCheckoutForm` (`RECIPIENT NAME`, `RECIPIENT EMAIL`, `DELIVERY DATE` dropdown with preset dates, `PERSONAL MESSAGE (OPTIONAL)`), `validation/giftCardValidation.ts`, and `hooks/useGiftCardCheckoutForm.ts` following the `auth` module form/validation pattern. Form field values are preserved in an in-memory session draft across `Selection ↔ Checkout` navigation and cleared automatically on successful submission (`resetForm()`) and when leaving the gift card flow (`clearGiftCardCheckoutDraft()` in `GiftCardSelectionPage` unmount cleanup).
- Purchase submission is currently client-side only (shows confirmation `Alert`) until a backend gift card contract is available.

## Search (`src/features/search/`)

- Implemented `SearchPage` and connected it in `app/(tabs)/search.tsx`.
- Extracted shared `SearchInput` (`src/shared/components/SearchInput/`) reused by both `CatalogControls` and `SearchSection`, and added `CloseIcon` (`src/shared/ui/icons/CloseIcon.tsx`).
- `SearchPage` holds all state, API queries (`/api/categories` and `/api/catalog/products` with `Page: 1, PageSize: 2, SortBy: 'Newest'`), navigation to `/catalog` (passing `search` or `categorySlug`) and `/product/[idOrSlug]`, and local recent searches persistence via `appStorage` (`recentSearchesStorage.ts`, deduplicated, max 8 items, newest first).
- Sections: default `AppHeader`, `SearchSection` (wrapping `SearchInput` and `RecentSearchesSection`, which returns `null` when empty), `PopularCategoriesSection` (up to 3 sorted categories displayed as `en || uk`), and `TrendingNowSection` (2-card row reusing `ProductCard`).
- `CatalogPage` now also syncs the incoming `search` route param into `searchQuery` via `useEffect`.
