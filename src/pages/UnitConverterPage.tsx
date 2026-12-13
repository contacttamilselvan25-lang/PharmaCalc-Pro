import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeftRight, Check, Copy, Search } from 'lucide-react';
import { SUBSTANCE_IU_STANDARDS, UNIT_SPECS, getUnitsForFamily } from '../data/units';
import { convertUnit, formatNumber } from '../engine/unitConverter';
import type { UnitFamily } from '../types/pharma';

const CONVERTER_FAMILIES: { family: UnitFamily; label: string }[] = [
  { family: 'mass', label: 'Mass (kg, g, mg, µg, ng)' },
  { family: 'volume', label: 'Volume (L, mL, µL)' },
  { family: 'concentration', label: 'Concentration (mg/mL, µg/mL, % w/v, ppm)' },
  { family: 'molarity', label: 'Molarity (mol/L, mmol/L, µmol/L)' },
  { family: 'length', label: 'Length (m, cm, mm, µm, nm)' },
  { family: 'temperature', label: 'Temperature (°C, °F, K)' },
  { family: 'pressure', label: 'Pressure (atm, bar, Pa, kPa, mmHg)' },
  { family: 'density', label: 'Density (g/mL, kg/m³)' },
  { family: 'viscosity', label: 'Viscosity (Pa·s, cP, Poise)' },
  { family: 'surfaceTension', label: 'Surface Tension (N/m, mN/m)' },
  { family: 'flowRate', label: 'Flow Rate (mL/h, mL/min, L/h, µL/min)' },
  { family: 'time', label: 'Time (d, h, min, s)' },
  { family: 'energy', label: 'Energy (J/mol, kJ/mol, kcal/mol)' },
  { family: 'force', label: 'Force (N, kN, kgf)' },
];

interface ConversionLog {
  id: number;
  summary: string;
}

