import { useMemo, useState } from 'react';
import { Check, Columns, Copy, Printer, Search, Star } from 'lucide-react';
import { FORMULA_LIBRARY, FORMULA_SUBJECTS } from '../data/formulas';
import { recordFormulaViewed } from '../db/dexieDb';
import { MathFormula } from '../components/ui/MathFormula';
import type { FormulaRecord } from '../types/pharma';

interface FormulaLibraryPageProps {
  formulaFavIds: Set<string>;
  recentFormulaIds: string[];
  onToggleFormulaFav: (formulaId: string) => void;
  onOpenCalculation: (calcId: string) => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function FormulaLibraryPage({
  formulaFavIds,
  recentFormulaIds,
  onToggleFormulaFav,
  onOpenCalculation,
}: FormulaLibraryPageProps) {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('ALL');
  const [letter, setLetter] = useState('ALL');
  const [favOnly, setFavOnly] = useState(false);
  const [sheetView, setSheetView] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(0);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const PAGE_SIZE = 24;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULA_LIBRARY.filter((f) => {
      if (subject !== 'ALL' && f.subject !== subject) return false;
      if (letter !== 'ALL' && !f.name.toUpperCase().startsWith(letter)) return false;
      if (favOnly && !formulaFavIds.has(f.id)) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.subject.toLowerCase().includes(q) ||
        f.formulaPlain.toLowerCase().includes(q) ||
        f.explanation.toLowerCase().includes(q)
      );
    });
  }, [query, subject, letter, favOnly, formulaFavIds]);

  const visibleFormulas = useMemo(() => {
    if (showAll) return filtered;
    const start = page * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page, showAll]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const recentFormulas = useMemo(
    () =>
      recentFormulaIds
        .map((id) => FORMULA_LIBRARY.find((f) => f.id === id))
        .filter((f): f is FormulaRecord => Boolean(f))
        .slice(0, 5),
    [recentFormulaIds],
  );

  const compared = useMemo(
    () => compareIds.map((id) => FORMULA_LIBRARY.find((f) => f.id === id)).filter((f): f is FormulaRecord => Boolean(f)),
    [compareIds],
  );

  const toggleCompare = (id: string) => {
    void recordFormulaViewed(id);
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 2 ? [prev[1], id] : [...prev, id],
    );
  };

  const handleCopy = async (f: FormulaRecord) => {
    void recordFormulaViewed(f.id);
    try {
      await navigator.clipboard.writeText(`${f.name}: ${f.formulaPlain}\nLaTeX: ${f.formulaLatex}`);
      setCopiedId(f.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Pharmaceutical Formula Library</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {FORMULA_LIBRARY.length} canonical B.Pharm equations with symbol meanings, units, conditions, and exam formula-sheet view.
          </p>
        </div>
        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setSheetView((s) => !s)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
              sheetView
                ? 'border-teal-500 bg-[var(--accent-soft)] text-teal-400'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {sheetView ? 'Detailed Card View' : 'Compact Exam Sheet View'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 px-3 py-1.5 text-xs font-semibold text-white"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print Formula Sheet</span>
          </button>
        </div>
      </div>

      {/* Filters & A-Z index */}
      <div className="pharma-card p-4 space-y-3 no-print">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formula name, symbol, or explanation..."
              className="pharma-input w-full pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <select
            aria-label="Filter formulas by subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="pharma-input px-3 py-2 text-xs"
          >
            <option value="ALL">All Subjects</option>
            {FORMULA_SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setFavOnly((f) => !f)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium ${
              favOnly
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]'
            }`}
          >
            <Star className="h-3.5 w-3.5" />
            <span>Favourites ({formulaFavIds.size})</span>
          </button>
        </div>

        {/* Alphabetical index */}
        <div className="flex flex-wrap items-center gap-1 pt-1">
          <button
            type="button"
            onClick={() => setLetter('ALL')}
            className={`rounded px-2 py-0.5 text-[11px] font-medium ${
              letter === 'ALL' ? 'bg-teal-600 text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            All
          </button>
          {ALPHABET.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setLetter(ch)}
              className={`rounded px-1.5 py-0.5 text-[11px] font-mono ${
                letter === ch ? 'bg-teal-600 text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>

        {recentFormulas.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-2 text-xs">
            <span className="text-[var(--text-muted)]">Recently viewed:</span>
            {recentFormulas.map((rf) => (
              <button
                key={rf.id}
                type="button"
                onClick={() => setQuery(rf.name)}
                className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-[11px] text-teal-400 hover:bg-[var(--accent-soft)]"
              >
                {rf.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Formula Comparison Panel */}
      {compared.length > 0 && (
        <section className="pharma-card border-teal-500/40 p-4 space-y-3 no-print">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-400">
              <Columns className="h-4 w-4" />
              <span>Formula Comparison ({compared.length}/2 selected)</span>
            </div>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              Clear comparison
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {compared.map((f) => (
              <div key={f.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 text-xs space-y-2">
                <div className="font-semibold text-[var(--text-primary)]">{f.name}</div>
                <div className="py-1 overflow-x-auto">
                  <MathFormula latex={f.formulaLatex} displayMode />
                </div>
                <div className="text-[var(--text-secondary)]">{f.conditions}</div>
                <div className="text-[var(--text-muted)]">{f.unitsSummary}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Formula List / Exam Sheet */}
      {!showAll && filtered.length > PAGE_SIZE && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] no-print">
          <span>
            Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length} formulas
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="rounded border border-[var(--border-subtle)] px-2.5 py-1 disabled:opacity-40"
            >
              Prev
            </button>
            <span>
              Page {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="rounded border border-[var(--border-subtle)] px-2.5 py-1 disabled:opacity-40"
            >
              Next
            </button>
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="text-teal-400 hover:underline ml-1"
            >
              Show all
            </button>
          </div>
        </div>
      )}

      {sheetView ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleFormulas.map((f) => (
            <div key={f.id} className="pharma-card p-3.5 text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[var(--text-primary)]">{f.name}</span>
                <span className="text-[11px] text-[var(--text-muted)]">{f.subject}</span>
              </div>
              <div className="rounded bg-[var(--bg-surface-elevated)] px-2.5 py-1.5 overflow-x-auto">
                <MathFormula latex={f.formulaLatex} />
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                {f.symbols.map((s) => `${s.symbol}: ${s.meaning} (${s.unit})`).join(' | ')}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {visibleFormulas.map((f) => {
            const isFav = formulaFavIds.has(f.id);
            const isCompared = compareIds.includes(f.id);
            return (
              <article key={f.id} className="pharma-card p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono text-teal-400">{f.id}</span>
                      <span className="rounded bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[var(--text-secondary)]">
                        {f.subject}
                      </span>
                      <span className="text-[var(--text-muted)]">{f.unitsSummary}</span>
                    </div>
                    <h2 className="mt-1 text-base font-semibold text-[var(--text-primary)]">{f.name}</h2>
                  </div>

                  <div className="flex items-center gap-1.5 no-print">
                    <button
                      type="button"
                      onClick={() => toggleCompare(f.id)}
                      className={`rounded-md border px-2 py-1 text-xs ${
                        isCompared
                          ? 'border-teal-500 bg-[var(--accent-soft)] text-teal-400'
                          : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      Compare
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(f)}
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {copiedId === f.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      <span>Copy</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFormulaFav(f.id)}
                      aria-label={`Favourite ${f.name}`}
                      className="rounded-md p-1.5 hover:bg-[var(--bg-surface-elevated)]"
                    >
                      <Star className={`h-4 w-4 ${isFav ? 'fill-amber-400 text-amber-400' : 'text-[var(--text-muted)]'}`} />
                    </button>
                  </div>
                </div>

                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-2.5 overflow-x-auto">
                  <MathFormula latex={f.formulaLatex} displayMode />
                </div>

                <p className="text-xs text-[var(--text-secondary)]">{f.explanation}</p>

                <div className="flex flex-wrap gap-2 text-[11px]">
                  {f.symbols.map((s, idx) => (
                    <span
                      key={idx}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-0.5"
                    >
                      <strong className="font-mono text-teal-400">{s.symbol}</strong>: {s.meaning} ({s.unit})
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
                  <span className="text-[var(--text-muted)]">
                    <strong className="text-[var(--text-secondary)]">Example:</strong> {f.exampleSummary}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      void recordFormulaViewed(f.id);
                      onOpenCalculation(f.linkedCalcId);
                    }}
                    className="font-semibold text-teal-400 hover:underline no-print"
                  >
                    Open Calculator ({f.linkedCalcId}) →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
