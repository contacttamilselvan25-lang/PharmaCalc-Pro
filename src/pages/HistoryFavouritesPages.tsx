import { Clock, Star, Trash2 } from 'lucide-react';
import { CALCULATION_BY_ID } from '../data/calculations';
import { db, type HistoryEntry } from '../db/dexieDb';
import { formatNumber } from '../engine/unitConverter';

interface HistoryPageProps {
  history: HistoryEntry[];
  onOpenCalculation: (calcId: string) => void;
}

export function HistoryPage({ history, onOpenCalculation }: HistoryPageProps) {
  const clearAll = async () => {
    await db.history.clear();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Calculation History</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Locally persisted IndexedDB log of saved pharmaceutical calculations.
          </p>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={() => void clearAll()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="pharma-card p-12 text-center space-y-2">
          <Clock className="mx-auto h-8 w-8 text-[var(--text-muted)]" />
          <p className="text-sm font-medium text-[var(--text-primary)]">No saved calculation runs yet.</p>
          <p className="text-xs text-[var(--text-muted)]">
            Open any calculation and click "Save to History" to keep a permanent local audit trail.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {history.map((item) => (
            <div
              key={item.id ?? `${item.calcId}-${item.timestamp}`}
              className="pharma-card p-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-teal-400">{item.calcId}</span>
                  <span className="text-[var(--text-muted)]">{item.subject}</span>
                  <span className="text-[var(--text-muted)]">• {new Date(item.timestamp).toLocaleString()}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCalculation(item.calcId)}
                  className="text-sm font-semibold text-[var(--text-primary)] hover:text-teal-400 text-left"
                >
                  {item.calcName}
                </button>
                <div className="text-xs font-mono text-[var(--text-muted)] truncate">
                  Inputs: {Object.entries(item.inputs).map(([k, v]) => `${k}=${v} ${item.inputUnits[k] ?? ''}`).join(', ')}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-lg font-bold text-teal-400 tabular-nums">
                  {formatNumber(item.resultValue, 4)} {item.resultUnit}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCalculation(item.calcId)}
                  className="text-xs text-[var(--text-muted)] hover:text-teal-400"
                >
                  Reopen →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface FavouritesPageProps {
  favouriteIds: Set<string>;
  onToggleFavourite: (calcId: string) => void;
  onOpenCalculation: (calcId: string) => void;
}

export function FavouritesPage({
  favouriteIds,
  onToggleFavourite,
  onOpenCalculation,
}: FavouritesPageProps) {
  const calcs = Array.from(favouriteIds)
    .map((id) => CALCULATION_BY_ID[id])
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Favourite Calculations</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Pinned modules saved locally for instant exam revision and lab benchtop access.
        </p>
      </div>

      {calcs.length === 0 ? (
        <div className="pharma-card p-12 text-center space-y-2">
          <Star className="mx-auto h-8 w-8 text-amber-400" />
          <p className="text-sm font-medium text-[var(--text-primary)]">No favourite calculations pinned yet.</p>
          <p className="text-xs text-[var(--text-muted)]">
            Click the star icon on any calculation card or workspace to pin it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {calcs.map((calc) => (
            <div key={calc.id} className="pharma-card p-4 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-teal-400">{calc.id}</span>
                  <span className="text-[var(--text-muted)]">{calc.subject}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCalculation(calc.id)}
                  className="mt-1 text-left text-sm font-semibold text-[var(--text-primary)] hover:text-teal-400"
                >
                  {calc.name}
                </button>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{calc.shortDescription}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleFavourite(calc.id)}
                aria-label={`Unfavourite ${calc.name}`}
                className="rounded p-1.5 hover:bg-[var(--bg-surface-elevated)]"
              >
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
