# GitHub Issue Response

I've created a minimal reproduction repo that demonstrates the issue. Here's how to access it:

## Option 1: Clone from GitHub (if you've pushed it)

```bash
git clone https://github.com/YOUR_USERNAME/capacitor-safe-area-repro.git
cd capacitor-safe-area-repro
npm install
npm run build
npm run sync
npm run android
```

## Option 2: Create repo locally

The reproduction repo is located at: `capacitor-safe-area-repro/`

To set it up:

```bash
cd capacitor-safe-area-repro
npm install
npm run build
npm run sync
npm run android
```

Then run on a physical Android device with navigation bar/gesture bar.

## What the repo demonstrates

**Key points:**

- Minimal Capacitor 7.4.3 setup with only the safe area plugin
- Same code works on iOS but not on Android
- Visual indicators make it easy to see when values are 0px vs correct
- Shows both CSS variable values and direct `env()` checks
- Includes timing information to see when values become available
- No workarounds - clean implementation without polling/timeouts

**To reproduce:**

1. Clone/setup the repo
2. `npm install && npm run build && npm run sync`
3. Open in Android Studio and run on a physical device
4. Cold start the app (kill and reopen)
5. Observe that values are 0px initially on Android (but work on iOS)

**Technical context:**

Since this plugin doesn't inject anything into the webview (as you mentioned), it works by configuring the native Android/iOS viewport. The CSS `env(safe-area-inset-*)` functions read directly from this native viewport configuration. The values should be available immediately when the webview loads, as they come from the native viewport that's configured before the webview is created.

The fact that it works on iOS but not Android suggests a timing issue with when the native viewport is configured on Android vs iOS.

The repo is intentionally minimal - no complex logic, no workarounds, just the core issue.
