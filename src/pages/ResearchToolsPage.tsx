import { useMemo, useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, Download, FileText, FlaskConical, Plus, Trash2 } from 'lucide-react';
import {
  analyzeDissolutionProfile,
  computeLinearRegression,
  computeOneWayAnova,
} from '../engine/researchStats';
import { formatNumber } from '../engine/unitConverter';
import { downloadTextFile } from '../utils/exportReport';

interface ResearchToolsPageProps {
  onOpenCalculation: (calcId: string) => void;
}

const FORMULATION_RND_SHORTCUTS = [
  { id: 'CALC-A12', label: 'Formula Scaling' },
  { id: 'CALC-T01', label: 'Entrapment Efficiency (%EE)' },
  { id: 'CALC-T02', label: 'Drug Loading (%DL)' },
  { id: 'CALC-K08', label: 'Percentage Yield' },
  { id: 'CALC-T06', label: 'Drug Content Uniformity' },
  { id: 'CALC-T03', label: 'Swelling Index' },
  { id: 'CALC-T04', label: 'Moisture Uptake / Loss' },
  { id: 'CALC-T05', label: 'Mucoadhesive Strength' },
  { id: 'CALC-K11', label: 'Dissolution % Release' },
  { id: 'CALC-K12', label: 'Similarity Factor (f2)' },
];

