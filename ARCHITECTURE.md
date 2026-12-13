# ARCHITECTURE.md — PharmaCalc Pro

## 1. System Overview

PharmaCalc Pro is an offline-first, scientifically deterministic React + TypeScript Single Page Application (SPA + PWA) designed for B.Pharm students (Semesters 1–8, PCI CBCS & NEP 2020), GPAT aspirants, pharmaceutical analysts, and formulation researchers.

---

## 2. Technology Stack & Dependency Justification

Every library selected is free, open-source, actively maintained, and avoids redundant alternatives:

| Layer | Choice | License | Role & Justification |
| :--- | :--- | :--- | :--- |
| **Build & Runtime** | Vite + React 19 + TypeScript 5 | MIT | Fast HMR, strict static typing, tree-shaking, and code-splitting for ordinary Windows laptops. |
| **Styling & UI Primitives** | Tailwind CSS + Radix UI primitives + `lucide-react` | MIT / ISC | Accessible keyboard-navigable dialogs, dropdowns, tabs, and crisp vector icons without heavy UI bloat. |
| **Math Rendering** | `katex` | MIT | Fast, zero-network synchronous LaTeX rendering for formulas and step-by-step derivations (lighter & faster than MathJax). |
| **Search** | `fuse.js` | Apache-2.0 | Sub-10ms offline fuzzy search across calculation names, synonyms, abbreviations, symbols, units, and common misspellings. |
| **Validation** | `zod` | MIT | Runtime schema validation for calculation parameters, import/export JSON backups, and IndexedDB migrations. |
| **Local Persistence** | `dexie` (IndexedDB wrapper) | Apache-2.0 | Structured local database for calculation history, favourites, custom presets, practice quiz stats, and research datasets, with JSON backup/restore. |
| **Charts & Data Tables** | `recharts` + `@tanstack/react-table` | MIT | Interactive dissolution release curves, calibration regression plots, PK concentration-time curves, and sortable formula/reference tables. |
| **Export** | Native CSV generator + `jspdf` (or print-ready PDF CSS + lightweight jsPDF) | MIT | Zero-server CSV export and deterministic PDF calculation/research reports. |
| **Offline PWA** | `vite-plugin-pwa` (Workbox) | MIT | Precaches app shell, KaTeX fonts/CSS, and full calculation/formula registry so core features work 100% offline. |
| **Testing** | `vitest` + `@testing-library/react` + Playwright (verification) | MIT / Apache-2.0 | Deterministic unit tests for all 190+ calculation engines, UI component tests, and browser E2E workflows. |

---

## 3. Visual Design System & Layout Architecture

### 3.1 Color & Surface Tokens (Light & Dark Modes)

Grounded in `interface  recommand .png` and Phase 2 guidelines (navy, teal, clean neutral surfaces, high contrast, restrained motion):

- **Dark Mode (matches `interface  recommand .png` concept):**
  - Hero / Primary Brand Surface: Deep Scientific Navy `#0F2133`
  - App Background: Obsidian Slate `#080C12`
  - Card Surface: `#0E141D` with `1px solid #1E293B` subtle border
  - Primary Accent (Teal): `#14B8A6` / `#0D9488`
  - Edition / Verified Pill: Emerald `#10B981` (subtle translucent `#064E3B` fill)
  - Primary Text: `#F8FAFC` | Muted Text: `#94A3B8`
- **Light Mode:**
  - Hero Banner: Deep Scientific Navy `#0F2740` (keeps crisp identity)
  - App Background: `#F8FAFC`
  - Card Surface: `#FFFFFF` with `1px solid #E2E8F0`
  - Primary Accent (Teal): `#0F766E`
  - Primary Text: `#0F172A` | Muted Text: `#475569`

### 3.2 Typography
- **UI & Body:** `Inter` / system-ui clean sans-serif (14–16px base, readable line lengths ≤ 80 chars).
- **Numeric Results & Inputs:** `JetBrains Mono` / tabular-nums (`font-variant-numeric: tabular-nums`) so decimal alignment is effortless.
- **Mathematical Equations:** KaTeX computer-modern math fonts bundled locally.

### 3.3 Application Shell (Desktop, Tablet, Mobile)
1. **Collapsible Left Sidebar** (14 modules from `plane.md`):
   - Dashboard, All Calculations, Subjects, Formula Library, Reference Library, Unit Converter, Scientific Calculator, Learning Centre, Practice Questions, Calculation History, Favourites, Research Tools, Settings, About.
   - Mobile: slide-over drawer with ≥44px touch targets.
2. **Top Navigation Bar:**
   - Sidebar collapse toggle, Global Search trigger (`Ctrl+K` command palette), Quick Calculation launcher, Recent Activity popover, Favourites shortcut, Light/Dark theme toggle, Settings shortcut.
3. **Dashboard (Faithful to `interface  recommand .png`):**
   - Deep Navy Hero card: Flask logo + `PharmaCalc Pro`, `Student edition` badge, `"Pharmaceutical calculations, simplified."`, subtitle, and prominent white rounded search bar with `Ctrl K`.
   - `Quick access` 2×2 grid: **Pharmaceutics**, **Pharmacokinetics**, **Pharmaceutical Analysis**, **Biostatistics** (plus a clean link to all 20 categories).
   - `Your workspace` quick strip: **Recent**, **Favourites**, **Formula library**, **Unit converter**.
   - Compact **Frequently Used** & **Learning Shortcut** row (never hundreds of cards on the dashboard).

