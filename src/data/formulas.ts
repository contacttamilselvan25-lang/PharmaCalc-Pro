import { ALL_CALCULATIONS } from './calculations';
import type { FormulaRecord } from '../types/pharma';

export const FORMULA_LIBRARY: FormulaRecord[] = ALL_CALCULATIONS.map((calc, idx) => ({
  id: `FRM-${String(idx + 1).padStart(3, '0')}`,
  name: calc.name,
  subject: calc.subject,
  formulaLatex: calc.formulaLatex,
  formulaPlain: calc.formulaPlain,
  symbols: calc.variables.map((v) => ({
    symbol: v.symbol,
    meaning: v.label,
    unit: v.defaultUnit || 'dimensionless',
  })),
  unitsSummary: `Output: ${calc.outputUnit || 'dimensionless'}`,
  explanation: calc.shortDescription,
  conditions: calc.assumptions.join(' '),
  exampleSummary: `${calc.example.scenario} -> Expected: ${calc.example.expectedValue} ${calc.example.expectedUnit}`,
  linkedCalcId: calc.id,
  referenceIds: calc.referenceIds,
}));

export const FORMULA_SUBJECTS = Array.from(new Set(FORMULA_LIBRARY.map((f) => f.subject))).sort();
