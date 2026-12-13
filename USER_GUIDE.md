# USER_GUIDE.md — PharmaCalc Pro

## 1. Quick Start

1. **Install dependencies (first time only):**
   ```powershell
   npm install
   ```
2. **Start development server:**
   ```powershell
   npm run dev
   ```
3. **Run all automated verification tests:**
   ```powershell
   npm test
   ```
4. **Build offline-capable production PWA:**
   ```powershell
   npm run build
   npm run preview
   ```

---

## 2. Navigating PharmaCalc Pro

- **Dashboard:** Shows the global search bar (`Ctrl+K`), the 4 **Quick access** category cards (Pharmaceutics, Pharmacokinetics, Pharmaceutical Analysis, Biostatistics), **Your workspace** shortcuts (Recent, Favourites, Formula library, Unit converter), and Frequently Used modules.
- **Collapsible Left Sidebar (14 sections):** Switch directly between Dashboard, All Calculations (230 modules across Categories A–T), Subjects, Formula Library, Reference Library, Unit Converter, Scientific Calculator, Learning Centre, Practice Questions, Calculation History, Favourites, Research Tools, Settings, and About.
- **Global Search (`Ctrl+K`):** Search by exact/partial calculation name, pharmaceutical abbreviations (`AUC`, `HLB`, `UV`, `LOD`, `f2`, `CrCl`, `MACO`), symbols (`ka`, `ke`, `Vd`, `pKa`), synonyms (`tablet flow`, `drug release`), or common spelling mistakes (`aligation`, `pharmacokinatics`). Filter results by Category, Difficulty, or Favourites.

---

## 3. Using an Individual Calculation Workspace

Every calculation displays 7 structured sections:
1. **Calculation Information:** Name, ID, B.Pharm subject/semester, difficulty, verification badge, and clinical safety warning (where applicable).
2. **Formula & Variables:** KaTeX-rendered equation, symbol definitions, default units, and conditions/assumptions.
3. **Inputs:** Enter values, switch compatible units from the dropdown (automatically normalized), click **Load Example** to populate a textbook test case, or **Reset** to clear.
4. **Result:** Live numeric result with **Decimal precision (0–6)** and **Significant Figures** controls, **Save to History**, **Copy**, **CSV**, and **PDF** export.
5. **Step-by-Step Solution:** 7 structured steps (Given values -> Required calculation -> Selected formula -> Substitution -> Mathematical operations -> Final result -> Interpretation).
6. **Learning Panel:** Worked example, common student mistakes, limitations, related calculations, and quick GPAT/B.Pharm practice check.
7. **Traceable References:** Verified pharmacopoeial standards (PCI, IP, USP, BP, WHO, ICH) and authoritative textbooks.

---

## 4. Specialized Modules

- **Formula Library:** Browse equations by subject or A–Z index, toggle **Compact Exam Sheet View**, compare 2 formulas side-by-side, copy LaTeX/text, or print a clean study sheet.
- **Unit Converter:** Convert across 14 physical/pharmaceutical unit families, compute **mEq / mmol / mOsm**, or perform **substance-specific IU conversions** (never universal IU-to-mass).
- **Scientific Calculator:** Safe keyboard-enabled expression evaluator supporting DEG/RAD trig, `log`, `ln`, `exp`, `sqrt`, `n!`, memory (`MC/MR/M+/M-/MS`), and pharmaceutical constants (`r`, `na`, `f`, `pi`, `e`).
- **Research & Formulation Tools:** Multi-point **Calibration Curve Regression** (with LOD/LOQ & scatter chart), **Dissolution Kinetics** (Zero-order, First-order, Higuchi, Korsmeyer-Peppas, Hixson-Crowell + $f_1/f_2$ similarity factor + release plot), **One-Way ANOVA**, and CSV/PDF reports.
- **Settings & Backup:** Switch Dark/Light mode, set default precision, export your IndexedDB history/favourites/quiz progress as JSON, or restore from a backup.
