import type { StepItem } from '../types/pharma';

export interface StepBuilderParams {
  given: string;
  required: string;
  formulaText: string;
  formulaLatex?: string;
  substitution: string;
  operations: string;
  resultText: string;
  interpretation: string;
}

export function buildSevenSteps(params: StepBuilderParams): StepItem[] {
  return [
    { stepNumber: 1, title: 'Given values', content: params.given },
    { stepNumber: 2, title: 'Required calculation', content: params.required },
    { stepNumber: 3, title: 'Selected formula', content: params.formulaText, latex: params.formulaLatex },
    { stepNumber: 4, title: 'Substitution', content: params.substitution },
    { stepNumber: 5, title: 'Mathematical operations', content: params.operations },
    { stepNumber: 6, title: 'Final result', content: params.resultText },
    { stepNumber: 7, title: 'Interpretation', content: params.interpretation },
  ];
}

export function fmt(n: number, maxDecimals = 4): string {
  if (!Number.isFinite(n)) return 'NaN';
  if (Math.abs(n) !== 0 && (Math.abs(n) < 1e-5 || Math.abs(n) >= 1e8)) {
    return n.toExponential(4);
  }
  return Number(n.toFixed(maxDecimals)).toString();
}
