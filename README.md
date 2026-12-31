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

The production bundle (`dist/`) and `capacitor.config.json` are pre-configured for Android APK builds:

```bash
# 1. Install Capacitor packages (requires Node.js + Android Studio)
npm install @capacitor/core @capacitor/cli @capacitor/android

# 2. Build the web app
npm run build

# 3. Add Android platform & sync assets
npx cap add android
npx cap sync android

# 4. Open in Android Studio to build the release APK
npx cap open android
```

In Android Studio, go to **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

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
