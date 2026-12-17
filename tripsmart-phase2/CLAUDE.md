# TripSmart: project rules for Claude Code

School assignment: Smart Travel Planner and Trip Companion. A working mobile app with real persisted data and server-side business logic.

## Hard rules
- **Zero cost.** Free tools, free tiers and free educational access only. Never add or recommend paid services, an Apple Developer membership, a development build that needs one, or a paid API. If a requirement cannot be met free, record the exact limitation in docs/devlog.md and ask the student.
- **One phase at a time.** Propose a plan before editing files. Finish a phase, test it, commit it, report, and wait for the student's explicit approval before the next phase. Never start a phase unprompted.
- **No secrets in clients.** The Parse master key, API secrets and the scheduler secret live only in Back4App Cloud Code environment settings. Mobile (Snack) and admin code hold only the application id and client key. Assume Snack code is public.
- **Push is decided.** Workflow: standalone HTML push console -> Back4App Cloud Code -> Expo Push API -> the student's registered iPhone, with history stored in Back4App and shown in the app. Implement it and test it in the free Snack setup. Do not present paid builds, Apple memberships or other devices as choices. Record real test results with exact error text, and document a limitation only if testing shows one. Never describe local notifications as remote push.
- Preserve decisions already made. Do not reopen them without the student asking.

## Stack
- Mobile: Expo SDK 58, React Native, TypeScript, **Expo Router**, run in **Expo Snack on a physical iPhone** (Expo Go). No local CLI is required of the student. Code must stay Snack and Expo Go compatible.
- Backend: Back4App (Parse Server), JavaScript Cloud Code, free plan.
- Admin: separate React + TypeScript web app, plus one standalone HTML push console (`admin/push-console.html`).
- Push: Expo Push API called from Cloud Code with built-in `fetch`.
- Maps: `react-native-maps` with the default provider (Apple Maps on iPhone). No MapLibre or OpenFreeMap.
- Scheduling: two scheduled jobs (daily trip reminders, periodic weather checks) using the Back4App job slot and the free cron-job.org scheduler with a shared-secret header.

## Folders
- `mobile/` Expo Router app (Snack project source). `admin/` React admin and HTML push console. `cloud/` Cloud Code. `docs/` planning documents, dev log, test results.

## Architecture rules
- `TripMember` is the source of truth for membership. Three Parse roles per trip (owners, editors, viewers) mirror it and sit in object ACLs. Clients cannot write `TripMember` or `_Role`.
- Every privileged Cloud Function runs `requireAuthenticatedUser`, then `requireTripOwner` / `requireTripMember` / `requireTripRole`, or `requireAdministrator` for admin functions. Validate all inputs.
- Admins see trip metadata only. Never expose another user's private trip or expense data.
- Money is stored as integer minor units with a currency code. Dates are `YYYY-MM-DD` strings.
- External APIs (Open-Meteo, Open-Meteo Geocoding, MediaWiki, Frankfurter, Nager.Date, Overpass) are called only from Cloud Code, cached in `APICache`, with timeouts, empty-result and error handling. Show data timestamps.
- Itinerary generation is an async `ItineraryJob`. Alerts use dedupe keys.
- Credits: "Weather data by Open-Meteo.com", "© OpenStreetMap contributors". Never cover Apple Maps' own logo or legal link.

## Required Cloud Function names (exact)
`generateItinerary`, `calculateTripBudget`, `convertCurrency`, `recommendAttractions`, `checkWeather`, `generatePackingList`, `inviteTripMember`, `sendPushNotification`, `getTripSummary`, `optimizeItinerary`. Helper functions are allowed but must not replace these.

## Conventions
- TypeScript strict. Relative imports (no path aliases, for Snack). Small files, one screen per route file, shared UI in `mobile/src/`.
- The screen registry `mobile/src/screens.ts` is the source of truth for the 30 screens. Keep it in sync with `app/`. `node mobile/scripts/check-routes.js` must pass.
- Every data screen has loading, empty, error-with-retry and offline states.
- Commit after each working milestone with a message saying what works. Tag the end of each phase (`phase-2`, ...). Never commit secrets.
- Update `docs/devlog.md` at the end of each session: date, hours, prompts, problems, solutions.

## Phases
1 Planning (done, approved). 2 Expo setup and navigation. 3 Backend foundation. 4 External APIs and public data. 5 Trip core. 6 Itinerary. 7 Push and scheduling. 8 Admin panel. 9 Hardening and submission.
