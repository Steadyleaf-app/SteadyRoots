# SteadyRoots Brand Update V4.3

Approved emerald-and-gold tree identity applied to the web app and Android build workflow.

- `assets/steadyroots-full-logo.webp`: full brand artwork for splash/marketing use.
- `assets/steadyroots-app-icon-512.png`: square launcher/favicon mark.
- `assets/steadyroots-launcher-1024.png`: high-resolution source for Android density icons and maskable PWA icon.
- `assets/steadyroots-splash.webp`: dark emerald splash artwork.
- Header brand mark and PWA manifest now reference the new PNG icon.
- GitHub Actions workflow generates Android mipmap launcher PNGs from the approved icon before Gradle build.

The GitHub workflow has not been run from this environment; confirm a successful Actions run before treating the Android APK as updated.
