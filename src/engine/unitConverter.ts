import { UNIT_MAP } from '../data/units';
import type { UnitFamily } from '../types/pharma';

function convertTemperature(value: number, fromId: string, toId: string): number {
  let celsius: number;
  if (fromId === 'C') celsius = value;
  else if (fromId === 'F') celsius = (value - 32) * (5 / 9);
  else if (fromId === 'K') celsius = value - 273.15;
  else throw new Error(`Unsupported temperature unit: ${fromId}`);

  if (toId === 'C') return celsius;
  if (toId === 'F') return celsius * (9 / 5) + 32;
  if (toId === 'K') return celsius + 273.15;
  throw new Error(`Unsupported temperature unit: ${toId}`);
}

export function convertUnit(value: number, fromUnitId: string, toUnitId: string): number {
  if (!Number.isFinite(value)) {
    throw new Error('Value must be a finite number.');
  }
  if (fromUnitId === toUnitId) return value;

  const from = UNIT_MAP[fromUnitId];
  const to = UNIT_MAP[toUnitId];
  if (!from || !to) {
    throw new Error(`Unknown unit: ${!from ? fromUnitId : toUnitId}`);
  }
  if (from.family !== to.family) {
    throw new Error(`Unit mismatch: cannot convert ${from.symbol} (${from.family}) to ${to.symbol} (${to.family}).`);
  }
  if (from.family === 'temperature') {
    return convertTemperature(value, from.id, to.id);
  }
  const baseValue = value * from.toBaseFactor;
  return baseValue / to.toBaseFactor;
}

export function normalizeToDefaultUnit(
  value: number,
  fromUnitId: string,
  defaultUnitId: string,
  family: UnitFamily,
): number {
  if (family === 'none' || fromUnitId === defaultUnitId) return value;
  return convertUnit(value, fromUnitId, defaultUnitId);
}

export function formatNumber(value: number, decimals = 4, useSigFigs = false): string {
  if (!Number.isFinite(value)) return 'Invalid';
  if (Object.is(value, -0) || Math.abs(value) === 0) return (0).toFixed(useSigFigs ? 0 : Math.min(decimals, 2));

  const abs = Math.abs(value);
  if (abs >= 1e9 || (abs > 0 && abs < 1e-6)) {
    return value.toExponential(Math.max(1, decimals));
  }
  if (useSigFigs) {
    const sig = Math.max(1, Math.min(8, decimals || 4));
    return Number(value.toPrecision(sig)).toString();
  }
  const factor = Math.pow(10, decimals);
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return rounded.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}
