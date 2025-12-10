# Safe Area Plugin Reproduction

Minimal reproduction case for safe area inset values not being available on Android.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Build the app:

   ```bash
   npm run build
   ```

3. Sync with native projects:

   ```bash
   npm run sync
   ```

4. Open in Android Studio:

   ```bash
   npm run android
   ```

5. Run on a physical Android device with navigation bar/gesture bar

## Expected Behavior

- On iOS: Safe area insets should be available immediately and display correctly
- On Android: Safe area insets should be available immediately and display correctly (same as iOS)

## Actual Behavior

- On iOS: ✅ Works correctly
- On Android: ❌ Values remain `0px` on initial render, sometimes updating after 500-800ms or on app resume

## How to Reproduce

1. **Cold start the app** (kill and reopen)
2. **Observe the initial render** - check console logs and visual indicators
3. **Check the values** - both CSS variables and direct `env()` values
4. **Compare with iOS** - same code works on iOS but not Android

## What to Check

1. Console logs showing when values become available
2. Visual indicators (red bars) showing safe area padding
3. The status indicator showing whether values are loaded
4. Timing information showing how long it takes for values to appear

## Environment

- Capacitor: 7.4.3
- Safe Area Plugin: @capacitor-community/safe-area@7.0.0-beta.5
- React: 19.2.0
- Android: Tested on physical device with navigation bar
- iOS: Tested on physical device with notch

## Technical Context

The plugin configures the native Android/iOS viewport to expose safe area insets. The CSS `env(safe-area-inset-*)` functions read directly from this native viewport configuration - no webview injection is involved. The values should be available immediately when the webview loads, as they come from the native viewport that's configured before the webview is created.

## Notes

- **Important**: This plugin does NOT inject anything into the webview. It works by configuring the native Android/iOS viewport, which makes the CSS `env(safe-area-inset-*)` functions available. The `env()` values should be available immediately through the native viewport configuration.
- If it works on iOS, it should work on Android (same plugin, same code, same native viewport mechanism)
- The issue is inconsistent - sometimes works, sometimes doesn't
- Values can appear after 500-800ms delay or on app resume event
- This suggests a timing issue with when the native viewport is configured on Android vs iOS
