export type CategoryCode =
  | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J'
  | 'K' | 'L' | 'M' | 'N' | 'O' | 'P' | 'Q' | 'R' | 'S' | 'T';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type UnitFamily =
  | 'none'
  | 'mass'
  | 'volume'
  | 'concentration'
  | 'molarity'
  | 'length'
  | 'area'
  | 'time'
  | 'temperature'
  | 'pressure'
  | 'density'
  | 'viscosity'
  | 'surfaceTension'
  | 'flowRate'
  | 'percentage'
  | 'energy'
  | 'force'
  | 'angle';

export interface VariableDef {
  key: string;
  symbol: string;
  label: string;
  description: string;
  unitFamily: UnitFamily;
  defaultUnit: string;
  allowedUnits?: string[];
  exampleValue: number;
  min?: number;
  max?: number;
  exclusiveMin?: number;
  allowZero?: boolean;
  integerOnly?: boolean;
  step?: number;
}

export interface StepItem {
  stepNumber: number;
  title:
    | 'Given values'
    | 'Required calculation'
    | 'Selected formula'
    | 'Substitution'
    | 'Mathematical operations'
    | 'Final result'
    | 'Interpretation';
  content: string;
  latex?: string;
}

export interface SecondaryOutput {
  label: string;
  value: number | string;
  unit?: string;
}

export interface CalculationOutput {
  value: number;
  unit: string;
  secondary?: SecondaryOutput[];
  steps: StepItem[];
  interpretation: string;
  warnings?: string[];
}

export interface CalculationExample {
  scenario: string;
  inputs: Record<string, number>;
  inputUnits?: Record<string, string>;
  expectedValue: number;
  expectedUnit: string;
  tolerance?: number;
}

export interface CalculationDef {
  id: string;
  slug: string;
  name: string;
  category: CategoryCode;
  subcategory: string;
  subject: string;
  semester: string;
  track: string[];
  difficulty: DifficultyLevel;
  shortDescription: string;
  application: string;
  clinicalWarning?: string;
  formulaLatex: string;
  formulaPlain: string;
  variables: VariableDef[];
  outputUnit: string;
  assumptions: string[];
  limitations: string[];
  commonMistakes: string[];
  referenceIds: string[];
  relatedIds: string[];
  keywords: string[];
  synonyms: string[];
  abbreviations: string[];
  verificationStatus: 'Verified Formula' | 'Standard Compendial';
  example: CalculationExample;
  compute: (
    normalizedInputs: Record<string, number>,
    rawInputs: Record<string, number>,
    rawUnits: Record<string, string>,
  ) => CalculationOutput;
}

export interface CategoryMeta {
  code: CategoryCode;
  name: string;
  shortName: string;
  description: string;
  semesters: string;
  quickAccess?: boolean;
  quickSubtitle?: string;
}

export interface ReferenceRecord {
  id: string;
  title: string;
  authorOrOrg: string;
  editionOrVersion: string;
  year: string;
  publisher: string;
  identifier: string;
  officialUrl?: string;
  subject: string;
  relevantChapter: string;
  sourceType: 'Official Standard' | 'Curriculum / Regulatory' | 'Educational Textbook';
  accessInfo: string;
  verificationDate: string;
  verificationStatus: string;
}

export interface FormulaRecord {
  id: string;
  name: string;
  subject: string;
  formulaLatex: string;
  formulaPlain: string;
  symbols: { symbol: string; meaning: string; unit: string }[];
  unitsSummary: string;
  explanation: string;
  conditions: string;
  exampleSummary: string;
  linkedCalcId: string;
  referenceIds: string[];
}

export interface PracticeQuestion {
  id: string;
  subject: string;
  difficulty: DifficultyLevel;
  isGpat: boolean;
  linkedCalcId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  referenceId: string;
}

export type AppPage =
  | 'dashboard'
  | 'calculations'
  | 'calculation-detail'
  | 'subjects'
  | 'formula-library'
  | 'reference-library'
  | 'unit-converter'
  | 'scientific-calculator'
  | 'learning-centre'
  | 'practice-questions'
  | 'history'
  | 'favourites'
  | 'research-tools'
  | 'settings'
  | 'about';
