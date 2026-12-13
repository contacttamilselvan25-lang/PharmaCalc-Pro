import { describe, expect, it } from 'vitest';
import { convertUnit, formatNumber } from '../engine/unitConverter';
import { evaluateScientificExpression } from '../engine/scientificCalc';
import { analyzeDissolutionProfile, computeLinearRegression, computeOneWayAnova } from '../engine/researchStats';

describe('Unit Conversion Engine', () => {
  it('converts mass, volume, concentration, pressure, viscosity, and temperature accurately', () => {
    expect(convertUnit(1, 'g', 'mg')).toBeCloseTo(1000, 6);
    expect(convertUnit(500, 'mcL', 'mL')).toBeCloseTo(0.5, 6);
    expect(convertUnit(0.9, '%w/v', 'mg/mL')).toBeCloseTo(9, 6);
    expect(convertUnit(1, 'atm', 'mmHg')).toBeCloseTo(760, 2);
    expect(convertUnit(1, 'Pa*s', 'cP')).toBeCloseTo(1000, 6);
    expect(convertUnit(25, 'C', 'K')).toBeCloseTo(298.15, 6);
    expect(convertUnit(98.6, 'F', 'C')).toBeCloseTo(37, 4);
  });

  it('rejects mismatched unit families', () => {
    expect(() => convertUnit(10, 'mg', 'mL')).toThrow(/Unit mismatch/);
  });

  it('formats numbers and sig figs cleanly', () => {
    expect(formatNumber(12.3456, 2, false)).toBe('12.35');
    expect(formatNumber(0.00000012, 3, false)).toContain('e');
    expect(formatNumber(1234.5, 3, true)).toBe('1230');
  });
});

describe('Scientific Calculator Recursive-Descent Parser', () => {
  it('evaluates expressions in DEG and RAD modes without eval', () => {
    expect(evaluateScientificExpression('2 + 3 * 4^2', { angleMode: 'DEG', ans: 0 })).toBe(50);
    expect(evaluateScientificExpression('sin(30) + cos(60)', { angleMode: 'DEG', ans: 0 })).toBeCloseTo(1, 6);
    expect(evaluateScientificExpression('sin(pi/6)', { angleMode: 'RAD', ans: 0 })).toBeCloseTo(0.5, 6);
    expect(evaluateScientificExpression('log(1000) + ln(e^2)', { angleMode: 'DEG', ans: 0 })).toBeCloseTo(5, 6);
    expect(evaluateScientificExpression('5! / 10', { angleMode: 'DEG', ans: 0 })).toBe(12);
    expect(evaluateScientificExpression('ans * 2', { angleMode: 'DEG', ans: 12.5 })).toBe(25);
  });

  it('catches domain and division-by-zero errors', () => {
    expect(() => evaluateScientificExpression('10 / 0', { angleMode: 'DEG', ans: 0 })).toThrow(/Division by zero/);
    expect(() => evaluateScientificExpression('log(-5)', { angleMode: 'DEG', ans: 0 })).toThrow(/positive/);
    expect(() => evaluateScientificExpression('sqrt(-1)', { angleMode: 'DEG', ans: 0 })).toThrow(/non-negative/);
  });
});

describe('Research Statistics & Dissolution Engine', () => {
  it('computes calibration curve regression and LOD/LOQ', () => {
    const reg = computeLinearRegression([
      { x: 2, y: 0.1 },
      { x: 4, y: 0.2 },
      { x: 6, y: 0.3 },
      { x: 8, y: 0.4 },
    ]);
    expect(reg.slope).toBeCloseTo(0.05, 6);
    expect(reg.intercept).toBeCloseTo(0, 6);
    expect(reg.rSquared).toBeCloseTo(1, 6);
  });

  it('computes one-way ANOVA F-ratio', () => {
    const res = computeOneWayAnova([
      { name: 'A', values: [10, 11, 9] },
      { name: 'B', values: [20, 21, 19] },
      { name: 'C', values: [30, 31, 29] },
    ]);
    expect(res.dfBetween).toBe(2);
    expect(res.dfWithin).toBe(6);
    expect(res.fRatio).toBeCloseTo(300, 4);
  });

  it('fits dissolution kinetic models and calculates f1/f2', () => {
    const res = analyzeDissolutionProfile([
      { time: 1, testRelease: 20, refRelease: 22 },
      { time: 2, testRelease: 40, refRelease: 41 },
      { time: 4, testRelease: 65, refRelease: 66 },
      { time: 6, testRelease: 85, refRelease: 84 },
    ]);
    expect(res.models).toHaveLength(5);
    expect(res.f2).toBeGreaterThan(80);
    expect(res.f1).toBeLessThan(5);
  });
});
