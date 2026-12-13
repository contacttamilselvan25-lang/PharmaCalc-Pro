import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookMarked,
  Check,
  Copy,
  Download,
  FileText,
  FlaskConical,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { CALCULATION_BY_ID } from '../../data/calculations';
import { PRACTICE_QUESTIONS } from '../../data/questions';
import { REFERENCE_MAP } from '../../data/references';
import { getUnitsForFamily } from '../../data/units';
import { recordCalculationHistory } from '../../db/dexieDb';
import { evaluateCalculation } from '../../engine/evaluator';
import { formatNumber } from '../../engine/unitConverter';
import type { CalculationDef } from '../../types/pharma';
import { exportCalculationCsv, exportCalculationPdf } from '../../utils/exportReport';
import { MathFormula } from '../ui/MathFormula';

interface CalculationWorkspaceProps {
  calc: CalculationDef;
  defaultDecimals: number;
  defaultSigFigs: boolean;
  isFavourite: boolean;
  onToggleFavourite: (calcId: string) => void;
  onBack: () => void;
  onOpenCalculation: (calcId: string) => void;
}

export function CalculationWorkspace({
  calc,
  defaultDecimals,
  defaultSigFigs,
  isFavourite,
  onToggleFavourite,
  onBack,
  onOpenCalculation,
}: CalculationWorkspaceProps) {
  const buildDefaults = () => {
    const vals: Record<string, string> = {};
    const units: Record<string, string> = {};
    for (const v of calc.variables) {
      vals[v.key] = String(calc.example.inputs[v.key] ?? v.exampleValue);
      units[v.key] = calc.example.inputUnits?.[v.key] ?? v.defaultUnit;
    }
    return { vals, units };
  };

  const [inputs, setInputs] = useState<Record<string, string>>(() => buildDefaults().vals);
  const [units, setUnits] = useState<Record<string, string>>(() => buildDefaults().units);
  const [decimals, setDecimals] = useState(defaultDecimals);
  const [useSigFigs, setUseSigFigs] = useState(defaultSigFigs);
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // Reset form cleanly whenever the user opens a different calculation
  useEffect(() => {
    const d = buildDefaults();
    setInputs(d.vals);
    setUnits(d.units);
    setCopied(false);
    setSavedNotice(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calc.id]);

  const evaluation = useMemo(() => evaluateCalculation(calc, inputs, units), [calc, inputs, units]);

  const linkedPractice = useMemo(
    () => PRACTICE_QUESTIONS.find((q) => q.linkedCalcId === calc.id),
    [calc.id],
  );
  const [practiceChoice, setPracticeChoice] = useState<number | null>(null);
  useEffect(() => {
    setPracticeChoice(null);
  }, [calc.id]);

  const handleLoadExample = () => {
    const d = buildDefaults();
    setInputs(d.vals);
    setUnits(d.units);
  };

  const handleReset = () => {
    const empty: Record<string, string> = {};
    for (const v of calc.variables) empty[v.key] = '';
    setInputs(empty);
  };

  const handleSaveToHistory = async () => {
    if (!evaluation.ok || !evaluation.output) return;
    const numericInputs: Record<string, number> = {};
    for (const v of calc.variables) numericInputs[v.key] = Number(inputs[v.key]);
    await recordCalculationHistory({
      calcId: calc.id,
      calcName: calc.name,
      subject: calc.subject,
      inputs: numericInputs,
      inputUnits: units,
      resultValue: evaluation.output.value,
      resultUnit: evaluation.output.unit,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleCopyResult = async () => {
    if (!evaluation.ok || !evaluation.output) return;
    const text = `${calc.name}: ${formatNumber(evaluation.output.value, decimals, useSigFigs)} ${evaluation.output.unit}`.trim();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted headless context
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <div className="flex items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleFavourite(calc.id)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
            isFavourite
              ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
          }`}
        >
          <Star className={`h-3.5 w-3.5 ${isFavourite ? 'fill-amber-400 text-amber-400' : ''}`} />
          <span>{isFavourite ? 'Favourited' : 'Add to Favourites'}</span>
        </button>
      </div>

      {/* SECTION 1: Calculation Information */}
      <section className="pharma-card p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-teal-500/15 px-2 py-0.5 font-mono font-semibold text-teal-400">
            {calc.id}
          </span>
          <span className="rounded bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-[var(--text-secondary)]">
            {calc.subject} ({calc.semester})
          </span>
          <span className="rounded bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-[var(--text-secondary)]">
            {calc.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2.5 py-0.5 text-emerald-400">
            <ShieldCheck className="h-3 w-3" />
            {calc.verificationStatus}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">{calc.name}</h1>
        <p className="text-sm text-[var(--text-secondary)]">{calc.shortDescription}</p>
        <p className="text-xs text-[var(--text-muted)]">
          <strong className="text-[var(--text-secondary)]">Application:</strong> {calc.application}
        </p>

        {calc.clinicalWarning && (
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <span>{calc.clinicalWarning}</span>
          </div>
        )}
      </section>

      {/* SECTION 2: Formula */}
      <section className="pharma-card p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Formula & Variables</h2>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-3 text-center text-[var(--text-primary)]">
          <MathFormula latex={calc.formulaLatex} displayMode />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {calc.variables.map((v) => (
            <div key={v.key} className="rounded-lg border border-[var(--border-subtle)] px-3 py-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-semibold text-teal-400">{v.symbol}</span>
                <span className="text-[var(--text-muted)]">{v.defaultUnit || 'dimensionless'}</span>
              </div>
              <div className="mt-0.5 font-medium text-[var(--text-primary)]">{v.label}</div>
              <div className="text-[var(--text-muted)]">{v.description}</div>
            </div>
          ))}
        </div>
        <div className="text-xs text-[var(--text-muted)]">
          <strong className="text-[var(--text-secondary)]">Conditions & Assumptions:</strong>{' '}
          {calc.assumptions.join(' ')}
        </div>
      </section>

      {/* SECTION 3 & 4: Input Panel + Result Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SECTION 3: Input Panel */}
        <section className="lg:col-span-7 pharma-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">Inputs</h2>
            <div className="flex items-center gap-2 no-print">
              <button
                type="button"
                onClick={handleLoadExample}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-teal-400 hover:bg-[var(--accent-soft)]"
              >
                <FlaskConical className="h-3.5 w-3.5" />
                <span>Load Example</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            {calc.variables.map((v) => {
              const unitOptions =
                v.unitFamily !== 'none'
                  ? getUnitsForFamily(v.unitFamily).filter(
                      (u) => !v.allowedUnits || v.allowedUnits.includes(u.id),
                    )
                  : [];
              const err = evaluation.fieldErrors[v.key];
              return (
                <div key={v.key} className="space-y-1">
                  <label htmlFor={`input-${v.key}`} className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[var(--text-primary)]">
                      {v.label} <span className="font-mono text-teal-400">({v.symbol})</span>
                    </span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id={`input-${v.key}`}
                      type="number"
                      step="any"
                      value={inputs[v.key] ?? ''}
                      onChange={(e) => setInputs((prev) => ({ ...prev, [v.key]: e.target.value }))}
                      aria-invalid={Boolean(err)}
                      className={`pharma-input w-full px-3 py-2 text-sm tabular-nums ${
                        err ? 'border-rose-500' : ''
                      }`}
                    />
                    {unitOptions.length > 1 ? (
                      <select
                        aria-label={`${v.label} unit`}
                        value={units[v.key] || v.defaultUnit}
                        onChange={(e) => setUnits((prev) => ({ ...prev, [v.key]: e.target.value }))}
                        className="pharma-input shrink-0 px-2.5 py-2 text-xs"
                      >
                        {unitOptions.map((u) => (
                          <option key={u.id} value={u.id}>
                            {u.symbol}
                          </option>
                        ))}
                      </select>
                    ) : (
                      v.defaultUnit && (
                        <span className="shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-2 text-xs font-mono text-[var(--text-muted)]">
                          {v.defaultUnit}
                        </span>
                      )
                    )}
                  </div>
                  {err && (
                    <p role="alert" className="text-xs text-rose-400">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: Result Panel */}
        <section className="lg:col-span-5 pharma-card p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">Result</h2>
              <div className="flex items-center gap-2 text-xs no-print">
                <label className="flex items-center gap-1 text-[var(--text-muted)]">
                  <span>Dec:</span>
                  <select
                    aria-label="Decimal places"
                    value={decimals}
                    onChange={(e) => setDecimals(Number(e.target.value))}
                    className="pharma-input px-1.5 py-1 text-xs"
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => setUseSigFigs((s) => !s)}
                  className={`rounded border px-2 py-1 text-[11px] ${
                    useSigFigs
                      ? 'border-teal-500/60 bg-[var(--accent-soft)] text-teal-400'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  Sig Figs
                </button>
              </div>
            </div>

            {evaluation.ok && evaluation.output ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-teal-500/30 bg-[var(--accent-soft)] p-4">
                  <div className="text-xs uppercase tracking-wider text-teal-400 font-semibold">
                    Calculated Output
                  </div>
                  <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                    <span
                      data-testid="calc-primary-result"
                      className="text-3xl font-bold font-mono tabular-nums text-[var(--text-primary)]"
                    >
                      {formatNumber(evaluation.output.value, decimals, useSigFigs)}
                    </span>
                    <span className="text-sm font-medium text-teal-300">{evaluation.output.unit}</span>
                  </div>
                </div>

                {evaluation.output.warnings?.map((w, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200"
                  >
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                    <span>{w}</span>
                  </div>
                ))}

                {evaluation.output.secondary && evaluation.output.secondary.length > 0 && (
                  <div className="space-y-1.5">
                    {evaluation.output.secondary.map((sec, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2 text-xs"
                      >
                        <span className="text-[var(--text-secondary)]">{sec.label}</span>
                        <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                          {sec.value} {sec.unit ?? ''}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {evaluation.output.interpretation}
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-300">
                {evaluation.generalError ?? 'Please provide valid values for all required inputs.'}
              </div>
            )}
          </div>

          {evaluation.ok && evaluation.output && (
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-subtle)] no-print">
              <button
                type="button"
                onClick={handleSaveToHistory}
                className="flex-1 rounded-lg bg-teal-600 hover:bg-teal-500 px-3 py-2 text-xs font-semibold text-white transition-colors"
              >
                {savedNotice ? 'Saved to History ✓' : 'Save to History'}
              </button>
              <button
                type="button"
                onClick={handleCopyResult}
                aria-label="Copy result"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>Copy</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  exportCalculationCsv(calc, inputs, units, evaluation.output!, decimals, useSigFigs)
                }
                aria-label="Export CSV"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CSV</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  exportCalculationPdf(calc, inputs, units, evaluation.output!, decimals, useSigFigs)
                }
                aria-label="Export PDF"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>PDF</span>
              </button>
            </div>
          )}
        </section>
      </div>

      {/* SECTION 5: Step-by-Step Solution */}
      {evaluation.ok && evaluation.output && (
        <section className="pharma-card p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">Step-by-Step Solution</h2>
          <ol className="space-y-2.5">
            {evaluation.output.steps.map((st) => (
              <li
                key={st.stepNumber}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 text-xs"
              >
                <div className="font-semibold text-teal-400">
                  {st.stepNumber}. {st.title}
                </div>
                <div className="mt-1 text-[var(--text-primary)] font-mono break-words">{st.content}</div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* SECTION 6: Learning Panel */}
      <section className="pharma-card p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Learning Notes & Practice</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-lg border border-[var(--border-subtle)] p-3.5 space-y-1.5">
            <div className="font-semibold text-[var(--text-primary)]">Worked Example</div>
            <p className="text-[var(--text-secondary)]">{calc.example.scenario}</p>
            <p className="font-mono text-teal-400">
              Expected: {calc.example.expectedValue} {calc.example.expectedUnit}
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] p-3.5 space-y-1.5">
            <div className="font-semibold text-[var(--text-primary)]">Common Student Mistakes</div>
            <ul className="list-disc pl-4 space-y-1 text-[var(--text-secondary)]">
              {calc.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-xs text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Limitations:</strong> {calc.limitations.join(' ')}
        </div>

        {calc.relatedIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-medium text-[var(--text-muted)]">Related calculations:</span>
            {calc.relatedIds.map((rid) => {
              const rel = CALCULATION_BY_ID[rid];
              if (!rel) return null;
              return (
                <button
                  key={rid}
                  type="button"
                  onClick={() => onOpenCalculation(rid)}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1 text-xs text-teal-400 hover:border-teal-500/60"
                >
                  {rel.name}
                </button>
              );
            })}
          </div>
        )}

        {linkedPractice && (
          <div className="rounded-xl border border-teal-500/30 bg-[var(--bg-surface-elevated)] p-4 space-y-2.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-teal-400">
              <HelpCircle className="h-4 w-4" />
              <span>Quick Practice Check ({linkedPractice.isGpat ? 'GPAT Level' : linkedPractice.difficulty})</span>
            </div>
            <p className="text-sm text-[var(--text-primary)]">{linkedPractice.prompt}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {linkedPractice.options.map((opt, idx) => {
                const chosen = practiceChoice === idx;
                const correct = idx === linkedPractice.correctIndex;
                let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]';
                if (practiceChoice !== null) {
                  if (correct) cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-300';
                  else if (chosen) cls = 'border-rose-500 bg-rose-500/15 text-rose-300';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPracticeChoice(idx)}
                    className={`rounded-lg border p-2.5 text-left transition-colors ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {practiceChoice !== null && (
              <p className="text-[var(--text-secondary)] pt-1">{linkedPractice.explanation}</p>
            )}
          </div>
        )}
      </section>

      {/* SECTION 7: References */}
      <section className="pharma-card p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2">
          <BookMarked className="h-4 w-4 text-teal-400" />
          <h2 className="text-base font-semibold text-[var(--text-primary)]">Traceable References</h2>
        </div>
        <div className="space-y-2">
          {calc.referenceIds.map((refId) => {
            const ref = REFERENCE_MAP[refId];
            if (!ref) return null;
            return (
              <div
                key={ref.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 text-xs space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--text-primary)]">{ref.title}</span>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-400">
                    {ref.verificationStatus}
                  </span>
                </div>
                <div className="text-[var(--text-secondary)]">
                  {ref.authorOrOrg} • {ref.editionOrVersion} ({ref.year}) • {ref.publisher}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[var(--text-muted)]">
                  <span>{ref.identifier}</span>
                  <span>Relevant: {ref.relevantChapter}</span>
                  {ref.officialUrl && (
                    <a
                      href={ref.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-teal-400 hover:underline"
                    >
                      Official Portal ↗
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
