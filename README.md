<div align="center">

# ⚗️ PharmaCalc Pro — Pharmaceutical Calculations, Simplified.

**230 verified pharmacy calculations, live KaTeX derivations, unit normalization, research kinetics & offline PWA power — all in one sleek clinical workspace.**

[![Calculations](https://img.shields.io/badge/Calculations-230%20Verified-10B981?style=for-the-badge)](CALCULATION_INVENTORY.md)
[![Tests](https://img.shields.io/badge/Vitest-939%2F939%20Passing-0EA5E9?style=for-the-badge)](TEST_REPORT.md)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](package.json)
[![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-6366F1?style=for-the-badge)](vite.config.ts)

</div>

---

## ✨ Visual Tour

### 🏠 Dashboard & Global Smart Search (`Ctrl+K`)
Jump straight into **Pharmaceutics**, **Pharmacokinetics**, **Pharmaceutical Analysis**, or **Biostatistics**, or search any formula, abbreviation (`AUC`, `HLB`, `LOD`, `f2`, `CrCl`), or symbol (`ka`, `Vd`, `pKa`).

![PharmaCalc Pro Dashboard](docs/screenshots/dashboard.png)

### 🧮 Interactive Calculation Workspace & Live KaTeX Derivations
Every single one of the **230 modules** renders its canonical equation in **KaTeX**, validates unit-normalized inputs in real time, supports **Load Example** test cases, adjusts **Decimal / Significant Figures**, and generates a **7-step worked derivation** with CSV/PDF export.

![PharmaCalc Pro Calculation Workspace](docs/screenshots/calculation-workspace.png)

### 📖 Formula Library & Compact Exam Sheet
Browse **230 canonical B.Pharm equations** with symbol meanings, A–Z filtering, side-by-side comparison, LaTeX copy, and a printable **Compact Exam Sheet View**.

![PharmaCalc Pro Formula Library](docs/screenshots/formula-library.png)

### 🔬 Research & Formulation Suite
Run multi-point **Calibration Curve Regression** ($R^2$, LOD, LOQ, unknown prediction), **Dissolution Kinetics** ($f_1$/$f_2$ similarity + Zero-order, First-order, Higuchi, Korsmeyer-Peppas, Hixson-Crowell), and **One-Way ANOVA** with interactive charts and CSV/PDF reports.

![PharmaCalc Pro Research Tools](docs/screenshots/research-tools.png)

---

## 🚀 Simple Installation Steps

### Prerequisites
- **[Node.js](https://nodejs.org/) v18 or higher** (includes `npm`)

### Option A — Windows 1-Click Setup & Launch (Easiest)

1. **Download or clone this repository:**
   ```bash
   git clone https://github.com/contacttamilselvan25-lang/PharmaCalc-Pro.git
   cd PharmaCalc-Pro
   ```
2. **Install dependencies & build (first time only):**
   ```powershell
   npm install
   npm run build
   ```
3. **Launch anytime by double-clicking:**
   ```text
   Launch PharmaCalc Pro.bat
   ```
   It automatically starts the local production PWA server on **`http://localhost:4178`** and opens your browser!

### Option B — Standard CLI (Windows / macOS / Linux)

```bash
# 1. Clone the repository
git clone https://github.com/contacttamilselvan25-lang/PharmaCalc-Pro.git
cd PharmaCalc-Pro

# 2. Install packages
npm install

# 3. Start development server (live reload)
npm run dev

# --- OR build & preview the offline-capable PWA ---
npm run build
npm run preview -- --port 4178
```

---

## 📘 How to Use PharmaCalc Pro

1. **Find Any Formula Instantly (`Ctrl+K`):**
   Press `Ctrl+K` (or click the top search bar) and type a topic (`alligation`), abbreviation (`HLB`, `AUC`, `MACO`), or symbol (`Vd`, `pKa`)—even with minor typos (`aligation`, `pharmacokinatics`).
2. **Run a Calculation in 3 Clicks:**
   - Open any module from **All Calculations**, **Subjects**, or **Dashboard**.
   - Enter your known values and switch compatible units from the dropdown (automatically normalized), or click **Load Example** to populate a verified textbook case.
   - View the live result, tweak **Decimal Places (0–6)** or **Significant Figures**, inspect the **7-Step Solution**, and save to **History** or export as **CSV / PDF**.
3. **Use Specialized Workspaces from the Left Sidebar:**
   - **Unit Converter:** 14 pharmaceutical/physical unit families, **mEq / mmol / mOsm**, and **substance-specific IU** conversions.
   - **Scientific Calculator:** Keyboard-friendly evaluator with DEG/RAD trig, logs, factorial, memory (`MC/MR/M+/M-/MS`), and pharma constants (`R`, `N_A`, `F`).
   - **Learning Centre & Practice Questions:** Worked guides, common exam pitfalls, and GPAT/B.Pharm practice MCQs stored locally in IndexedDB.
   - **Research Tools:** Multi-point standard curve regression, dissolution kinetics fitting, and One-Way ANOVA with charts.
   - **Offline Use & Backup:** Works offline once loaded via Service Worker (`src/sw.ts`). Export/import your local history, favourites, and quiz progress anytime in **Settings**.

---

## 📚 Complete Curriculum Coverage (230 Calculations across A–T)

Aligned with **PCI B.Pharm (CBCS & NEP 2020)**, **TNMGRMU**, and **GPAT** syllabi:

| Code | Category | Modules | Code | Category | Modules |
| :---: | :--- | :---: | :---: | :--- | :---: |
| **A** | General Pharmaceutical Calculations | 16 | **K** | Industrial Pharmacy | 12 |
| **B** | Physical Pharmaceutics | 22 | **L** | Pharmaceutical Quality Assurance | 10 |
| **C** | Formulation & Pharmaceutics | 14 | **M** | Biostatistics | 12 |
| **D** | Pharmaceutical Analysis | 18 | **N** | Research Methodology | 6 |
| **E** | Instrumental Methods of Analysis | 14 | **O** | Pharmacy Practice | 8 |
| **F** | Biopharmaceutics & Pharmacokinetics | 24 | **P** | Clinical Pharmacy | 8 |
| **G** | Pharmacology | 10 | **Q** | Pharmaceutical Engineering | 10 |
| **H** | Experimental Pharmacology | 8 | **R** | Advanced Drug Delivery Systems | 6 |
| **I** | Pharmacognosy | 10 | **S** | Pharmaceutical Manufacturing | 6 |
| **J** | Pharmaceutical Microbiology | 10 | **T** | Pharmaceutical R&D | 6 |

---

## 🧪 Running Tests & Building

```bash
# Run all 939 automated Vitest checks (equations, engines, UI & search)
npm test

# Typecheck & build offline PWA bundle
npm run build
```

---

## 📂 Project Documentation

- [USER_GUIDE.md](USER_GUIDE.md) — Detailed feature walkthrough
- [CALCULATION_INVENTORY.md](CALCULATION_INVENTORY.md) — Full list of all 230 modules (A–T)
- [FORMULA_DATABASE.md](FORMULA_DATABASE.md) — Equation & variable catalog
- [REFERENCE_DATABASE.md](REFERENCE_DATABASE.md) — Pharmacopoeial & textbook references (IP, USP, BP, PCI, ICH, WHO)
- [ARCHITECTURE.md](ARCHITECTURE.md) — System design, Dexie IndexedDB schema, and offline PWA architecture
- [TEST_REPORT.md](TEST_REPORT.md) — Verification summary (`939/939` passing tests)

---

<div align="center">

Built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **KaTeX**, **Fuse.js**, **Dexie.js**, **Recharts**, and **jsPDF**.

</div>
