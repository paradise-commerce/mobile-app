# PARADISE — Mobile Client (`mobile/`)

Кросплатформний мобільний застосунок (Android та iOS) для бренду вуличного одягу **PARADISE**, побудований на **Expo (React Native)** та **TypeScript**.

---

## Технології

- **Пакетний менеджер:** `pnpm` *(використовуйте саме `pnpm`, не `npm` чи `yarn`)*
- **Фреймворк:** Expo (`~58.1.3`), React Native (`0.88.2`), React (`19.3.0`), TypeScript (`~6.0.3`, strict mode)
- **Навігація:** Expo Router (`~58.1.0`, file-based routing, protected stacks, `typedRoutes: true`)
- **Серверний стан та API:** TanStack Query (`@tanstack/react-query` `^5.108.7`) із персистенцією кешу (`@tanstack/react-query-persist-client`, `@tanstack/query-async-storage-persister`), `openapi-fetch` (`^0.17.0`), `openapi-react-query` (`^0.5.4`)
- **Генерація типів:** `openapi-typescript` (`^7.13.0`) на основі OpenAPI-схеми бекенду
- **Локальне сховище:** `expo-secure-store` (`~58.0.4`, токени авторизації та гостьові сесії), `@react-native-async-storage/async-storage` (`2.2.0`, персистентний кеш запитів, стан онбордингу та локальний кошик через абстракцію `KeyValueStorage`)
- **UI, шрифти та графіка:** `@expo-google-fonts/antonio` (`^0.4.2`), `@expo-google-fonts/roboto` (`^0.4.3`), `expo-font`, `react-native-svg` (`15.16.0`), `@expo/vector-icons` (`^15.1.1`), `react-native-safe-area-context`, `react-native-screens`, `expo-splash-screen`, `expo-system-ui`

---

## Архітектура та структура

```text
mobile/
├── app/                              # Тонкі маршрути Expo Router (protected stacks)
│   ├── _layout.tsx                   # Кореневий Stack, завантаження шрифтів, гідратація сесій і PersistQueryClientProvider
│   ├── +not-found.tsx                # Екран 404
│   ├── onboarding.tsx                # Онбординг (перший запуск)
│   ├── login.tsx                     # Вхід
│   ├── register.tsx                  # Реєстрація
│   ├── product/
│   │   └── [idOrSlug].tsx            # Деталі товару
│   ├── gift-card/
│   │   ├── index.tsx                 # Вибір подарункової картки
│   │   └── checkout.tsx              # Оформлення подарункової картки
│   └── (tabs)/                       # Нижня навігація (кастомний TabBar)
│       ├── _layout.tsx
│       ├── index.tsx                 # Головна
│       ├── search.tsx                # Пошук
│       ├── catalog.tsx               # Каталог
│       ├── cart.tsx                  # Кошик
│       └── profile.tsx               # Профіль
├── src/
│   ├── features/                     # Ізольовані продуктові модулі
│   │   ├── auth/                     # Логін, реєстрація, валідація, сервіси автентифікації
│   │   ├── cart/                     # Локальний кошик (ізоляція за user/guest)
│   │   ├── catalog/                  # Каталог товарів, пошук і фільтрація за категоріями
│   │   ├── gift-card/                # Подарункові картки (вибір та оформлення)
│   │   ├── home/                     # Головний екран (новий дроп, категорії)
│   │   ├── onboarding/               # Вступні екрани та локальний прапорець завершення
│   │   ├── product-details/          # Картка товару, галерея, вибір кольору/розміру
│   │   ├── profile/                  # Профіль користувача та гостьовий профіль
│   │   └── search/                   # Пошук, історія запитів, популярні категорії та тренди
│   └── shared/                       # Спільний шар
│       ├── api/                      # client, $api, queryClient, queryPersister, problemDetails, schema.d.ts, менеджери сесій (auth & guest)
│       ├── components/               # Базові UI-компоненти (AppHeader, AccordionItem, ProductCard, SearchInput, TabBar)
│       ├── hooks/                    # Загальні хуки (useDebounce)
│       ├── storage/                  # Інтерфейс KeyValueStorage та реалізація appStorage (AsyncStorage)
│       ├── theme/                    # Токени теми (colors, fonts/typography, spacing)
│       ├── ui/icons/                 # Кастомні SVG-іконки
│       └── utils/                    # Загальні утиліти (normalizeParam)
├── docs/                             # Детальна документація проєкту
│   ├── architecture.md               # Архітектура, конвенції та правила API-контракту
│   ├── design-system.md              # Кольори, типографіка (Antonio, Roboto) та відступи
│   ├── development.md                # Локальна розробка та мережеві правила
│   └── implemented-features.md       # Детальний журнал реалізованих модулів
├── assets/                           # Зображення, іконки, шрифти
├── app.json                          # Конфігурація Expo (scheme: "mobile")
├── .env.example                      # Приклад змінних оточення
└── package.json                      # Скрипти та залежності
```

---

## Реалізовані модулі

