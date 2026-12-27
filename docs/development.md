# Development Workflow

- **Running Mobile:** Navigate to `mobile/` and run `pnpm start` (or `pnpm expo start`).
- **Local Networking:** Never use `localhost` to reach the ASP.NET API from a physical device or Android emulator. Use the machine's LAN IP (`http://192.168.x.x:<port>`) or `10.0.2.2` (Android Emulator) configured via `EXPO_PUBLIC_API_URL` in `mobile/.env`.
