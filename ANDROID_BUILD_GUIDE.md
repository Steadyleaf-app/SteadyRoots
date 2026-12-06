# SteadyRoots Android APK build (V4.3)

## GitHub repository layout
Upload the **contents** of `SteadyRoots_India_Free` to the repository root, not the enclosing folder. The repository root must contain `index.html`, `package.json`, `capacitor.config.json`, `assets/`, and `.github/workflows/main.yml`.

## Build
1. Commit the files to the `main` branch.
2. Open the repository's **Actions** tab.
3. Select **SteadyRoots Android APK Build**.
4. Select **Run workflow** (or push a commit to `main`).
5. When the run succeeds, open the run's **Artifacts** section and download `SteadyRoots-Android-APK`.
6. Extract the artifact ZIP; it contains `app-debug.apk`.

## Notes
- This workflow builds a **debug APK**, not a Play Store release APK.
- The workflow deliberately does not call `android-actions/setup-android@v3`; that action was failing while trying to resolve the obsolete SDK package `tools`.
- It uses the Android SDK preinstalled on GitHub's `ubuntu-latest` runner and installs platform-tools, Android API 35, and build-tools 35.0.0 separately.
- The APK is not produced until the GitHub Actions run completes successfully. This source package is not itself an APK.
