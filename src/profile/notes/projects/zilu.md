Helped rebuild **Lockin’s web platform** as a mobile app, now called Zilu.
The app lets friends compete in photo challenges verified by AI.

## Weekly competition
- Tallied challenges and points per player in a `Supabase` SQL view.
- Ranked players by weekly points and displayed the results in `React Native`.
- Built reusable cards and lists to help players discover popular challenges.

## Signup and subscriptions
- Preserved signup progress as users moved between steps.
- Debounced username checks to cut requests during signup.
- Added password resets and photo uploads to `Supabase Storage`.
- Built a custom paywall and integrated `RevenueCat` to manage subscriptions.
- Kept access to paid tabs in sync with subscription status via React context.