---

## 4. Data & Registry Architecture

Separating static scientific definitions from user state (`plane.md` Phase 13):

```text
src/
├── data/
│   ├── categories.ts          # 20 categories (A–T) + subject/semester metadata
│   ├── references.ts          # Verified ReferenceRecord registry (REF-*)
│   ├── units.ts               # Unit families & deterministic conversion factors
│   ├── formulas.ts            # Standalone Formula Library entries (linked to calcs & refs)
│   ├── questions.ts           # Verified B.Pharm & GPAT practice questions + explanations
│   └── calculations/          # Modular registry partitioned by domain (A–T)
│       ├── index.ts           # Central registry + lookup maps (by ID, slug, category)
│       ├── general.ts
│       ├── physicalPharmaceutics.ts
│       ├── formulation.ts
│       ├── analysis.ts
│       ├── pharmacokinetics.ts
│       ├── pharmacology.ts
│       ├── pharmacognosy.ts
│       ├── microbiology.ts
│       ├── industrialEngineering.ts
│       ├── biostatisticsResearch.ts
│       └── clinicalPractice.ts
├── engine/
│   ├── evaluator.ts           # Deterministic execution wrapper (Zod + unit normalization + sig figs + error guards)
│   ├── unitConverter.ts       # Mass, Volume, Conc, Temp, Pressure, Length, mEq, mOsm, substance-specific IU
│   ├── stepBuilder.ts         # Structured 7-step solution generator (Given -> Required -> Formula -> Substitution -> Ops -> Result -> Interpretation)
│   ├── scientificCalc.ts      # Safe recursive-descent math parser (no eval!)
│   └── researchStats.ts       # Regression, ANOVA, dissolution f1/f2 & release kinetics (Zero, First, Higuchi, Korsmeyer-Peppas, Hixson-Crowell)
├── search/
│   ├── searchIndex.ts         # Pre-built Fuse.js index + synonym/abbreviation/typo dictionary
│   └── CommandPalette.tsx     # Ctrl+K modal + live search suggestions + filters
├── db/
│   ├── dexieDb.ts             # IndexedDB schema (history, favourites, quizAttempts, researchDatasets, preferences)
│   └── backup.ts              # Zod-validated JSON export/import & migration
├── components/
│   ├── layout/                # AppShell, Sidebar, TopNav
│   ├── calculator/            # CalculationWorkspace (Sections 1–7), MathFormula (KaTeX)
│   └── ui/                    # Reusable accessible primitives
└── pages/                     # Lazy-loaded routes via React.lazy + Suspense
```

---

## 5. Calculation Definition Contract (`CalculationDef`)

Every calculation in the central registry follows a strict TypeScript interface:
- `id`, `slug`, `name`, `category` (`A`–`T`), `subject`, `semester` (1–8 / GPAT / Research), `difficulty` (`Beginner` | `Intermediate` | `Advanced`)
- `shortDescription`, `application`, `clinicalWarning?: string`
- `formulaLatex`, `formulaPlain`, `variables[]` (symbol, name, unitFamily, defaultUnit, allowedUnits, constraints)
- `assumptions[]`, `limitations[]`, `commonMistakes[]`
- `keywords[]`, `synonyms[]`, `abbreviations[]`
- `referenceIds[]` (linked to `references.ts`)
- `relatedIds[]`
- `example`: `{ inputs, expectedResult, unit, note }`
- `compute(normalizedInputs, rawInputs)`: returns `{ value, unit, steps, interpretation, warnings? }`

### Scientific Safety & Error Guards
- **Zero `eval()`:** All math uses typed TypeScript functions and a custom recursive-descent parser for the scientific calculator.
- **Explicit Guards:** Division by zero, `log(<= 0)`, negative concentrations/masses/volumes/temperatures in Kelvin, `r > 1` or impossible probability `[0, 1]`, and `100%` overflow checks return clear, accessible validation errors.
- **Precision Control:** User-selectable decimal places (0–6) and significant figures formatting, using IEEE-754 safe rounding without truncating intermediate steps.
- **IU Policy:** Universal IU-to-mass conversion is strictly forbidden; IU conversions require explicit substance selection (e.g., Insulin, Vitamin D3, Vitamin A, Heparin/WHO reference equivalents labeled clearly).

---

## 6. Known Unknowns & Pivot Triggers

1. **Bundle Size with 190+ Calculations:** Splitting calculation modules by category + lazy-loading Recharts/jsPDF/pages keeps initial JS bundle small (`< 250 kB` gzipped target). If single-chunk size exceeds budget, partition `calculations/*.ts` with dynamic `import()` per category.
2. **Offline KaTeX Fonts:** Must verify `vite-plugin-pwa` caches `.woff2` KaTeX font files in production build so math renders offline with zero CDN calls.
3. **Browser E2E Verification:** After unit tests pass in Vitest, launch the built preview server and verify real user workflows (search, calculation, unit conversion, formula library, history, favourites, CSV/PDF export, mobile viewport) via browser automation.