export function UnitConverterPage() {
  const [tab, setTab] = useState<'standard' | 'electrolyte' | 'iu'>('standard');
  const [family, setFamily] = useState<UnitFamily>('mass');
  const [unitSearch, setUnitSearch] = useState('');
  const [fromUnit, setFromUnit] = useState('g');
  const [toUnit, setToUnit] = useState('mg');
  const [inputValue, setInputValue] = useState('1');
  const [decimals, setDecimals] = useState(4);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<ConversionLog[]>([]);

  // mEq / mOsm state
  const [elecMassMg, setElecMassMg] = useState('1490');
  const [elecMw, setElecMw] = useState('74.5');
  const [elecValence, setElecValence] = useState('1');
  const [elecParticles, setElecParticles] = useState('2');

  // Substance-specific IU state
  const [iuSubstanceId, setIuSubstanceId] = useState(SUBSTANCE_IU_STANDARDS[0].id);
  const [iuDirection, setIuDirection] = useState<'iu-to-mg' | 'mg-to-iu'>('iu-to-mg');
  const [iuAmount, setIuAmount] = useState('100');

  const familyUnits = useMemo(() => getUnitsForFamily(family), [family]);

  const handleFamilyChange = (nextFam: UnitFamily) => {
    setFamily(nextFam);
    const list = getUnitsForFamily(nextFam);
    if (list.length >= 2) {
      setFromUnit(list[0].id);
      setToUnit(list[1].id);
    }
  };

  const quickUnitResults = useMemo(() => {
    const q = unitSearch.trim().toLowerCase();
    if (!q) return [];
    return UNIT_SPECS.filter(
      (u) => u.label.toLowerCase().includes(q) || u.symbol.toLowerCase().includes(q) || u.family.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [unitSearch]);

  const convertedValue = useMemo(() => {
    const num = Number(inputValue);
    if (!inputValue.trim() || !Number.isFinite(num)) return null;
    try {
      return convertUnit(num, fromUnit, toUnit);
    } catch {
      return null;
    }
  }, [inputValue, fromUnit, toUnit]);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleRecordAndCopy = async () => {
    if (convertedValue === null) return;
    const text = `${inputValue} ${fromUnit} = ${formatNumber(convertedValue, decimals)} ${toUnit}`;
    setHistory((prev) => [{ id: Date.now(), summary: text }, ...prev.slice(0, 9)]);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const elecResults = useMemo(() => {
    const mg = Number(elecMassMg);
    const mw = Number(elecMw);
    const val = Number(elecValence);
    const i = Number(elecParticles);
    if (!Number.isFinite(mg) || !Number.isFinite(mw) || mw <= 0 || !Number.isFinite(val) || !Number.isFinite(i)) {
      return null;
    }
    const mmol = mg / mw;
    const meq = mmol * val;
    const mosm = mmol * i;
    return { mmol, meq, mosm };
  }, [elecMassMg, elecMw, elecValence, elecParticles]);

  const selectedIuSub = SUBSTANCE_IU_STANDARDS.find((s) => s.id === iuSubstanceId) ?? SUBSTANCE_IU_STANDARDS[0];
  const iuOutput = useMemo(() => {
    const val = Number(iuAmount);
    if (!Number.isFinite(val) || val < 0) return null;
    if (iuDirection === 'iu-to-mg') {
      const mg = val / selectedIuSub.iuPerMg;
      return { primary: mg, unit: 'mg', secondary: mg * 1000, secondaryUnit: 'µg' };
    }
    const iu = val * selectedIuSub.iuPerMg;
    return { primary: iu, unit: 'IU', secondary: val * 1000, secondaryUnit: 'µg input' };
  }, [iuAmount, iuDirection, selectedIuSub]);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Universal Pharmaceutical Unit Converter</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          SI & laboratory unit conversions, mEq/mOsm electrolyte calculations, and substance-specific IU conversions.
        </p>
      </div>

      {/* Mode tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('standard')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold border ${
            tab === 'standard'
              ? 'border-teal-500 bg-[var(--accent-soft)] text-teal-400'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
          }`}
        >
          Physical & Scientific Units
        </button>
        <button
          type="button"
          onClick={() => setTab('electrolyte')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold border ${
            tab === 'electrolyte'
              ? 'border-teal-500 bg-[var(--accent-soft)] text-teal-400'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
          }`}
        >
          mEq / mmol / mOsm
        </button>
        <button
          type="button"
          onClick={() => setTab('iu')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold border ${
            tab === 'iu'
              ? 'border-teal-500 bg-[var(--accent-soft)] text-teal-400'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
          }`}
        >
          Substance-Specific IU
        </button>
      </div>

      {tab === 'standard' && (
        <div className="space-y-4">
          {/* Searchable unit list */}
          <div className="pharma-card p-4 space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                value={unitSearch}
                onChange={(e) => setUnitSearch(e.target.value)}
                placeholder="Quick-jump to any unit (e.g. mmHg, cP, ppm, Kelvin, microlitre)..."
                className="pharma-input w-full pl-9 pr-3 py-2 text-sm"
              />
            </div>
            {quickUnitResults.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickUnitResults.map((u) => (
                  <button
                    key={`${u.family}-${u.id}`}
                    type="button"
                    onClick={() => {
                      const famList = getUnitsForFamily(u.family);
                      setFamily(u.family);
                      setFromUnit(u.id);
                      const other = famList.find((x) => x.id !== u.id) ?? u;
                      setToUnit(other.id);
                      setUnitSearch('');
                    }}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-xs text-teal-400 hover:border-teal-500/60"
                  >
                    {u.label} ({u.symbol})
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pharma-card p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">Unit Category</label>
                <select
                  aria-label="Unit Category"
                  value={family}
                  onChange={(e) => handleFamilyChange(e.target.value as UnitFamily)}
                  className="pharma-input w-full px-3 py-2 text-sm"
                >
                  {CONVERTER_FAMILIES.map((f) => (
                    <option key={f.family} value={f.family}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">Decimal Precision</label>
                <select
                  aria-label="Decimal Precision"
                  value={decimals}
                  onChange={(e) => setDecimals(Number(e.target.value))}
                  className="pharma-input w-full px-3 py-2 text-sm"
                >
                  {[1, 2, 3, 4, 5, 6].map((d) => (
                    <option key={d} value={d}>
                      {d} decimal places
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
              <div className="md:col-span-5 space-y-1.5">
                <label className="block text-xs font-medium text-[var(--text-muted)]">From</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="any"
                    aria-label="Value to convert"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="pharma-input w-full px-3 py-2 text-sm tabular-nums"
                  />
                  <select
                    aria-label="Source unit"
                    value={fromUnit}
                    onChange={(e) => setFromUnit(e.target.value)}
                    className="pharma-input px-2.5 py-2 text-xs"
                  >
                    {familyUnits.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.symbol} — {u.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="md:col-span-1 flex justify-center">
                <button
                  type="button"
                  onClick={handleSwap}
                  aria-label="Swap units"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-2.5 text-teal-400 hover:border-teal-500/60"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                </button>
              </div>

              <div className="md:col-span-5 space-y-1.5">
                <label className="block text-xs font-medium text-[var(--text-muted)]">To</label>
                <div className="flex gap-2">
                  <div className="w-full rounded-lg border border-teal-500/30 bg-[var(--accent-soft)] px-3 py-2 text-sm font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                    {convertedValue !== null ? formatNumber(convertedValue, decimals) : 'Invalid'}
                  </div>
                  <select
                    aria-label="Target unit"
                    value={toUnit}
                    onChange={(e) => setToUnit(e.target.value)}
                    className="pharma-input px-2.5 py-2 text-xs"
                  >
                    {familyUnits.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.symbol} — {u.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={handleRecordAndCopy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 px-3.5 py-2 text-xs font-semibold text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied & Logged' : 'Copy & Save Conversion'}</span>
              </button>
            </div>

            {history.length > 0 && (
              <div className="border-t border-[var(--border-subtle)] pt-3 space-y-1">
                <div className="text-xs font-medium text-[var(--text-muted)]">Session Conversion History</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
                  {history.map((h) => (
                    <div key={h.id} className="rounded bg-[var(--bg-surface-elevated)] px-2.5 py-1.5">
                      {h.summary}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'electrolyte' && (
        <div className="pharma-card p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">Electrolyte Mass ↔ mmol / mEq / mOsm</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block mb-1 text-[var(--text-muted)]">Salt / Ion Mass (mg)</label>
              <input
                type="number"
                value={elecMassMg}
                onChange={(e) => setElecMassMg(e.target.value)}
                className="pharma-input w-full px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block mb-1 text-[var(--text-muted)]">Formula Weight (g/mol)</label>
              <input
                type="number"
                value={elecMw}
                onChange={(e) => setElecMw(e.target.value)}
                className="pharma-input w-full px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block mb-1 text-[var(--text-muted)]">Ionic Valence (z)</label>
              <input
                type="number"
                value={elecValence}
                onChange={(e) => setElecValence(e.target.value)}
                className="pharma-input w-full px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block mb-1 text-[var(--text-muted)]">Dissociating Particles (i)</label>
              <input
                type="number"
                value={elecParticles}
                onChange={(e) => setElecParticles(e.target.value)}
                className="pharma-input w-full px-3 py-2 text-sm"
              />
            </div>
          </div>
          {elecResults && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3.5">
                <div className="text-xs text-[var(--text-muted)]">Millimoles</div>
                <div className="mt-1 font-mono text-xl font-bold text-teal-400 tabular-nums">
                  {formatNumber(elecResults.mmol, 3)} mmol
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3.5">
                <div className="text-xs text-[var(--text-muted)]">Milliequivalents</div>
                <div className="mt-1 font-mono text-xl font-bold text-teal-400 tabular-nums">
                  {formatNumber(elecResults.meq, 3)} mEq
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3.5">
                <div className="text-xs text-[var(--text-muted)]">Milliosmoles</div>
                <div className="mt-1 font-mono text-xl font-bold text-teal-400 tabular-nums">
                  {formatNumber(elecResults.mosm, 3)} mOsm
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'iu' && (
        <div className="pharma-card p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <span>
              <strong>Substance-Specific Policy:</strong> International Units (IU) measure biological potency, NOT universal mass. Select the exact biological substance below (WHO/USP reference standards).
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="sm:col-span-2">
              <label className="block mb-1 text-[var(--text-muted)]">Biological Substance</label>
              <select
                aria-label="Substance for IU conversion"
                value={iuSubstanceId}
                onChange={(e) => setIuSubstanceId(e.target.value)}
                className="pharma-input w-full px-3 py-2 text-sm"
              >
                {SUBSTANCE_IU_STANDARDS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.iuPerMg} IU/mg)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-1 text-[var(--text-muted)]">Direction</label>
              <select
                aria-label="IU Conversion Direction"
                value={iuDirection}
                onChange={(e) => setIuDirection(e.target.value as 'iu-to-mg' | 'mg-to-iu')}
                className="pharma-input w-full px-3 py-2 text-sm"
              >
                <option value="iu-to-mg">IU → mg / µg</option>
                <option value="mg-to-iu">mg → IU</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block mb-1 text-xs text-[var(--text-muted)]">
                Input ({iuDirection === 'iu-to-mg' ? 'IU' : 'mg'})
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={iuAmount}
                onChange={(e) => setIuAmount(e.target.value)}
                className="pharma-input w-full px-3 py-2 text-sm tabular-nums"
              />
            </div>
            {iuOutput && (
              <div className="rounded-xl border border-teal-500/30 bg-[var(--accent-soft)] p-3.5">
                <div className="text-xs text-teal-400 font-semibold">Equivalent Potency / Mass</div>
                <div className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                  {formatNumber(iuOutput.primary, 5)} {iuOutput.unit}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  ({formatNumber(iuOutput.secondary, 3)} {iuOutput.secondaryUnit})
                </div>
              </div>
            )}
          </div>

          <p className="text-xs text-[var(--text-muted)]">
            <strong>Standard Reference:</strong> {selectedIuSub.standardSource} — {selectedIuSub.note}
          </p>
        </div>
      )}
    </div>
  );
}
