import { useState } from 'react';
import { Download, FlaskConical, ShieldAlert, Trash2, Upload } from 'lucide-react';
import { exportBackupJson, importBackupJson } from '../db/backup';
import { db, type UserPreferences } from '../db/dexieDb';
import { downloadTextFile } from '../utils/exportReport';

interface SettingsPageProps {
  prefs: UserPreferences;
  onUpdatePrefs: (patch: Partial<Omit<UserPreferences, 'id'>>) => Promise<void>;
}

export function SettingsPage({ prefs, onUpdatePrefs }: SettingsPageProps) {
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleExportBackup = async () => {
    const json = await exportBackupJson();
    downloadTextFile(`pharmacalc-pro-backup-${new Date().toISOString().slice(0, 10)}.json`, json, 'application/json');
    setStatusMsg('Local database backup exported successfully.');
    setErrorMsg(null);
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = await importBackupJson(text);
      setStatusMsg(`Restored ${res.importedHistory} history entries and ${res.importedFavourites} favourites.`);
      setErrorMsg(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Invalid backup JSON file.');
      setStatusMsg(null);
    } finally {
      e.target.value = '';
    }
  };

  const handleResetAllData = async () => {
    await Promise.all([
      db.history.clear(),
      db.favourites.clear(),
      db.formulaFavourites.clear(),
      db.recentFormulas.clear(),
      db.quizAttempts.clear(),
    ]);
    setStatusMsg('All local history, favourites, and quiz stats cleared.');
    setErrorMsg(null);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Settings & Data Management</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Customize display precision, light/dark appearance, and manage offline IndexedDB backups.
        </p>
      </div>

      {statusMsg && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
          {errorMsg}
        </div>
      )}

      <section className="pharma-card p-5 space-y-4">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Appearance & Precision</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block mb-1 text-[var(--text-muted)]">Theme</label>
            <select
              aria-label="Theme"
              value={prefs.theme}
              onChange={(e) => void onUpdatePrefs({ theme: e.target.value as 'dark' | 'light' })}
              className="pharma-input w-full px-3 py-2 text-sm"
            >
              <option value="dark">Dark Mode (Navy / Obsidian)</option>
              <option value="light">Light Mode</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 text-[var(--text-muted)]">Default Decimal Places</label>
            <select
              aria-label="Default Decimal Places"
              value={prefs.decimals}
              onChange={(e) => void onUpdatePrefs({ decimals: Number(e.target.value) })}
              className="pharma-input w-full px-3 py-2 text-sm"
            >
              {[1, 2, 3, 4, 5, 6].map((d) => (
                <option key={d} value={d}>
                  {d} decimals
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer py-2 text-sm text-[var(--text-primary)]">
              <input
                type="checkbox"
                checked={prefs.useSigFigs}
                onChange={(e) => void onUpdatePrefs({ useSigFigs: e.target.checked })}
                className="h-4 w-4 accent-teal-500"
              />
              <span>Default to Significant Figures</span>
            </label>
          </div>
        </div>
      </section>

      <section className="pharma-card p-5 space-y-4">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Backup, Restore & Local Persistence</h2>
        <p className="text-xs text-[var(--text-secondary)]">
          All history, favourites, quiz records, and preferences are stored locally in your browser&apos;s IndexedDB (zero cloud dependency).
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void handleExportBackup()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 px-4 py-2 text-xs font-semibold text-white"
          >
            <Download className="h-4 w-4" />
            <span>Export JSON Backup</span>
          </button>

          <label className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer hover:border-teal-500/60">
            <Upload className="h-4 w-4" />
            <span>Restore from JSON</span>
            <input type="file" accept="application/json" onChange={handleImportBackup} className="sr-only" />
          </label>

          <button
            type="button"
            onClick={() => void handleResetAllData()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-300"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear Local Data</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="pharma-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <FlaskConical className="h-7 w-7 text-teal-400" />
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">PharmaCalc Pro</h1>
            <p className="text-xs text-[var(--text-muted)]">
              Complete B.Pharm Pharmaceutical Calculation, Formula, Learning & Reference Platform
            </p>
          </div>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          PharmaCalc Pro brings together 230 deterministic pharmaceutical calculations across 20 B.Pharm, laboratory, industrial, GPAT, clinical, and research categories (A–T), paired with KaTeX mathematical typesetting, 7-step worked derivations, offline fuzzy search, and traceable pharmacopoeial/textbook citations.
        </p>

        <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
          <span>
            <strong>Scientific & Clinical Safety Disclaimer:</strong> PharmaCalc Pro is an educational and laboratory verification platform. Clinical and dosing formulas (including CrCl, pediatric dosing, TPN, and PK models) require independent verification by a licensed pharmacist or physician against official prescribing information before patient care.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2">
          <div className="rounded-lg bg-[var(--bg-surface-elevated)] p-3">
            <div className="font-semibold text-[var(--text-primary)]">Curriculum Alignment</div>
            <div className="mt-1 text-[var(--text-muted)]">PCI B.Pharm 2014 (CBCS), PCI NEP 2020 &amp; TNMGRMU Semesters 1–8.</div>
          </div>
          <div className="rounded-lg bg-[var(--bg-surface-elevated)] p-3">
            <div className="font-semibold text-[var(--text-primary)]">Deterministic Engine</div>
            <div className="mt-1 text-[var(--text-muted)]">100% deterministic TypeScript math &amp; Zod input bounds — zero AI hallucinations.</div>
          </div>
          <div className="rounded-lg bg-[var(--bg-surface-elevated)] p-3">
            <div className="font-semibold text-[var(--text-primary)]">Offline-First PWA</div>
            <div className="mt-1 text-[var(--text-muted)]">Works offline after first load with IndexedDB persistence and local KaTeX fonts.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
