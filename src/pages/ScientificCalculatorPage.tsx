import { useEffect, useState } from 'react';
import { Delete, RotateCcw } from 'lucide-react';
import { evaluateScientificExpression, type AngleMode } from '../engine/scientificCalc';
import { formatNumber } from '../engine/unitConverter';

interface CalcHistory {
  id: number;
  expr: string;
  result: string;
}

const KEYPAD_BUTTONS: { label: string; insert: string; kind?: 'fn' | 'op' | 'const' | 'eq' }[] = [
  { label: 'sin', insert: 'sin(', kind: 'fn' },
  { label: 'cos', insert: 'cos(', kind: 'fn' },
  { label: 'tan', insert: 'tan(', kind: 'fn' },
  { label: 'ln', insert: 'ln(', kind: 'fn' },
  { label: 'log', insert: 'log(', kind: 'fn' },

  { label: 'asin', insert: 'asin(', kind: 'fn' },
  { label: 'acos', insert: 'acos(', kind: 'fn' },
  { label: 'atan', insert: 'atan(', kind: 'fn' },
  { label: 'eˣ', insert: 'exp(', kind: 'fn' },
  { label: '10ˣ', insert: 'pow10(', kind: 'fn' },

  { label: '√', insert: 'sqrt(', kind: 'fn' },
  { label: '∛', insert: 'cbrt(', kind: 'fn' },
  { label: 'x²', insert: '^2', kind: 'op' },
  { label: 'xʸ', insert: '^', kind: 'op' },
  { label: 'n!', insert: '!', kind: 'op' },

  { label: '(', insert: '(', kind: 'op' },
  { label: ')', insert: ')', kind: 'op' },
  { label: 'π', insert: 'pi', kind: 'const' },
  { label: 'e', insert: 'e', kind: 'const' },
  { label: '÷', insert: '/', kind: 'op' },

  { label: '7', insert: '7' },
  { label: '8', insert: '8' },
  { label: '9', insert: '9' },
  { label: '%', insert: '%', kind: 'op' },
  { label: '×', insert: '*', kind: 'op' },

  { label: '4', insert: '4' },
  { label: '5', insert: '5' },
  { label: '6', insert: '6' },
  { label: 'EE', insert: 'e', kind: 'op' },
  { label: '−', insert: '-', kind: 'op' },

  { label: '1', insert: '1' },
  { label: '2', insert: '2' },
  { label: '3', insert: '3' },
  { label: 'Ans', insert: 'ans', kind: 'const' },
  { label: '+', insert: '+', kind: 'op' },

  { label: '0', insert: '0' },
  { label: '.', insert: '.' },
  { label: 'R (gas)', insert: 'r', kind: 'const' },
  { label: 'NA', insert: 'na', kind: 'const' },
  { label: '=', insert: '=', kind: 'eq' },
];

