import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
  FlaskConical,
  GraduationCap,
  Microscope,
  Search,
  Star,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { CALCULATION_BY_ID, FREQUENT_CALCULATION_IDS } from '../data/calculations';
import type { HistoryEntry } from '../db/dexieDb';
import { formatNumber } from '../engine/unitConverter';
import type { AppPage, CategoryCode } from '../types/pharma';

interface DashboardPageProps {
  recentHistory: HistoryEntry[];
  favouriteIds: Set<string>;
  onOpenSearch: () => void;
  onNavigate: (page: AppPage) => void;
  onOpenCategory: (code: CategoryCode) => void;
  onOpenCalculation: (calcId: string) => void;
}

const QUICK_ACCESS_CARDS: {
  code: CategoryCode;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { code: 'C', title: 'Pharmaceutics', subtitle: 'Formulation & dosage', icon: FlaskConical },
  { code: 'F', title: 'Pharmacokinetics', subtitle: 'AUC, clearance, half-life', icon: Activity },
  { code: 'D', title: 'Pharmaceutical Analysis', subtitle: 'Assay & UV calculations', icon: Microscope },
  { code: 'M', title: 'Biostatistics', subtitle: 'Statistics & research', icon: BarChart3 },
];

export function DashboardPage({
  recentHistory,
  favouriteIds,
  onOpenSearch,
  onNavigate,
  onOpenCategory,
  onOpenCalculation,
}: DashboardPageProps) {
  const frequentCalcs = FREQUENT_CALCULATION_IDS.slice(0, 6)
    .map((id) => CALCULATION_BY_ID[id])
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Hero Banner matching interface recommand.png */}
      <section className="overflow-hidden rounded-2xl border border-[#1E3A5F]/60 bg-[#0F2133] p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="h-6 w-6 text-teal-400" />
            <span className="text-lg font-semibold tracking-tight">PharmaCalc Pro</span>
          </div>
          <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-xs font-medium text-emerald-300">
            Student edition
          </span>
        </div>

        <div className="mt-6 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Pharmaceutical calculations, simplified.
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Find formulas. Calculate accurately. Learn confidently.
          </p>
        </div>

        {/* Prominent White Search Bar */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="mt-6 flex w-full items-center justify-between gap-3 rounded-xl bg-white px-4 py-3.5 text-left text-slate-500 shadow-md hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-teal-400"
        >
          <span className="flex items-center gap-3 min-w-0">
            <Search className="h-5 w-5 shrink-0 text-slate-400" />
            <span className="truncate text-sm sm:text-base text-slate-500">
              Search any calculation, formula or topic...
            </span>
          </span>
          <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-500">
            Ctrl K
          </span>
        </button>
      </section>

      {/* Quick Access 2x2 Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Quick access</h2>
          <button
            type="button"
            onClick={() => onNavigate('calculations')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-400 hover:underline"
          >
            <span>Browse all {CATEGORIES.length} categories (230 calculations)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {QUICK_ACCESS_CARDS.map(({ code, title, subtitle, icon: Icon }) => (
            <button
              key={code}
              type="button"
              onClick={() => onOpenCategory(code)}
              className="pharma-card group flex flex-col items-start gap-2 p-5 text-left transition-colors hover:border-teal-500/60"
            >
              <Icon className="h-5 w-5 text-teal-400" />
              <div className="mt-1">
                <div className="text-base font-semibold text-[var(--text-primary)] group-hover:text-teal-400 transition-colors">
                  {title}
                </div>
                <div className="mt-0.5 text-sm text-[var(--text-muted)]">{subtitle}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Your workspace shortcuts */}
      <section className="border-t border-[var(--border-subtle)] pt-6 space-y-4">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Your workspace</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="pharma-card flex flex-col items-start gap-2 p-4 text-left hover:border-teal-500/50 transition-colors"
          >
            <Clock className="h-5 w-5 text-[var(--text-muted)]" />
            <div className="text-sm font-semibold text-[var(--text-primary)]">Recent</div>
            <div className="text-xs text-[var(--text-muted)]">{recentHistory.length} saved runs</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('favourites')}
            className="pharma-card flex flex-col items-start gap-2 p-4 text-left hover:border-teal-500/50 transition-colors"
          >
            <Star className="h-5 w-5 text-amber-400" />
            <div className="text-sm font-semibold text-[var(--text-primary)]">Favourites</div>
            <div className="text-xs text-[var(--text-muted)]">{favouriteIds.size} pinned</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('formula-library')}
            className="pharma-card flex flex-col items-start gap-2 p-4 text-left hover:border-teal-500/50 transition-colors"
          >
            <BookOpen className="h-5 w-5 text-teal-400" />
            <div className="text-sm font-semibold text-[var(--text-primary)]">Formula library</div>
            <div className="text-xs text-[var(--text-muted)]">Equations & exam sheets</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('unit-converter')}
            className="pharma-card flex flex-col items-start gap-2 p-4 text-left hover:border-teal-500/50 transition-colors"
          >
            <ArrowLeftRight className="h-5 w-5 text-sky-400" />
            <div className="text-sm font-semibold text-[var(--text-primary)]">Unit converter</div>
            <div className="text-xs text-[var(--text-muted)]">SI, mEq, mOsm & IU</div>
          </button>
        </div>
      </section>

      {/* Frequently Used + Recent Activity + Learning Shortcut */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-4">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">Frequently used calculations</h2>
            <button
              type="button"
              onClick={() => onNavigate('calculations')}
              className="text-xs text-teal-400 hover:underline"
            >
              View all
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {frequentCalcs.map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => onOpenCalculation(calc.id)}
                className="pharma-card p-3.5 text-left hover:border-teal-500/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-teal-400">{calc.id}</span>
                  <span className="text-[11px] text-[var(--text-muted)]">{calc.semester}</span>
                </div>
                <div className="mt-1 text-sm font-medium text-[var(--text-primary)] line-clamp-1">
                  {calc.name}
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)] line-clamp-1">
                  {calc.subject}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">Learning & recent</h2>
          <div className="pharma-card p-4 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('practice-questions')}
              className="w-full flex items-center justify-between rounded-lg bg-[var(--bg-surface-elevated)] p-3 text-left hover:border-teal-500/50 border border-transparent transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-teal-400" />
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">GPAT & B.Pharm Practice</div>
                  <div className="text-xs text-[var(--text-muted)]">Verified problems & explanations</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
            </button>

            <div className="border-t border-[var(--border-subtle)] pt-3">
              <div className="text-xs font-medium text-[var(--text-muted)] mb-2">Latest results</div>
              {recentHistory.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">
                  Run any calculation to populate your recent activity here.
                </p>
              ) : (
                <div className="space-y-2">
                  {recentHistory.slice(0, 3).map((item) => (
                    <button
                      key={item.id ?? `${item.calcId}-${item.timestamp}`}
                      type="button"
                      onClick={() => onOpenCalculation(item.calcId)}
                      className="w-full flex items-center justify-between text-left text-xs hover:text-teal-400"
                    >
                      <span className="truncate pr-2 text-[var(--text-secondary)]">{item.calcName}</span>
                      <span className="shrink-0 font-mono text-teal-400 tabular-nums">
                        {formatNumber(item.resultValue, 2)} {item.resultUnit}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