export function ResearchToolsPage({ onOpenCalculation }: ResearchToolsPageProps) {
  const [tab, setTab] = useState<'calibration' | 'dissolution' | 'anova' | 'formulation'>('calibration');

  // 1. Calibration state
  const [calRows, setCalRows] = useState<{ x: string; y: string }[]>([
    { x: '2', y: '0.105' },
    { x: '4', y: '0.204' },
    { x: '6', y: '0.308' },
    { x: '8', y: '0.405' },
    { x: '10', y: '0.502' },
  ]);
  const [unknownY, setUnknownY] = useState('0.285');

  const calParsed = useMemo(
    () =>
      calRows
        .map((r) => ({ x: Number(r.x), y: Number(r.y) }))
        .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y)),
    [calRows],
  );

  const calResult = useMemo(() => {
    try {
      return { ok: true as const, data: computeLinearRegression(calParsed) };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : 'Invalid points' };
    }
  }, [calParsed]);

  // 2. Dissolution state
  const [dissRows, setDissRows] = useState<{ time: string; test: string; ref: string }[]>([
    { time: '0', test: '0', ref: '0' },
    { time: '0.5', test: '18', ref: '20' },
    { time: '1', test: '34', ref: '36' },
    { time: '2', test: '54', ref: '56' },
    { time: '4', test: '76', ref: '78' },
    { time: '6', test: '92', ref: '94' },
  ]);

  const dissParsed = useMemo(
    () =>
      dissRows
        .map((r) => ({
          time: Number(r.time),
          testRelease: Number(r.test),
          refRelease: r.ref.trim() !== '' ? Number(r.ref) : undefined,
        }))
        .filter((p) => Number.isFinite(p.time) && Number.isFinite(p.testRelease)),
    [dissRows],
  );

  const dissResult = useMemo(() => {
    try {
      return { ok: true as const, data: analyzeDissolutionProfile(dissParsed) };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : 'Invalid dissolution points' };
    }
  }, [dissParsed]);

  // 3. ANOVA state
  const [anovaGroups, setAnovaGroups] = useState<{ name: string; raw: string }[]>([
    { name: 'Control', raw: '20.1, 21.4, 19.8, 20.5, 21.0' },
    { name: 'Batch A', raw: '25.4, 26.1, 24.8, 25.9, 25.2' },
    { name: 'Batch B', raw: '31.2, 30.5, 32.0, 31.5, 30.8' },
  ]);

  const anovaResult = useMemo(() => {
    try {
      const parsed = anovaGroups.map((g) => ({
        name: g.name || 'Group',
        values: g.raw
          .split(/[\s,;]+/)
          .map(Number)
          .filter((n) => Number.isFinite(n)),
      }));
      return { ok: true as const, data: computeOneWayAnova(parsed) };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : 'Invalid ANOVA dataset' };
    }
  }, [anovaGroups]);

  const exportResearchCsv = (title: string, rows: (string | number)[][]) => {
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\r\n');
    downloadTextFile(`${title.toLowerCase().replace(/\s+/g, '-')}.csv`, csv);
  };

  const exportResearchPdf = (title: string, lines: string[]) => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    let y = 50;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(`PharmaCalc Pro — ${title}`, 44, y);
    y += 26;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    for (const ln of lines) {
      const wrapped = doc.splitTextToSize(ln, 505) as string[];
      for (const w of wrapped) {
        if (y > 780) {
          doc.addPage();
          y = 50;
        }
        doc.text(w, 44, y);
        y += 15;
      }
    }
    doc.save(`${title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Research & Formulation Tools</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Multi-point experimental data analysis, regression, dissolution kinetic modeling, ANOVA, interactive charts, and CSV/PDF reporting.
        </p>
      </div>

      {/* Assumptions & Experimental Notice */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
        <span>
          <strong>Experimental Assumptions:</strong> Calibration regression assumes homoscedastic linear response over the tested range; Dissolution kinetic fits require sink conditions (Korsmeyer-Peppas fitted to &lt;= 65% release); One-Way ANOVA assumes independent normally distributed replicates with equal variance.
        </span>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'calibration', label: 'Calibration Curve & Regression' },
          { id: 'dissolution', label: 'Dissolution & Release Kinetics' },
          { id: 'anova', label: 'Biostatistics & One-Way ANOVA' },
          { id: 'formulation', label: 'Formulation R&D Suite' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
              tab === t.id
                ? 'border-teal-500 bg-[var(--accent-soft)] text-teal-400'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: CALIBRATION */}
      {tab === 'calibration' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-5 pharma-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">Standard Curve Dataset</h2>
              <button
                type="button"
                onClick={() => setCalRows((p) => [...p, { x: '', y: '' }])}
                className="inline-flex items-center gap-1 text-xs text-teal-400 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Point
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto">
              <div className="grid grid-cols-12 gap-2 text-[11px] font-medium text-[var(--text-muted)]">
                <span className="col-span-5">Conc (X, µg/mL)</span>
                <span className="col-span-5">Response (Y, AU/Area)</span>
                <span className="col-span-2" />
              </div>
              {calRows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="number"
                    step="any"
                    aria-label={`Concentration ${idx + 1}`}
                    value={row.x}
                    onChange={(e) =>
                      setCalRows((prev) => prev.map((r, i) => (i === idx ? { ...r, x: e.target.value } : r)))
                    }
                    className="col-span-5 pharma-input px-2.5 py-1.5 text-xs tabular-nums"
                  />
                  <input
                    type="number"
                    step="any"
                    aria-label={`Response ${idx + 1}`}
                    value={row.y}
                    onChange={(e) =>
                      setCalRows((prev) => prev.map((r, i) => (i === idx ? { ...r, y: e.target.value } : r)))
                    }
                    className="col-span-5 pharma-input px-2.5 py-1.5 text-xs tabular-nums"
                  />
                  <button
                    type="button"
                    aria-label="Delete point"
                    onClick={() => setCalRows((prev) => prev.filter((_, i) => i !== idx))}
                    className="col-span-2 flex justify-center text-[var(--text-muted)] hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-3">
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                Predict Unknown Concentration from Measured Y:
              </label>
              <input
                type="number"
                step="any"
                value={unknownY}
                onChange={(e) => setUnknownY(e.target.value)}
                className="pharma-input w-full px-3 py-1.5 text-sm tabular-nums"
              />
            </div>
          </section>

          <section className="lg:col-span-7 pharma-card p-5 space-y-4">
            {calResult.ok ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                    Regression Summary: y = {formatNumber(calResult.data.slope, 5)}x{' '}
                    {calResult.data.intercept >= 0 ? '+' : '-'} {formatNumber(Math.abs(calResult.data.intercept), 5)}
                  </h2>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        exportResearchCsv('calibration-regression', [
                          ['Metric', 'Value'],
                          ['Slope', calResult.data.slope],
                          ['Intercept', calResult.data.intercept],
                          ['R2', calResult.data.rSquared],
                          ['Syx', calResult.data.syx],
                          ['LOD', calResult.data.lodEstimate],
                          ['LOQ', calResult.data.loqEstimate],
                          [],
                          ['Conc X', 'Response Y'],
                          ...calParsed.map((p) => [p.x, p.y]),
                        ])
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs"
                    >
                      <Download className="h-3 w-3" /> CSV
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        exportResearchPdf('Calibration Curve Regression', [
                          `Equation: y = ${calResult.data.slope.toFixed(5)}x + (${calResult.data.intercept.toFixed(5)})`,
                          `R^2 = ${calResult.data.rSquared.toFixed(6)} | Syx = ${calResult.data.syx.toFixed(6)}`,
                          `ICH Q2(R2) Residual Estimates: LOD = ${calResult.data.lodEstimate.toFixed(4)} | LOQ = ${calResult.data.loqEstimate.toFixed(4)}`,
                        ])
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs"
                    >
                      <FileText className="h-3 w-3" /> PDF
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  <div className="rounded-lg bg-[var(--bg-surface-elevated)] p-2.5">
                    <div className="text-[var(--text-muted)]">R²</div>
                    <div className="font-mono font-bold text-teal-400">{formatNumber(calResult.data.rSquared, 5)}</div>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-surface-elevated)] p-2.5">
                    <div className="text-[var(--text-muted)]">LOD (3.3·Syx/S)</div>
                    <div className="font-mono font-bold text-[var(--text-primary)]">{formatNumber(calResult.data.lodEstimate, 3)}</div>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-surface-elevated)] p-2.5">
                    <div className="text-[var(--text-muted)]">LOQ (10·Syx/S)</div>
                    <div className="font-mono font-bold text-[var(--text-primary)]">{formatNumber(calResult.data.loqEstimate, 3)}</div>
                  </div>
                  <div className="rounded-lg bg-[var(--accent-soft)] border border-teal-500/30 p-2.5">
                    <div className="text-teal-400">Unknown X</div>
                    <div className="font-mono font-bold text-[var(--text-primary)]">
                      {Number.isFinite(Number(unknownY)) && calResult.data.slope !== 0
                        ? formatNumber((Number(unknownY) - calResult.data.intercept) / calResult.data.slope, 4)
                        : '—'}
                    </div>
                  </div>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis type="number" dataKey="x" name="Conc" stroke="#94a3b8" fontSize={11} />
                      <YAxis type="number" dataKey="y" name="Response" stroke="#94a3b8" fontSize={11} />
                      <Tooltip />
                      <Scatter name="Standards" data={calParsed} fill="#14b8a6" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              <p className="text-xs text-rose-400">{calResult.error}</p>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: DISSOLUTION KINETICS */}
      {tab === 'dissolution' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-5 pharma-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">Dissolution Release Data</h2>
              <button
                type="button"
                onClick={() => setDissRows((p) => [...p, { time: '', test: '', ref: '' }])}
                className="inline-flex items-center gap-1 text-xs text-teal-400 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Timepoint
              </button>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              <div className="grid grid-cols-12 gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                <span className="col-span-3">Time (h)</span>
                <span className="col-span-4">Test (% Rel)</span>
                <span className="col-span-4">Ref (% Rel)</span>
                <span className="col-span-1" />
              </div>
              {dissRows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-1.5 items-center">
                  <input
                    type="number"
                    step="any"
                    value={row.time}
                    onChange={(e) =>
                      setDissRows((prev) => prev.map((r, i) => (i === idx ? { ...r, time: e.target.value } : r)))
                    }
                    className="col-span-3 pharma-input px-2 py-1.5 text-xs tabular-nums"
                  />
                  <input
                    type="number"
                    step="any"
                    value={row.test}
                    onChange={(e) =>
                      setDissRows((prev) => prev.map((r, i) => (i === idx ? { ...r, test: e.target.value } : r)))
                    }
                    className="col-span-4 pharma-input px-2 py-1.5 text-xs tabular-nums"
                  />
                  <input
                    type="number"
                    step="any"
                    value={row.ref}
                    onChange={(e) =>
                      setDissRows((prev) => prev.map((r, i) => (i === idx ? { ...r, ref: e.target.value } : r)))
                    }
                    className="col-span-4 pharma-input px-2 py-1.5 text-xs tabular-nums"
                  />
                  <button
                    type="button"
                    aria-label="Delete timepoint"
                    onClick={() => setDissRows((prev) => prev.filter((_, i) => i !== idx))}
                    className="col-span-1 text-[var(--text-muted)] hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-7 pharma-card p-5 space-y-4">
            {dissResult.ok ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                      Best Kinetic Fit: <span className="text-teal-400">{dissResult.data.bestModel}</span>
                    </h2>
                    {dissResult.data.f2Interpretation && (
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">{dissResult.data.f2Interpretation}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        exportResearchCsv('dissolution-kinetics', [
                          ['Model', 'Equation', 'Rate Constant', 'Exponent n', 'R2'],
                          ...dissResult.data.models.map((m) => [
                            m.model,
                            m.equation,
                            m.rateConstant.toFixed(4),
                            m.exponentN?.toFixed(3) ?? '',
                            m.rSquared.toFixed(4),
                          ]),
                        ])
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs"
                    >
                      <Download className="h-3 w-3" /> CSV
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        exportResearchPdf('Dissolution Kinetic Analysis', [
                          `Best Fitting Model: ${dissResult.data.bestModel}`,
                          dissResult.data.f2Interpretation ?? 'No reference profile paired.',
                          ...dissResult.data.models.map(
                            (m) => `${m.model}: R^2 = ${m.rSquared.toFixed(4)}, k = ${m.rateConstant.toFixed(4)} (${m.interpretation})`,
                          ),
                        ])
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs"
                    >
                      <FileText className="h-3 w-3" /> PDF
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                        <th className="py-1.5 pr-3">Model</th>
                        <th className="py-1.5 pr-3">Rate Constant</th>
                        <th className="py-1.5 pr-3">R²</th>
                        <th className="py-1.5">Mechanism / Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {dissResult.data.models.map((m) => (
                        <tr key={m.model}>
                          <td className="py-1.5 pr-3 font-medium text-[var(--text-primary)]">{m.model}</td>
                          <td className="py-1.5 pr-3 font-mono text-teal-400">
                            {formatNumber(m.rateConstant, 4)}
                            {m.exponentN !== undefined ? ` (n=${formatNumber(m.exponentN, 2)})` : ''}
                          </td>
                          <td className="py-1.5 pr-3 font-mono">{formatNumber(m.rSquared, 4)}</td>
                          <td className="py-1.5 text-[var(--text-secondary)]">{m.interpretation}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dissParsed} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                      <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="testRelease" name="Test (%)" stroke="#14b8a6" strokeWidth={2} />
                      <Line type="monotone" dataKey="refRelease" name="Reference (%)" stroke="#38bdf8" strokeDasharray="4 4" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              <p className="text-xs text-rose-400">{dissResult.error}</p>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: ANOVA */}
      {tab === 'anova' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-5 pharma-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">Treatment Groups</h2>
              <button
                type="button"
                onClick={() => setAnovaGroups((p) => [...p, { name: `Group ${p.length + 1}`, raw: '' }])}
                className="inline-flex items-center gap-1 text-xs text-teal-400 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Group
              </button>
            </div>
            <div className="space-y-3">
              {anovaGroups.map((g, idx) => (
                <div key={idx} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={g.name}
                      onChange={(e) =>
                        setAnovaGroups((prev) => prev.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)))
                      }
                      className="pharma-input flex-1 px-2.5 py-1 text-xs font-medium"
                    />
                    {anovaGroups.length > 2 && (
                      <button
                        type="button"
                        aria-label="Remove group"
                        onClick={() => setAnovaGroups((prev) => prev.filter((_, i) => i !== idx))}
                        className="text-[var(--text-muted)] hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={g.raw}
                    onChange={(e) =>
                      setAnovaGroups((prev) => prev.map((x, i) => (i === idx ? { ...x, raw: e.target.value } : x)))
                    }
                    placeholder="Comma-separated replicates e.g. 20.1, 21.4, 19.8"
                    className="pharma-input w-full px-2.5 py-1.5 text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-7 pharma-card p-5 space-y-4">
            {anovaResult.ok ? (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                    One-Way ANOVA F({anovaResult.data.dfBetween}, {anovaResult.data.dfWithin}) ={' '}
                    <span className="font-mono text-teal-400">{formatNumber(anovaResult.data.fRatio, 4)}</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      exportResearchCsv('one-way-anova', [
                        ['Group', 'n', 'Mean', 'SD', 'SEM', '%CV'],
                        ...anovaResult.data.groups.map((g) => [g.name, g.n, g.mean, g.sd, g.sem, g.cvPercent]),
                        [],
                        ['Source', 'SS', 'df', 'MS', 'F'],
                        ['Between Groups', anovaResult.data.ssBetween, anovaResult.data.dfBetween, anovaResult.data.msBetween, anovaResult.data.fRatio],
                        ['Within Groups', anovaResult.data.ssWithin, anovaResult.data.dfWithin, anovaResult.data.msWithin, ''],
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs"
                  >
                    <Download className="h-3 w-3" /> CSV
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                        <th className="py-1.5">Group</th>
                        <th className="py-1.5">n</th>
                        <th className="py-1.5">Mean</th>
                        <th className="py-1.5">SD</th>
                        <th className="py-1.5">SEM</th>
                        <th className="py-1.5">%CV</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)] font-mono">
                      {anovaResult.data.groups.map((g) => (
                        <tr key={g.name}>
                          <td className="py-1.5 font-sans font-medium text-[var(--text-primary)]">{g.name}</td>
                          <td className="py-1.5">{g.n}</td>
                          <td className="py-1.5 text-teal-400">{formatNumber(g.mean, 3)}</td>
                          <td className="py-1.5">{formatNumber(g.sd, 3)}</td>
                          <td className="py-1.5">{formatNumber(g.sem, 3)}</td>
                          <td className="py-1.5">{formatNumber(g.cvPercent, 2)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={anovaResult.data.groups}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <Tooltip />
                      <Bar dataKey="mean" name="Group Mean" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              <p className="text-xs text-rose-400">{anovaResult.error}</p>
            )}
          </section>
        </div>
      )}

      {/* TAB 4: FORMULATION R&D QUICK SUITE */}
      {tab === 'formulation' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {FORMULATION_RND_SHORTCUTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenCalculation(item.id)}
              className="pharma-card p-4 text-left hover:border-teal-500/60 transition-colors flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-mono text-xs text-teal-400">{item.id}</div>
                <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{item.label}</div>
              </div>
              <FlaskConical className="h-5 w-5 text-teal-400 shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