export function ScientificCalculatorPage() {
  const [expr, setExpr] = useState('');
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [ans, setAns] = useState(0);
  const [memory, setMemory] = useState(0);
  const [displayResult, setDisplayResult] = useState('0');
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<CalcHistory[]>([]);

  const handleEvaluate = () => {
    try {
      const val = evaluateScientificExpression(expr, { angleMode, ans });
      const formatted = formatNumber(val, 8);
      setAns(val);
      setDisplayResult(formatted);
      setError(null);
      setHistory((prev) => [{ id: Date.now(), expr, result: formatted }, ...prev.slice(0, 14)]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid expression.');
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === 'Enter') {
        e.preventDefault();
        handleEvaluate();
      } else if (e.key === 'Backspace') {
        setExpr((p) => p.slice(0, -1));
      } else if (e.key === 'Escape') {
        setExpr('');
        setError(null);
      } else if (/^[0-9+\-*/^().%]$/.test(e.key)) {
        setExpr((p) => p + e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expr, angleMode, ans]);

  const handleButton = (btn: (typeof KEYPAD_BUTTONS)[number]) => {
    if (btn.kind === 'eq') {
      handleEvaluate();
      return;
    }
    setError(null);
    setExpr((p) => p + btn.insert);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Scientific Calculator</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Safe deterministic math parser with pharmaceutical constants (R = 8.3145, NA, Faraday F), DEG/RAD modes, and keyboard input.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAngleMode((m) => (m === 'DEG' ? 'RAD' : 'DEG'))}
            className="rounded-lg border border-teal-500/40 bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-xs font-semibold text-teal-400"
          >
            Mode: {angleMode}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 pharma-card p-5 space-y-4">
          {/* Display */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>{angleMode} | Mem: {formatNumber(memory, 4)} | Ans: {formatNumber(ans, 4)}</span>
              <span>Constants: pi, e, r, na, f</span>
            </div>
            <input
              type="text"
              aria-label="Scientific expression"
              value={expr}
              onChange={(e) => {
                setError(null);
                setExpr(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleEvaluate();
                }
              }}
              placeholder="Type e.g. ln(100/85)/30 or 8.314 * 298.15"
              className="w-full bg-transparent font-mono text-base text-[var(--text-primary)] focus:outline-none"
            />
            <div
              data-testid="sci-display-result"
              className="text-right font-mono text-3xl font-bold text-teal-400 tabular-nums"
            >
              {displayResult}
            </div>
            {error && <p className="text-xs text-rose-400">{error}</p>}
          </div>

          {/* Memory & Clear Row */}
          <div className="grid grid-cols-7 gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setMemory(0)}
              className="rounded-lg border border-[var(--border-subtle)] py-2 hover:bg-[var(--bg-surface-elevated)]"
            >
              MC
            </button>
            <button
              type="button"
              onClick={() => setExpr((p) => p + String(memory))}
              className="rounded-lg border border-[var(--border-subtle)] py-2 hover:bg-[var(--bg-surface-elevated)]"
            >
              MR
            </button>
            <button
              type="button"
              onClick={() => setMemory((m) => m + ans)}
              className="rounded-lg border border-[var(--border-subtle)] py-2 hover:bg-[var(--bg-surface-elevated)]"
            >
              M+
            </button>
            <button
              type="button"
              onClick={() => setMemory((m) => m - ans)}
              className="rounded-lg border border-[var(--border-subtle)] py-2 hover:bg-[var(--bg-surface-elevated)]"
            >
              M-
            </button>
            <button
              type="button"
              onClick={() => setMemory(ans)}
              className="rounded-lg border border-[var(--border-subtle)] py-2 hover:bg-[var(--bg-surface-elevated)]"
            >
              MS
            </button>
            <button
              type="button"
              onClick={() => setExpr((p) => p.slice(0, -1))}
              aria-label="Backspace"
              className="rounded-lg border border-[var(--border-subtle)] py-2 flex items-center justify-center hover:bg-[var(--bg-surface-elevated)]"
            >
              <Delete className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setExpr('');
                setDisplayResult('0');
                setError(null);
              }}
              aria-label="All Clear"
              className="rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-300 py-2 flex items-center justify-center"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-1" /> AC
            </button>
          </div>

          {/* Main 5-col Keypad */}
          <div className="grid grid-cols-5 gap-2">
            {KEYPAD_BUTTONS.map((btn, i) => {
              let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] hover:border-teal-500/50';
              if (btn.kind === 'eq') {
                cls = 'border-teal-500 bg-teal-600 hover:bg-teal-500 text-white font-bold';
              } else if (btn.kind === 'fn' || btn.kind === 'const') {
                cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-teal-400 hover:border-teal-500/50';
              } else if (btn.kind === 'op') {
                cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-amber-300 hover:border-teal-500/50';
              }
              return (
                <button
                  key={`${btn.label}-${i}`}
                  type="button"
                  onClick={() => handleButton(btn)}
                  className={`rounded-lg border py-2.5 text-sm font-mono transition-colors min-h-[42px] ${cls}`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tape History */}
        <aside className="lg:col-span-4 pharma-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Calculation Tape</h2>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Clear
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)] py-6 text-center">
              Evaluated expressions appear here. Click any item to reuse it.
            </p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {history.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setExpr(h.expr)}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-2.5 text-left hover:border-teal-500/50"
                >
                  <div className="font-mono text-xs text-[var(--text-muted)] truncate">{h.expr}</div>
                  <div className="font-mono text-sm font-semibold text-teal-400">= {h.result}</div>
                </button>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
