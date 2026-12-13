import { z } from 'zod';
import type { CalculationDef, CalculationOutput } from '../types/pharma';
import { normalizeToDefaultUnit } from './unitConverter';

export interface EvaluationResult {
  ok: boolean;
  output?: CalculationOutput;
  fieldErrors: Record<string, string>;
  generalError?: string;
}

export function evaluateCalculation(
  calc: CalculationDef,
  rawInputs: Record<string, string | number>,
  rawUnits: Record<string, string>,
): EvaluationResult {
  const fieldErrors: Record<string, string> = {};
  const parsedRaw: Record<string, number> = {};
  const normalized: Record<string, number> = {};

  for (const v of calc.variables) {
    const rawVal = rawInputs[v.key];
    if (rawVal === '' || rawVal === undefined || rawVal === null) {
      fieldErrors[v.key] = `${v.label} is required.`;
      continue;
    }

    const numSchema = z.coerce.number().finite(`${v.label} must be a valid finite number.`);
    const parsed = numSchema.safeParse(rawVal);
    if (!parsed.success) {
      fieldErrors[v.key] = parsed.error.issues[0]?.message ?? `Invalid ${v.label}.`;
      continue;
    }

    const num = parsed.data;
    if (v.integerOnly && !Number.isInteger(num)) {
      fieldErrors[v.key] = `${v.label} must be a whole integer.`;
      continue;
    }

    parsedRaw[v.key] = num;
    const chosenUnit = rawUnits[v.key] || v.defaultUnit;
    let normVal: number;
    try {
      normVal = normalizeToDefaultUnit(num, chosenUnit, v.defaultUnit, v.unitFamily);
    } catch (err) {
      fieldErrors[v.key] = err instanceof Error ? err.message : 'Unit conversion error.';
      continue;
    }

    if (v.exclusiveMin !== undefined && normVal <= v.exclusiveMin) {
      fieldErrors[v.key] = `${v.label} must be greater than ${v.exclusiveMin} ${v.defaultUnit}.`.trim();
      continue;
    }
    if (v.min !== undefined && normVal < v.min) {
      fieldErrors[v.key] = `${v.label} cannot be less than ${v.min} ${v.defaultUnit}.`.trim();
      continue;
    }
    if (v.max !== undefined && normVal > v.max) {
      fieldErrors[v.key] = `${v.label} cannot exceed ${v.max} ${v.defaultUnit}.`.trim();
      continue;
    }
    if (v.allowZero === false && normVal === 0) {
      fieldErrors[v.key] = `${v.label} cannot be zero.`;
      continue;
    }
    normalized[v.key] = normVal;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  try {
    const output = calc.compute(normalized, parsedRaw, rawUnits);
    if (!Number.isFinite(output.value)) {
      return {
        ok: false,
        fieldErrors: {},
        generalError: 'Calculation produced a non-finite result. Please verify your inputs.',
      };
    }
    return { ok: true, output, fieldErrors: {} };
  } catch (err) {
    return {
      ok: false,
      fieldErrors: {},
      generalError: err instanceof Error ? err.message : 'Unable to compute with the provided inputs.',
    };
  }
}
