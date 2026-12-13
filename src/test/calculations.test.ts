import { describe, expect, it } from 'vitest';
import { ALL_CALCULATIONS, CALCULATION_BY_ID } from '../data/calculations';
import { REFERENCE_MAP } from '../data/references';
import { UNIT_MAP, getUnitsForFamily } from '../data/units';
import { evaluateCalculation } from '../engine/evaluator';
import { formatNumber } from '../engine/unitConverter';

describe('PharmaCalc Pro — 230 Calculation Registry Integrity & Exhaustive Verification', () => {
  it('contains all 230 unique calculations with valid references and unit mappings', () => {
    expect(ALL_CALCULATIONS.length).toBe(230);

    const ids = new Set<string>();
    const slugs = new Set<string>();
    for (const calc of ALL_CALCULATIONS) {
      expect(ids.has(calc.id)).toBe(false);
      expect(slugs.has(calc.slug)).toBe(false);
      ids.add(calc.id);
      slugs.add(calc.slug);

      expect(calc.referenceIds.length).toBeGreaterThan(0);
      for (const refId of calc.referenceIds) {
        expect(REFERENCE_MAP[refId], `${calc.id} references unknown ${refId}`).toBeDefined();
      }

      for (const v of calc.variables) {
        if (v.unitFamily !== 'none') {
          expect(UNIT_MAP[v.defaultUnit], `${calc.id}.${v.key} defaultUnit "${v.defaultUnit}" missing in UNIT_MAP`).toBeDefined();
        }
      }
    }
  });

  describe.each(ALL_CALCULATIONS)('$id — $name', (calc) => {
    const defaultUnits = Object.fromEntries(calc.variables.map((v) => [v.key, v.defaultUnit]));

    it('1 & 7 & 8: computes worked example accurately within tolerance and produces 7 steps', () => {
      const res = evaluateCalculation(calc, calc.example.inputs, defaultUnits);
      expect(res.ok, `${calc.id} failed example: ${res.generalError} ${JSON.stringify(res.fieldErrors)}`).toBe(true);
      expect(res.output).toBeDefined();
      const val = res.output!.value;
      expect(Number.isFinite(val)).toBe(true);
      const tol = calc.example.tolerance ?? Math.max(1e-4, Math.abs(calc.example.expectedValue) * 0.005);
      expect(Math.abs(val - calc.example.expectedValue)).toBeLessThanOrEqual(tol);
      expect(res.output!.steps).toHaveLength(7);
      expect(formatNumber(val, 4)).not.toBe('Invalid');
    });

    it('2 & 3: handles decimal and boundary-perturbed valid inputs cleanly', () => {
      const decimalInputs: Record<string, number> = {};
      for (const v of calc.variables) {
        const base = calc.example.inputs[v.key] ?? v.exampleValue;
        decimalInputs[v.key] = v.integerOnly ? base : Number((base * 1.0001).toFixed(6));
      }
      const res = evaluateCalculation(calc, decimalInputs, defaultUnits);
      // Either succeeds with finite output or returns structured validation error (never throws uncaught)
      expect(typeof res.ok).toBe('boolean');
      if (res.ok) {
        expect(Number.isFinite(res.output!.value)).toBe(true);
      }
    });

    it('4 & 5 & 9: guards against missing/empty, invalid text, and out-of-bounds/zero inputs', () => {
      const emptyRes = evaluateCalculation(calc, {}, defaultUnits);
      expect(emptyRes.ok).toBe(false);
      expect(Object.keys(emptyRes.fieldErrors).length).toBeGreaterThan(0);

      const badTextInputs = Object.fromEntries(calc.variables.map((v) => [v.key, 'not-a-number']));
      const badRes = evaluateCalculation(calc, badTextInputs, defaultUnits);
      expect(badRes.ok).toBe(false);

      // Zero test for exclusiveMin > 0 variables
      const positiveVar = calc.variables.find((v) => (v.exclusiveMin ?? -1) >= 0 || v.allowZero === false);
      if (positiveVar) {
        const zeroInputs = { ...calc.example.inputs, [positiveVar.key]: 0 };
        const zeroRes = evaluateCalculation(calc, zeroInputs, defaultUnits);
        expect(zeroRes.ok).toBe(false);
      }
    });

    it('6: normalizes alternative units identically for unit-bearing variables', () => {
      const unitVar = calc.variables.find((v) => v.unitFamily !== 'none' && getUnitsForFamily(v.unitFamily).length > 1);
      if (!unitVar) return;
      const altUnit = getUnitsForFamily(unitVar.unitFamily).find((u) => u.id !== unitVar.defaultUnit && !u.isAffine);
      if (!altUnit) return;

      const baseVal = calc.example.inputs[unitVar.key];
      const defSpec = UNIT_MAP[unitVar.defaultUnit];
      const convertedVal = (baseVal * defSpec.toBaseFactor) / altUnit.toBaseFactor;
      const altInputs = { ...calc.example.inputs, [unitVar.key]: convertedVal };
      const altUnits = { ...defaultUnits, [unitVar.key]: altUnit.id };

      const baseRes = evaluateCalculation(calc, calc.example.inputs, defaultUnits);
      const altRes = evaluateCalculation(calc, altInputs, altUnits);
      expect(altRes.ok).toBe(true);
      expect(altRes.output!.value).toBeCloseTo(baseRes.output!.value, 4);
    });
  });

  it('spot-checks lookup map by ID', () => {
    expect(CALCULATION_BY_ID['CALC-F02']?.name).toContain('Half-Life');
    expect(CALCULATION_BY_ID['CALC-K12']?.name).toContain('Similarity Factor');
  });
});