| Модуль | Шлях | Опис |
| :--- | :--- | :--- |
| **Onboarding** | `src/features/onboarding/` | 3 вступні екрани з індикатором сторінок; прапорець завершення зберігається локально в `appStorage`. |
| **Auth** | `src/features/auth/` | Вхід і реєстрація за email/паролем, валідація форм, `authApi`/`authService`, сповіщення при непідтвердженому серверному виході. |
| **Profile** | `src/features/profile/` | Профіль авторизованого користувача (вихід із підтвердженням) та гостьовий профіль (вхід, реєстрація, вихід із гостьової сесії). |
| **Home** | `src/features/home/` | Екран активного дропу (`/api/drops/current`), hero-блок і картки категорій (`MAN`, `WOMAN`, `LIMITED`). |
| **Catalog** | `src/features/catalog/` | Список товарів (`/api/catalog/products`) і категорій (`/api/categories`) із debounced-пошуком, pull-to-refresh та перемиканням категорій. |
| **Product Details** | `src/features/product-details/` | Деталі товару (`/api/catalog/products/{idOrSlug}`), галерея, вибір кольору/розміру, акордеони опису та додавання в кошик. |
| **Cart** | `src/features/cart/` | Тимчасовий локальний кошик у `appStorage` (ізольований за user ID або guest session ID), зміна кількості та видалення позицій. |
| **Gift Card** | `src/features/gift-card/` | Двоекранний флоу вибору (`25$`, `50$`, `100$`, `CUSTOM`, тип доставки) та оформлення подарункової картки з чернеткою форми в пам'яті. |
| **Search** | `src/features/search/` | Сторінка пошуку зі спільним `SearchInput`, локальною історією (`appStorage`), популярними категоріями (`/api/categories`) та блоком `TRENDING NOW` (`/api/catalog/products`). |

> Детальніше про кожен модуль див. у [`docs/implemented-features.md`](docs/implemented-features.md).

---

## Налаштування та запуск

### Передумови
- [Node.js](https://nodejs.org/) (LTS)
- [`pnpm`](https://pnpm.io/)
- Запущений бекенд із папки `api/` (для запитів до API)
- Android Emulator (Android Studio), iOS Simulator (Xcode) або **Expo Go** на смартфоні

### 1. Встановлення залежностей

```bash
cd mobile
pnpm install
```

### 2. Налаштування змінних оточення

Створіть файл `.env` у директорії `mobile/` (можна скопіювати `.env.example`):

```env
EXPO_PUBLIC_API_URL=http://10.0.2.2:5095
```

Яку адресу вказати залежно від середовища запуску:
- **Android Emulator:** `http://10.0.2.2:5095` *(у `.env.example` порт `5000` вказаний як приклад; за замовчуванням `api/` запускається на `5095`)*
- **Фізичний пристрій або iOS Simulator у локальній мережі:** `http://<ВАШ_LAN_IP>:5095`

> **Важливо:** Не використовуйте `localhost` для підключення до API з фізичного пристрою чи Android-емулятора.

### 3. Запуск застосунку

```bash
pnpm start       # Запуск Expo Dev Server
pnpm android     # Запуск на Android
pnpm ios         # Запуск на iOS
pnpm web         # Запуск у браузері
```

---

## Синхронізація API-контракту

TypeScript-типи API не пишуться вручну — вони генеруються з OpenAPI-специфікації бекенду (`src/shared/api/schema.d.ts`).

Після змін у DTO або ендпоінтах бекенду:
1. Запустіть `api/` (щоб був доступний `http://localhost:5095/openapi/v1.json`).
2. Виконайте в `mobile/`:

```bash
pnpm generate:api
```

---

## Особливості клієнтської реалізації

- **Автентифікація та сесії:** access і refresh токени зберігаються в `expo-secure-store` (`sessionStorage.ts`). `sessionManager.ts` відповідає за гідратацію, підписки та серіалізовані оновлення; `sessionRefresh.ts` автоматично оновлює access-токен із дедуплікацією паралельних запитів і перевіркою ревізії сесії.
- **Гостьовий режим:** гостьові сесії створюються через `POST /api/auth/guest` і зберігаються окремо від JWT-сесій у `expo-secure-store` (`guestStorage.ts`, `guestSessionManager.ts`). Поточний гостьовий токен передається під час логіну та реєстрації.
- **Приватність кешу:** TanStack Query має 24-годинний персистентний кеш (`cache buster: 2.0.0`), але зберігаються лише успішні публічні запити з явним `meta.persist: true`. Мутації та приватні запити не персистяться, а при зміні стану автентифікації кеш очищується.
- **Локальний кошик:** тимчасово зберігається локально через `appStorage` окремо для кожного користувача чи гостя; фінальні розрахунки та оформлення замовлення залишаються за майбутнім API кошика.
- **Локалізація:** усі запити автоматично надсилають заголовок `Accept-Language: uk-UA`; для локалізованих полів DTO (`{ en, uk }`) в UI відображається `en || uk`.
- **Помилки API:** у `src/shared/api/problemDetails.ts` реалізовані хелпери для розбору стандартних відповідей RFC 7807 `ProblemDetails`.

---

## Документація

- [`docs/architecture.md`](docs/architecture.md) — архітектура, конвенції коду, автентифікація, кеш та API-контракт
- [`docs/design-system.md`](docs/design-system.md) — дизайн-система та токени теми
- [`docs/development.md`](docs/development.md) — локальна розробка та мережеві правила
- [`docs/implemented-features.md`](docs/implemented-features.md) — журнал реалізованих модулів
- [`AGENTS.md`](AGENTS.md) — інструкції та правила для AI-агентів
