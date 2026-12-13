import type { CalculationDef, CategoryCode } from '../../types/pharma';
import { GENERAL_CALCULATIONS } from './general';
import { PHYSICAL_PHARMACEUTICS_CALCULATIONS } from './physicalPharmaceutics';
import { FORMULATION_CALCULATIONS } from './formulation';
import { ANALYSIS_CALCULATIONS } from './analysis';
import { PHARMACOKINETICS_CALCULATIONS } from './pharmacokinetics';
import { PHARMACOLOGY_CALCULATIONS } from './pharmacology';
import { PHARMACOGNOSY_MICROBIOLOGY_CALCULATIONS } from './pharmacognosyMicrobiology';
import { INDUSTRIAL_ENGINEERING_CALCULATIONS } from './industrialEngineering';
import { BIOSTATISTICS_RESEARCH_CALCULATIONS } from './biostatisticsResearch';
import { CLINICAL_PRACTICE_CALCULATIONS } from './clinicalPractice';

export const ALL_CALCULATIONS: CalculationDef[] = [
  ...GENERAL_CALCULATIONS,
  ...PHYSICAL_PHARMACEUTICS_CALCULATIONS,
  ...FORMULATION_CALCULATIONS,
  ...ANALYSIS_CALCULATIONS,
  ...PHARMACOKINETICS_CALCULATIONS,
  ...PHARMACOLOGY_CALCULATIONS,
  ...PHARMACOGNOSY_MICROBIOLOGY_CALCULATIONS,
  ...INDUSTRIAL_ENGINEERING_CALCULATIONS,
  ...BIOSTATISTICS_RESEARCH_CALCULATIONS,
  ...CLINICAL_PRACTICE_CALCULATIONS,
];

export const CALCULATION_BY_ID: Record<string, CalculationDef> = Object.fromEntries(
  ALL_CALCULATIONS.map((c) => [c.id, c]),
);

export function getCalculationsByCategory(code: CategoryCode): CalculationDef[] {
  return ALL_CALCULATIONS.filter((c) => c.category === code);
}

export const FREQUENT_CALCULATION_IDS = [
  'CALC-A02',
  'CALC-A06',
  'CALC-B01',
  'CALC-B04',
  'CALC-C02',
  'CALC-E01',
  'CALC-F02',
  'CALC-F06',
  'CALC-K11',
  'CALC-M01',
  'CALC-O04',
  'CALC-T01',
];
