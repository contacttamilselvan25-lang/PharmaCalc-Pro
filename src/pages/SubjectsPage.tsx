import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_CALCULATIONS } from '../data/calculations';
import type { CategoryCode } from '../types/pharma';

interface SubjectsPageProps {
  onOpenCategory: (code: CategoryCode) => void;
  onOpenCalculation: (calcId: string) => void;
}

export function SubjectsPage({ onOpenCategory, onOpenCalculation }: SubjectsPageProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">B.Pharm Subjects & Categories (A–T)</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Organized across all 8 B.Pharm semesters (PCI 2014 CBCS & NEP 2020), GPAT, industrial, and research domains.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CATEGORIES.map((cat) => {
          const calcs = ALL_CALCULATIONS.filter((c) => c.category === cat.code);
          return (
            <div key={cat.code} className="pharma-card p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-teal-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-teal-400">
                    Category {cat.code}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {cat.semesters} • {calcs.length} calculations
                  </span>
                </div>
                <h2 className="mt-2 text-base font-semibold text-[var(--text-primary)]">{cat.name}</h2>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{cat.description}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {calcs.slice(0, 3).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onOpenCalculation(c.id)}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-1 text-[11px] text-[var(--text-secondary)] hover:text-teal-400 truncate max-w-[200px]"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenCategory(cat.code)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:underline self-start"
              >
                <span>Explore all {calcs.length} in Category {cat.code}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
