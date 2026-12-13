import { buildSevenSteps, fmt } from '../../engine/stepBuilder';
import type { CalculationDef, CalculationOutput, SecondaryOutput, VariableDef } from '../../types/pharma';

export interface SimpleCalcSpec {
  id: string;
  name: string;
  category: CalculationDef['category'];
  subcategory: string;
  subject: string;
  semester: string;
  track?: string[];
  difficulty: CalculationDef['difficulty'];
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
  synonyms?: string[];
  abbreviations?: string[];
  example: CalculationDef['example'];
  computeResult: (
    vals: Record<string, number>,
    raw: Record<string, number>,
    units: Record<string, string>,
  ) => {
    value: number;
    unit?: string;
    secondary?: SecondaryOutput[];
    substitution: string;
    operations: string;
    interpretation: string;
    warnings?: string[];
  };
}

export function slugify(id: string, name: string): string {
  return `${id.toLowerCase()}-${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;
}

export function defineCalculation(spec: SimpleCalcSpec): CalculationDef {
  return {
    id: spec.id,
    slug: slugify(spec.id, spec.name),
    name: spec.name,
    category: spec.category,
    subcategory: spec.subcategory,
    subject: spec.subject,
    semester: spec.semester,
    track: spec.track ?? ['Essential'],
    difficulty: spec.difficulty,
    shortDescription: spec.shortDescription,
    application: spec.application,
    clinicalWarning: spec.clinicalWarning,
    formulaLatex: spec.formulaLatex,
    formulaPlain: spec.formulaPlain,
    variables: spec.variables,
    outputUnit: spec.outputUnit,
    assumptions: spec.assumptions,
    limitations: spec.limitations,
    commonMistakes: spec.commonMistakes,
    referenceIds: spec.referenceIds,
    relatedIds: spec.relatedIds,
    keywords: spec.keywords,
    synonyms: spec.synonyms ?? [],
    abbreviations: spec.abbreviations ?? [],
    verificationStatus: spec.referenceIds.some((r) => r.startsWith('REF-IP') || r.startsWith('REF-USP') || r.startsWith('REF-ICH') || r.startsWith('REF-WHO'))
      ? 'Standard Compendial'
      : 'Verified Formula',
    example: spec.example,
    compute: (normalizedInputs, rawInputs, rawUnits): CalculationOutput => {
      const res = spec.computeResult(normalizedInputs, rawInputs, rawUnits);
      const outUnit = res.unit ?? spec.outputUnit;
      const givenSummary = spec.variables
        .map((v) => {
          const u = rawUnits[v.key] || v.defaultUnit;
          const rVal = rawInputs[v.key];
          const nVal = normalizedInputs[v.key];
          if (u && u !== v.defaultUnit && v.unitFamily !== 'none') {
            return `${v.symbol} (${v.label}) = ${fmt(rVal)} ${u} (= ${fmt(nVal)} ${v.defaultUnit})`;
          }
          return `${v.symbol} (${v.label}) = ${fmt(nVal)}${v.defaultUnit ? ` ${v.defaultUnit}` : ''}`;
        })
        .join('; ');

      const steps = buildSevenSteps({
        given: givenSummary,
        required: `Determine ${spec.name} (${outUnit || 'dimensionless'}).`,
        formulaText: spec.formulaPlain,
        formulaLatex: spec.formulaLatex,
        substitution: res.substitution,
        operations: res.operations,
        resultText: `${fmt(res.value, 6)}${outUnit ? ` ${outUnit}` : ''}`,
        interpretation: res.interpretation,
      });

      return {
        value: res.value,
        unit: outUnit,
        secondary: res.secondary,
        steps,
        interpretation: res.interpretation,
        warnings: res.warnings,
      };
    },
  };
}
