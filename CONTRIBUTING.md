# Contributing

Thanks for helping improve Hotel Booking.

## Development setup

1. Install Node.js 22 or newer.
2. Install dependencies in both `client` and `server` with `npm ci`.
3. Copy `server/.env.example` to `server/.env` and provide local service credentials.
4. Start the API with `npm run dev` from `server`.
5. Start the client with `npm run dev` from `client`.

## Before opening a pull request

- Run `npm run lint` and `npm run build` from `client`.
- Run `npm test` from `server`.
- Keep secrets, production data, and generated files out of commits.
- Explain user-facing changes and include screenshots for UI changes.

Use focused branches and pull requests. Keep each pull request small enough to review independently.
