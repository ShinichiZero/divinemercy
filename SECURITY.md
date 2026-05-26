# Security Policy

## Reporting a Vulnerability
This application is fully contained on the client device. It does not use any backend servers, nor does it process user credentials or sensitive personal information. All state (such as prayer progress and settings) is stored locally within the browser's `localStorage`. 

If you discover a vulnerability, especially related to XSS (Cross-Site Scripting) or other client-side attacks, please open an issue in this repository.

## Threat Model
1. **Client-side isolation**: Local caching and service workers manage offline states. Ensure `vite-plugin-pwa` configurations only cache local or trusted assets.
2. **Execution Context**: The application uses a strict Content Security Policy (CSP). External resources (images, fonts, scripts) are blocked to prevent tracking and injection.
3. **Audio Handling**: Custom background music is strictly loaded via an in-memory `blob:` URI and never sent over the network.
4. **Third-Party Integrations**: Explicitly forbidden. No analytics, trackers, or crash reporters are allowed.

## Content Security Policy (CSP)
For GitHub Pages deployment, the `index.html` file includes the following CSP:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' manifest.webmanifest; font-src 'self' data:;">
```
Do not alter this to allow external domains unless strictly reviewed.
