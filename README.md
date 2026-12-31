# Transcheck

A modern, simple, and professional mobile application for **public document translation checklists** — built as an offline-first Progressive Web App (PWA) with React, TypeScript, and Vite.

## Key Features

- **Translation Readiness Dashboard:** Track overall progress across all active document packets with search and status filters (`All`, `In Progress`, `Ready`).
- **4-Phase Structured Checklists:** Every public document follows a clear workflow:
  1. **Preparation** — certified copies, legibility, stamps, apostille requirements
  2. **Translation** — exact name/passport matching, seals, standardized dates
  3. **Certification** — Certificate of Accuracy, translator credentials, notarization
  4. **Submission** — packet order, physical/digital copies, archiving
- **Ready-to-Use Templates:** Birth Certificate, Marriage Certificate, Academic Transcript & Diploma, Passport & National ID, Police Clearance Certificate, Medical & Vaccination Record, and Blank Custom Checklist.
- **Custom Checks & Notes:** Add custom items, attach per-item notes (e.g., translator ref IDs or receipts), filter pending/completed checks, and copy a plain-text checklist summary to share.
- **Quick Reference Guide:** Concise guidance on certified vs. sworn vs. notarized translations, apostille order, and common rejection mistakes.
- **Light & Dark Themes:** Clean civic-navy and teal design system with accessible contrast and mobile safe-area support.
- **Offline-First & Private:** All data persists locally in `localStorage` with one-tap JSON backup export.

## Getting Started

```bash
# Install dependencies
npm install

# Run mobile preview locally
npm run dev

# Build production bundle
npm run build
```

## Android APK Generation (Capacitor)

The Android Capacitor project is in `android/`. Building it requires Android Studio with Android SDK Platform 37 and a JDK (Android Studio includes a bundled JDK).

```bash
# Build the web app and sync it into Android
npm run build
npx cap sync android

# Open the native project
npx cap open android
```

In Android Studio, go to **Build → Build Bundle(s) / APK(s) → Build APK(s)**. The APK is written under `android/app/build/outputs/apk/`. Run `npx cap add android` only if the Android project is missing.

## Project Structure

```text
├── public/
│   ├── icon.svg          # App icon
│   └── manifest.json     # PWA manifest
├── src/
│   ├── components/       # Mobile screens (Home, Detail, Templates, Guide, Settings)
│   ├── data/             # Curated public document checklist templates
│   ├── utils/            # Local storage persistence & summary formatting
│   ├── App.tsx           # App shell & bottom navigation
│   ├── main.tsx          # Entry point
│   ├── styles.css        # Design tokens & responsive mobile styles
│   └── types.ts          # TypeScript interfaces
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Tech Stack

- **UI & State:** React 18, TypeScript
- **Build Tool:** Vite 6
- **Icons:** Lucide React
- **Storage:** Browser `localStorage` (offline-first)
