## v5.5.5 — 2026-12-04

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

## v5.5.4 — 2026-06-10

This release delivers **Rule Builder UX improvements** and **smarter conflict detection** for a more productive pricebook authoring experience.

### ✨ Rule Builder Enhancements
- **Expand / Collapse All**: New toolbar buttons instantly expand or collapse all rule groups in one click — no more scrolling through hundreds of groups to toggle them individually.
- **Scroll-to-Top & Scroll-to-Bottom**: Floating navigation buttons on the right edge of the Rule Builder allow instant jumping to the top or bottom of the rules list.
- **Ready to Deploy Button**: A prominent call-to-action button at the bottom of the Rule Builder navigates directly to the Deploy page. Automatically selects **"Modify Existing Pricebook"** if the pricebook has an existing CloudHealth API ID, or **"Create New Pricebook"** for new builds — no manual tab switching required.

### 🛡️ Conflict Detector Improvements
- **Exclusion / Carve-Out Pattern Recognition**: The conflict detector now correctly identifies the common "exclusion override" pattern — a rule with a `0%` adjustment targeting a narrower usage type scope (e.g. `*SpotUsage:g4dn*`) alongside a broader markup rule (e.g. `*SpotUsage*`) — and no longer raises a false-positive conflict for this intentional design.
- **Usage Type Colon Normalisation**: Usage type patterns ending in `:*` (e.g. `*SpotUsage:*`) are now treated as semantically equivalent to the bare wildcard form (e.g. `*SpotUsage*`), since the colon is a CloudHealth qualifier separator and `:*` matches any or no qualifier.

### 🐛 Bug Fixes & Precision Improvements
- **Billing Rule Adjustment Precision**: Fixed an issue where numeric adjustments in billing rules (e.g. `-18895.29`) had excess decimal digits appended in generated XML specifications (e.g. `-18895.290000000001`) due to floating-point formatting. Added dedicated normalization preserving exact user decimal inputs and cleaning existing XML artifacts.

---

This release introduces the new **Advanced Rule Conflict Detector & Safeguards**, standardizing real-time validation and offering crucial safety checks across all Pricebook adjustment groups.

### 🛡️ Advanced Rule Conflict Detector (New!)
Introduces a comprehensive, real-time logic engine that scans your Pricebooks for errors and warnings before export:
- **Chronological Date Range Check**: Flags any rule group where the start date occurs after the end date.
- **Within-Group Sequential Shadowing**: Warns if a broader rule shadows and makes a more specific rule unreachable.
- **Redundant Product Filters**: Identifies identical product configurations to prevent XML bloat.
- **Billing Coverage Gaps**: Detects gaps of 1 or more days between group timelines where retail list pricing will apply.
- **Adjustment Sanity & 100% Discount Guardrail**: Numeric safety checks warning against negative discounts/rates, oversized fixed charges, and specifically flags `100%` discounts which zero out matching line items across both credits and charges.
- **Interactive Conflict Drawer**: Features visual severity badges and a **"↗ Scroll to Group"** shortcut that scrolls the builder directly to the affected group.

### 🔄 Rollback and Restore 
- **Action History Rollback**: Easily rollback and restore Pricebook state configurations directly from the Action History log.
- **Assignment Restoration**: Automatically restores customer assignments for unassigned events during a rollback.

### 📊 Advanced Export & Diff Tools
- **Pricebook Spec Diff Viewer**: Intuitive side-by-side breakdown of XML specification changes.
- **CSV & PDF Exports**: Export Pricebook Rules in CSV format or generate high-quality PDF summary reports.

### 📚 Expanded Template Library
Added several standardized "out-of-the-box" templates for faster pricebook creation:
- **Remove Private & EDP Discounts**: Zeros out Private Rate and Enterprise Discount Program items.
- **CloudWatch List Pricing (Standardized!)**: Consolidated rules under a single `2025-01-01` Rule Group, and updated all name suffixes to standard lowercase region codes (e.g. `- use1`, `- euc1`).
- **CloudFront HTTP/S List Pricing (Standardized!)**: Merged all request rules into a single `2021-11-01` Rule Group.
- **S3 Custom Tier Pricing (Standardized!)**: Consolidated all S3 custom tier pricing rules into a single logical `2025-05-01` Rule Group, resolving duplicate groups and false-positive overlaps.

### ⚙️ Maintenance, Portability & UX
- **Clear Workspace Safe-Guards**: Updated the template application copy to clearly indicate that templates only modify the local editor workspace, keeping saved and active pricebooks completely secure.
- **Premium Stacked Confirm Dialogs**: Redesigned multi-action confirm modals to layout buttons vertically when a tertiary choice is active, completely resolving text wrapping and cramped spacing.
- **Enhanced Data Portability**: Import/Export for both Action History and the *Your Templates* library.
- **Smart Template Logic**: Integrated collision detection and metadata preservation for template merges.
- **General Improvements**: Resolved UI inconsistencies and patched performance bugs.

---
## File Details

| Architecture | Platform | File to Download |
| :--- | :--- | :--- |
| ![macOS](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/macos.svg) | Apple Silicon | [CloudHealth.Pricebook.Studio_5.5.4_arm64.dmg](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_arm64.dmg) |
| ![macOS](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/macos.svg) | Intel | [CloudHealth.Pricebook.Studio_5.5.4_amd64.dmg](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_amd64.dmg) |
| ![Windows](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/windows.svg) | Universal / Portable | [CloudHealth.Pricebook.Studio_5.5.4_amd64.exe](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_amd64.exe) |
| ![Linux Deb](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-deb.svg) | x64 (Deb) | [CloudHealth.Pricebook.Studio_5.5.4_amd64.deb](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_amd64.deb) |
| ![Linux App](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-app.svg) | x64 (AppImage) | [CloudHealth.Pricebook.Studio_5.5.4_amd64.AppImage](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_amd64.AppImage) |
| ![Linux RPM](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-rpm.svg) | x64 (RPM) | [CloudHealth.Pricebook.Studio_5.5.4_amd64.rpm](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_amd64.rpm) |
| ![Linux Deb](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-deb.svg) | ARM64 (Deb) | [CloudHealth.Pricebook.Studio_5.5.4_arm64.deb](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_arm64.deb) |
| ![Linux App](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-app.svg) | ARM64 (AppImage) | [CloudHealth.Pricebook.Studio_5.5.4_arm64.AppImage](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_arm64.AppImage) |
| ![Linux RPM](https://raw.githubusercontent.com/digitalsuni-cloud/cpb-ch/main/public/badges/linux-rpm.svg) | ARM64 (RPM) | [CloudHealth.Pricebook.Studio_5.5.4_arm64.rpm](https://github.com/digitalsuni-cloud/cpb-ch/releases/download/v5.5.4/CloudHealth.Pricebook.Studio_5.5.4_arm64.rpm) |

> **Note for macOS Users:**
> Because this is an internal application, it is not code-signed via the Apple Developer program. To run it for the first time, you must remove the quarantine attribute. Open your Terminal and run:
> ```bash
> xattr -rd com.apple.quarantine "/Applications/CloudHealth Pricebook Studio.app"
> ```

## v5.5.0 — 2026-05-21

See release notes for full details.
