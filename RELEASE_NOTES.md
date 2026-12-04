This release focuses on **minor bug fixes, date input UX improvements, deployment safeguards**, and a **clean Tauri-only desktop architecture**.

### ✨ Date Picker & Rule Builder UX Fixes
- **Direct Date Typing**: Start Date and End Date inputs now support typing or pasting dates directly (`DD/MM/YYYY`, `YYYY-MM-DD`, or `DDMMYYYY`) alongside calendar selection, with non-intrusive blur validation.
- **Compact & Viewport-Aware Calendar**: Reduced the calendar popup footprint and added automatic up/down placement based on available viewport space (including scroll/resize tracking).
- **Smart Start Date Defaults**: Imported rule groups missing a `startDate` now automatically receive the 1st of 12 months ago, and newly added rule groups default to the 1st of the current month.
- **Conflict Risk Acceptance & Sanity Threshold**: Added risk acceptance support in the Conflict Panel and refined fixed-rate sanity threshold checks.

### 🛡️ Import, Export & Deployment Safeguards
- **Preserve Existing Rule Groups**: Prevented rule groups without a `startDate` from being silently dropped during XML generation, export, or deployment; missing `startDate` values on configured groups are automatically restored when entering Export or Deploy.
- **Update Overwrite Protection**: Updating an existing CloudHealth pricebook now warns before proceeding if the deployment payload contains fewer rule groups than the live specification.
- **Web Build UI Fix**: Hidden the "Ready to Deploy" button on static web / GitHub Pages builds.

### ⚙️ Architecture & Dependency Maintenance
- **Tauri-Only Desktop Engine**: Removed legacy Electron scripts, IPC/keychain shims, and dependencies, standardizing desktop builds on Tauri.
- **Security & Dependency Updates**: Ran `npm audit fix` and updated packages to resolve all reported vulnerabilities (`0 vulnerabilities`).

---
## File Details

| Architecture | Platform | File to Download |
| :--- | :--- | :--- |
| ![macOS](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/macos.svg) | Apple Silicon | [CloudHealth.Pricebook.Studio_5.5.5_arm64.dmg](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_arm64.dmg) |
| ![macOS](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/macos.svg) | Intel | [CloudHealth.Pricebook.Studio_5.5.5_amd64.dmg](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_amd64.dmg) |
| ![Windows](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/windows.svg) | Universal / Portable | [CloudHealth.Pricebook.Studio_5.5.5_amd64.exe](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_amd64.exe) |
| ![Linux Deb](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-deb.svg) | x64 (Deb) | [CloudHealth.Pricebook.Studio_5.5.5_amd64.deb](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_amd64.deb) |
| ![Linux App](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-app.svg) | x64 (AppImage) | [CloudHealth.Pricebook.Studio_5.5.5_amd64.AppImage](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_amd64.AppImage) |
| ![Linux RPM](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-rpm.svg) | x64 (RPM) | [CloudHealth.Pricebook.Studio_5.5.5_amd64.rpm](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_amd64.rpm) |
| ![Linux Deb](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-deb.svg) | ARM64 (Deb) | [CloudHealth.Pricebook.Studio_5.5.5_arm64.deb](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_arm64.deb) |
| ![Linux App](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-app.svg) | ARM64 (AppImage) | [CloudHealth.Pricebook.Studio_5.5.5_arm64.AppImage](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_arm64.AppImage) |
| ![Linux RPM](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-rpm.svg) | ARM64 (RPM) | [CloudHealth.Pricebook.Studio_5.5.5_arm64.rpm](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.5/CloudHealth.Pricebook.Studio_5.5.5_arm64.rpm) |

> **Note for macOS Users:**
> Because this is an internal application, it is not code-signed via the Apple Developer program. To run it for the first time, you must remove the quarantine attribute. Open your Terminal and run:
> ```bash
> xattr -rd com.apple.quarantine "/Applications/CloudHealth Pricebook Studio.app"
> ```
