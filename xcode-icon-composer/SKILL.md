---
name: xcode-icon-composer
description: Validate, connect, and troubleshoot Apple Icon Composer `.icon` files in Xcode projects. Use this skill whenever the user mentions `.icon`, Icon Composer, app icon not updating, wrong macOS icon, `ASSETCATALOG_COMPILER_APPICON_NAME`, AppIcon confusion, or asks to check if an Xcode project is using the intended icon.
---

# Xcode Icon Composer (.icon)

Use this skill to verify whether a `.icon` file is correctly wired as the app icon in Xcode, and to fix common misconfigurations safely.

## What this skill does

1. Detects how the target currently selects its app icon.
2. Verifies whether the expected `.icon` is present and included in the project.
3. Confirms build settings and icon-name mapping are consistent.
4. Proposes minimal edits when the project is pointing to an old or wrong icon name.

## When to trigger

Trigger this skill whenever the user asks things like:
- "confere se meu `.icon` está sendo usado"
- "Icon Composer no Xcode"
- "app icon continua antigo"
- "onde seta o ícone no target"
- "`ASSETCATALOG_COMPILER_APPICON_NAME`"
- "`.appiconset` vs `.icon`"

Also trigger when the user requests migration from `AppIcon.appiconset` to Icon Composer `.icon`.

## Core workflow

### 1) Identify the active icon setting

Inspect target build settings and find:
- `ASSETCATALOG_COMPILER_APPICON_NAME`

This value must match the icon asset name Xcode expects for the primary app icon.

### 2) Verify project contents

Check whether the repository contains:
- A `.icon` folder (for Icon Composer), e.g. `MyApp/MyApp.icon/`
- Optional legacy `Assets.xcassets/AppIcon.appiconset`

Presence alone is not enough: the target setting must point to the intended icon name.

### 3) Validate target linkage

For modern `project.pbxproj` formats (including file-system-synchronized groups), confirm the icon folder is under the synced project tree used by the app target.

For classic project formats, confirm relevant resources are reachable by the target.

### 4) Decide status

Report one of:
- `correctly configured`
- `present but not active`
- `misconfigured name mapping`
- `inconclusive (needs Xcode UI confirmation)`

### 5) Fix strategy (minimal change)

If misconfigured, prefer changing only the icon selector setting in target build configs so all configs are consistent (Debug/Release/custom).

Typical fix:
- Align `ASSETCATALOG_COMPILER_APPICON_NAME` with the intended icon name.

## Output format

Always return:
1. Verdict (one line)
2. Evidence (file + line references)
3. Exact fix (if needed)
4. Quick verify steps in Xcode

## Quick verify steps (Xcode UI)

1. Open target `Build Settings`.
2. Search `App Icon`.
3. Confirm `Asset Catalog App Icon Set Name` matches expected icon name.
4. Build and inspect produced app icon in Finder/Dock.

## Common pitfalls

- Leftover icon name from older app/rebrand (e.g., old product codename).
- `.icon` exists in repository but target still points elsewhere.
- Different values across build configurations.
- Assuming file presence means active usage.

## Example

Input: "Check if `WhisperSnap.icon` is being used"
Output:
- Verdict: `present but not active`
- Evidence: `project.pbxproj` has `ASSETCATALOG_COMPILER_APPICON_NAME = OldName`
- Fix: set all target configs to `WhisperSnap`
- Verify: rebuild and inspect app icon.
