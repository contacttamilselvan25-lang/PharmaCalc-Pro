# TEST_REPORT.md — PharmaCalc Pro

**Test Date:** 2026-12-13  
**Environment:** Windows, Node.js `v24.17.0`, Vitest `v3.2.7`, jsdom `26.0.0`, TypeScript `5.7.3`, Vite `6.4.6`, `vite-plugin-pwa v0.21.2`

---

## 1. Automated Test Summary

| Suite | Scope | Passed | Failed | Notes |
| :--- | :--- | :---: | :---: | :--- |
| `src/test/calculations.test.ts` | All **230** calculations across Categories A–T (worked example accuracy, 7-step derivation, decimal/boundary perturbations, missing/invalid/zero error guards, unit conversion invariance, reference & unit-map integrity) | **922** | **0** | Every calculation verified against its deterministic equation and expected result |
| `src/test/engines.test.ts` | `convertUnit`, `formatNumber`, `evaluateScientificExpression` (DEG/RAD, trig, logs, factorial, error guards), `computeLinearRegression`, `computeOneWayAnova`, `analyzeDissolutionProfile` ($f_1/f_2$ + 5 kinetic models) | **8** | **0** | Verified offline deterministic behavior with zero `eval()` |
| `src/test/uiAndSearch.test.tsx` | `searchCalculations` (exact, abbreviations, synonyms, common misspellings), `DashboardPage`, `CommandPalette`, `CalculationWorkspace` (live updates + zero-denominator alert), `UnitConverterPage` (incl. substance-specific IU), `ScientificCalculatorPage`, `FormulaLibraryPage` (incl. Compact Exam Sheet toggle), `ReferenceLibraryPage`, `PracticeQuestionsPage`, `ResearchToolsPage` | **9** | **0** | Rendered in jsdom with React Testing Library (`ResizeObserver` stubbed in `src/test/setup.ts`) |
| **TOTAL** | **3 Test Files** | **939** | **0** | Ran after final code edit (`Duration: 14.08s`) |

---

## 2. Production Build & Offline PWA Verification

- **Command:** `npm run build` (`tsc -b && vite build`)
- **Result:** Exited with code `0` (zero TypeScript errors, 2294 modules transformed).
- **Bundle & Service Worker:** `vite-plugin-pwa` (`injectManifest` via `src/sw.ts`) generated `dist/sw.js` precaching **97 entries (3644.82 KiB)** including all lazy-loaded page chunks, CSS, and local KaTeX `.woff`/`.woff2`/`.ttf` font files.

---

## 3. Issues Discovered & Fixed During Verification

1. **Duplicate Unit ID (`mg/mL`) in `src/data/units.ts`:** `mg/mL` existed in both `concentration` and `density` families, causing `UNIT_MAP['mg/mL']` to resolve to `density`. Resolved by renaming the density entry to `mg/cm3` so `mg/mL` unambiguously belongs to `concentration`.
2. **Constraint Checks Before Unit Normalization in `src/engine/evaluator.ts`:** `min`/`max`/`exclusiveMin` bounds were initially checked against raw user values before unit conversion (e.g., entering `1.75 m` failed a `120 cm` minimum). Updated `evaluateCalculation` to check numeric bounds *after* normalizing to each variable's `defaultUnit`.
3. **Workbox Single-Quote Path Template Failure in `vite-plugin-pwa`:** `generateSW` failed when the local workspace path contained an apostrophe. Switched `vite.config.ts` to `strategies: 'injectManifest'` with `src/sw.ts`, resolving the build cleanly.
4. **KaTeX Rendering Latency in `FormulaLibraryPage.tsx`:** Rendering 230 KaTeX blocks simultaneously exceeded test timeout. Added 24-items-per-page pagination (plus `"Show all"` toggle), cutting render time dramatically for ordinary laptops.

---

## 4. Live Browser & Residual Verification Notes

- **Live Headless Edge Verification (via CDP on `http://localhost:4173`):** Confirmed after fixing `getPreferences()` read-only `liveQuery` error: full Dashboard, 14-item sidebar, hero search bar, and 2×2 Quick Access cards rendered visually (`ERROR_COUNT: 0`, `ROOT_TEXT` populated cleanly).
- **Compendial Monograph Limits:** Specific drug monograph percentage assay tolerances (IP/USP/BP) are referenced via verified official portals rather than reproducing licensed monograph texts.
