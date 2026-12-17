# Development log

Hours are recorded by the student. Claude cannot measure your time, so each session has a line for you to fill in. The assignment requires at least 10 documented hours.

## Session 1: Phase 1 planning (2026-12-15 to 2026-12-17)
- Hours: ___ (student to fill in)
- Prompts (summary): reviewed the screen map, schema, API inventory, permissions matrix and business rules; asked for a feasibility review of Back4App, Cloud Code, Expo push and scheduled jobs; corrections for Expo Router, two scheduled jobs, packing and budget rules, admin confirmations, maps and documentation; then the assignment text and final decisions.
- Output: architecture document "TripSmart architecture: Phase 1 final" (in Claude Docs), wireframes for 30 mobile and 8 admin screens.
- Problems and solutions:
  - Back4App free plan lists one Cloud Code job but the assignment needs two. Solution: cron-job.org (free) triggers a secured function. The assignment allows an external scheduler.
  - Remote push from Snack is doubtful: Expo says Expo Go has not supported remote push since SDK 53. Solution: keep the design, test it in Phase 2, record the real result.
  - Apple Maps has no tile provider to credit. Solution: documented provider and attribution rules in the architecture document.
- Approved by student: 2026-12-17.

## Session 2: Phase 2 build (2026-12-17)
- Hours: ___ (student to fill in)
- Prompts (summary): "Proceed with the Phase 2 compatibility checks using our existing free setup."
- Built: Expo Router app with all 30 routes as placeholders, guest and signed-in gating, config constants without secrets, a stub session, a screen index, a diagnostics screen (storage, notification permission, local notification, push token, remote push through Expo Push API, receipt, listener, Apple Maps check, Parse REST check, network check), CLAUDE.md, this log.
- Tests run by Claude (no phone available to Claude):
  - TypeScript strict check: passed.
  - Route check (node mobile/scripts/check-routes.js): 30 screens, 30 route files, 0 missing.
  - iOS bundle (expo export --platform ios): passed.
  - Web run of the gating (Playwright, mobile/scripts/web-test): 63 checks, 0 failures. Guests open the 9 public screens plus auth screens and are redirected to Login with a returnTo; after the stub sign-in the user returns to the page they asked for; all 30 screens open when signed in; tabs differ for guests and signed-in users.
- Problems and solutions:
  - `npx expo install` is blocked from the cloud environment (api.expo.dev). Solution: versions pinned from Expo's own bundledNativeModules.json in the expo package.
  - The Parse JavaScript SDK (8.7.1) fails to bundle in an Expo SDK 58 app: its React Native build requires the Node module `crypto`. Solution: the mobile app will use a small plain REST client for Parse (login, sign-up, Cloud Function calls) instead of the SDK. This answers the "Parse SDK or REST client" compatibility item.
- Not yet tested (needs your iPhone and Snack): see docs/phase2-snack-guide.md. Results table below.

### Phase 2 on-device results (student to fill in)
| Check | Result | Exact text or notes |
| --- | --- | --- |
| Snack opens the Expo Router project | | |
| All 30 routes open (screen index) | | |
| Guest gating works | | |
| Storage survives restart | | |
| Notification permission | | |
| Local notification | | |
| Expo push token | | |
| Remote push received on phone | | |
| Push receipt | | |
| Map provider (Apple or Google) and logo visible | | |
| Parse REST health | | (needs Back4App ids, Phase 3) |
