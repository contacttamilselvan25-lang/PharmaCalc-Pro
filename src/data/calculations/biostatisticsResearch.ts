import { fmt } from '../../engine/stepBuilder';
import type { CalculationDef } from '../../types/pharma';
import { defineCalculation } from './helpers';

export const BIOSTATISTICS_RESEARCH_CALCULATIONS: CalculationDef[] = [
  // Category L: Pharmaceutical Quality Assurance (10)
  defineCalculation({
    id: 'CALC-L01',
    name: 'ICH Q2(R2) Accuracy — Mean % Recovery',
    category: 'L',
    subcategory: 'Analytical Method Validation',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['QC', 'Research'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates % recovery and % bias across spiked validation replicates per ICH Q2(R2).',
    application: 'Validating analytical method accuracy across 80%, 100%, and 120% concentration levels.',
    formulaLatex: '\\%\\text{ Recovery} = \\frac{C_{\\text{found}}}{C_{\\text{spiked}}} \\times 100',
    formulaPlain: '% Recovery = (Measured Conc / True Spiked Conc) × 100',
    variables: [
      { key: 'measured1', symbol: 'X₁', label: 'Replicate 1 found', description: 'Measured recovery 1', unitFamily: 'none', defaultUnit: 'mcg/mL', exampleValue: 99.2, min: 0 },
      { key: 'measured2', symbol: 'X₂', label: 'Replicate 2 found', description: 'Measured recovery 2', unitFamily: 'none', defaultUnit: 'mcg/mL', exampleValue: 100.4, min: 0 },
      { key: 'measured3', symbol: 'X₃', label: 'Replicate 3 found', description: 'Measured recovery 3', unitFamily: 'none', defaultUnit: 'mcg/mL', exampleValue: 99.8, min: 0 },
      { key: 'trueSpiked', symbol: 'C_true', label: 'Theoretical spiked amount', description: 'Known added standard quantity', unitFamily: 'none', defaultUnit: 'mcg/mL', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: '% Recovery',
    assumptions: ['Minimum 3 replicates per concentration level across 3 levels (9 determinations total per ICH Q2(R2)).'],
    limitations: ['Typical finished-product assay acceptance criterion is 98.0%–102.0% mean recovery (matrix-dependent).'],
    commonMistakes: ['Computing recovery relative to nominal label claim instead of actual spiked amount.'],
    referenceIds: ['REF-ICH-Q2'],
    relatedIds: ['CALC-L02', 'CALC-E13'],
    keywords: ['accuracy', 'recovery', 'ICH Q2', 'validation', 'bias'],
    synonyms: ['% recovery'],
    abbreviations: ['ICH Q2'],
    example: { scenario: 'Replicates [99.2, 100.4, 99.8] vs spiked 100.0.', inputs: { measured1: 99.2, measured2: 100.4, measured3: 99.8, trueSpiked: 100 }, expectedValue: 99.8, expectedUnit: '% Recovery' },
    computeResult: (v) => {
      const meanFound = (v.measured1 + v.measured2 + v.measured3) / 3;
      const pctRec = (meanFound / v.trueSpiked) * 100;
      const bias = pctRec - 100;
      return {
        value: pctRec,
        secondary: [
          { label: 'Mean found concentration', value: fmt(meanFound, 3) },
          { label: 'Mean % Bias', value: `${bias >= 0 ? '+' : ''}${fmt(bias, 2)}%` },
        ],
        substitution: `Mean = (${fmt(v.measured1)} + ${fmt(v.measured2)} + ${fmt(v.measured3)}) / 3 = ${fmt(meanFound, 3)}`,
        operations: `% Recovery = (${fmt(meanFound, 3)} / ${fmt(v.trueSpiked)}) × 100 = ${fmt(pctRec, 2)}%`,
        interpretation: `Mean recovery is ${fmt(pctRec, 2)}% (bias ${bias >= 0 ? '+' : ''}${fmt(bias, 2)}%).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L02',
    name: 'ICH Q2(R2) Precision — Repeatability (% RSD)',
    category: 'L',
    subcategory: 'Analytical Method Validation',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['QC', 'Research'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates sample mean, SD, and % Relative Standard Deviation (% RSD) for 6 replicate measurements.',
    application: 'HPLC system suitability and ICH Q2(R2) repeatability (typical assay limit %RSD <= 2.0%).',
    formulaLatex: '\\%RSD = \\frac{s}{\\bar{x}} \\times 100',
    formulaPlain: '%RSD = (Sample SD / Mean) × 100',
    variables: [
      { key: 'x1', symbol: 'x₁', label: 'Replicate 1', description: 'Measurement 1', unitFamily: 'none', defaultUnit: '', exampleValue: 99.5 },
      { key: 'x2', symbol: 'x₂', label: 'Replicate 2', description: 'Measurement 2', unitFamily: 'none', defaultUnit: '', exampleValue: 100.2 },
      { key: 'x3', symbol: 'x₃', label: 'Replicate 3', description: 'Measurement 3', unitFamily: 'none', defaultUnit: '', exampleValue: 99.8 },
      { key: 'x4', symbol: 'x₄', label: 'Replicate 4', description: 'Measurement 4', unitFamily: 'none', defaultUnit: '', exampleValue: 100.6 },
      { key: 'x5', symbol: 'x₅', label: 'Replicate 5', description: 'Measurement 5', unitFamily: 'none', defaultUnit: '', exampleValue: 99.9 },
      { key: 'x6', symbol: 'x₆', label: 'Replicate 6', description: 'Measurement 6', unitFamily: 'none', defaultUnit: '', exampleValue: 100.0 },
    ],
    outputUnit: '% RSD',
    assumptions: ['Sample standard deviation (n - 1 denominator) for 6 independent replicates.'],
    limitations: ['Mean must be positive/non-zero.'],
    commonMistakes: ['Using population SD (n) instead of sample SD (n - 1).'],
    referenceIds: ['REF-ICH-Q2'],
    relatedIds: ['CALC-L01', 'CALC-M01'],
    keywords: ['RSD', 'precision', 'repeatability', 'ICH Q2', 'CV'],
    synonyms: ['coefficient of variation', 'relative standard deviation'],
    abbreviations: ['%RSD', 'CV'],
    example: { scenario: '6 replicates [99.5, 100.2, 99.8, 100.6, 99.9, 100.0].', inputs: { x1: 99.5, x2: 100.2, x3: 99.8, x4: 100.6, x5: 99.9, x6: 100 }, expectedValue: 0.3742, expectedUnit: '% RSD', tolerance: 0.01 },
    computeResult: (v) => {
      const xs = [v.x1, v.x2, v.x3, v.x4, v.x5, v.x6];
      const mean = xs.reduce((a, b) => a + b, 0) / 6;
      if (mean === 0) throw new Error('Mean is zero; %RSD undefined.');
      const sd = Math.sqrt(xs.reduce((s, x) => s + (x - mean) ** 2, 0) / 5);
      const rsd = (sd / Math.abs(mean)) * 100;
      return {
        value: rsd,
        secondary: [
          { label: 'Mean', value: fmt(mean, 4) },
          { label: 'Sample SD (s)', value: fmt(sd, 4) },
        ],
        substitution: `Mean = ${fmt(mean, 4)}; s = √(Σ(xi-x̄)²/5) = ${fmt(sd, 4)}`,
        operations: `%RSD = (${fmt(sd, 4)} / ${fmt(Math.abs(mean), 4)}) × 100 = ${fmt(rsd, 3)}%`,
        interpretation: `Precision %RSD = ${fmt(rsd, 3)}% (${rsd <= 2.0 ? 'meets typical <= 2.0% repeatability limit' : 'exceeds 2.0%'}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L03',
    name: 'Process Capability Indices (Cp & Cpk)',
    category: 'L',
    subcategory: 'Statistical Process Control',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['Industrial', 'QC'],
    difficulty: 'Intermediate',
    shortDescription: 'Evaluates manufacturing process capability (Cp, Cpk) relative to Upper and Lower Specification Limits (USL, LSL).',
    application: 'Continued Process Verification (CPV) and Annual Product Quality Review (APQR).',
    formulaLatex: 'C_p = \\frac{USL - LSL}{6\\sigma}, \\quad C_{pk} = \\min\\left(\\frac{USL - \\bar{X}}{3\\sigma}, \\frac{\\bar{X} - LSL}{3\\sigma}\\right)',
    formulaPlain: 'Cp = (USL - LSL) / (6·sigma); Cpk = min((USL - Mean)/(3·sigma), (Mean - LSL)/(3·sigma))',
    variables: [
      { key: 'usl', symbol: 'USL', label: 'Upper Specification Limit', description: 'Upper allowed spec (e.g. 105% or 525 mg)', unitFamily: 'none', defaultUnit: '', exampleValue: 105 },
      { key: 'lsl', symbol: 'LSL', label: 'Lower Specification Limit', description: 'Lower allowed spec (e.g. 95% or 475 mg)', unitFamily: 'none', defaultUnit: '', exampleValue: 95 },
      { key: 'mean', symbol: 'X̄', label: 'Process mean', description: 'Observed batch/process mean', unitFamily: 'none', defaultUnit: '', exampleValue: 100.5 },
      { key: 'sigma', symbol: 'σ', label: 'Process standard deviation', description: 'Observed process SD', unitFamily: 'none', defaultUnit: '', exampleValue: 1.2, exclusiveMin: 0 },
    ],
    outputUnit: 'Cpk',
    assumptions: ['Process output is approximately normally distributed and in statistical control.'],
    limitations: ['Cpk >= 1.33 is the standard pharma target for capable centered processes.'],
    commonMistakes: ['Reporting only Cp without Cpk (Cp ignores off-center process drift).'],
    referenceIds: ['REF-BOLTON', 'REF-WHO-GMP'],
    relatedIds: ['CALC-L02', 'CALC-M01'],
    keywords: ['process capability', 'Cp', 'Cpk', 'SPC', 'APQR'],
    synonyms: ['six sigma capability'],
    abbreviations: ['Cp', 'Cpk'],
    example: { scenario: 'LSL=95, USL=105, Mean=100.5, SD=1.2.', inputs: { usl: 105, lsl: 95, mean: 100.5, sigma: 1.2 }, expectedValue: 1.25, expectedUnit: 'Cpk' },
    computeResult: (v) => {
      if (v.usl <= v.lsl) throw new Error('USL must exceed LSL.');
      const cp = (v.usl - v.lsl) / (6 * v.sigma);
      const cpu = (v.usl - v.mean) / (3 * v.sigma);
      const cpl = (v.mean - v.lsl) / (3 * v.sigma);
      const cpk = Math.min(cpu, cpl);
      return {
        value: cpk,
        secondary: [
          { label: 'Potential capability (Cp)', value: fmt(cp, 3) },
          { label: 'Capability rating', value: cpk >= 1.33 ? 'Capable (Cpk >= 1.33)' : cpk >= 1.0 ? 'Marginal (1.0–1.33)' : 'Incapable (< 1.0)' },
        ],
        substitution: `Cp = (${fmt(v.usl)}-${fmt(v.lsl)})/(6×${fmt(v.sigma)}) = ${fmt(cp, 3)}; Cpk = min(${fmt(cpu, 3)}, ${fmt(cpl, 3)})`,
        operations: `Cpk = ${fmt(cpk, 3)}`,
        interpretation: `Process capability Cpk = ${fmt(cpk, 3)} (Cp = ${fmt(cp, 3)}; target >= 1.33 for robust GMP capability).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L04',
    name: 'Acceptance Quality Limit (AQL) Defect Rate (%)',
    category: 'L',
    subcategory: 'Attribute Inspection',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['QC'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates observed % defective units in an inspected attribute sample and compares against AQL threshold.',
    application: 'Visual inspection of vials, blisters, labels, and incoming packaging materials (ISO 2859-1).',
    formulaLatex: '\\%\\text{ Defective} = \\frac{N_{\\text{defects}}}{N_{\\text{inspected}}} \\times 100',
    formulaPlain: '% Defective = (Defects Found / Units Inspected) × 100',
    variables: [
      { key: 'defects', symbol: 'd', label: 'Defective units found', description: 'Number of non-conforming units', unitFamily: 'none', defaultUnit: 'units', exampleValue: 2, min: 0, integerOnly: true },
      { key: 'inspected', symbol: 'n', label: 'Total units inspected', description: 'Sample size inspected', unitFamily: 'none', defaultUnit: 'units', exampleValue: 200, min: 1, integerOnly: true },
      { key: 'acceptNum', symbol: 'Ac', label: 'AQL Acceptance Number (Ac)', description: 'Maximum allowed defects to accept lot', unitFamily: 'none', defaultUnit: 'units', exampleValue: 3, min: 0, integerOnly: true },
    ],
    outputUnit: '% Defective',
    assumptions: ['Random representative sample drawn per ANSI/ASQ Z1.4 / ISO 2859-1 table.'],
    limitations: ['Zero-acceptance applies to critical defects (e.g., cracked vials, wrong label).'],
    commonMistakes: ['Permitting any critical defect under minor/major AQL tolerances.'],
    referenceIds: ['REF-WHO-GMP', 'REF-LACHMAN'],
    relatedIds: ['CALC-L10'],
    keywords: ['AQL', 'defect rate', 'visual inspection', 'sampling'],
    synonyms: ['attribute sampling'],
    abbreviations: ['AQL'],
    example: { scenario: '2 defects in 200 units (Ac = 3).', inputs: { defects: 2, inspected: 200, acceptNum: 3 }, expectedValue: 1, expectedUnit: '% Defective' },
    computeResult: (v) => {
      if (v.defects > v.inspected) throw new Error('Defective units cannot exceed total inspected.');
      const pct = (v.defects / v.inspected) * 100;
      const decision = v.defects <= v.acceptNum ? `ACCEPT LOT (${v.defects} <= Ac ${v.acceptNum})` : `REJECT / HOLD LOT (${v.defects} > Ac ${v.acceptNum})`;
      return {
        value: pct,
        secondary: [{ label: 'Lot Disposition', value: decision }],
        substitution: `% Defective = (${v.defects} / ${v.inspected}) × 100`,
        operations: `% Defective = ${fmt(pct, 2)}% -> ${decision}`,
        interpretation: `Observed defect rate is ${fmt(pct, 2)}% -> ${decision}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L05',
    name: 'Cleaning Validation — Maximum Allowable Carryover (MACO)',
    category: 'L',
    subcategory: 'Cleaning Validation',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['Industrial', 'QC'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates health-based / dose-based Maximum Allowable Carryover (MACO) and swab limit per shared equipment surface.',
    application: 'GMP multi-product equipment cleaning validation (using 1/1000th therapeutic dose safety factor).',
    formulaLatex: 'MACO = \\frac{TDD_{\\text{prev}} \\times MBS_{\\text{next}}}{SF \\times LDD_{\\text{next}}}',
    formulaPlain: 'MACO (mg) = (TDD_previous (mg) × Min_Batch_Size_next (mg)) / (Safety_Factor × Max_Daily_Dose_next (mg))',
    variables: [
      { key: 'tddPrevMg', symbol: 'TDD_prev', label: 'Lowest daily therapeutic dose of Product A', description: 'Previous product min daily dose (or PDE-based)', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 10, exclusiveMin: 0 },
      { key: 'mbsNextKg', symbol: 'MBS_next', label: 'Minimum batch size of next Product B', description: 'Smallest next batch size in kg', unitFamily: 'mass', defaultUnit: 'kg', exampleValue: 100, exclusiveMin: 0 },
      { key: 'lddNextMg', symbol: 'LDD_next', label: 'Max daily dose of next Product B', description: 'Largest daily mass of Product B (mg/day)', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 2000, exclusiveMin: 0 },
      { key: 'safetyFactor', symbol: 'SF', label: 'Safety factor (typically 1000)', description: '1000 for oral, 10000 for parenterals', unitFamily: 'none', defaultUnit: '', exampleValue: 1000, exclusiveMin: 0 },
      { key: 'sharedAreaCm2', symbol: 'A_eq', label: 'Total shared equipment surface area', description: 'Product-contact area in cm²', unitFamily: 'area', defaultUnit: 'cm2', exampleValue: 50000, exclusiveMin: 0 },
    ],
    outputUnit: 'mg (Total MACO)',
    assumptions: ['Uniform residue distribution across shared product-contact equipment surface.'],
    limitations: ['Also compare against 10 ppm general criterion and PDE/HBEL toxicological limit; adopt the most stringent (lowest) MACO.'],
    commonMistakes: ['Mixing kg and mg in MBS_next vs LDD_next (1 kg = 10^6 mg).'],
    referenceIds: ['REF-WHO-GMP'],
    relatedIds: ['CALC-L06'],
    keywords: ['MACO', 'cleaning validation', 'carryover', 'swab limit', 'GMP'],
    synonyms: ['maximum allowable carryover'],
    abbreviations: ['MACO'],
    example: { scenario: 'TDD_A=10 mg, MBS_B=100 kg, LDD_B=2000 mg, SF=1000, Area=50,000 cm².', inputs: { tddPrevMg: 10, mbsNextKg: 100, lddNextMg: 2000, safetyFactor: 1000, sharedAreaCm2: 50000 }, expectedValue: 500, expectedUnit: 'mg (Total MACO)' },
    computeResult: (v) => {
      const mbsMg = v.mbsNextKg * 1_000_000;
      const macoMg = (v.tddPrevMg * mbsMg) / (v.safetyFactor * v.lddNextMg);
      const maco10ppm = (10 / 1_000_000) * mbsMg;
      const limitPer100cm2 = (macoMg / v.sharedAreaCm2) * 100;
      return {
        value: macoMg,
        secondary: [
          { label: '10 ppm criterion MACO', value: fmt(maco10ppm, 1), unit: 'mg' },
          { label: 'Surface swab limit (per 100 cm²)', value: fmt(limitPer100cm2, 3), unit: 'mg / 100 cm²' },
        ],
        substitution: `MBS = ${fmt(v.mbsNextKg)} kg = ${mbsMg.toExponential(2)} mg; MACO = (${fmt(v.tddPrevMg)} × ${mbsMg.toExponential(2)}) / (${fmt(v.safetyFactor)} × ${fmt(v.lddNextMg)})`,
        operations: `MACO = ${fmt(macoMg, 2)} mg; Swab limit = ${fmt(limitPer100cm2, 3)} mg / 100 cm²`,
        interpretation: `Dose-based MACO = ${fmt(macoMg, 1)} mg (vs 10 ppm limit = ${fmt(maco10ppm, 1)} mg). Swab acceptance <= ${fmt(limitPer100cm2, 3)} mg/100 cm² (or lower if 10 ppm governs).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L06',
    name: 'Cleaning Validation — Swab Recovery Factor & Adjusted Result',
    category: 'L',
    subcategory: 'Cleaning Validation',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['Industrial', 'QC'],
    difficulty: 'Intermediate',
    shortDescription: 'Corrects measured swab extract residue for validated swab % recovery factor.',
    application: 'Reporting true equipment surface residue during GMP cleaning verification.',
    formulaLatex: 'R_{\\text{corrected}} = \\frac{R_{\\text{measured}}}{\\%\\text{ Swab Recovery} / 100}',
    formulaPlain: 'Corrected Residue = Measured Residue / (Swab Recovery % / 100)',
    variables: [
      { key: 'measuredMcg', symbol: 'R_m', label: 'Measured residue in swab extract', description: 'Total µg found in swab extract', unitFamily: 'mass', defaultUnit: 'mcg', exampleValue: 85, min: 0 },
      { key: 'recoveryPct', symbol: '%_Rec', label: 'Validated swab recovery (%)', description: 'Spiked coupon recovery % (typically >= 70%)', unitFamily: 'none', defaultUnit: '%', exampleValue: 85, exclusiveMin: 0, max: 110 },
    ],
    outputUnit: 'µg (corrected)',
    assumptions: ['Coupon recovery validated on matching surface material (e.g., SS316L, glass, PTFE).'],
    limitations: ['If % recovery < 50%, swab method or solvent should be redeveloped.'],
    commonMistakes: ['Multiplying by recovery fraction instead of dividing (corrected value must be >= measured).'],
    referenceIds: ['REF-WHO-GMP'],
    relatedIds: ['CALC-L05'],
    keywords: ['swab recovery', 'cleaning validation', 'coupon recovery'],
    synonyms: ['recovery correction'],
    abbreviations: [],
    example: { scenario: '85 µg measured with 85% validated swab recovery.', inputs: { measuredMcg: 85, recoveryPct: 85 }, expectedValue: 100, expectedUnit: 'µg (corrected)' },
    computeResult: (v) => {
      const corr = v.measuredMcg / (v.recoveryPct / 100);
      return {
        value: corr,
        substitution: `R_corr = ${fmt(v.measuredMcg)} / (${fmt(v.recoveryPct)} / 100)`,
        operations: `R_corr = ${fmt(corr, 2)} µg`,
        interpretation: `Recovery-corrected surface residue is ${fmt(corr, 2)} µg per swabbed area.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L07',
    name: 'ICH Q1A(R2) Stability — Tentative Shelf-Life (t90)',
    category: 'L',
    subcategory: 'Stability Studies',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['QC', 'Regulatory'],
    difficulty: 'Intermediate',
    shortDescription: 'Estimates shelf-life months to lower specification limit (90% potency) from linear regression slope of assay vs months.',
    application: 'ICH Q1E / Q1A(R2) stability data evaluation.',
    formulaLatex: 't_{90} = \\frac{C_{\\text{initial}} - C_{\\text{LSL}}}{|b_{\\text{slope}}|}',
    formulaPlain: 'Shelf-Life (months) = (Initial Assay - Lower Spec Limit) / |Monthly Degradation Slope|',
    variables: [
      { key: 'cInit', symbol: 'C₀', label: 'Initial / intercept assay (%)', description: 'Zero-time potency (e.g. 100.0%)', unitFamily: 'none', defaultUnit: '%', exampleValue: 100, exclusiveMin: 0 },
      { key: 'cLsl', symbol: 'LSL', label: 'Lower specification limit (%)', description: 'Minimum acceptable potency (typically 90.0% or 95.0%)', unitFamily: 'none', defaultUnit: '%', exampleValue: 90, exclusiveMin: 0 },
      { key: 'slopePerMonth', symbol: '|b|', label: 'Degradation slope magnitude (%/month)', description: 'Absolute % potency loss per month', unitFamily: 'none', defaultUnit: '%/mo', exampleValue: 0.25, exclusiveMin: 0 },
    ],
    outputUnit: 'months',
    assumptions: ['Linear degradation trend over storage period.'],
    limitations: ['ICH Q1E uses the 95% one-sided lower confidence bound crossing LSL for formal regulatory shelf-life claims.'],
    commonMistakes: ['Ignoring confidence interval narrowing when extrapolating beyond observed stability duration.'],
    referenceIds: ['REF-ICH-Q1A', 'REF-MARTIN'],
    relatedIds: ['CALC-B19', 'CALC-B20', 'CALC-B22'],
    keywords: ['ICH Q1A', 'shelf life', 'stability', 'expiry', 't90'],
    synonyms: ['expiration dating'],
    abbreviations: ['LSL', 't90'],
    example: { scenario: '100% initial, LSL 90%, slope 0.25%/month.', inputs: { cInit: 100, cLsl: 90, slopePerMonth: 0.25 }, expectedValue: 40, expectedUnit: 'months' },
    computeResult: (v) => {
      if (v.cInit <= v.cLsl) throw new Error('Initial potency must exceed Lower Specification Limit.');
      const months = (v.cInit - v.cLsl) / v.slopePerMonth;
      return {
        value: months,
        secondary: [{ label: 'Tentative shelf-life (years)', value: fmt(months / 12, 2), unit: 'years' }],
        substitution: `t90 = (${fmt(v.cInit)} - ${fmt(v.cLsl)}) / ${fmt(v.slopePerMonth)}`,
        operations: `t90 = ${fmt(months, 1)} months (${fmt(months / 12, 2)} years)`,
        interpretation: `Point-estimate shelf-life is ${fmt(months, 1)} months (${fmt(months / 12, 2)} years); apply ICH Q1E 95% CI for regulatory submission.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L08',
    name: 'Out-of-Specification (OOS) Grubbs Outlier Test (G-Statistic)',
    category: 'L',
    subcategory: 'OOS Investigation',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['QC', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates Grubbs test statistic G = |x_suspect - mean| / SD to check if an anomalous lab reading is a statistical outlier.',
    application: 'Supporting Phase II OOS/OOT statistical evaluation (never used alone to invalidate lab results without assignable cause).',
    formulaLatex: 'G = \\frac{|x_{\\text{suspect}} - \\bar{x}|}{s}',
    formulaPlain: 'G = |Suspect Value - Group Mean| / Group Sample SD',
    variables: [
      { key: 'xSuspect', symbol: 'x_sus', label: 'Suspect reading', description: 'Suspected anomalous observation', unitFamily: 'none', defaultUnit: '', exampleValue: 91.0 },
      { key: 'meanAll', symbol: 'x̄', label: 'Mean of all observations (incl. suspect)', description: 'Overall sample mean', unitFamily: 'none', defaultUnit: '', exampleValue: 98.5 },
      { key: 'sdAll', symbol: 's', label: 'SD of all observations (incl. suspect)', description: 'Sample SD including suspect value', unitFamily: 'none', defaultUnit: '', exampleValue: 3.1, exclusiveMin: 0 },
    ],
    outputUnit: 'G-statistic',
    assumptions: ['Approximately normal underlying data; FDA OOS Guidance forbids dropping valid QC data solely via outlier tests unless assignable lab error is found.'],
    limitations: ['Compare G against Grubbs critical G_crit(α=0.05): n=4 -> 1.481, n=5 -> 1.715, n=6 -> 1.887, n=10 -> 2.290.'],
    commonMistakes: ['Computing mean and SD excluding the suspect value when applying Grubbs formula (Grubbs uses ALL observations).'],
    referenceIds: ['REF-BOLTON', 'REF-USP'],
    relatedIds: ['CALC-N05', 'CALC-M01'],
    keywords: ['Grubbs test', 'OOS', 'outlier', 'Z-score'],
    synonyms: ['ESD outlier test'],
    abbreviations: ['OOS', 'G'],
    example: { scenario: 'Suspect=91.0, Mean=98.5, SD=3.1.', inputs: { xSuspect: 91, meanAll: 98.5, sdAll: 3.1 }, expectedValue: 2.4194, expectedUnit: 'G-statistic', tolerance: 0.01 },
    computeResult: (v) => {
      const g = Math.abs(v.xSuspect - v.meanAll) / v.sdAll;
      return {
        value: g,
        substitution: `G = |${fmt(v.xSuspect)} - ${fmt(v.meanAll)}| / ${fmt(v.sdAll)}`,
        operations: `G = ${fmt(g, 3)}`,
        interpretation: `Grubbs G = ${fmt(g, 3)} (for n=6, G_crit(0.05)=1.887; for n=10, G_crit(0.05)=2.290). Statistical outlier tests only support investigation, not root-cause deletion.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L09',
    name: 'Water System — TOC & Conductivity Spec Margin',
    category: 'L',
    subcategory: 'Utilities QC',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['QC'],
    difficulty: 'Beginner',
    shortDescription: 'Evaluates Purified Water / WFI Total Organic Carbon (<= 500 ppb) and USP <645> Stage 1 conductivity margin.',
    application: 'Daily QC monitoring of Purified Water (PW) and Water for Injection (WFI) loops.',
    formulaLatex: '\\%\\text{ of Limit} = \\frac{\\text{Measured Value}}{\\text{Compendial Limit}} \\times 100',
    formulaPlain: '% of Limit = (Measured / Limit) × 100; Margin = Limit - Measured',
    variables: [
      { key: 'tocPpb', symbol: 'TOC', label: 'Measured TOC (ppb)', description: 'Total Organic Carbon (limit 500 ppb)', unitFamily: 'none', defaultUnit: 'ppb', exampleValue: 120, min: 0 },
      { key: 'condUsCm', symbol: 'κ', label: 'Measured conductivity (µS/cm)', description: '25°C Stage 1 limit = 1.3 µS/cm', unitFamily: 'none', defaultUnit: 'µS/cm', exampleValue: 0.65, min: 0 },
    ],
    outputUnit: '% of TOC limit',
    assumptions: ['USP <643> TOC limit <= 500 ppb; USP <645> Stage 1 conductivity limit at 25°C <= 1.3 µS/cm.'],
    limitations: ['Temperature-uncompensated conductivity limits vary with water temperature (check USP <645> table if T ≠ 25°C).'],
    commonMistakes: ['Comparing temperature-compensated conductivity to USP <645> Stage 1 table (USP requires uncompensated reading).'],
    referenceIds: ['REF-USP', 'REF-IP'],
    relatedIds: ['CALC-A05'],
    keywords: ['WFI', 'purified water', 'TOC', 'conductivity', 'USP 645'],
    synonyms: ['water for injection QC'],
    abbreviations: ['TOC', 'WFI'],
    example: { scenario: 'TOC = 120 ppb, Conductivity = 0.65 µS/cm.', inputs: { tocPpb: 120, condUsCm: 0.65 }, expectedValue: 24, expectedUnit: '% of TOC limit' },
    computeResult: (v) => {
      const tocPct = (v.tocPpb / 500) * 100;
      const condPct = (v.condUsCm / 1.3) * 100;
      const pass = v.tocPpb <= 500 && v.condUsCm <= 1.3;
      return {
        value: tocPct,
        secondary: [
          { label: 'Conductivity % of 1.3 µS/cm limit', value: fmt(condPct, 1), unit: '%' },
          { label: '25°C Compendial status', value: pass ? 'PASS' : 'EXCEEDS LIMIT' },
        ],
        substitution: `TOC % = (${fmt(v.tocPpb)}/500)×100; Cond % = (${fmt(v.condUsCm)}/1.3)×100`,
        operations: `TOC = ${fmt(tocPct, 1)}% of limit; Cond = ${fmt(condPct, 1)}% of limit`,
        interpretation: `TOC is at ${fmt(tocPct, 1)}% of 500 ppb limit; Conductivity is at ${fmt(condPct, 1)}% of 1.3 µS/cm (25°C).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-L10',
    name: 'Sampling Plan Size (√N + 1 Rule for Raw Materials)',
    category: 'L',
    subcategory: 'Incoming QC Sampling',
    subject: 'Quality Assurance',
    semester: 'Sem 6',
    track: ['QC', 'Industrial'],
    difficulty: 'Beginner',
    shortDescription: 'Computes number of incoming raw material containers to sample using the WHO GMP √N + 1 (and p = 0.4√N) rules.',
    application: 'Warehouse receiving sampling of excipients and packaging lots.',
    formulaLatex: 'n = \\lceil \\sqrt{N} \\rceil + 1',
    formulaPlain: 'n (WHO n-plan) = round_up(sqrt(N)) + 1 (if N <= 4, sample all N containers)',
    variables: [
      { key: 'totalContainers', symbol: 'N', label: 'Total containers received (N)', description: 'Number of drums/bags in batch', unitFamily: 'none', defaultUnit: 'containers', exampleValue: 25, min: 1, integerOnly: true },
    ],
    outputUnit: 'containers to sample',
    assumptions: ['WHO Annex 4 n-plan for uniform, reliable-vendor materials (p-plan = 0.4√N for identity testing; r-plan = 1.5√N for non-uniform/botanicals).'],
    limitations: ['When N <= 4, sample every container; 100% ID testing may be required by regional GMP (e.g. EU GMP Annex 8).'],
    commonMistakes: ['Applying √N + 1 to botanical crude drugs instead of the stricter r-plan (1.5√N).'],
    referenceIds: ['REF-WHO-GMP'],
    relatedIds: ['CALC-L04'],
    keywords: ['sampling plan', 'sqrt(N)+1', 'raw material sampling', 'WHO GMP'],
    synonyms: ['n-plan', 'p-plan', 'r-plan'],
    abbreviations: [],
    example: { scenario: 'N = 25 drums received.', inputs: { totalContainers: 25 }, expectedValue: 6, expectedUnit: 'containers to sample' },
    computeResult: (v) => {
      const nPlan = v.totalContainers <= 4 ? v.totalContainers : Math.ceil(Math.sqrt(v.totalContainers)) + 1;
      const pPlan = Math.max(1, Math.ceil(0.4 * Math.sqrt(v.totalContainers)));
      const rPlan = Math.min(v.totalContainers, Math.ceil(1.5 * Math.sqrt(v.totalContainers)));
      return {
        value: nPlan,
        secondary: [
          { label: 'WHO p-plan (0.4√N, ID only)', value: pPlan, unit: 'containers' },
          { label: 'WHO r-plan (1.5√N, herbal/non-uniform)', value: rPlan, unit: 'containers' },
        ],
        substitution: `n = ceil(√${v.totalContainers}) + 1`,
        operations: `n-plan = ${nPlan}; p-plan = ${pPlan}; r-plan = ${rPlan}`,
        interpretation: `Sample ${nPlan} of ${v.totalContainers} containers under the standard WHO n-plan (${rPlan} if non-uniform/herbal).`,
      };
    },
  }),

  // Category M: Biostatistics (12)
  defineCalculation({
    id: 'CALC-M01',
    name: 'Mean, Variance, Sample SD & % CV',
    category: 'M',
    subcategory: 'Descriptive Statistics',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Computes arithmetic mean, sample variance (s²), sample standard deviation (s), and % CV for 5 observations.',
    application: 'Summarizing replicate experimental pharmaceutical measurements.',
    formulaLatex: '\\bar{x} = \\frac{\\sum x_i}{n}, \\quad s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n - 1}}, \\quad \\%CV = \\frac{s}{\\bar{x}}\\times 100',
    formulaPlain: 'Mean = Σx / n; s = sqrt(Σ(x - x̄)² / (n - 1)); %CV = (s / x̄) × 100',
    variables: [
      { key: 'x1', symbol: 'x₁', label: 'Observation 1', description: 'Value 1', unitFamily: 'none', defaultUnit: '', exampleValue: 10 },
      { key: 'x2', symbol: 'x₂', label: 'Observation 2', description: 'Value 2', unitFamily: 'none', defaultUnit: '', exampleValue: 12 },
      { key: 'x3', symbol: 'x₃', label: 'Observation 3', description: 'Value 3', unitFamily: 'none', defaultUnit: '', exampleValue: 14 },
      { key: 'x4', symbol: 'x₄', label: 'Observation 4', description: 'Value 4', unitFamily: 'none', defaultUnit: '', exampleValue: 16 },
      { key: 'x5', symbol: 'x₅', label: 'Observation 5', description: 'Value 5', unitFamily: 'none', defaultUnit: '', exampleValue: 18 },
    ],
    outputUnit: 'Sample SD (s)',
    assumptions: ['Sample observations (n - 1 Bessel correction).'],
    limitations: ['Use the Research Tools Biostatistics tab for arbitrary-length datasets.'],
    commonMistakes: ['Dividing by n instead of n - 1 for sample SD.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M02', 'CALC-M03', 'CALC-L02'],
    keywords: ['standard deviation', 'variance', 'mean', 'CV', 'biostatistics'],
    synonyms: ['SD', 'descriptive statistics'],
    abbreviations: ['SD', 'CV'],
    example: { scenario: 'Values [10, 12, 14, 16, 18].', inputs: { x1: 10, x2: 12, x3: 14, x4: 16, x5: 18 }, expectedValue: 3.1623, expectedUnit: 'Sample SD (s)', tolerance: 0.01 },
    computeResult: (v) => {
      const xs = [v.x1, v.x2, v.x3, v.x4, v.x5];
      const sorted = [...xs].sort((a, b) => a - b);
      const mean = xs.reduce((a, b) => a + b, 0) / 5;
      const variance = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / 4;
      const sd = Math.sqrt(variance);
      const cv = mean !== 0 ? (sd / Math.abs(mean)) * 100 : 0;
      return {
        value: sd,
        secondary: [
          { label: 'Arithmetic Mean', value: fmt(mean, 4) },
          { label: 'Median', value: fmt(sorted[2], 4) },
          { label: 'Sample Variance (s²)', value: fmt(variance, 4) },
          { label: 'Coefficient of Variation (%CV)', value: fmt(cv, 2), unit: '%' },
        ],
        substitution: `Mean = ${fmt(mean, 4)}; Σ(x - x̄)² = ${fmt(variance * 4, 4)}; s² = ${fmt(variance, 4)}`,
        operations: `s = √${fmt(variance, 4)} = ${fmt(sd, 4)}`,
        interpretation: `Mean ± SD = ${fmt(mean, 2)} ± ${fmt(sd, 2)} (median = ${fmt(sorted[2], 2)}, %CV = ${fmt(cv, 2)}%).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M02',
    name: 'Standard Error of Mean (SEM = SD / √n)',
    category: 'M',
    subcategory: 'Descriptive Statistics',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates Standard Error of the Mean (SEM) from sample standard deviation and sample size n.',
    application: 'Quantifying precision of sample mean estimates in preclinical and clinical trials.',
    formulaLatex: 'SEM = \\frac{SD}{\\sqrt{n}}',
    formulaPlain: 'SEM = SD / sqrt(n)',
    variables: [
      { key: 'sd', symbol: 'SD', label: 'Sample standard deviation', description: 'Sample SD', unitFamily: 'none', defaultUnit: '', exampleValue: 12, min: 0 },
      { key: 'n', symbol: 'n', label: 'Sample size', description: 'Number of independent observations', unitFamily: 'none', defaultUnit: 'obs', exampleValue: 16, min: 1, integerOnly: true },
    ],
    outputUnit: 'SEM',
    assumptions: ['Independent identically distributed samples.'],
    limitations: ['Do not confuse SD (data spread) with SEM (uncertainty of the mean).'],
    commonMistakes: ['Dividing by n instead of √n.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M01', 'CALC-M03'],
    keywords: ['SEM', 'standard error', 'mean precision'],
    synonyms: ['standard error of the mean'],
    abbreviations: ['SEM'],
    example: { scenario: 'SD = 12, n = 16.', inputs: { sd: 12, n: 16 }, expectedValue: 3, expectedUnit: 'SEM' },
    computeResult: (v) => {
      const sem = v.sd / Math.sqrt(v.n);
      return {
        value: sem,
        substitution: `SEM = ${fmt(v.sd)} / √${v.n}`,
        operations: `SEM = ${fmt(v.sd)} / ${fmt(Math.sqrt(v.n), 4)} = ${fmt(sem, 4)}`,
        interpretation: `Standard Error of the Mean is ${fmt(sem, 3)}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M03',
    name: 'Confidence Interval for Mean (95% CI)',
    category: 'M',
    subcategory: 'Inferential Statistics',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Computes 95% Confidence Interval (Lower & Upper limits) for a population mean using t_crit × SEM.',
    application: 'Reporting clinical trial efficacy and analytical uncertainty bounds.',
    formulaLatex: 'CI_{95\\%} = \\bar{x} \\pm t_{\\alpha/2,\\, n-1} \\frac{s}{\\sqrt{n}}',
    formulaPlain: '95% CI = Mean ± (t_critical × (SD / sqrt(n)))',
    variables: [
      { key: 'mean', symbol: 'x̄', label: 'Sample mean', description: 'Observed mean', unitFamily: 'none', defaultUnit: '', exampleValue: 50 },
      { key: 'sd', symbol: 's', label: 'Sample SD', description: 'Sample standard deviation', unitFamily: 'none', defaultUnit: '', exampleValue: 8, min: 0 },
      { key: 'n', symbol: 'n', label: 'Sample size', description: 'Observations (n >= 2)', unitFamily: 'none', defaultUnit: 'obs', exampleValue: 16, min: 2, integerOnly: true },
      { key: 'tCrit', symbol: 't_crit', label: 'Two-tailed t critical value (e.g. 2.131 for df=15, 1.96 for large n)', description: 't_(0.025, df) from Student t-table', unitFamily: 'none', defaultUnit: '', exampleValue: 2.131, exclusiveMin: 0 },
    ],
    outputUnit: 'Margin of Error (±)',
    assumptions: ['Approximately normal sampling distribution of the mean.'],
    limitations: ['Verify t_crit matches df = n - 1 from a t-distribution table (e.g. df=5->2.571, df=9->2.262, df=15->2.131, df=29->2.045, inf->1.96).'],
    commonMistakes: ['Using z=1.96 for very small samples (n < 15) instead of Student t-critical value.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M02', 'CALC-M04'],
    keywords: ['confidence interval', '95% CI', 'margin of error', 't distribution'],
    synonyms: ['CI for mean'],
    abbreviations: ['CI'],
    example: { scenario: 'Mean=50, SD=8, n=16, t_crit=2.131.', inputs: { mean: 50, sd: 8, n: 16, tCrit: 2.131 }, expectedValue: 4.262, expectedUnit: 'Margin of Error (±)' },
    computeResult: (v) => {
      const sem = v.sd / Math.sqrt(v.n);
      const moe = v.tCrit * sem;
      const lower = v.mean - moe;
      const upper = v.mean + moe;
      return {
        value: moe,
        secondary: [
          { label: 'Lower 95% CI limit', value: fmt(lower, 3) },
          { label: 'Upper 95% CI limit', value: fmt(upper, 3) },
          { label: 'SEM', value: fmt(sem, 3) },
        ],
        substitution: `SEM = ${fmt(v.sd)} / √${v.n} = ${fmt(sem, 3)}; MOE = ${fmt(v.tCrit, 3)} × ${fmt(sem, 3)}`,
        operations: `95% CI = [${fmt(lower, 3)}, ${fmt(upper, 3)}]`,
        interpretation: `95% Confidence Interval is ${fmt(v.mean, 2)} ± ${fmt(moe, 2)} (i.e., ${fmt(lower, 2)} to ${fmt(upper, 2)}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M04',
    name: 'One-Sample t-Test',
    category: 'M',
    subcategory: 'Hypothesis Testing',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Tests whether a sample mean significantly differs from a known reference/compendial target value μ0.',
    application: 'Checking whether mean tablet assay differs from 100.0% target.',
    formulaLatex: 't = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}',
    formulaPlain: 't = (Sample Mean - Reference μ0) / (SD / sqrt(n))',
    variables: [
      { key: 'mean', symbol: 'x̄', label: 'Sample mean', description: 'Observed mean', unitFamily: 'none', defaultUnit: '', exampleValue: 98.2 },
      { key: 'mu0', symbol: 'μ₀', label: 'Hypothesized reference mean', description: 'Target / population mean', unitFamily: 'none', defaultUnit: '', exampleValue: 100 },
      { key: 'sd', symbol: 's', label: 'Sample SD', description: 'Standard deviation', unitFamily: 'none', defaultUnit: '', exampleValue: 2.0, exclusiveMin: 0 },
      { key: 'n', symbol: 'n', label: 'Sample size', description: 'Number of observations', unitFamily: 'none', defaultUnit: 'obs', exampleValue: 10, min: 2, integerOnly: true },
    ],
    outputUnit: 't-statistic',
    assumptions: ['Normality of continuous sample measurements; df = n - 1.'],
    limitations: ['Statistical significance does not imply clinical/practical significance.'],
    commonMistakes: ['Dividing by s instead of SEM = s / √n.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M05', 'CALC-M06'],
    keywords: ['one sample t test', 't-statistic', 'hypothesis test'],
    synonyms: ['Student t test'],
    abbreviations: ['t'],
    example: { scenario: 'Mean=98.2, μ0=100, SD=2.0, n=10.', inputs: { mean: 98.2, mu0: 100, sd: 2, n: 10 }, expectedValue: -2.846, expectedUnit: 't-statistic', tolerance: 0.01 },
    computeResult: (v) => {
      const sem = v.sd / Math.sqrt(v.n);
      const t = (v.mean - v.mu0) / sem;
      return {
        value: t,
        secondary: [{ label: 'Degrees of freedom (df)', value: v.n - 1 }],
        substitution: `t = (${fmt(v.mean)} - ${fmt(v.mu0)}) / (${fmt(v.sd)} / √${v.n})`,
        operations: `t = ${fmt(t, 4)} (df = ${v.n - 1})`,
        interpretation: `t = ${fmt(t, 3)} with df = ${v.n - 1} (for α=0.05 two-tailed, reject H0 if |t| > t_crit; e.g. df=9 -> 2.262).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M05',
    name: 'Unpaired (Independent Two-Sample) t-Test',
    category: 'M',
    subcategory: 'Hypothesis Testing',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Computes pooled-variance two-sample t-statistic comparing two independent treatment groups.',
    application: 'Comparing mean response of control vs drug-treated animal or formulation groups.',
    formulaLatex: 't = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p \\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}, \\quad s_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2}',
    formulaPlain: 'sp = sqrt(((n1-1)s1² + (n2-1)s2²)/(n1+n2-2)); t = (x1 - x2) / (sp × sqrt(1/n1 + 1/n2))',
    variables: [
      { key: 'm1', symbol: 'x̄₁', label: 'Group 1 mean', description: 'Mean of Group 1', unitFamily: 'none', defaultUnit: '', exampleValue: 24.5 },
      { key: 'sd1', symbol: 's₁', label: 'Group 1 SD', description: 'SD of Group 1', unitFamily: 'none', defaultUnit: '', exampleValue: 3.2, min: 0 },
      { key: 'n1', symbol: 'n₁', label: 'Group 1 size', description: 'n1 >= 2', unitFamily: 'none', defaultUnit: 'obs', exampleValue: 8, min: 2, integerOnly: true },
      { key: 'm2', symbol: 'x̄₂', label: 'Group 2 mean', description: 'Mean of Group 2', unitFamily: 'none', defaultUnit: '', exampleValue: 18.0 },
      { key: 'sd2', symbol: 's₂', label: 'Group 2 SD', description: 'SD of Group 2', unitFamily: 'none', defaultUnit: '', exampleValue: 2.8, min: 0 },
      { key: 'n2', symbol: 'n₂', label: 'Group 2 size', description: 'n2 >= 2', unitFamily: 'none', defaultUnit: 'obs', exampleValue: 8, min: 2, integerOnly: true },
    ],
    outputUnit: 't-statistic',
    assumptions: ['Independent normally distributed groups with approximately equal variances.'],
    limitations: ['Use Welch t-test if group variances differ by > 3–4×.'],
    commonMistakes: ['Using paired t-test on unrelated independent groups.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M06', 'CALC-M07'],
    keywords: ['unpaired t test', 'independent t test', 'pooled variance'],
    synonyms: ['two sample t test'],
    abbreviations: ['t'],
    example: { scenario: 'G1: 24.5±3.2 (n=8) vs G2: 18.0±2.8 (n=8).', inputs: { m1: 24.5, sd1: 3.2, n1: 8, m2: 18, sd2: 2.8, n2: 8 }, expectedValue: 4.3237, expectedUnit: 't-statistic', tolerance: 0.02 },
    computeResult: (v) => {
      const df = v.n1 + v.n2 - 2;
      const spSq = ((v.n1 - 1) * v.sd1 ** 2 + (v.n2 - 1) * v.sd2 ** 2) / df;
      if (spSq <= 0) throw new Error('Pooled variance must be positive.');
      const sp = Math.sqrt(spSq);
      const seDiff = sp * Math.sqrt(1 / v.n1 + 1 / v.n2);
      const t = (v.m1 - v.m2) / seDiff;
      return {
        value: t,
        secondary: [
          { label: 'Pooled SD (sp)', value: fmt(sp, 4) },
          { label: 'Degrees of freedom (df)', value: df },
        ],
        substitution: `sp = ${fmt(sp, 4)}; SE_diff = ${fmt(seDiff, 4)}; t = (${fmt(v.m1)} - ${fmt(v.m2)}) / ${fmt(seDiff, 4)}`,
        operations: `t = ${fmt(t, 4)} (df = ${df})`,
        interpretation: `Unpaired t = ${fmt(t, 3)} (df = ${df}); compare |t| against t_crit (e.g., df=14, α=0.05 -> 2.145).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M06',
    name: 'Paired t-Test (Before / After Crossover Comparisons)',
    category: 'M',
    subcategory: 'Hypothesis Testing',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates paired t-statistic from mean and SD of within-subject paired differences d.',
    application: 'Pre- vs post-treatment blood pressure or crossover clinical measurements.',
    formulaLatex: 't = \\frac{\\bar{d}}{s_d / \\sqrt{n}}',
    formulaPlain: 't = Mean_Difference / (SD_of_Differences / sqrt(n))',
    variables: [
      { key: 'meanDiff', symbol: 'd̄', label: 'Mean of paired differences', description: 'Average (After - Before)', unitFamily: 'none', defaultUnit: '', exampleValue: -12.5 },
      { key: 'sdDiff', symbol: 's_d', label: 'SD of paired differences', description: 'Standard deviation of difference scores', unitFamily: 'none', defaultUnit: '', exampleValue: 8.0, exclusiveMin: 0 },
      { key: 'nPairs', symbol: 'n', label: 'Number of matched pairs', description: 'Number of subjects/pairs (n >= 2)', unitFamily: 'none', defaultUnit: 'pairs', exampleValue: 12, min: 2, integerOnly: true },
    ],
    outputUnit: 't-statistic',
    assumptions: ['Paired differences are approximately normally distributed; df = n - 1.'],
    limitations: ['Controls inter-subject variability, increasing statistical power over unpaired tests.'],
    commonMistakes: ['Entering total observations (2n) instead of number of pairs (n).'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M05', 'CALC-M04'],
    keywords: ['paired t test', 'before after', 'crossover'],
    synonyms: ['dependent t test'],
    abbreviations: ['t'],
    example: { scenario: 'd̄ = -12.5, sd = 8.0, n = 12 pairs.', inputs: { meanDiff: -12.5, sdDiff: 8, nPairs: 12 }, expectedValue: -5.4127, expectedUnit: 't-statistic', tolerance: 0.02 },
    computeResult: (v) => {
      const se = v.sdDiff / Math.sqrt(v.nPairs);
      const t = v.meanDiff / se;
      return {
        value: t,
        secondary: [{ label: 'Degrees of freedom (df)', value: v.nPairs - 1 }],
        substitution: `t = ${fmt(v.meanDiff)} / (${fmt(v.sdDiff)} / √${v.nPairs})`,
        operations: `t = ${fmt(t, 4)} (df = ${v.nPairs - 1})`,
        interpretation: `Paired t = ${fmt(t, 3)} with df = ${v.nPairs - 1} (for df=11, α=0.05 two-tailed t_crit = 2.201).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M07',
    name: 'One-Way ANOVA (F-Ratio from Group Summaries)',
    category: 'M',
    subcategory: 'Analysis of Variance',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Computes One-Way ANOVA Between/Within Sums of Squares, Mean Squares, and F-ratio for 3 equal/unequal groups.',
    application: 'Comparing >= 3 treatment groups or formulations without inflating Type I error.',
    formulaLatex: 'F = \\frac{MS_{\\text{between}}}{MS_{\\text{within}}}, \\quad MS_B = \\frac{SS_B}{k - 1}, \\quad MS_W = \\frac{SS_W}{N - k}',
    formulaPlain: 'F = (SS_between / (k - 1)) / (SS_within / (N - k))',
    variables: [
      { key: 'm1', symbol: 'x̄₁', label: 'Group 1 mean', description: 'Mean of Group 1', unitFamily: 'none', defaultUnit: '', exampleValue: 20 },
      { key: 'sd1', symbol: 's₁', label: 'Group 1 SD', description: 'SD of Group 1', unitFamily: 'none', defaultUnit: '', exampleValue: 2, min: 0 },
      { key: 'n1', symbol: 'n₁', label: 'Group 1 n', description: 'Size >= 2', unitFamily: 'none', defaultUnit: 'obs', exampleValue: 6, min: 2, integerOnly: true },
      { key: 'm2', symbol: 'x̄₂', label: 'Group 2 mean', description: 'Mean of Group 2', unitFamily: 'none', defaultUnit: '', exampleValue: 25 },
      { key: 'sd2', symbol: 's₂', label: 'Group 2 SD', description: 'SD of Group 2', unitFamily: 'none', defaultUnit: '', exampleValue: 2.5, min: 0 },
      { key: 'n2', symbol: 'n₂', label: 'Group 2 n', description: 'Size >= 2', unitFamily: 'none', defaultUnit: 'obs', exampleValue: 6, min: 2, integerOnly: true },
      { key: 'm3', symbol: 'x̄₃', label: 'Group 3 mean', description: 'Mean of Group 3', unitFamily: 'none', defaultUnit: '', exampleValue: 30 },
      { key: 'sd3', symbol: 's₃', label: 'Group 3 SD', description: 'SD of Group 3', unitFamily: 'none', defaultUnit: '', exampleValue: 2.2, min: 0 },
      { key: 'n3', symbol: 'n₃', label: 'Group 3 n', description: 'Size >= 2', unitFamily: 'none', defaultUnit: 'obs', exampleValue: 6, min: 2, integerOnly: true },
    ],
    outputUnit: 'F-ratio',
    assumptions: ['Independent groups, normal residuals, homogeneous variances.'],
    limitations: ['Use the Research Tools ANOVA calculator for raw dataset entry with > 3 groups.'],
    commonMistakes: ['Performing multiple pairwise t-tests instead of ANOVA + post-hoc (Tukey/Dunnett).'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M05'],
    keywords: ['ANOVA', 'F-ratio', 'one-way ANOVA', 'variance', 'post hoc'],
    synonyms: ['analysis of variance'],
    abbreviations: ['ANOVA'],
    example: { scenario: '3 groups (n=6): 20±2, 25±2.5, 30±2.2.', inputs: { m1: 20, sd1: 2, n1: 6, m2: 25, sd2: 2.5, n2: 6, m3: 30, sd3: 2.2, n3: 6 }, expectedValue: 29.821, expectedUnit: 'F-ratio', tolerance: 0.1 },
    computeResult: (v) => {
      const totalN = v.n1 + v.n2 + v.n3;
      const grandMean = (v.n1 * v.m1 + v.n2 * v.m2 + v.n3 * v.m3) / totalN;
      const ssB = v.n1 * (v.m1 - grandMean) ** 2 + v.n2 * (v.m2 - grandMean) ** 2 + v.n3 * (v.m3 - grandMean) ** 2;
      const ssW = (v.n1 - 1) * v.sd1 ** 2 + (v.n2 - 1) * v.sd2 ** 2 + (v.n3 - 1) * v.sd3 ** 2;
      if (ssW <= 0) throw new Error('Within-group sum of squares must be positive.');
      const dfB = 2;
      const dfW = totalN - 3;
      const msB = ssB / dfB;
      const msW = ssW / dfW;
      const f = msB / msW;
      return {
        value: f,
        secondary: [
          { label: 'SS Between (df=2)', value: fmt(ssB, 3) },
          { label: 'SS Within', value: fmt(ssW, 3), unit: `df=${dfW}` },
          { label: 'MS Between / MS Within', value: `${fmt(msB, 2)} / ${fmt(msW, 2)}` },
        ],
        substitution: `Grand Mean = ${fmt(grandMean, 3)}; SSB = ${fmt(ssB, 2)}; SSW = ${fmt(ssW, 2)}`,
        operations: `MSB = ${fmt(msB, 2)}; MSW = ${fmt(msW, 2)}; F = ${fmt(f, 3)}`,
        interpretation: `One-way ANOVA F(${dfB}, ${dfW}) = ${fmt(f, 3)} (for df1=2, df2=15, α=0.05 F_crit = 3.68).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M08',
    name: 'Chi-Square (χ²) 2×2 Contingency Test',
    category: 'M',
    subcategory: 'Categorical Data',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Tests association between two binary categorical variables (2×2 table a, b, c, d) with optional Yates correction.',
    application: 'Comparing adverse event rates or cure/survival proportions between Drug vs Placebo.',
    formulaLatex: '\\chi^2 = \\frac{N(ad - bc)^2}{(a+b)(c+d)(a+c)(b+d)}',
    formulaPlain: 'Chi-square = N(ad - bc)² / ((a+b)(c+d)(a+c)(b+d))',
    variables: [
      { key: 'a', symbol: 'a', label: 'Cell (1,1): Drug + Event', description: 'Count in Row 1, Col 1', unitFamily: 'none', defaultUnit: 'count', exampleValue: 35, min: 0, integerOnly: true },
      { key: 'b', symbol: 'b', label: 'Cell (1,2): Drug + No Event', description: 'Count in Row 1, Col 2', unitFamily: 'none', defaultUnit: 'count', exampleValue: 15, min: 0, integerOnly: true },
      { key: 'c', symbol: 'c', label: 'Cell (2,1): Placebo + Event', description: 'Count in Row 2, Col 1', unitFamily: 'none', defaultUnit: 'count', exampleValue: 20, min: 0, integerOnly: true },
      { key: 'd', symbol: 'd', label: 'Cell (2,2): Placebo + No Event', description: 'Count in Row 2, Col 2', unitFamily: 'none', defaultUnit: 'count', exampleValue: 30, min: 0, integerOnly: true },
    ],
    outputUnit: 'χ² (df = 1)',
    assumptions: ['Independent observations; all expected cell counts >= 5 (otherwise use Fisher exact test).'],
    limitations: ['Yates continuity correction also reported as secondary value.'],
    commonMistakes: ['Entering percentages instead of raw integer counts.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M05'],
    keywords: ['chi square', 'contingency table', 'categorical', 'clinical trial'],
    synonyms: ['Pearson chi-squared'],
    abbreviations: ['χ²'],
    example: { scenario: 'a=35, b=15, c=20, d=30 (N=100).', inputs: { a: 35, b: 15, c: 20, d: 30 }, expectedValue: 9.0909, expectedUnit: 'χ² (df = 1)', tolerance: 0.05 },
    computeResult: (v) => {
      const n = v.a + v.b + v.c + v.d;
      const denom = (v.a + v.b) * (v.c + v.d) * (v.a + v.c) * (v.b + v.d);
      if (denom <= 0) throw new Error('Row and column totals must all be > 0.');
      const adBc = v.a * v.d - v.b * v.c;
      const chi2 = (n * adBc * adBc) / denom;
      const yatesNum = Math.max(0, Math.abs(adBc) - n / 2);
      const chi2Yates = (n * yatesNum * yatesNum) / denom;
      return {
        value: chi2,
        secondary: [
          { label: 'Yates-corrected χ²', value: fmt(chi2Yates, 3) },
          { label: 'Significant at α=0.05 (χ²_crit = 3.841)', value: chi2 > 3.841 ? 'Yes (p < 0.05)' : 'No (p >= 0.05)' },
        ],
        substitution: `N=${n}; ad-bc = (${v.a}×${v.d}) - (${v.b}×${v.c}) = ${adBc}; χ² = ${n}×(${adBc})² / ${denom}`,
        operations: `χ² = ${fmt(chi2, 4)} (Yates = ${fmt(chi2Yates, 4)})`,
        interpretation: `χ² = ${fmt(chi2, 3)} (df = 1; critical value 3.841 at α = 0.05).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M09',
    name: 'Pearson Correlation Coefficient (r) & R²',
    category: 'M',
    subcategory: 'Correlation & Regression',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Computes Pearson r and coefficient of determination R² from 4 paired (X, Y) observations.',
    application: 'Checking linearity of calibration curves and IVIVC correlations.',
    formulaLatex: 'r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}',
    formulaPlain: 'r = Sxy / sqrt(Sxx × Syy); R² = r²',
    variables: [
      { key: 'x1', symbol: 'x₁', label: 'X1', description: 'X value 1', unitFamily: 'none', defaultUnit: '', exampleValue: 2 },
      { key: 'y1', symbol: 'y₁', label: 'Y1', description: 'Y value 1', unitFamily: 'none', defaultUnit: '', exampleValue: 0.1 },
      { key: 'x2', symbol: 'x₂', label: 'X2', description: 'X value 2', unitFamily: 'none', defaultUnit: '', exampleValue: 4 },
      { key: 'y2', symbol: 'y₂', label: 'Y2', description: 'Y value 2', unitFamily: 'none', defaultUnit: '', exampleValue: 0.2 },
      { key: 'x3', symbol: 'x₃', label: 'X3', description: 'X value 3', unitFamily: 'none', defaultUnit: '', exampleValue: 6 },
      { key: 'y3', symbol: 'y₃', label: 'Y3', description: 'Y value 3', unitFamily: 'none', defaultUnit: '', exampleValue: 0.3 },
      { key: 'x4', symbol: 'x₄', label: 'X4', description: 'X value 4', unitFamily: 'none', defaultUnit: '', exampleValue: 8 },
      { key: 'y4', symbol: 'y₄', label: 'Y4', description: 'Y value 4', unitFamily: 'none', defaultUnit: '', exampleValue: 0.4 },
    ],
    outputUnit: 'r',
    assumptions: ['Linear relationship between continuous variables X and Y.'],
    limitations: ['Correlation does not prove causation; use Research Tools Regression tab for larger datasets.'],
    commonMistakes: ['Confusing r (-1 to +1) with R² (0 to 1).'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M10', 'CALC-E06'],
    keywords: ['Pearson r', 'correlation', 'R squared', 'linearity'],
    synonyms: ['correlation coefficient'],
    abbreviations: ['r', 'R²'],
    example: { scenario: '(2,0.1), (4,0.2), (6,0.3), (8,0.4).', inputs: { x1: 2, y1: 0.1, x2: 4, y2: 0.2, x3: 6, y3: 0.3, x4: 8, y4: 0.4 }, expectedValue: 1, expectedUnit: 'r' },
    computeResult: (v) => {
      const xs = [v.x1, v.x2, v.x3, v.x4];
      const ys = [v.y1, v.y2, v.y3, v.y4];
      const mx = xs.reduce((a, b) => a + b, 0) / 4;
      const my = ys.reduce((a, b) => a + b, 0) / 4;
      let sxx = 0, syy = 0, sxy = 0;
      for (let i = 0; i < 4; i++) {
        sxx += (xs[i] - mx) ** 2;
        syy += (ys[i] - my) ** 2;
        sxy += (xs[i] - mx) * (ys[i] - my);
      }
      if (sxx === 0 || syy === 0) throw new Error('Variance of X and Y must both be non-zero.');
      const r = sxy / Math.sqrt(sxx * syy);
      const r2 = r * r;
      return {
        value: r,
        secondary: [{ label: 'Coefficient of determination (R²)', value: fmt(r2, 5) }],
        substitution: `Sxy=${fmt(sxy, 4)}, Sxx=${fmt(sxx, 4)}, Syy=${fmt(syy, 4)}`,
        operations: `r = ${fmt(r, 5)}; R² = ${fmt(r2, 5)}`,
        interpretation: `Pearson r = ${fmt(r, 4)} (R² = ${fmt(r2, 4)}, explaining ${fmt(r2 * 100, 1)}% of Y variance).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M10',
    name: 'Simple Linear Regression (Slope, Intercept, SE of Estimate)',
    category: 'M',
    subcategory: 'Correlation & Regression',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Essential', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Fits least-squares line y = mx + c across 4 data points and reports slope, intercept, and residual Syx.',
    application: 'Calibration curve fitting and ICH Q2(R2) residual standard deviation estimation.',
    formulaLatex: 'm = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2}, \\quad c = \\bar{y} - m\\bar{x}',
    formulaPlain: 'Slope m = Sxy / Sxx; Intercept c = ȳ - m·x̄',
    variables: [
      { key: 'x1', symbol: 'x₁', label: 'X1', description: 'X1', unitFamily: 'none', defaultUnit: '', exampleValue: 5 },
      { key: 'y1', symbol: 'y₁', label: 'Y1', description: 'Y1', unitFamily: 'none', defaultUnit: '', exampleValue: 0.21 },
      { key: 'x2', symbol: 'x₂', label: 'X2', description: 'X2', unitFamily: 'none', defaultUnit: '', exampleValue: 10 },
      { key: 'y2', symbol: 'y₂', label: 'Y2', description: 'Y2', unitFamily: 'none', defaultUnit: '', exampleValue: 0.41 },
      { key: 'x3', symbol: 'x₃', label: 'X3', description: 'X3', unitFamily: 'none', defaultUnit: '', exampleValue: 15 },
      { key: 'y3', symbol: 'y₃', label: 'Y3', description: 'Y3', unitFamily: 'none', defaultUnit: '', exampleValue: 0.61 },
      { key: 'x4', symbol: 'x₄', label: 'X4', description: 'X4', unitFamily: 'none', defaultUnit: '', exampleValue: 20 },
      { key: 'y4', symbol: 'y₄', label: 'Y4', description: 'Y4', unitFamily: 'none', defaultUnit: '', exampleValue: 0.81 },
    ],
    outputUnit: 'Slope (m)',
    assumptions: ['Ordinary least squares with homoscedastic errors in Y and negligible error in X.'],
    limitations: ['Use Research Tools Calibration Regression tab for > 4 points and interactive chart plotting.'],
    commonMistakes: ['Forcing intercept through zero without statistical justification.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M09', 'CALC-E06', 'CALC-E13'],
    keywords: ['linear regression', 'slope', 'intercept', 'least squares'],
    synonyms: ['OLS regression'],
    abbreviations: ['Syx'],
    example: { scenario: '(5,0.21), (10,0.41), (15,0.61), (20,0.81).', inputs: { x1: 5, y1: 0.21, x2: 10, y2: 0.41, x3: 15, y3: 0.61, x4: 20, y4: 0.81 }, expectedValue: 0.04, expectedUnit: 'Slope (m)' },
    computeResult: (v) => {
      const xs = [v.x1, v.x2, v.x3, v.x4];
      const ys = [v.y1, v.y2, v.y3, v.y4];
      const mx = xs.reduce((a, b) => a + b, 0) / 4;
      const my = ys.reduce((a, b) => a + b, 0) / 4;
      let sxx = 0, sxy = 0, syy = 0;
      for (let i = 0; i < 4; i++) {
        sxx += (xs[i] - mx) ** 2;
        syy += (ys[i] - my) ** 2;
        sxy += (xs[i] - mx) * (ys[i] - my);
      }
      if (sxx === 0) throw new Error('X values cannot all be identical.');
      const m = sxy / sxx;
      const c = my - m * mx;
      let sse = 0;
      for (let i = 0; i < 4; i++) sse += (ys[i] - (m * xs[i] + c)) ** 2;
      const syx = Math.sqrt(sse / 2);
      const r2 = syy > 0 ? (sxy * sxy) / (sxx * syy) : 1;
      return {
        value: m,
        secondary: [
          { label: 'Y-intercept (c)', value: fmt(c, 5) },
          { label: 'R²', value: fmt(r2, 5) },
          { label: 'Residual SD (Syx)', value: fmt(syx, 5) },
        ],
        substitution: `m = ${fmt(sxy, 5)} / ${fmt(sxx, 5)} = ${fmt(m, 5)}; c = ${fmt(my, 4)} - ${fmt(m, 5)}×${fmt(mx, 4)}`,
        operations: `y = ${fmt(m, 5)}x + ${fmt(c, 5)} (R² = ${fmt(r2, 5)})`,
        interpretation: `Fitted line: y = ${fmt(m, 4)}x ${c >= 0 ? '+' : '-'} ${fmt(Math.abs(c), 4)} (R² = ${fmt(r2, 4)}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M11',
    name: 'Sample Size Estimation (Two Equal Groups — Continuous)',
    category: 'M',
    subcategory: 'Study Design',
    subject: 'Biostatistics',
    semester: 'Sem 8',
    track: ['Research'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates required sample size per group n to detect clinically meaningful difference δ with given SD, α, and power.',
    application: 'Preclinical IACUC/CPCSEA animal group justification and clinical trial sample size planning.',
    formulaLatex: 'n = \\frac{2\\, (Z_{\\alpha/2} + Z_\\beta)^2 \\sigma^2}{\\delta^2}',
    formulaPlain: 'n per group = ceil(2 × (Z_alpha + Z_beta)² × SD² / delta²)',
    variables: [
      { key: 'sd', symbol: 'σ', label: 'Expected standard deviation', description: 'Anticipated population SD', unitFamily: 'none', defaultUnit: '', exampleValue: 10, exclusiveMin: 0 },
      { key: 'delta', symbol: 'δ', label: 'Minimum meaningful difference (δ)', description: 'Effect size to detect between groups', unitFamily: 'none', defaultUnit: '', exampleValue: 8, exclusiveMin: 0 },
      { key: 'zAlpha', symbol: 'Z_α/2', label: 'Z_alpha/2 (1.96 for α=0.05 two-tailed)', description: 'Two-tailed significance Z-score', unitFamily: 'none', defaultUnit: '', exampleValue: 1.96, exclusiveMin: 0 },
      { key: 'zBeta', symbol: 'Z_β', label: 'Z_beta (0.842 for 80% power, 1.282 for 90%)', description: 'Statistical power Z-score', unitFamily: 'none', defaultUnit: '', exampleValue: 0.8416, exclusiveMin: 0 },
    ],
    outputUnit: 'subjects per group',
    assumptions: ['Equal sample size (1:1 allocation) and equal variance across groups.'],
    limitations: ['Adjust upward for expected dropout rate (n_adj = n / (1 - dropout_frac)).'],
    commonMistakes: ['Omitting the factor of 2 for two-group comparisons.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-M05'],
    keywords: ['sample size', 'statistical power', 'clinical trial design'],
    synonyms: ['power calculation'],
    abbreviations: ['n'],
    example: { scenario: 'SD=10, delta=8, α=0.05 (1.96), 80% power (0.8416).', inputs: { sd: 10, delta: 8, zAlpha: 1.96, zBeta: 0.8416 }, expectedValue: 25, expectedUnit: 'subjects per group' },
    computeResult: (v) => {
      const nExact = (2 * Math.pow(v.zAlpha + v.zBeta, 2) * v.sd * v.sd) / (v.delta * v.delta);
      const nCeil = Math.ceil(nExact);
      return {
        value: nCeil,
        secondary: [
          { label: 'Exact unrounded n', value: fmt(nExact, 2) },
          { label: 'Total study N (2 groups)', value: nCeil * 2 },
        ],
        substitution: `n = 2 × (${fmt(v.zAlpha)} + ${fmt(v.zBeta, 4)})² × ${fmt(v.sd)}² / ${fmt(v.delta)}²`,
        operations: `n_exact = ${fmt(nExact, 2)} -> ceil = ${nCeil} per group (Total N = ${nCeil * 2})`,
        interpretation: `Enroll at least ${nCeil} subjects per group (${nCeil * 2} total) before dropout adjustment.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-M12',
    name: 'Bioequivalence 90% Confidence Interval (TOST Log-Scale)',
    category: 'M',
    subcategory: 'Bioequivalence Statistics',
    subject: 'Biostatistics / BA-BE',
    semester: 'Sem 8',
    track: ['Research', 'Regulatory'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates Two One-Sided Tests (TOST) 90% CI for Test/Reference geometric mean ratio and checks 80.00%–125.00% BE bounds.',
    application: 'Regulatory ANDA/CDSCO bioequivalence assessment for Cmax and AUC0-t.',
    formulaLatex: 'CI_{90\\%} = \\exp\\left((\\bar{Y}_T - \\bar{Y}_R) \\pm t_{0.05, df} \\cdot SE_{\\text{diff}}\\right) \\times 100\\%',
    formulaPlain: 'GMR (%) = exp(diff_ln) × 100; 90% CI = exp(diff_ln ± t_(0.05, df) × SE_diff) × 100%',
    variables: [
      { key: 'diffLn', symbol: 'Δln', label: 'Mean ln(Test) - ln(Ref) difference', description: 'Log-scale difference (0 = 100% GMR)', unitFamily: 'none', defaultUnit: 'ln ratio', exampleValue: -0.04 },
      { key: 'seDiff', symbol: 'SE', label: 'Standard error of log difference', description: 'From crossover ANOVA MSE: sqrt(2·MSE/N) or exact SE', unitFamily: 'none', defaultUnit: '', exampleValue: 0.045, exclusiveMin: 0 },
      { key: 'tCrit05', symbol: 't_0.05', label: 'One-sided t_(0.05, df) (e.g. 1.717 for df=22)', description: '90% two-sided = 95% one-sided t value', unitFamily: 'none', defaultUnit: '', exampleValue: 1.717, exclusiveMin: 0 },
    ],
    outputUnit: '% (Geometric Mean Ratio)',
    assumptions: ['2×2 crossover ANOVA on natural-log transformed PK parameters (AUC / Cmax).'],
    limitations: ['Standard regulatory BE acceptance window is 80.00%–125.00% (90.00%–111.11% for narrow therapeutic index drugs).'],
    commonMistakes: ['Using 95% CI two-tailed t_(0.025) instead of 90% CI t_(0.05) for TOST.'],
    referenceIds: ['REF-BOLTON', 'REF-SHARGEL'],
    relatedIds: ['CALC-F16', 'CALC-M03'],
    keywords: ['bioequivalence', '90% CI', 'TOST', 'GMR', 'ANDA'],
    synonyms: ['two one-sided tests'],
    abbreviations: ['BE', 'TOST', 'GMR'],
    example: { scenario: 'Δln = -0.04, SE = 0.045, t_0.05 = 1.717 (df=22).', inputs: { diffLn: -0.04, seDiff: 0.045, tCrit05: 1.717 }, expectedValue: 96.0789, expectedUnit: '% (Geometric Mean Ratio)', tolerance: 0.1 },
    computeResult: (v) => {
      const gmr = Math.exp(v.diffLn) * 100;
      const lower = Math.exp(v.diffLn - v.tCrit05 * v.seDiff) * 100;
      const upper = Math.exp(v.diffLn + v.tCrit05 * v.seDiff) * 100;
      const passes = lower >= 80 && upper <= 125;
      return {
        value: gmr,
        secondary: [
          { label: '90% CI Lower Bound', value: fmt(lower, 2), unit: '%' },
          { label: '90% CI Upper Bound', value: fmt(upper, 2), unit: '%' },
          { label: 'BE Criterion (80.00%–125.00%)', value: passes ? 'BIOEQUIVALENT' : 'OUTSIDE 80–125%' },
        ],
        substitution: `GMR = exp(${fmt(v.diffLn, 4)})×100; Margin = ${fmt(v.tCrit05, 3)} × ${fmt(v.seDiff, 4)} = ${fmt(v.tCrit05 * v.seDiff, 4)}`,
        operations: `GMR = ${fmt(gmr, 2)}%; 90% CI = [${fmt(lower, 2)}%, ${fmt(upper, 2)}%]`,
        interpretation: `Geometric Mean Ratio = ${fmt(gmr, 2)}% with 90% CI [${fmt(lower, 2)}%, ${fmt(upper, 2)}%] -> ${passes ? 'Meets 80.00%–125.00% bioequivalence limit' : 'Fails 80.00%–125.00% limit'}.`,
      };
    },
  }),

  // Category N: Research Methodology (6)
  defineCalculation({
    id: 'CALC-N01',
    name: '2² Full Factorial Design — Main Effects & Interaction',
    category: 'N',
    subcategory: 'Quality by Design (QbD)',
    subject: 'Research Methodology',
    semester: 'Sem 8',
    track: ['Research'],
    difficulty: 'Advanced',
    shortDescription: 'Computes main effects (A, B) and two-factor interaction (AB) from a 4-run 2² Quality-by-Design factorial design.',
    application: 'Formulation optimization (e.g., binder level A × disintegrant level B).',
    formulaLatex: 'E_A = \\frac{(a + ab) - ((1) + b)}{2}, \\quad E_{AB} = \\frac{((1) + ab) - (a + b)}{2}',
    formulaPlain: 'Effect A = ((a + ab) - ((1) + b)) / 2; Effect B = ((b + ab) - ((1) + a)) / 2; Interaction AB = (((1) + ab) - (a + b)) / 2',
    variables: [
      { key: 'y00', symbol: '(1)', label: 'Run (-1, -1): Low A, Low B', description: 'Response at both low levels', unitFamily: 'none', defaultUnit: '', exampleValue: 40 },
      { key: 'y10', symbol: 'a', label: 'Run (+1, -1): High A, Low B', description: 'Response at high A, low B', unitFamily: 'none', defaultUnit: '', exampleValue: 60 },
      { key: 'y01', symbol: 'b', label: 'Run (-1, +1): Low A, High B', description: 'Response at low A, high B', unitFamily: 'none', defaultUnit: '', exampleValue: 50 },
      { key: 'y11', symbol: 'ab', label: 'Run (+1, +1): High A, High B', description: 'Response at both high levels', unitFamily: 'none', defaultUnit: '', exampleValue: 80 },
    ],
    outputUnit: 'Main Effect A',
    assumptions: ['Two-level coded factorial (-1, +1) runs.'],
    limitations: ['2² design fits linear + interaction terms; add center points to detect quadratic curvature.'],
    commonMistakes: ['Dividing contrast by 4 instead of 2 (coded half-range is Δx = 2, so regression coefficient β = Effect / 2).'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-N02', 'CALC-N03', 'CALC-N04'],
    keywords: ['factorial design', 'QbD', 'DoE', 'interaction', 'main effect'],
    synonyms: ['design of experiments'],
    abbreviations: ['DoE', 'QbD'],
    example: { scenario: '(1)=40, a=60, b=50, ab=80.', inputs: { y00: 40, y10: 60, y01: 50, y11: 80 }, expectedValue: 25, expectedUnit: 'Main Effect A' },
    computeResult: (v) => {
      const effA = (v.y10 + v.y11 - (v.y00 + v.y01)) / 2;
      const effB = (v.y01 + v.y11 - (v.y00 + v.y10)) / 2;
      const effAB = (v.y00 + v.y11 - (v.y10 + v.y01)) / 2;
      const b0 = (v.y00 + v.y10 + v.y01 + v.y11) / 4;
      return {
        value: effA,
        secondary: [
          { label: 'Main Effect B', value: fmt(effB, 3) },
          { label: 'Interaction Effect AB', value: fmt(effAB, 3) },
          { label: 'Coded Model Y', value: `${fmt(b0, 2)} + ${fmt(effA / 2, 2)}A + ${fmt(effB / 2, 2)}B + ${fmt(effAB / 2, 2)}AB` },
        ],
        substitution: `E_A = ((${v.y10}+${v.y11})-(${v.y00}+${v.y01}))/2 = ${fmt(effA)}; E_B = ${fmt(effB)}; E_AB = ${fmt(effAB)}`,
        operations: `E_A = ${fmt(effA, 3)}; E_B = ${fmt(effB, 3)}; E_AB = ${fmt(effAB, 3)}`,
        interpretation: `Main effect A = ${fmt(effA, 2)}, B = ${fmt(effB, 2)}, and synergy/interaction AB = ${fmt(effAB, 2)}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-N02',
    name: 'Central Composite Design (CCD) Axial Distance (α)',
    category: 'N',
    subcategory: 'Response Surface Methodology',
    subject: 'Research Methodology',
    semester: 'Sem 8',
    track: ['Research'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates rotatable axial star-point distance α = 2^(k/4) and total experimental run count for k factors.',
    application: 'Setting up Response Surface Methodology (RSM) optimization matrices in formulation R&D.',
    formulaLatex: '\\alpha = 2^{k/4}, \\quad N_{\\text{runs}} = 2^k + 2k + n_c',
    formulaPlain: 'Rotatable alpha = 2^(k/4); Total Runs = 2^k + 2k + center_points',
    variables: [
      { key: 'factorsK', symbol: 'k', label: 'Number of factors (k)', description: 'Independent formulation variables (2 to 6)', unitFamily: 'none', defaultUnit: 'factors', exampleValue: 2, min: 2, max: 6, integerOnly: true },
      { key: 'centerRuns', symbol: 'n_c', label: 'Center point replicates', description: 'Repeated center runs (typically 3–6)', unitFamily: 'none', defaultUnit: 'runs', exampleValue: 5, min: 1, max: 12, integerOnly: true },
    ],
    outputUnit: 'α (coded star distance)',
    assumptions: ['Rotatable full Central Composite Design (F = 2^k factorial points).'],
    limitations: ['If axial points fall outside feasible physical bounds, use Face-Centered CCD (α = 1.0).'],
    commonMistakes: ['Setting α = 1.0 when claiming a rotatable CCD (rotatability requires α = 2^(k/4)).'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-N01', 'CALC-N03'],
    keywords: ['CCD', 'central composite design', 'RSM', 'rotatable alpha'],
    synonyms: ['response surface methodology'],
    abbreviations: ['CCD', 'RSM'],
    example: { scenario: 'k = 2 factors with 5 center points.', inputs: { factorsK: 2, centerRuns: 5 }, expectedValue: 1.4142, expectedUnit: 'α (coded star distance)', tolerance: 0.001 },
    computeResult: (v) => {
      const alpha = Math.pow(2, v.factorsK / 4);
      const runs = Math.pow(2, v.factorsK) + 2 * v.factorsK + v.centerRuns;
      return {
        value: alpha,
        secondary: [{ label: 'Total experimental runs (N)', value: runs }],
        substitution: `α = 2^(${v.factorsK}/4); N = 2^${v.factorsK} + 2(${v.factorsK}) + ${v.centerRuns}`,
        operations: `α = ${fmt(alpha, 4)}; Total runs = ${runs}`,
        interpretation: `For k = ${v.factorsK} factors, rotatable axial star distance α = ±${fmt(alpha, 4)} with ${runs} total experimental runs.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-N03',
    name: 'Coded ↔ Actual Factor Level Transformation',
    category: 'N',
    subcategory: 'Quality by Design (QbD)',
    subject: 'Research Methodology',
    semester: 'Sem 8',
    track: ['Research'],
    difficulty: 'Beginner',
    shortDescription: 'Converts coded DoE level (-α to +α) into actual physical factor quantity (mg, %, °C, RPM) and vice versa.',
    application: 'Translating RSM / CCD design matrices into benchtop experimental recipes.',
    formulaLatex: 'X_{\\text{actual}} = X_0 + x_{\\text{coded}} \\cdot \\Delta X',
    formulaPlain: 'Actual = Center_X0 + Coded × Step_Size; where Center X0 = (High+Low)/2, Step = (High-Low)/2',
    variables: [
      { key: 'lowVal', symbol: 'X_-1', label: 'Low (-1) actual level', description: 'Physical value at coded -1', unitFamily: 'none', defaultUnit: '', exampleValue: 10 },
      { key: 'highVal', symbol: 'X_+1', label: 'High (+1) actual level', description: 'Physical value at coded +1', unitFamily: 'none', defaultUnit: '', exampleValue: 30 },
      { key: 'codedVal', symbol: 'x_coded', label: 'Coded value to convert', description: 'e.g. -1.414, -1, 0, +1, +1.414', unitFamily: 'none', defaultUnit: '', exampleValue: 1.4142 },
    ],
    outputUnit: 'Actual level',
    assumptions: ['X_high > X_low.'],
    limitations: ['Ensure axial (-α) actual value remains physically non-negative (e.g. concentration >= 0).'],
    commonMistakes: ['Using total range (High - Low) as step ΔX instead of half-range (High - Low)/2.'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-N02', 'CALC-N01'],
    keywords: ['coded level', 'actual level', 'DoE', 'CCD'],
    synonyms: ['factor coding'],
    abbreviations: ['DoE'],
    example: { scenario: 'Low (-1)=10, High (+1)=30, Coded=+1.4142.', inputs: { lowVal: 10, highVal: 30, codedVal: 1.4142 }, expectedValue: 34.142, expectedUnit: 'Actual level', tolerance: 0.01 },
    computeResult: (v) => {
      if (v.highVal <= v.lowVal) throw new Error('High level (+1) must exceed Low level (-1).');
      const x0 = (v.highVal + v.lowVal) / 2;
      const step = (v.highVal - v.lowVal) / 2;
      const actual = x0 + v.codedVal * step;
      return {
        value: actual,
        secondary: [
          { label: 'Center point (X0)', value: fmt(x0, 3) },
          { label: 'Half-step (ΔX)', value: fmt(step, 3) },
        ],
        substitution: `X0 = ${fmt(x0)}; ΔX = ${fmt(step)}; Actual = ${fmt(x0)} + (${fmt(v.codedVal, 4)} × ${fmt(step)})`,
        operations: `Actual = ${fmt(actual, 4)}`,
        interpretation: `Coded level ${fmt(v.codedVal, 3)} corresponds to an actual physical setting of ${fmt(actual, 3)}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-N04',
    name: 'Desirability Function (Individual d_i & Composite D)',
    category: 'N',
    subcategory: 'Multi-Response Optimization',
    subject: 'Research Methodology',
    semester: 'Sem 8',
    track: ['Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates Derringer-Suich individual desirability (0 to 1) for maximizing/minimizing a response and composite D.',
    application: 'Simultaneous multi-objective optimization (e.g., maximize %EE while minimizing particle size).',
    formulaLatex: 'd_i = \\left(\\frac{Y_i - L_i}{U_i - L_i}\\right)^w, \\quad D = (d_1 \\cdot d_2)^{1/2}',
    formulaPlain: 'd1 (maximize) = ((Y - L)/(U - L))^w; D = geometric mean of individual desirabilities',
    variables: [
      { key: 'yObs', symbol: 'Y₁', label: 'Observed response 1 (maximize)', description: 'Measured response value', unitFamily: 'none', defaultUnit: '', exampleValue: 85 },
      { key: 'yMin', symbol: 'L₁', label: 'Lowest acceptable limit (L1)', description: 'Response below L1 gives d1 = 0', unitFamily: 'none', defaultUnit: '', exampleValue: 60 },
      { key: 'yMax', symbol: 'U₁', label: 'Target / upper ideal (U1)', description: 'Response >= U1 gives d1 = 1', unitFamily: 'none', defaultUnit: '', exampleValue: 95 },
      { key: 'd2Fixed', symbol: 'd₂', label: 'Second response desirability (0–1)', description: 'Individual desirability of Response 2 (enter 1 if single)', unitFamily: 'none', defaultUnit: '', exampleValue: 0.85, min: 0, max: 1 },
    ],
    outputUnit: 'Composite D (0–1)',
    assumptions: ['Linear weight w = 1; geometric mean D = 0 if any critical response falls outside acceptance bounds.'],
    limitations: ['Adjust exponent weight w if non-linear desirability curvature is desired.'],
    commonMistakes: ['Using arithmetic mean instead of geometric mean (arithmetic mean hides zero-desirability failure).'],
    referenceIds: ['REF-BOLTON'],
    relatedIds: ['CALC-N01', 'CALC-N02'],
    keywords: ['desirability function', 'Derringer-Suich', 'optimization', 'QbD'],
    synonyms: ['composite desirability'],
    abbreviations: ['D'],
    example: { scenario: 'Y1=85 (L1=60, U1=95 -> d1=0.7143), d2=0.85.', inputs: { yObs: 85, yMin: 60, yMax: 95, d2Fixed: 0.85 }, expectedValue: 0.7792, expectedUnit: 'Composite D (0–1)', tolerance: 0.01 },
    computeResult: (v) => {
      if (v.yMax <= v.yMin) throw new Error('Upper target U1 must exceed lower limit L1.');
      const d1 = v.yObs <= v.yMin ? 0 : v.yObs >= v.yMax ? 1 : (v.yObs - v.yMin) / (v.yMax - v.yMin);
      const compD = Math.sqrt(d1 * v.d2Fixed);
      return {
        value: compD,
        secondary: [{ label: 'Individual desirability d1', value: fmt(d1, 4) }],
        substitution: `d1 = (${fmt(v.yObs)} - ${fmt(v.yMin)}) / (${fmt(v.yMax)} - ${fmt(v.yMin)}) = ${fmt(d1, 4)}; D = √(d1 × d2)`,
        operations: `D = √(${fmt(d1, 4)} × ${fmt(v.d2Fixed, 4)}) = ${fmt(compD, 4)}`,
        interpretation: `Composite desirability D = ${fmt(compD, 3)} (d1 = ${fmt(d1, 3)}; closer to 1.0 is optimal).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-N05',
    name: "Outlier Rejection — Dixon's Q-Test",
    category: 'N',
    subcategory: 'Data Screening',
    subject: 'Research Methodology',
    semester: 'Sem 8',
    track: ['Lab', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: "Computes Dixon's Q = |suspect - nearest neighbor| / range to screen small replicate sets (n = 3–10).",
    application: 'Screening replicate lab titrations or UV absorbances for gross recording errors.',
    formulaLatex: 'Q_{\\text{exp}} = \\frac{|x_{\\text{suspect}} - x_{\\text{nearest}}|}{x_{\\max} - x_{\\min}}',
    formulaPlain: 'Q = |Suspect - Nearest Neighbor| / (Max - Min)',
    variables: [
      { key: 'xSuspect', symbol: 'x_sus', label: 'Extreme suspect value', description: 'Lowest or highest reading in set', unitFamily: 'none', defaultUnit: '', exampleValue: 18.2 },
      { key: 'xNearest', symbol: 'x_near', label: 'Nearest neighbor value', description: 'Adjacent reading next to suspect', unitFamily: 'none', defaultUnit: '', exampleValue: 20.1 },
      { key: 'xMin', symbol: 'x_min', label: 'Minimum value in set', description: 'Smallest value (including suspect if lowest)', unitFamily: 'none', defaultUnit: '', exampleValue: 18.2 },
      { key: 'xMax', symbol: 'x_max', label: 'Maximum value in set', description: 'Largest value (including suspect if highest)', unitFamily: 'none', defaultUnit: '', exampleValue: 20.5 },
    ],
    outputUnit: 'Q_exp',
    assumptions: ['Compare against Q_crit (95% confidence): n=3->0.970, n=4->0.829, n=5->0.710, n=6->0.625, n=7->0.568.'],
    limitations: ['Only tests a single extreme outlier in small datasets (n <= 10).'],
    commonMistakes: ['Rejecting more than one outlier from the same small set without assignable error.'],
    referenceIds: ['REF-VOGEL', 'REF-BOLTON'],
    relatedIds: ['CALC-L08'],
    keywords: ['Dixon Q test', 'outlier', 'Q test', 'data screening'],
    synonyms: ['Q-test'],
    abbreviations: ['Q'],
    example: { scenario: 'Set [18.2, 20.1, 20.3, 20.5]: suspect=18.2, nearest=20.1.', inputs: { xSuspect: 18.2, xNearest: 20.1, xMin: 18.2, xMax: 20.5 }, expectedValue: 0.8261, expectedUnit: 'Q_exp', tolerance: 0.01 },
    computeResult: (v) => {
      const range = v.xMax - v.xMin;
      if (range <= 0) throw new Error('Data range (x_max - x_min) must be positive.');
      const q = Math.abs(v.xSuspect - v.xNearest) / range;
      return {
        value: q,
        substitution: `Q = |${fmt(v.xSuspect)} - ${fmt(v.xNearest)}| / (${fmt(v.xMax)} - ${fmt(v.xMin)})`,
        operations: `Q = ${fmt(Math.abs(v.xSuspect - v.xNearest), 4)} / ${fmt(range, 4)} = ${fmt(q, 4)}`,
        interpretation: `Q_exp = ${fmt(q, 3)} (95% critical values: n=4 -> 0.829, n=5 -> 0.710, n=6 -> 0.625).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-N06',
    name: 'Propagation of Error (Product / Quotient Uncertainty)',
    category: 'N',
    subcategory: 'Measurement Uncertainty',
    subject: 'Research Methodology',
    semester: 'Sem 8',
    track: ['Lab', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Propagates independent relative uncertainties (s_A/A, s_B/B) through Z = A × B or A / B.',
    application: 'Estimating combined analytical assay uncertainty from balance weighing + volumetric dilution tolerances.',
    formulaLatex: '\\frac{s_Z}{Z} = \\sqrt{\\left(\\frac{s_A}{A}\\right)^2 + \\left(\\frac{s_B}{B}\\right)^2}',
    formulaPlain: 'Relative SD (sZ/Z) = sqrt((sA/A)² + (sB/B)²); Absolute sZ = Z × (sZ/Z)',
    variables: [
      { key: 'valA', symbol: 'A', label: 'Quantity A value', description: 'Mean value of A', unitFamily: 'none', defaultUnit: '', exampleValue: 500, exclusiveMin: 0 },
      { key: 'sdA', symbol: 's_A', label: 'Uncertainty of A (sA)', description: 'SD or tolerance of A', unitFamily: 'none', defaultUnit: '', exampleValue: 2, min: 0 },
      { key: 'valB', symbol: 'B', label: 'Quantity B value', description: 'Mean value of B', unitFamily: 'none', defaultUnit: '', exampleValue: 50, exclusiveMin: 0 },
      { key: 'sdB', symbol: 's_B', label: 'Uncertainty of B (sB)', description: 'SD or tolerance of B', unitFamily: 'none', defaultUnit: '', exampleValue: 0.25, min: 0 },
    ],
    outputUnit: '% Combined RSD',
    assumptions: ['Errors in A and B are independent and uncorrelated.'],
    limitations: ['For addition/subtraction Z = A ± B, use absolute quadrature sZ = sqrt(sA² + sB²).'],
    commonMistakes: ['Simply adding relative errors linearly instead of root-sum-of-squares quadrature.'],
    referenceIds: ['REF-VOGEL'],
    relatedIds: ['CALC-A15', 'CALC-L02'],
    keywords: ['error propagation', 'uncertainty', 'quadrature', 'relative error'],
    synonyms: ['uncertainty budget'],
    abbreviations: ['RSD'],
    example: { scenario: 'A=500±2 (0.4%), B=50±0.25 (0.5%) in A/B.', inputs: { valA: 500, sdA: 2, valB: 50, sdB: 0.25 }, expectedValue: 0.6403, expectedUnit: '% Combined RSD', tolerance: 0.01 },
    computeResult: (v) => {
      const relA = v.sdA / v.valA;
      const relB = v.sdB / v.valB;
      const relZ = Math.sqrt(relA * relA + relB * relB);
      const pctRsd = relZ * 100;
      const absErrDiv = (v.valA / v.valB) * relZ;
      return {
        value: pctRsd,
        secondary: [
          { label: 'Quotient A / B ± error', value: `${fmt(v.valA / v.valB, 4)} ± ${fmt(absErrDiv, 4)}` },
          { label: 'Sum/Diff absolute error √(sA²+sB²)', value: fmt(Math.sqrt(v.sdA ** 2 + v.sdB ** 2), 4) },
        ],
        substitution: `sA/A = ${fmt(relA * 100, 3)}%, sB/B = ${fmt(relB * 100, 3)}%; sZ/Z = √(${fmt(relA, 5)}² + ${fmt(relB, 5)}²)`,
        operations: `Combined %RSD = ${fmt(pctRsd, 3)}%`,
        interpretation: `Combined relative uncertainty for A×B or A/B is ${fmt(pctRsd, 3)}%.`,
      };
    },
  }),

  // Category R: Advanced Drug Delivery Systems (6)
  defineCalculation({
    id: 'CALC-R01',
    name: 'Higuchi Matrix Release Model (Q = KH · √t)',
    category: 'R',
    subcategory: 'Controlled Release Kinetics',
    subject: 'NDDS / Novel Drug Delivery',
    semester: 'Sem 7',
    track: ['Advanced', 'Research', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates cumulative drug release from a planar/granular matrix tablet governed by Higuchi square-root-of-time diffusion.',
    application: 'Evaluating sustained-release HPMC, ethylcellulose, or lipid matrix tablets.',
    formulaLatex: 'Q_t = K_H \\sqrt{t}',
    formulaPlain: 'Qt = KH × sqrt(t)',
    variables: [
      { key: 'kh', symbol: 'K_H', label: 'Higuchi rate constant (KH)', description: 'Slope of % release vs √t (% / h^0.5)', unitFamily: 'none', defaultUnit: '%·h⁻⁰·⁵', exampleValue: 25, min: 0 },
      { key: 'timeH', symbol: 't', label: 'Dissolution time (t)', description: 'Elapsed release time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 9, min: 0 },
    ],
    outputUnit: '% Released',
    assumptions: ['Insoluble non-swelling/non-eroding matrix; drug concentration C0 >> Cs; sink conditions.'],
    limitations: ['Overpredicts beyond 100% if extrapolated past matrix exhaustion.'],
    commonMistakes: ['Plotting vs time t instead of square root of time √t.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-R02', 'CALC-R03', 'CALC-K11'],
    keywords: ['Higuchi', 'matrix release', 'release kinetics', 'sustained release'],
    synonyms: ['Higuchi square root'],
    abbreviations: ['KH'],
    example: { scenario: 'KH = 25 %/h^0.5 at t = 9 h.', inputs: { kh: 25, timeH: 9 }, expectedValue: 75, expectedUnit: '% Released' },
    computeResult: (v) => {
      const q = Math.min(100, v.kh * Math.sqrt(v.timeH));
      const rawQ = v.kh * Math.sqrt(v.timeH);
      return {
        value: q,
        warnings: rawQ > 100 ? ['Unbounded Higuchi prediction exceeded 100% (matrix exhausted); capped at 100%.'] : undefined,
        substitution: `Q(${fmt(v.timeH)}) = ${fmt(v.kh)} × √${fmt(v.timeH)}`,
        operations: `Q = ${fmt(v.kh)} × ${fmt(Math.sqrt(v.timeH), 4)} = ${fmt(rawQ, 2)}%`,
        interpretation: `Predicted cumulative matrix release at ${fmt(v.timeH)} h is ${fmt(q, 2)}%.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-R02',
    name: 'Korsmeyer-Peppas Power Law (Mt / M∞ = k · t^n)',
    category: 'R',
    subcategory: 'Controlled Release Kinetics',
    subject: 'NDDS / Novel Drug Delivery',
    semester: 'Sem 7',
    track: ['Research', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Predicts fractional release and classifies Fickian, Anomalous, Case-II, or Super Case-II transport from release exponent n.',
    application: 'Elucidating drug release mechanism from polymeric hydrogels, swellable matrices, and microspheres.',
    formulaLatex: '\\frac{M_t}{M_\\infty} = k\\, t^n',
    formulaPlain: 'Fraction Released = k × t^n (apply to first 60% release data)',
    variables: [
      { key: 'kConst', symbol: 'k', label: 'Kinetic constant (k)', description: 'Structural/geometric constant (h^-n)', unitFamily: 'none', defaultUnit: 'h⁻ⁿ', exampleValue: 0.2, min: 0 },
      { key: 'timeH', symbol: 't', label: 'Time (t)', description: 'Release time (h)', unitFamily: 'time', defaultUnit: 'h', exampleValue: 4, exclusiveMin: 0 },
      { key: 'exponentN', symbol: 'n', label: 'Diffusional exponent (n)', description: 'Slope of log(Mt/M∞) vs log(t)', unitFamily: 'none', defaultUnit: '', exampleValue: 0.65, exclusiveMin: 0, max: 2 },
    ],
    outputUnit: '% Released',
    assumptions: ['Valid strictly for the first 60% of the fractional release curve (Mt/M∞ <= 0.60); cylindrical geometry thresholds shown.'],
    limitations: ['Threshold values of n depend on geometry (slab: 0.5/1.0, cylinder: 0.45/0.89, sphere: 0.43/0.85).'],
    commonMistakes: ['Fitting Korsmeyer-Peppas up to 95–100% release instead of <= 60% release.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-R01', 'CALC-R03'],
    keywords: ['Korsmeyer-Peppas', 'release exponent', 'Fickian', 'anomalous transport', 'release kinetics'],
    synonyms: ['power law release'],
    abbreviations: ['n'],
    example: { scenario: 'k=0.20, t=4 h, n=0.65.', inputs: { kConst: 0.2, timeH: 4, exponentN: 0.65 }, expectedValue: 49.2458, expectedUnit: '% Released', tolerance: 0.1 },
    computeResult: (v) => {
      const frac = v.kConst * Math.pow(v.timeH, v.exponentN);
      const pct = Math.min(100, frac * 100);
      let mech = 'Fickian diffusion (n <= 0.45 for cylinders)';
      if (v.exponentN > 0.45 && v.exponentN < 0.89) mech = 'Anomalous / Non-Fickian (diffusion + polymer relaxation, 0.45 < n < 0.89)';
      else if (v.exponentN >= 0.89 && v.exponentN < 1.0) mech = 'Case-II zero-order relaxational transport (n ≈ 0.89)';
      else if (v.exponentN >= 1.0) mech = 'Super Case-II erosion/swelling transport (n >= 1.0)';
      return {
        value: pct,
        secondary: [{ label: 'Transport mechanism (cylindrical matrix)', value: mech }],
        substitution: `Mt/M∞ = ${fmt(v.kConst)} × ${fmt(v.timeH)}^${fmt(v.exponentN)}`,
        operations: `Fraction = ${fmt(frac, 4)} (${fmt(pct, 2)}%)`,
        interpretation: `Predicted release = ${fmt(pct, 2)}% via ${mech}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-R03',
    name: 'Hixson-Crowell Cube-Root Erosion Law',
    category: 'R',
    subcategory: 'Controlled Release Kinetics',
    subject: 'NDDS / Novel Drug Delivery',
    semester: 'Sem 7',
    track: ['Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates remaining drug mass W_t and % released when dissolution/erosion changes particle surface area uniformly.',
    application: 'Modeling eroding tablets and dissolving crystalline suspensions.',
    formulaLatex: 'W_0^{1/3} - W_t^{1/3} = K_{HC}\\, t',
    formulaPlain: 'Wt = (W0^(1/3) - K_HC × t)³',
    variables: [
      { key: 'w0', symbol: 'W₀', label: 'Initial drug mass / % (W0)', description: 'Starting amount (e.g. 100%)', unitFamily: 'none', defaultUnit: '%', exampleValue: 100, exclusiveMin: 0 },
      { key: 'khc', symbol: 'K_HC', label: 'Hixson-Crowell constant (K_HC)', description: 'Cube-root rate constant', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.3, min: 0 },
      { key: 'timeH', symbol: 't', label: 'Elapsed time (t)', description: 'Dissolution time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 5, min: 0 },
    ],
    outputUnit: '% Released',
    assumptions: ['Isometric particles maintaining geometric shape during dissolution/erosion.'],
    limitations: ['When K_HC·t >= W0^(1/3), 100% has dissolved.'],
    commonMistakes: ['Subtracting linear % instead of cube roots.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-R01', 'CALC-R02', 'CALC-C08'],
    keywords: ['Hixson-Crowell', 'cube root law', 'erosion', 'release kinetics'],
    synonyms: ['cube root dissolution'],
    abbreviations: ['K_HC'],
    example: { scenario: 'W0=100%, K_HC=0.3 h⁻¹ at t=5 h.', inputs: { w0: 100, khc: 0.3, timeH: 5 }, expectedValue: 69.035, expectedUnit: '% Released', tolerance: 0.1 },
    computeResult: (v) => {
      const remRoot = Math.max(0, Math.cbrt(v.w0) - v.khc * v.timeH);
      const wt = Math.pow(remRoot, 3);
      const pctRel = ((v.w0 - wt) / v.w0) * 100;
      return {
        value: pctRel,
        secondary: [{ label: 'Remaining undissolved (Wt)', value: fmt(wt, 2), unit: '%' }],
        substitution: `Wt^(1/3) = ${fmt(Math.cbrt(v.w0), 4)} - (${fmt(v.khc)} × ${fmt(v.timeH)}) = ${fmt(remRoot, 4)}`,
        operations: `Wt = ${fmt(wt, 3)}%; % Released = ${fmt(pctRel, 2)}%`,
        interpretation: `At t = ${fmt(v.timeH)} h, ${fmt(pctRel, 2)}% has dissolved (${fmt(wt, 2)}% remaining).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-R04',
    name: 'Dissolution Efficiency (DE %)',
    category: 'R',
    subcategory: 'Dissolution Comparison',
    subject: 'NDDS / Biopharmaceutics',
    semester: 'Sem 7',
    track: ['Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates Khan Dissolution Efficiency (DE%) = (AUC_0-t / (100% × t)) × 100 across 4 time points.',
    application: 'Model-independent single-value comparison of immediate vs sustained-release dissolution curves.',
    formulaLatex: 'DE\\% = \\frac{\\int_0^t y\\, dt}{y_{100} \\cdot t} \\times 100',
    formulaPlain: 'DE% = (Trapezoidal_AUC_of_%Release_0_to_t / (100 × t_final)) × 100',
    variables: [
      { key: 't1', symbol: 't₁', label: 'Time 1 (h or min)', description: 'First time > 0', unitFamily: 'none', defaultUnit: 'min', exampleValue: 15, exclusiveMin: 0 },
      { key: 'q1', symbol: 'Q₁', label: '% Released at t1', description: 'Cumulative % at t1', unitFamily: 'none', defaultUnit: '%', exampleValue: 40, min: 0, max: 100 },
      { key: 't2', symbol: 't₂', label: 'Time 2', description: 'Second time (> t1)', unitFamily: 'none', defaultUnit: 'min', exampleValue: 30, exclusiveMin: 0 },
      { key: 'q2', symbol: 'Q₂', label: '% Released at t2', description: 'Cumulative % at t2', unitFamily: 'none', defaultUnit: '%', exampleValue: 70, min: 0, max: 100 },
      { key: 't3', symbol: 't₃', label: 'Final Time t3', description: 'End time (> t2)', unitFamily: 'none', defaultUnit: 'min', exampleValue: 60, exclusiveMin: 0 },
      { key: 'q3', symbol: 'Q₃', label: '% Released at t3', description: 'Cumulative % at t3', unitFamily: 'none', defaultUnit: '%', exampleValue: 92, min: 0, max: 100 },
    ],
    outputUnit: '% (DE)',
    assumptions: ['Assumes Q(0) = 0% at t = 0; y100 = 100%.'],
    limitations: ['Compare DE% only at identical final duration t across formulations.'],
    commonMistakes: ['Omitting the initial triangle from (0, 0) to (t1, Q1).'],
    referenceIds: ['REF-AULTON', 'REF-SHARGEL'],
    relatedIds: ['CALC-K11', 'CALC-K12'],
    keywords: ['dissolution efficiency', 'Khan', 'DE%', 'AUC dissolution'],
    synonyms: ['DE%'],
    abbreviations: ['DE%'],
    example: { scenario: '(0,0), (15,40), (30,70), (60,92).', inputs: { t1: 15, q1: 40, t2: 30, q2: 70, t3: 60, q3: 92 }, expectedValue: 59.25, expectedUnit: '% (DE)' },
    computeResult: (v) => {
      if (v.t2 <= v.t1 || v.t3 <= v.t2) throw new Error('Times must be strictly increasing: 0 < t1 < t2 < t3.');
      const auc = 0.5 * v.q1 * v.t1 + 0.5 * (v.q1 + v.q2) * (v.t2 - v.t1) + 0.5 * (v.q2 + v.q3) * (v.t3 - v.t2);
      const rect = 100 * v.t3;
      const de = (auc / rect) * 100;
      return {
        value: de,
        secondary: [{ label: 'Dissolution AUC (0 to t3)', value: fmt(auc, 2), unit: '%·time' }],
        substitution: `AUC = ${fmt(auc, 2)}; Ideal 100% Rectangle = 100 × ${fmt(v.t3)} = ${fmt(rect)}`,
        operations: `DE% = (${fmt(auc, 2)} / ${fmt(rect)}) × 100 = ${fmt(de, 2)}%`,
        interpretation: `Dissolution Efficiency up to t = ${fmt(v.t3)} is ${fmt(de, 2)}%.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-R05',
    name: 'Transdermal Permeability Coefficient (Kp) & Lag Time',
    category: 'R',
    subcategory: 'Transdermal Delivery',
    subject: 'NDDS',
    semester: 'Sem 7',
    track: ['Research', 'Advanced'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates steady-state transdermal flux Jss, permeability coefficient Kp, and estimated diffusion coefficient D from Franz cell slope & lag time.',
    application: 'In vitro Franz diffusion cell permeation evaluation of patches and gels.',
    formulaLatex: 'J_{ss} = \\frac{\\text{Slope}}{A_{\\text{cell}}}, \\quad K_p = \\frac{J_{ss}}{C_d}, \\quad D = \\frac{h^2}{6\\, t_{\\text{lag}}}',
    formulaPlain: 'Jss = (dQ/dt) / Area; Kp = Jss / C_donor; D = h² / (6 × t_lag)',
    variables: [
      { key: 'slopeMcgH', symbol: 'dQ/dt', label: 'Steady-state permeation slope (µg/h)', description: 'Linear slope of cumulative µg permeated vs time', unitFamily: 'none', defaultUnit: 'µg/h', exampleValue: 45, min: 0 },
      { key: 'cellAreaCm2', symbol: 'A', label: 'Diffusion cell area (cm²)', description: 'Exposed membrane/skin area', unitFamily: 'area', defaultUnit: 'cm2', exampleValue: 1.5, exclusiveMin: 0 },
      { key: 'donorMcgMl', symbol: 'C_d', label: 'Donor concentration (µg/mL)', description: 'Applied donor drug concentration', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 5000, exclusiveMin: 0 },
      { key: 'lagTimeH', symbol: 't_lag', label: 'Lag time (x-intercept, h)', description: 'Time intercept of steady-state line', unitFamily: 'time', defaultUnit: 'h', exampleValue: 1.5, exclusiveMin: 0 },
      { key: 'memThickCm', symbol: 'h', label: 'Skin / membrane thickness (cm)', description: 'Stratum corneum/membrane thickness', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 0.002, exclusiveMin: 0 },
    ],
    outputUnit: 'cm/h (Kp)',
    assumptions: ['Sink receptor conditions maintained throughout Franz cell sampling.'],
    limitations: ['Skin thickness h is an effective path length (often tortuous in stratum corneum).'],
    commonMistakes: ['Dividing slope by donor concentration before dividing by diffusion cell area A.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-C09', 'CALC-R01'],
    keywords: ['Franz diffusion cell', 'transdermal', 'Kp', 'permeability', 'lag time', 'flux'],
    synonyms: ['skin permeation'],
    abbreviations: ['Kp', 'Jss'],
    example: { scenario: 'Slope=45 mcg/h, Area=1.5 cm², Cd=5000 mcg/mL, t_lag=1.5 h, h=0.002 cm.', inputs: { slopeMcgH: 45, cellAreaCm2: 1.5, donorMcgMl: 5000, lagTimeH: 1.5, memThickCm: 0.002 }, expectedValue: 0.006, expectedUnit: 'cm/h (Kp)', tolerance: 0.0005 },
    computeResult: (v) => {
      const jss = v.slopeMcgH / v.cellAreaCm2;
      const kp = jss / v.donorMcgMl;
      const diffD = (v.memThickCm * v.memThickCm) / (6 * v.lagTimeH);
      return {
        value: kp,
        secondary: [
          { label: 'Steady-state flux (Jss)', value: fmt(jss, 2), unit: 'µg/(cm²·h)' },
          { label: 'Apparent diffusivity (D)', value: diffD.toExponential(3), unit: 'cm²/h' },
        ],
        substitution: `Jss = ${fmt(v.slopeMcgH)} / ${fmt(v.cellAreaCm2)} = ${fmt(jss, 2)}; Kp = ${fmt(jss, 2)} / ${fmt(v.donorMcgMl)}`,
        operations: `Kp = ${fmt(kp, 5)} cm/h; D = ${diffD.toExponential(3)} cm²/h`,
        interpretation: `Steady-state flux Jss = ${fmt(jss, 2)} µg/(cm²·h), permeability Kp = ${fmt(kp, 5)} cm/h.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-R06',
    name: 'Nanoparticle Polydispersity Index (PDI) & Size Span',
    category: 'R',
    subcategory: 'Nanomedicine Characterization',
    subject: 'NDDS',
    semester: 'Sem 7',
    track: ['Research'],
    difficulty: 'Beginner',
    shortDescription: 'Computes Dynamic Light Scattering (DLS) Polydispersity Index PDI = (σ / Z_avg)² and laser-diffraction Span.',
    application: 'Evaluating uniformity of liposomes, SLNs, NLCs, and polymeric nanoparticles (monodisperse target PDI <= 0.3).',
    formulaLatex: 'PDI = \\left(\\frac{\\sigma}{d_{Z\\text{-avg}}}\\right)^2, \\quad \\text{Span} = \\frac{D_{90} - D_{10}}{D_{50}}',
    formulaPlain: 'PDI = (SD / Z_avg)²; Span = (D90 - D10) / D50',
    variables: [
      { key: 'zAvgNm', symbol: 'Z_avg', label: 'Mean particle diameter (Z-avg)', description: 'Hydrodynamic mean diameter (nm)', unitFamily: 'length', defaultUnit: 'nm', exampleValue: 150, exclusiveMin: 0 },
      { key: 'sigmaNm', symbol: 'σ', label: 'Distribution width / SD', description: 'Peak standard deviation (nm)', unitFamily: 'length', defaultUnit: 'nm', exampleValue: 45, min: 0 },
      { key: 'd10', symbol: 'D₁₀', label: '10th percentile (D10)', description: 'Optional D10 for Span', unitFamily: 'length', defaultUnit: 'nm', exampleValue: 100, min: 0 },
      { key: 'd50', symbol: 'D₅₀', label: 'Median diameter (D50)', description: 'Optional D50 for Span', unitFamily: 'length', defaultUnit: 'nm', exampleValue: 145, exclusiveMin: 0 },
      { key: 'd90', symbol: 'D₉₀', label: '90th percentile (D90)', description: 'Optional D90 for Span', unitFamily: 'length', defaultUnit: 'nm', exampleValue: 210, min: 0 },
    ],
    outputUnit: 'PDI',
    assumptions: ['Single-peak Gaussian DLS cumulants approximation for PDI = (σ / d)².'],
    limitations: ['PDI < 0.05 = highly monodisperse; 0.05–0.3 = acceptable uniform nanoformulation; > 0.5 = broad/polydisperse.'],
    commonMistakes: ['Forgetting to square (σ / Z_avg).'],
    referenceIds: ['REF-AULTON'],
    relatedIds: ['CALC-T01', 'CALC-C12'],
    keywords: ['PDI', 'polydispersity index', 'nanoparticles', 'DLS', 'liposomes', 'span'],
    synonyms: ['DLS polydispersity'],
    abbreviations: ['PDI'],
    example: { scenario: 'Z-avg = 150 nm, σ = 45 nm, D10=100, D50=145, D90=210.', inputs: { zAvgNm: 150, sigmaNm: 45, d10: 100, d50: 145, d90: 210 }, expectedValue: 0.09, expectedUnit: 'PDI' },
    computeResult: (v) => {
      const pdi = Math.pow(v.sigmaNm / v.zAvgNm, 2);
      const span = (v.d90 - v.d10) / v.d50;
      return {
        value: pdi,
        secondary: [{ label: 'Distribution Span ((D90-D10)/D50)', value: fmt(span, 3) }],
        substitution: `PDI = (${fmt(v.sigmaNm)} / ${fmt(v.zAvgNm)})²; Span = (${fmt(v.d90)} - ${fmt(v.d10)}) / ${fmt(v.d50)}`,
        operations: `PDI = ${fmt(pdi, 4)}; Span = ${fmt(span, 3)}`,
        interpretation: `PDI = ${fmt(pdi, 3)} (${pdi <= 0.3 ? 'uniform narrow size distribution <= 0.3' : 'broad polydisperse distribution > 0.3'}); Span = ${fmt(span, 2)}.`,
      };
    },
  }),

  // Category T: Pharmaceutical Research & Development (6)
  defineCalculation({
    id: 'CALC-T01',
    name: 'Nanoparticle / Microsphere Entrapment Efficiency (% EE)',
    category: 'T',
    subcategory: 'Formulation R&D',
    subject: 'Formulation R&D',
    semester: 'Sem 7 / 8',
    track: ['Research', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates % Encapsulation / Entrapment Efficiency from total initial drug added and unentrapped free drug in supernatant.',
    application: 'Optimizing liposomes, PLGA nanoparticles, SLNs, and alginate beads.',
    formulaLatex: '\\%EE = \\frac{W_{\\text{total}} - W_{\\text{free}}}{W_{\\text{total}}} \\times 100',
    formulaPlain: '%EE = ((Total_Drug - Free_Unentrapped_Drug) / Total_Drug) × 100',
    variables: [
      { key: 'totalDrugMg', symbol: 'W_tot', label: 'Total drug added in formulation', description: 'Initial drug weight fed', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 50, exclusiveMin: 0 },
      { key: 'freeDrugMg', symbol: 'W_free', label: 'Free (unentrapped) drug in supernatant', description: 'Drug remaining unencapsulated after centrifugation/dialysis', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 7.5, min: 0 },
    ],
    outputUnit: '% EE',
    assumptions: ['Complete separation of free drug from nanoparticles without particle rupture.'],
    limitations: ['Confirm mass balance via direct particle lysis method when possible.'],
    commonMistakes: ['Dividing by polymer weight (which gives Drug Loading %DL) instead of total drug added (%EE).'],
    referenceIds: ['REF-AULTON', 'REF-LACHMAN'],
    relatedIds: ['CALC-T02', 'CALC-R06'],
    keywords: ['entrapment efficiency', 'encapsulation efficiency', 'nanoparticles', 'liposomes'],
    synonyms: ['%EE', 'encapsulation'],
    abbreviations: ['%EE'],
    example: { scenario: '50 mg drug added, 7.5 mg free in supernatant.', inputs: { totalDrugMg: 50, freeDrugMg: 7.5 }, expectedValue: 85, expectedUnit: '% EE' },
    computeResult: (v) => {
      if (v.freeDrugMg > v.totalDrugMg) throw new Error('Free drug cannot exceed total drug added.');
      const entrapped = v.totalDrugMg - v.freeDrugMg;
      const ee = (entrapped / v.totalDrugMg) * 100;
      return {
        value: ee,
        secondary: [{ label: 'Entrapped drug mass', value: fmt(entrapped, 2), unit: 'mg' }],
        substitution: `Entrapped = ${fmt(v.totalDrugMg)} - ${fmt(v.freeDrugMg)} = ${fmt(entrapped, 2)} mg; %EE = (${fmt(entrapped, 2)} / ${fmt(v.totalDrugMg)}) × 100`,
        operations: `%EE = ${fmt(ee, 2)}%`,
        interpretation: `Entrapment Efficiency = ${fmt(ee, 2)}% (${fmt(entrapped, 2)} mg successfully encapsulated).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-T02',
    name: 'Drug Loading Capacity (% DL)',
    category: 'T',
    subcategory: 'Formulation R&D',
    subject: 'Formulation R&D',
    semester: 'Sem 7 / 8',
    track: ['Research', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates actual % w/w drug loading relative to total recovered carrier + entrapped drug nanoparticle weight.',
    application: 'Determining mass of lyophilized nanoparticles/microspheres needed per patient dose.',
    formulaLatex: '\\%DL = \\frac{W_{\\text{entrapped drug}}}{W_{\\text{total nanoparticles}}} \\times 100',
    formulaPlain: '%DL = (Entrapped Drug Mass / Total Carrier+Drug Mass) × 100',
    variables: [
      { key: 'entrappedMg', symbol: 'W_drug', label: 'Entrapped drug weight', description: 'Actual drug quantified inside carrier', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 42.5, min: 0 },
      { key: 'carrierTotalMg', symbol: 'W_NP', label: 'Total lyophilized nanoparticle/carrier weight', description: 'Polymer/lipid + entrapped drug weight', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 250, exclusiveMin: 0 },
    ],
    outputUnit: '% DL',
    assumptions: ['Residual cryoprotectant accounted for if weighing lyophilized cake.'],
    limitations: ['Cannot exceed 100%.'],
    commonMistakes: ['Confusing %DL (drug per total carrier weight) with %EE (entrapped per drug added).'],
    referenceIds: ['REF-AULTON', 'REF-LACHMAN'],
    relatedIds: ['CALC-T01', 'CALC-K08'],
    keywords: ['drug loading', 'loading capacity', 'nanoparticles', 'PLGA'],
    synonyms: ['%DL', 'payload'],
    abbreviations: ['%DL'],
    example: { scenario: '42.5 mg entrapped drug in 250 mg total nanoparticles.', inputs: { entrappedMg: 42.5, carrierTotalMg: 250 }, expectedValue: 17, expectedUnit: '% DL' },
    computeResult: (v) => {
      if (v.entrappedMg > v.carrierTotalMg) throw new Error('Entrapped drug mass cannot exceed total nanoparticle mass.');
      const dl = (v.entrappedMg / v.carrierTotalMg) * 100;
      return {
        value: dl,
        substitution: `%DL = (${fmt(v.entrappedMg)} / ${fmt(v.carrierTotalMg)}) × 100`,
        operations: `%DL = ${fmt(dl, 2)}%`,
        interpretation: `Drug Loading = ${fmt(dl, 2)}% w/w (each 100 mg of carrier delivers ${fmt(dl, 2)} mg of API).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-T03',
    name: 'Formulation Swelling Index (Hydrogels / Mucoadhesive Films)',
    category: 'T',
    subcategory: 'Formulation R&D',
    subject: 'Formulation R&D',
    semester: 'Sem 7 / 8',
    track: ['Research', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates gravimetric % Swelling Index of buccal films, hydrogels, and matrix tablets in simulated saliva/buffer.',
    application: 'Evaluating hydration rate and mucoadhesive polymer swelling.',
    formulaLatex: '\\%\\text{ Swelling Index} = \\frac{W_t - W_0}{W_0} \\times 100',
    formulaPlain: '% Swelling Index = ((Swollen Weight Wt - Dry Initial Weight W0) / W0) × 100',
    variables: [
      { key: 'w0Mg', symbol: 'W₀', label: 'Initial dry weight (W0)', description: 'Dry film/tablet weight before immersion', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 50, exclusiveMin: 0 },
      { key: 'wtMg', symbol: 'W_t', label: 'Blotted swollen weight at time t (Wt)', description: 'Weight after removing surface buffer', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 185, min: 0 },
    ],
    outputUnit: '% Swelling',
    assumptions: ['Excess surface liquid gently blotted with filter paper prior to weighing.'],
    limitations: ['Concurrent polymer erosion can cause apparent swelling index to decline at late time points.'],
    commonMistakes: ['Forgetting to subtract W0 in the numerator.'],
    referenceIds: ['REF-AULTON'],
    relatedIds: ['CALC-T04', 'CALC-T05', 'CALC-I07'],
    keywords: ['swelling index', 'hydrogel', 'buccal film', 'mucoadhesive'],
    synonyms: ['water uptake swelling'],
    abbreviations: ['%SI'],
    example: { scenario: 'Dry 50 mg swells to 185 mg.', inputs: { w0Mg: 50, wtMg: 185 }, expectedValue: 270, expectedUnit: '% Swelling' },
    computeResult: (v) => {
      const si = ((v.wtMg - v.w0Mg) / v.w0Mg) * 100;
      const ratio = v.wtMg / v.w0Mg;
      return {
        value: si,
        secondary: [{ label: 'Swelling ratio (Wt / W0)', value: fmt(ratio, 2) }],
        substitution: `%SI = ((${fmt(v.wtMg)} - ${fmt(v.w0Mg)}) / ${fmt(v.w0Mg)}) × 100`,
        operations: `%SI = ${fmt(si, 2)}% (Wt/W0 = ${fmt(ratio, 2)})`,
        interpretation: `Gravimetric Swelling Index is ${fmt(si, 1)}% (${fmt(ratio, 2)}× dry weight).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-T04',
    name: 'Moisture Uptake (%) & Moisture Loss (%) of Films / Patches',
    category: 'T',
    subcategory: 'Formulation R&D',
    subject: 'Formulation R&D',
    semester: 'Sem 7 / 8',
    track: ['Research', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates % moisture absorption (at 75–84% RH) or % moisture loss (over fused CaCl2 desiccator) of transdermal/buccal films.',
    application: 'Assessing plasticizer hygroscopicity and physical stability of polymeric films.',
    formulaLatex: '\\%\\text{ Uptake} = \\frac{W_f - W_i}{W_i} \\times 100, \\quad \\%\\%\\text{ Loss} = \\frac{W_i - W_f}{W_i} \\times 100',
    formulaPlain: '% Moisture Change = (|Final Wt - Initial Wt| / Initial Wt) × 100',
    variables: [
      { key: 'wInitMg', symbol: 'W_i', label: 'Initial film weight', description: 'Weight prior to desiccator/humidity chamber storage', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 200, exclusiveMin: 0 },
      { key: 'wFinalMg', symbol: 'W_f', label: 'Final equilibrated weight', description: 'Constant weight after 24–72 h equilibration', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 212, min: 0 },
    ],
    outputUnit: '% Change',
    assumptions: ['Stored in controlled saturated-salt humidity chamber (uptake) or CaCl2 desiccator (loss).'],
    limitations: ['Positive value indicates net moisture uptake; negative indicates moisture loss.'],
    commonMistakes: ['Dividing by final weight instead of initial weight.'],
    referenceIds: ['REF-AULTON', 'REF-LACHMAN'],
    relatedIds: ['CALC-T03', 'CALC-D18'],
    keywords: ['moisture uptake', 'moisture loss', 'transdermal patch', 'buccal film'],
    synonyms: ['moisture absorption'],
    abbreviations: [],
    example: { scenario: '200 mg film gains weight to 212 mg at high RH.', inputs: { wInitMg: 200, wFinalMg: 212 }, expectedValue: 6, expectedUnit: '% Change' },
    computeResult: (v) => {
      const signedPct = ((v.wFinalMg - v.wInitMg) / v.wInitMg) * 100;
      const mode = signedPct >= 0 ? 'Moisture Uptake' : 'Moisture Loss';
      return {
        value: signedPct,
        secondary: [{ label: 'Direction', value: mode }],
        substitution: `% = ((${fmt(v.wFinalMg)} - ${fmt(v.wInitMg)}) / ${fmt(v.wInitMg)}) × 100`,
        operations: `${mode} = ${fmt(Math.abs(signedPct), 2)}% (signed: ${signedPct >= 0 ? '+' : ''}${fmt(signedPct, 2)}%)`,
        interpretation: `${mode} of ${fmt(Math.abs(signedPct), 2)}% observed relative to initial film mass.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-T05',
    name: 'Mucoadhesive Strength (Detachment Force & Stress)',
    category: 'T',
    subcategory: 'Formulation R&D',
    subject: 'Formulation R&D',
    semester: 'Sem 7 / 8',
    track: ['Research', 'Lab'],
    difficulty: 'Intermediate',
    shortDescription: 'Converts detachment mass (g) from a modified physical balance / texture analyzer into detachment force (N) and mucoadhesive bond strength (N/cm²).',
    application: 'Characterizing buccal tablets, vaginal gels, and mucoadhesive patches on porcine/goat mucosa.',
    formulaLatex: 'F\\text{ (N)} = \\frac{m\\text{ (g)}}{1000} \\times 9.80665, \\quad \\text{Strength} = \\frac{F}{A\\text{ (cm}^2\\text{)}}',
    formulaPlain: 'Force (N) = (Detachment_Weight_g / 1000) × 9.80665; Bond Strength (N/cm²) = Force / Contact_Area (cm²)',
    variables: [
      { key: 'detachMassG', symbol: 'm', label: 'Detachment weight / mass', description: 'Water/weight added to detach film from mucosa', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 35, min: 0 },
      { key: 'areaCm2', symbol: 'A', label: 'Mucosal contact area', description: 'Film/tablet contact area (cm²)', unitFamily: 'area', defaultUnit: 'cm2', exampleValue: 1.0, exclusiveMin: 0 },
    ],
    outputUnit: 'N/cm²',
    assumptions: ['g = 9.80665 m/s²; balance zero-tared prior to mucosal contact preload.'],
    limitations: ['Sensitive to preload weight, contact time (e.g. 2–5 min), and mucosal hydration.'],
    commonMistakes: ['Reporting grams directly as Newtons without × 9.807 / 1000.'],
    referenceIds: ['REF-AULTON'],
    relatedIds: ['CALC-T03', 'CALC-T04'],
    keywords: ['mucoadhesive strength', 'detachment force', 'buccal', 'bioadhesion'],
    synonyms: ['bioadhesive force'],
    abbreviations: [],
    example: { scenario: '35 g detachment weight over 1.0 cm².', inputs: { detachMassG: 35, areaCm2: 1 }, expectedValue: 0.3432, expectedUnit: 'N/cm²', tolerance: 0.005 },
    computeResult: (v) => {
      const forceN = (v.detachMassG / 1000) * 9.80665;
      const strength = forceN / v.areaCm2;
      const dynCm2 = (v.detachMassG * 980.665) / v.areaCm2;
      return {
        value: strength,
        secondary: [
          { label: 'Detachment force (N)', value: fmt(forceN, 4), unit: 'N' },
          { label: 'Force of adhesion (dyn/cm²)', value: fmt(dynCm2, 0), unit: 'dyn/cm²' },
        ],
        substitution: `F = (${fmt(v.detachMassG)} / 1000) × 9.80665 = ${fmt(forceN, 4)} N; Strength = ${fmt(forceN, 4)} / ${fmt(v.areaCm2)}`,
        operations: `Strength = ${fmt(strength, 4)} N/cm² (${fmt(dynCm2, 0)} dyn/cm²)`,
        interpretation: `Mucoadhesive bond strength is ${fmt(strength, 4)} N/cm² (${fmt(forceN, 4)} N detachment force).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-T06',
    name: 'Drug Content Uniformity of Prepared Lab Formulations',
    category: 'T',
    subcategory: 'Formulation R&D',
    subject: 'Formulation R&D',
    semester: 'Sem 7 / 8',
    track: ['Research', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates % Drug Content in a prepared patch/film/gel/nanoparticle batch against theoretical loaded drug.',
    application: 'Verifying uniform drug incorporation across R&D batches (typical lab target 90%–110% or 95%–105%).',
    formulaLatex: '\\%\\text{ Drug Content} = \\frac{\\text{Measured Drug in Unit}}{\\text{Theoretical Drug in Unit}} \\times 100',
    formulaPlain: '% Drug Content = ((Conc (mcg/mL) × Extraction_Vol (mL) × DF / 1000) / Theoretical_Drug (mg)) × 100',
    variables: [
      { key: 'concMcgMl', symbol: 'C', label: 'Assayed solution conc. (µg/mL)', description: 'Concentration measured by UV/HPLC', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 19.6, min: 0 },
      { key: 'extVolMl', symbol: 'V_ext', label: 'Extraction solvent volume', description: 'Initial dissolution/extraction flask volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 100, exclusiveMin: 0 },
      { key: 'df', symbol: 'DF', label: 'Additional dilution factor', description: 'Further dilution multiplier (1 if none)', unitFamily: 'none', defaultUnit: '×', exampleValue: 10, exclusiveMin: 0 },
      { key: 'theoDrugMg', symbol: 'D_theo', label: 'Theoretical drug per sampled unit', description: 'Expected mg of API in sampled film/patch/aliquot', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 20, exclusiveMin: 0 },
    ],
    outputUnit: '% Drug Content',
    assumptions: ['Complete extraction/sonication of drug from polymer matrix; filtered before UV/HPLC reading.'],
    limitations: ['Verify excipient blank shows zero interference at assay wavelength.'],
    commonMistakes: ['Forgetting to divide µg by 1000 to match theoretical mg.'],
    referenceIds: ['REF-IP', 'REF-AULTON'],
    relatedIds: ['CALC-D16', 'CALC-E03', 'CALC-T01'],
    keywords: ['drug content', 'content uniformity', 'patch assay', 'film assay'],
    synonyms: ['% drug content'],
    abbreviations: ['DC'],
    example: { scenario: '19.6 mcg/mL in 100 mL × 10 DF vs 20 mg theoretical.', inputs: { concMcgMl: 19.6, extVolMl: 100, df: 10, theoDrugMg: 20 }, expectedValue: 98, expectedUnit: '% Drug Content' },
    computeResult: (v) => {
      const foundMg = (v.concMcgMl * v.extVolMl * v.df) / 1000;
      const pct = (foundMg / v.theoDrugMg) * 100;
      return {
        value: pct,
        secondary: [{ label: 'Measured drug mass', value: fmt(foundMg, 3), unit: 'mg' }],
        substitution: `Measured = (${fmt(v.concMcgMl)} × ${fmt(v.extVolMl)} × ${fmt(v.df)}) / 1000 = ${fmt(foundMg, 3)} mg`,
        operations: `% Drug Content = (${fmt(foundMg, 3)} / ${fmt(v.theoDrugMg)}) × 100 = ${fmt(pct, 2)}%`,
        interpretation: `Measured drug content is ${fmt(foundMg, 2)} mg, or ${fmt(pct, 2)}% of theoretical loading.`,
      };
    },
  }),
];
