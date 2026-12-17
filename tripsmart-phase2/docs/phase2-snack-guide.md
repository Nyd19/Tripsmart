# Phase 2: running the checks in Snack on your iPhone

Claude cannot open Snack or your phone, so these steps are yours. Use the free Expo Go app from the App Store (it supports the current SDK, 58) and a free expo.dev account if Snack asks you to sign in. Nothing here costs money.

## 1. Get the code into Snack

Snack support for Expo Router is not documented anywhere I could find, so this is the first thing to test.

- **Option A (preferred): Git import.** Put the `tripsmart` folder in a new public GitHub repository (free). On snack.expo.dev use the option to import a Git repository and point it at the `mobile` folder. Tell me if Snack offers no such option.
- **Option B: files.** Create a new Snack, then add each file under `mobile/` at the same path (`app/_layout.tsx`, `app/(tabs)/home.tsx`, `src/screens.ts`, and so on). `package.json` lists the dependencies; if Snack asks to add a dependency, accept it. Skip `scripts/` and `node_modules`.

Set the SDK version in Snack to 58 if it offers a choice. Scan the QR code with the iPhone camera to open it in Expo Go.

If Snack cannot run the project, copy the exact message and send it to me. Do not change the setup.

## 2. Checks, in order

1. **Expo Router.** The app should open on a splash, then Onboarding, then Home. Tap "Get started".
2. **Routes and guest gating.** On Home tap "Open the screen index". As a guest, the rows marked "account" must send you to Login, and the others must open. Tap "Sign in (stub)" and confirm every row opens. Note any that fail.
3. **Tabs.** Guest tabs: Home, Explore, Converter, Sign in. Signed-in tabs: Home, Explore, My trips, Alerts, Profile.
4. **Diagnostics** (Home, "Open Phase 2 diagnostics"). Run each block top to bottom and copy the result text:
   - Storage: run, then fully close and reopen the app and run again.
   - Notification permission, then the local notification (lock the phone to see it).
   - Expo push token. This is expected to fail or return an error in Expo Go. The exact text matters.
   - Send remote test, then Check receipt, only if a token was returned. Say whether the notification arrived on the phone.
   - Map: say whether you see an Apple logo with a Legal link (Apple Maps) or a Google logo, and whether both are visible and uncovered.
5. **Record** every result in the table at the bottom of `docs/devlog.md`, and add the hours you spent.

## 3. Push test

The push checks test the agreed workflow on your phone: permission, the Expo push token, a message sent through the Expo Push API, the receipt, and arrival on the iPhone. Copy the exact result of each step into the devlog table, including any error text. The full path through the HTML console and Cloud Code is built and tested in Phases 3 and 7.
