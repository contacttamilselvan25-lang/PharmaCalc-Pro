# PROJECT_AUDIT.md — PharmaCalc Pro

**Audit Date:** 2026-12-13  
**Workspace:** `PharmaCalc-Pro` repository root  
**Status:** Greenfield Workspace (No existing application code)

---

## 1. Existing Files and Folders Inspected

| Item | Type | Size | Purpose / Observation |
| :--- | :--- | :--- | :--- |
| `plane.md` | Markdown | 21,849 B (987 lines) | Master specification & 17-phase development blueprint for **PharmaCalc Pro**. |
| `interface  recommand .png` | PNG Image | 64,209 B | Visual UI direction reference: dark navy header (`PharmaCalc Pro` + `Student edition` badge), hero title, prominent global search (`Ctrl K`), 2×2 `Quick access` cards, and `Your workspace` (`Recent`, `Favourites`, `Formula library`). |
| `synergy_cache.sqlite` | SQLite DB | 24,576 B | Local HTTP/tool redirect cache (`responses`, `redirects` tables). Not part of app runtime; must be preserved untouched. |

No prior `package.json`, `src/`, `index.html`, or legacy calculator codebase exists inside the project folder.

---

## 2. Current Architecture & Working Features

- **Existing Codebase:** None (greenfield repository).
- **Working Features:** None implemented yet.
- **Preservation Policy:** `plane.md`, `interface  recommand .png`, and `synergy_cache.sqlite` will be preserved intact.

---

## 3. Host Environment & Available Runtimes

Verified on `Windows`:
- **Node.js:** `v24.17.0`
- **npm:** `12.2.3`
- **Python:** `3.13.17`

The host environment supports modern React + TypeScript + Vite bundling, Vitest + React Testing Library unit/component testing, and Playwright browser automation for end-to-end verification.

---

## 4. Key Audit Findings & Decisions Needed Before Implementation

1. **Greenfield Stack Choice:** Because no existing codebase is present, we can scaffold cleanly with **Vite + React 19 + TypeScript + Tailwind CSS v4** (or v3/v4 compatible with shadcn/ui conventions), **KaTeX**, **Fuse.js**, **Zod**, **Dexie.js**, **Recharts**, **TanStack Table**, **Lucide React**, and **vite-plugin-pwa**.
2. **Design Alignment:** The UI will honor both `interface  recommand .png` (clean hero search + 2×2 subject quick access + workspace footer) and `plane.md` Phase 2 (collapsible left sidebar with 14 sections, top utility bar, light & dark modes, and responsive desktop/tablet/mobile layout).
3. **Scientific Accuracy Gate:** Every calculation will be implemented deterministically in pure TypeScript modules with strict unit normalization, input bounds validation (via Zod + custom domain guards), step-by-step derivations, and unit tests before being marked complete.
