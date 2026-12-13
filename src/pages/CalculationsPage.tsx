import { useMemo, useState } from 'react';
import { Search, Star } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_CALCULATIONS } from '../data/calculations';
import { searchCalculations } from '../search/searchIndex';
import type { CategoryCode, DifficultyLevel } from '../types/pharma';

interface CalculationsPageProps {
  initialCategory?: CategoryCode | 'ALL';
  favouriteIds: Set<string>;
  onToggleFavourite: (calcId: string) => void;
  onOpenCalculation: (calcId: string) => void;
}

const SUBJECTS = Array.from(new Set(ALL_CALCULATIONS.map((c) => c.subject))).sort();

export function CalculationsPage({
  initialCategory = 'ALL',
  favouriteIds,
  onToggleFavourite,
  onOpenCalculation,
}: CalculationsPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryCode | 'ALL'>(initialCategory);
  const [subject, setSubject] = useState<string>('ALL');
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'ALL'>('ALL');
  const [favOnly, setFavOnly] = useState(false);

  const filtered = useMemo(
    () =>
      searchCalculations(query, {
        category,
        subject,
        difficulty,
        favouritesOnly: favOnly,
        favouriteIds,
      }),
    [query, category, subject, difficulty, favOnly, favouriteIds],
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">All Pharmaceutical Calculations</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Showing {filtered.length} of {ALL_CALCULATIONS.length} verified calculations across Categories A–T.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="pharma-card p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, abbreviation (AUC, HLB, UV), symbol, or keyword..."
            aria-label="Filter calculations"
            className="pharma-input w-full pl-9 pr-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          <select
            aria-label="Category filter"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryCode | 'ALL')}
            className="pharma-input px-3 py-2"
          >
            <option value="ALL">All Categories (A–T)</option>
            {CATEGORIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}. {c.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Subject filter"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="pharma-input px-3 py-2"
          >
            <option value="ALL">All B.Pharm Subjects</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Difficulty filter"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | 'ALL')}
            className="pharma-input px-3 py-2"
          >
            <option value="ALL">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <button
            type="button"
            onClick={() => setFavOnly((f) => !f)}
            className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 font-medium transition-colors ${
              favOnly
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]'
            }`}
          >
            <Star className="h-3.5 w-3.5" />
            <span>Favourites Only</span>
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="pharma-card p-10 text-center space-y-2">
          <p className="text-sm font-medium text-[var(--text-primary)]">No calculations match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('ALL');
              setSubject('ALL');
              setDifficulty('ALL');
              setFavOnly(false);
            }}
            className="text-xs text-teal-400 hover:underline"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((calc) => {
            const isFav = favouriteIds.has(calc.id);
            return (
              <div
                key={calc.id}
                className="pharma-card flex flex-col justify-between p-4 hover:border-teal-500/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-teal-400">{calc.id}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                        {calc.difficulty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(calc.id)}
                        aria-label={isFav ? `Remove ${calc.name} from favourites` : `Add ${calc.name} to favourites`}
                        className="rounded p-1 hover:bg-[var(--bg-surface-elevated)]"
                      >
                        <Star className={`h-4 w-4 ${isFav ? 'fill-amber-400 text-amber-400' : 'text-[var(--text-muted)]'}`} />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCalculation(calc.id)}
                    className="mt-2 block text-left w-full"
                  >
                    <h2 className="text-sm font-semibold text-[var(--text-primary)] hover:text-teal-400 transition-colors">
                      {calc.name}
                    </h2>
                    <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">
                      {calc.shortDescription}
                    </p>
                  </button>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span className="truncate pr-2">{calc.subject}</span>
                  <button
                    type="button"
                    onClick={() => onOpenCalculation(calc.id)}
                    className="shrink-0 font-semibold text-teal-400 hover:underline"
                  >
                    Open →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
