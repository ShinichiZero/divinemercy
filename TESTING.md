# Testing and Quality Assurance

This document details the test suite and quality assurance processes for this Progressive Web Application.

## Automated Tests
Unit tests ensure that core application logic correctly parses the static devotional data and computes required states reliably.

### Run Tests locally

```bash
# Run unit tests one time
npm run test

# Run tests in watch mode
npm run test:watch
```

**What is unit tested?**
1. `src/data/chapletData.test.ts`: Ensures the entire sequence of 59 beads strictly adheres to the Divine Mercy chaplet.
2. `src/hooks/useHourOfMercy.test.ts`: Verifies chronological math logic to calculate the precise time remaining until 3 PM local time.
3. `src/store/useBoundStore.test.ts`: Asserts that Zustand successfully interacts with `localStorage` mimicking user state.

## Manual Quality Assurance Checklist

### 1. Accessibility (WCAG 2.1 AA) Check
- [ ] **Keyboard Navigation:** Go through the entire Chaplet bead by bead using only the `Space` and `Enter` keys on a keyboard. Also check `Backspace` for reverse, and confirm Settings/Drawers can be opened, acted upon, and closed with `Tab` and `Enter`.
- [ ] **Screen Readers (VoiceOver/TalkBack):** Navigate `Interactive.tsx`. Confirm the `aria-live` region announces the bead number and prayer text sequentially without being overly verbose.
- [ ] **Hotspots (`Image.tsx`):** Pressing `Tab` should focus the glowing dots over the Vilnius image. Hitting `Enter` should reveal the detail text.
- [ ] **System Preferences:** Turn on "Reduce Motion" in your OS. The app should not play animations, and the "Haptics" feature should disable appropriately.
- [ ] **Contrast:** Run Lighthouse in Developer Tools to verify all font colors pass standard AA visual contrast limits against the `bg-mercy-ivory` background.

### 2. PWA & Installation
- [ ] **Chrome Desktop:** Verify the 'install' icon appears in the address bar. Open Developer Tools > Application panel to confirm `manifest.webmanifest` and Service Worker registered correctly.
- [ ] **iOS Safari:** Load the app. Tap the 'Share' icon -> 'Add to Home Screen'. Open it from the home screen to ensure it opens in full-screen standalone mode.
- [ ] **Offline Execution:** Turn off Wi-Fi/Data or check the 'Offline' box in the Chrome DevTools network tab. Launch the app. It must load correctly using cached Service Worker assets. The badge "Ready offline" should appear on the home screen.

### 3. Permissions & Privacy
- [ ] **Notification Check:** In Settings, toggling "Hour of Mercy Alert" should trigger the native prompt requesting Notification permission. Rejecting it should gracefully return the toggle to unchecked. 
- [ ] **DevTools Networking:** Check the "Network" panel. After initial asset loading, there should be zero outbound requests to external domains (no google analytics, fonts, fonts, etc.).
