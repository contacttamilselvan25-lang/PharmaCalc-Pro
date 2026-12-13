import { fmt } from '../../engine/stepBuilder';
import type { CalculationDef } from '../../types/pharma';
import { defineCalculation } from './helpers';

export const INDUSTRIAL_ENGINEERING_CALCULATIONS: CalculationDef[] = [
  // Category K: Industrial Pharmacy (12)
  defineCalculation({
    id: 'CALC-K01',
    name: 'Tablet Weight Variation (% Deviation from Mean)',
    category: 'K',
    subcategory: 'Tablet Quality Control',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Essential', 'QC', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates % deviation of an individual tablet from the 20-tablet mean and evaluates IP/USP tolerances.',
    application: 'In-process tablet compression QC per IP (<=80 mg: ±10%, 80–250 mg: ±7.5%, >=250 mg: ±5%) & USP (<=130 mg: ±10%, 130–324 mg: ±7.5%, >324 mg: ±5%).',
    formulaLatex: '\\%\\text{ Deviation} = \\frac{W_{\\text{indiv}} - W_{\\text{mean}}}{W_{\\text{mean}}} \\times 100',
    formulaPlain: '% Deviation = ((W_individual - W_mean) / W_mean) × 100',
    variables: [
      { key: 'wIndivMg', symbol: 'W_i', label: 'Individual tablet weight', description: 'Weight of tested tablet', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 515, min: 0 },
      { key: 'wMeanMg', symbol: 'W_mean', label: 'Mean weight (20 tablets)', description: 'Average tablet weight', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, exclusiveMin: 0 },
    ],
    outputUnit: '%',
    assumptions: ['At most 2 of 20 tablets may exceed the IP/USP percentage limit, and none may exceed double the limit.'],
    limitations: ['Assesses single-unit deviation against mean; check all 20 individual weights in QC.'],
    commonMistakes: ['Confusing IP weight cutoffs (80 / 250 mg) with USP cutoffs (130 / 324 mg).'],
    referenceIds: ['REF-LACHMAN', 'REF-IP', 'REF-USP'],
    relatedIds: ['CALC-K02', 'CALC-K03', 'CALC-D16'],
    keywords: ['weight variation', 'tablet QC', 'uniformity of weight'],
    synonyms: ['mass variation'],
    abbreviations: [],
    example: { scenario: 'Tablet = 515 mg, Mean = 500 mg.', inputs: { wIndivMg: 515, wMeanMg: 500 }, expectedValue: 3, expectedUnit: '%' },
    computeResult: (v) => {
      const dev = ((v.wIndivMg - v.wMeanMg) / v.wMeanMg) * 100;
      const absDev = Math.abs(dev);
      const ipLimit = v.wMeanMg < 80 ? 10 : v.wMeanMg <= 250 ? 7.5 : 5;
      const uspLimit = v.wMeanMg <= 130 ? 10 : v.wMeanMg <= 324 ? 7.5 : 5;
      return {
        value: dev,
        secondary: [
          { label: 'IP tolerance limit (±)', value: `±${ipLimit}%`, unit: absDev <= ipLimit ? 'Within IP limit' : 'Exceeds IP limit' },
          { label: 'USP tolerance limit (±)', value: `±${uspLimit}%`, unit: absDev <= uspLimit ? 'Within USP limit' : 'Exceeds USP limit' },
        ],
        substitution: `% Dev = ((${fmt(v.wIndivMg)} - ${fmt(v.wMeanMg)}) / ${fmt(v.wMeanMg)}) × 100`,
        operations: `% Dev = ${fmt(dev, 2)}%`,
        interpretation: `Deviation is ${dev >= 0 ? '+' : ''}${fmt(dev, 2)}% (IP limit ±${ipLimit}%, USP limit ±${uspLimit}%).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K02',
    name: 'Tablet Friability (% Weight Loss)',
    category: 'K',
    subcategory: 'Tablet Quality Control',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Essential', 'QC', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates % friability weight loss after 100 rotations (4 min at 25 rpm) in a Roche friabilator.',
    application: 'Testing mechanical abrasion resistance of uncoated compressed tablets (USP/IP limit <= 1.0%).',
    formulaLatex: '\\%\\text{ Friability} = \\frac{W_1 - W_2}{W_1} \\times 100',
    formulaPlain: '% Friability = ((Initial Weight W1 - Final Dedusted Weight W2) / W1) × 100',
    variables: [
      { key: 'wInitialG', symbol: 'W₁', label: 'Initial dedusted weight', description: 'Combined weight of sample tablets (~6.5 g or 10 tablets)', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 6.5, exclusiveMin: 0 },
      { key: 'wFinalG', symbol: 'W₂', label: 'Final dedusted weight', description: 'Weight after 100 drum revolutions', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 6.46, min: 0 },
    ],
    outputUnit: '%',
    assumptions: ['No cracked, cleaved, or broken tablets observed after test.'],
    limitations: ['Capping/lamination automatically fails the test regardless of % loss < 1.0%.'],
    commonMistakes: ['Dividing by final weight W2 instead of initial weight W1, or failing to dedust tablets.'],
    referenceIds: ['REF-LACHMAN', 'REF-IP', 'REF-USP'],
    relatedIds: ['CALC-K01', 'CALC-K04'],
    keywords: ['friability', 'Roche friabilator', 'tablet hardness', '1% limit'],
    synonyms: ['tablet abrasion loss'],
    abbreviations: [],
    example: { scenario: 'W1 = 6.50 g, W2 = 6.46 g.', inputs: { wInitialG: 6.5, wFinalG: 6.46 }, expectedValue: 0.6154, expectedUnit: '%', tolerance: 0.01 },
    computeResult: (v) => {
      if (v.wFinalG > v.wInitialG) throw new Error('Final weight W2 cannot exceed initial weight W1.');
      const friab = ((v.wInitialG - v.wFinalG) / v.wInitialG) * 100;
      return {
        value: friab,
        secondary: [{ label: 'Compendial limit (<= 1.0%)', value: friab <= 1.0 ? 'PASS (<= 1.0%)' : 'FAIL (> 1.0%)' }],
        substitution: `% Friability = ((${fmt(v.wInitialG, 4)} - ${fmt(v.wFinalG, 4)}) / ${fmt(v.wInitialG, 4)}) × 100`,
        operations: `% Friability = ${fmt(friab, 3)}%`,
        interpretation: `Friability is ${fmt(friab, 2)}% (${friab <= 1.0 ? 'passes standard <= 1.0% limit if no broken tablets' : 'exceeds 1.0% limit'}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K03',
    name: 'Content Uniformity Acceptance Value (AV — USP <905>)',
    category: 'K',
    subcategory: 'Tablet Quality Control',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['QC', 'Advanced'],
    difficulty: 'Advanced',
    shortDescription: 'Computes USP <905> Uniformity of Dosage Units Acceptance Value (AV) for L1 (n=10, k=2.4) or L2 (n=30, k=2.0).',
    application: 'Regulatory Content Uniformity testing of tablets/capsules (L1 target AV <= 15.0).',
    formulaLatex: 'AV = |M - \\bar{X}| + k\\, s',
    formulaPlain: 'AV = |M - Mean %LC| + k × s (where T <= 101.5%: M=98.5 if Xbar<98.5, M=101.5 if Xbar>101.5, else M=Xbar)',
    variables: [
      { key: 'meanPct', symbol: 'X̄', label: 'Mean % label claim (X̄)', description: 'Average individual % content of tested units', unitFamily: 'none', defaultUnit: '% LC', exampleValue: 97.5, min: 0, max: 200 },
      { key: 'sdPct', symbol: 's', label: 'Sample standard deviation (s)', description: 'SD of individual % label claims', unitFamily: 'none', defaultUnit: '%', exampleValue: 2.2, min: 0 },
      { key: 'kConst', symbol: 'k', label: 'Acceptability constant k (2.4 for n=10, 2.0 for n=30)', description: 'USP <905> multiplier', unitFamily: 'none', defaultUnit: '', exampleValue: 2.4, min: 2, max: 2.4 },
    ],
    outputUnit: 'AV',
    assumptions: ['Target test value T <= 101.5% (standard USP <905> Case 1).'],
    limitations: ['If AV > 15.0 at n=10 (L1), proceed to n=30 (L2) and verify no unit falls outside [0.75M, 1.25M].'],
    commonMistakes: ['Using M = 100% instead of the indifference zone [98.5%, 101.5%].'],
    referenceIds: ['REF-USP', 'REF-IP'],
    relatedIds: ['CALC-K01', 'CALC-D16'],
    keywords: ['acceptance value', 'USP 905', 'content uniformity', 'AV'],
    synonyms: ['uniformity of dosage units'],
    abbreviations: ['AV', 'CU'],
    example: { scenario: 'Mean=97.5% LC, s=2.2%, n=10 (k=2.4).', inputs: { meanPct: 97.5, sdPct: 2.2, kConst: 2.4 }, expectedValue: 6.28, expectedUnit: 'AV', tolerance: 0.05 },
    computeResult: (v) => {
      let m = v.meanPct;
      if (v.meanPct < 98.5) m = 98.5;
      else if (v.meanPct > 101.5) m = 101.5;
      const av = Math.abs(m - v.meanPct) + v.kConst * v.sdPct;
      return {
        value: av,
        secondary: [
          { label: 'Reference value M', value: fmt(m, 2), unit: '%' },
          { label: 'L1 Criterion (AV <= 15.0)', value: av <= 15 ? 'PASS (<= 15.0)' : 'EXCEEDS 15.0 (Test L2)' },
        ],
        substitution: `M = ${fmt(m, 2)}%; AV = |${fmt(m, 2)} - ${fmt(v.meanPct, 2)}| + (${fmt(v.kConst, 1)} × ${fmt(v.sdPct, 2)})`,
        operations: `AV = ${fmt(Math.abs(m - v.meanPct), 2)} + ${fmt(v.kConst * v.sdPct, 2)} = ${fmt(av, 2)}`,
        interpretation: `USP <905> Acceptance Value AV = ${fmt(av, 2)} (${av <= 15 ? 'meets L1 criterion <= 15.0' : 'exceeds 15.0'}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K04',
    name: 'Tablet Tensile Strength (σt = 2F / (π D t))',
    category: 'K',
    subcategory: 'Tablet Mechanical Strength',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Research', 'Industrial'],
    difficulty: 'Intermediate',
    shortDescription: 'Normalizes diametral tablet breaking force F into size-independent tensile strength σt (MPa).',
    application: 'Comparing mechanical strength across different tablet diameters and thicknesses (target typically >= 1.5–2.0 MPa).',
    formulaLatex: '\\sigma_t = \\frac{2\\, F}{\\pi \\cdot D \\cdot t}',
    formulaPlain: 'Tensile Strength (MPa) = (2 × Force F (N)) / (pi × Diameter D (mm) × Thickness t (mm))',
    variables: [
      { key: 'forceN', symbol: 'F', label: 'Diametral crushing force', description: 'Hardness tester breaking force (1 kp ≈ 9.807 N)', unitFamily: 'force', defaultUnit: 'N', exampleValue: 80, min: 0 },
      { key: 'diameterMm', symbol: 'D', label: 'Tablet diameter', description: 'Flat-faced circular diameter', unitFamily: 'length', defaultUnit: 'mm', exampleValue: 10, exclusiveMin: 0 },
      { key: 'thicknessMm', symbol: 't', label: 'Tablet thickness', description: 'Axial tablet thickness', unitFamily: 'length', defaultUnit: 'mm', exampleValue: 3.5, exclusiveMin: 0 },
    ],
    outputUnit: 'MPa',
    assumptions: ['Flat-faced cylindrical tablet failing in pure tension along the loaded diameter.'],
    limitations: ['Convex/capsule-shaped tablets require modified Fell-Newton geometry equations.'],
    commonMistakes: ['Entering hardness in kp/kgf without converting to Newtons (1 N/mm² = 1 MPa).'],
    referenceIds: ['REF-AULTON', 'REF-LACHMAN'],
    relatedIds: ['CALC-K02', 'CALC-K05'],
    keywords: ['tensile strength', 'tablet hardness', 'diametral compression', 'MPa'],
    synonyms: ['Fell-Newton tensile strength'],
    abbreviations: ['σt', 'MPa'],
    example: { scenario: 'F = 80 N, D = 10 mm, t = 3.5 mm.', inputs: { forceN: 80, diameterMm: 10, thicknessMm: 3.5 }, expectedValue: 1.4551, expectedUnit: 'MPa', tolerance: 0.01 },
    computeResult: (v) => {
      const mpa = (2 * v.forceN) / (Math.PI * v.diameterMm * v.thicknessMm);
      return {
        value: mpa,
        substitution: `σt = (2 × ${fmt(v.forceN)}) / (π × ${fmt(v.diameterMm)} × ${fmt(v.thicknessMm)})`,
        operations: `σt = ${fmt(2 * v.forceN)} / ${fmt(Math.PI * v.diameterMm * v.thicknessMm, 3)} = ${fmt(mpa, 4)} MPa`,
        interpretation: `Tablet tensile strength is ${fmt(mpa, 3)} MPa (1 MPa = 1 N/mm²).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K05',
    name: 'Heckel Equation Tablet Compaction Analysis',
    category: 'K',
    subcategory: 'Tablet Compaction Physics',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Research'],
    difficulty: 'Advanced',
    shortDescription: 'Computes Heckel compression parameter ln(1 / (1 - D)) and derives Mean Yield Pressure Py = 1 / k.',
    application: 'Characterizing plastic deformation vs brittle fracture of excipients during tableting.',
    formulaLatex: '\\ln\\left(\\frac{1}{1 - D}\\right) = k\\, P + A, \\quad P_y = \\frac{1}{k}',
    formulaPlain: 'Heckel Value = ln(1 / (1 - Relative_Density_D)); Mean Yield Pressure Py = 1 / slope k',
    variables: [
      { key: 'relDensityD', symbol: 'D', label: 'Relative density (ρ_tablet / ρ_true)', description: 'Solid fraction of compact (0 < D < 1)', unitFamily: 'none', defaultUnit: '', exampleValue: 0.85, exclusiveMin: 0, max: 0.9999 },
      { key: 'slopeK', symbol: 'k', label: 'Heckel linear slope (k)', description: 'Slope of ln(1/(1-D)) vs Pressure P (MPa⁻¹)', unitFamily: 'none', defaultUnit: 'MPa⁻¹', exampleValue: 0.012, exclusiveMin: 0 },
    ],
    outputUnit: 'MPa (Yield Pressure Py)',
    assumptions: ['Linear Heckel region (typically 50–150 MPa) obeying first-order void-reduction kinetics.'],
    limitations: ['Low Py indicates soft/plastic material (e.g. MCC); high Py indicates hard/brittle material (e.g. DCP).'],
    commonMistakes: ['Using % porosity directly instead of solid fraction D = 1 - porosity.'],
    referenceIds: ['REF-AULTON'],
    relatedIds: ['CALC-C05', 'CALC-K04'],
    keywords: ['Heckel plot', 'yield pressure', 'compaction', 'plastic deformation'],
    synonyms: ['Heckel parameter'],
    abbreviations: ['Py'],
    example: { scenario: 'Relative density D=0.85, Heckel slope k=0.012 MPa⁻¹.', inputs: { relDensityD: 0.85, slopeK: 0.012 }, expectedValue: 83.3333, expectedUnit: 'MPa (Yield Pressure Py)', tolerance: 0.1 },
    computeResult: (v) => {
      const heckelY = Math.log(1 / (1 - v.relDensityD));
      const py = 1 / v.slopeK;
      return {
        value: py,
        secondary: [
          { label: 'Heckel parameter ln(1/(1-D))', value: fmt(heckelY, 4) },
          { label: 'Compact porosity (%)', value: fmt((1 - v.relDensityD) * 100, 2), unit: '%' },
        ],
        substitution: `Heckel Y = ln(1 / (1 - ${fmt(v.relDensityD)})) = ${fmt(heckelY, 4)}; Py = 1 / ${fmt(v.slopeK, 4)}`,
        operations: `Py = ${fmt(py, 2)} MPa`,
        interpretation: `Mean Yield Pressure Py = ${fmt(py, 2)} MPa (Heckel value = ${fmt(heckelY, 3)} at ${fmt(v.relDensityD * 100, 1)}% solid fraction).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K06',
    name: 'Tablet Coating Solid Gain (% Weight Gain)',
    category: 'K',
    subcategory: 'Tablet Coating',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Industrial'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates percentage coating weight gain and required polymer solids suspension batch size.',
    application: 'Film coating (2–4% weight gain) and enteric coating (6–10% weight gain) of tablet cores.',
    formulaLatex: '\\%\\text{ Weight Gain} = \\frac{W_{\\text{coated}} - W_{\\text{core}}}{W_{\\text{core}}} \\times 100',
    formulaPlain: '% Weight Gain = ((Coated Tablet Wt - Uncoated Core Wt) / Uncoated Core Wt) × 100',
    variables: [
      { key: 'coreWtMg', symbol: 'W_core', label: 'Uncoated core tablet weight', description: 'Mean weight of uncoated core', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 400, exclusiveMin: 0 },
      { key: 'coatedWtMg', symbol: 'W_coat', label: 'Coated tablet weight', description: 'Mean weight after drying coat', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 414, exclusiveMin: 0 },
    ],
    outputUnit: '%',
    assumptions: ['Core moisture content unchanged after coating equilibration.'],
    limitations: ['To calculate suspension volume for pan spray, account for % solids and spray gun efficiency (~80–90%).'],
    commonMistakes: ['Dividing by coated tablet weight instead of uncoated core weight.'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-K01', 'CALC-K08'],
    keywords: ['tablet coating', 'weight gain', 'film coating', 'enteric coating'],
    synonyms: ['coating solid gain'],
    abbreviations: [],
    example: { scenario: '400 mg core coated to 414 mg.', inputs: { coreWtMg: 400, coatedWtMg: 414 }, expectedValue: 3.5, expectedUnit: '%' },
    computeResult: (v) => {
      if (v.coatedWtMg < v.coreWtMg) throw new Error('Coated weight cannot be less than core weight.');
      const gainMg = v.coatedWtMg - v.coreWtMg;
      const pct = (gainMg / v.coreWtMg) * 100;
      return {
        value: pct,
        secondary: [{ label: 'Coat mass per tablet', value: fmt(gainMg, 2), unit: 'mg' }],
        substitution: `% Gain = ((${fmt(v.coatedWtMg)} - ${fmt(v.coreWtMg)}) / ${fmt(v.coreWtMg)}) × 100`,
        operations: `% Gain = ${fmt(pct, 2)}% (${fmt(gainMg, 2)} mg/tablet)`,
        interpretation: `Coating weight gain is ${fmt(pct, 2)}% (${fmt(gainMg, 2)} mg polymer solids per tablet).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K07',
    name: 'Granulation Binder / Granulating Fluid Requirement',
    category: 'K',
    subcategory: 'Wet Granulation',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Industrial', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates solid binder weight and granulating solution volume needed for wet granulation of a powder batch.',
    application: 'Preparing PVP/starch/HPMC binder solutions for rapid mixer granulators.',
    formulaLatex: 'W_{\\text{binder}} = W_{\\text{batch}} \\times \\frac{\\%_{\\text{binder}}}{100}, \\quad V_{\\text{sol}} = \\frac{W_{\\text{binder}}}{C_{\\text{sol}}\\% / 100}',
    formulaPlain: 'Binder Solid = Batch_Wt × (% Binder / 100); Solution Wt = Binder Solid / (% Binder Conc / 100)',
    variables: [
      { key: 'batchKg', symbol: 'W_batch', label: 'Dry powder batch mass', description: 'Total dry blend mass before granulation', unitFamily: 'mass', defaultUnit: 'kg', exampleValue: 20, exclusiveMin: 0 },
      { key: 'targetBinderPct', symbol: '%_bind', label: 'Target binder in dry granules (% w/w)', description: 'Dry binder percentage (e.g. 5% PVP K30)', unitFamily: 'none', defaultUnit: '%', exampleValue: 5, min: 0, max: 40 },
      { key: 'solConcPct', symbol: '%_sol', label: 'Binder solution concentration (% w/w)', description: 'Concentration of binder paste/solution (e.g. 10%)', unitFamily: 'none', defaultUnit: '%', exampleValue: 10, exclusiveMin: 0, max: 100 },
    ],
    outputUnit: 'kg (binder solution)',
    assumptions: ['Target binder % is based on initial dry powder mass; add extra plain solvent q.s. to granulation endpoint if needed.'],
    limitations: ['Granulating fluid demand varies with excipient porosity and mixing shear.'],
    commonMistakes: ['Confusing binder % in the final tablet (e.g. 5%) with binder solution concentration (e.g. 10% w/w).'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-K08', 'CALC-K10'],
    keywords: ['wet granulation', 'binder', 'PVP', 'starch paste'],
    synonyms: ['granulating fluid'],
    abbreviations: [],
    example: { scenario: '20 kg dry blend, 5% binder added as 10% w/w solution.', inputs: { batchKg: 20, targetBinderPct: 5, solConcPct: 10 }, expectedValue: 10, expectedUnit: 'kg (binder solution)' },
    computeResult: (v) => {
      const solidBinder = v.batchKg * (v.targetBinderPct / 100);
      const solMass = solidBinder / (v.solConcPct / 100);
      const solventMass = solMass - solidBinder;
      return {
        value: solMass,
        secondary: [
          { label: 'Dry binder solid needed', value: fmt(solidBinder, 3), unit: 'kg' },
          { label: 'Solvent (water/IPA) in solution', value: fmt(solventMass, 3), unit: 'kg' },
        ],
        substitution: `Solid binder = ${fmt(v.batchKg)} × ${fmt(v.targetBinderPct / 100)} = ${fmt(solidBinder, 3)} kg; Solution = ${fmt(solidBinder, 3)} / ${fmt(v.solConcPct / 100)}`,
        operations: `Solution = ${fmt(solMass, 3)} kg (${fmt(solventMass, 3)} kg solvent)`,
        interpretation: `Dissolve ${fmt(solidBinder, 3)} kg binder in ${fmt(solventMass, 3)} kg solvent to get ${fmt(solMass, 3)} kg of ${fmt(v.solConcPct)}% granulating solution.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K08',
    name: 'Percentage Yield of Granules / Tablets',
    category: 'K',
    subcategory: 'Batch Reconciliation',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Lab', 'Industrial'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates actual vs theoretical batch yield (%) and % process loss for GMP reconciliation.',
    application: 'Batch manufacturing record (BMR) yield reconciliation and loss investigation.',
    formulaLatex: '\\%\\text{ Yield} = \\frac{W_{\\text{actual}}}{W_{\\text{theoretical}}} \\times 100',
    formulaPlain: '% Yield = (Actual Yield / Theoretical Yield) × 100; % Loss = 100 - % Yield',
    variables: [
      { key: 'actualQty', symbol: 'Y_act', label: 'Actual yield obtained', description: 'Mass or unit count produced', unitFamily: 'none', defaultUnit: 'kg', exampleValue: 48.5, min: 0 },
      { key: 'theoQty', symbol: 'Y_theo', label: 'Theoretical batch size', description: 'Expected 100% batch output', unitFamily: 'none', defaultUnit: 'kg', exampleValue: 50, exclusiveMin: 0 },
    ],
    outputUnit: '%',
    assumptions: ['Measured after drying/dedusting at matching moisture basis.'],
    limitations: ['Yield > 100% signals weighing error, retained moisture, or line clearance issue.'],
    commonMistakes: ['Comparing wet granule weight against dry theoretical batch weight.'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-K10', 'CALC-T01'],
    keywords: ['percentage yield', 'batch reconciliation', 'process loss', 'BMR'],
    synonyms: ['batch yield'],
    abbreviations: ['BMR'],
    example: { scenario: 'Actual 48.5 kg vs Theoretical 50 kg.', inputs: { actualQty: 48.5, theoQty: 50 }, expectedValue: 97, expectedUnit: '%' },
    computeResult: (v) => {
      const yld = (v.actualQty / v.theoQty) * 100;
      const loss = 100 - yld;
      return {
        value: yld,
        secondary: [{ label: 'Process loss (%)', value: fmt(loss, 2), unit: '%' }],
        substitution: `% Yield = (${fmt(v.actualQty)} / ${fmt(v.theoQty)}) × 100`,
        operations: `% Yield = ${fmt(yld, 2)}% (Loss = ${fmt(loss, 2)}%)`,
        interpretation: `Batch yield = ${fmt(yld, 2)}% (${loss >= 0 ? `${fmt(loss, 2)}% process loss` : 'exceeds 100% — investigate moisture/reconciliation'}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K09',
    name: 'Moisture Content (% Dry Basis vs % Wet Basis)',
    category: 'K',
    subcategory: 'Drying & Granulation',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Industrial', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Computes both % Moisture Content on Dry Basis (MC_db) and Wet Basis (MC_wb / LOD).',
    application: 'Fluidized-bed and tray drying calculations in granulation.',
    formulaLatex: '\\%MC_{\\text{db}} = \\frac{W_{\\text{wet}} - W_{\\text{dry}}}{W_{\\text{dry}}} \\times 100, \\quad \\%MC_{\\text{wb}} = \\frac{W_{\\text{wet}} - W_{\\text{dry}}}{W_{\\text{wet}}} \\times 100',
    formulaPlain: '%MC_dry = ((W_wet - W_dry) / W_dry) × 100; %MC_wet = ((W_wet - W_dry) / W_wet) × 100',
    variables: [
      { key: 'wetG', symbol: 'W_wet', label: 'Wet sample weight', description: 'Weight before drying', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 12, exclusiveMin: 0 },
      { key: 'dryG', symbol: 'W_dry', label: 'Bone-dry sample weight', description: 'Constant weight after drying', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 10, exclusiveMin: 0 },
    ],
    outputUnit: '% (Dry Basis)',
    assumptions: ['Wet weight >= Bone-dry weight.'],
    limitations: ['Dry-basis moisture is used in drying rate curves (can exceed 100% in very wet cakes).'],
    commonMistakes: ['Confusing wet-basis LOD with dry-basis moisture content X used in pharmaceutical engineering drying curves.'],
    referenceIds: ['REF-LACHMAN', 'REF-AULTON'],
    relatedIds: ['CALC-D18', 'CALC-Q05'],
    keywords: ['moisture content', 'dry basis', 'wet basis', 'drying'],
    synonyms: ['MCdb', 'MCwb'],
    abbreviations: ['MC'],
    example: { scenario: '12 g wet cake dried to 10 g bone-dry solid.', inputs: { wetG: 12, dryG: 10 }, expectedValue: 20, expectedUnit: '% (Dry Basis)' },
    computeResult: (v) => {
      if (v.dryG > v.wetG) throw new Error('Dry weight cannot exceed wet weight.');
      const water = v.wetG - v.dryG;
      const mcdb = (water / v.dryG) * 100;
      const mcwb = (water / v.wetG) * 100;
      return {
        value: mcdb,
        secondary: [
          { label: '% Moisture (Wet Basis / LOD)', value: fmt(mcwb, 2), unit: '%' },
          { label: 'Water mass evaporated', value: fmt(water, 3), unit: 'g' },
        ],
        substitution: `Water = ${fmt(v.wetG)} - ${fmt(v.dryG)} = ${fmt(water)} g; MC_db = (${fmt(water)}/${fmt(v.dryG)})×100`,
        operations: `MC_dry = ${fmt(mcdb, 2)}%; MC_wet = ${fmt(mcwb, 2)}%`,
        interpretation: `Moisture content is ${fmt(mcdb, 2)}% on dry basis (${fmt(mcwb, 2)}% on wet basis).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K10',
    name: 'Scale-Up — Batch Multiplier & Excipient Scaling',
    category: 'K',
    subcategory: 'Technology Transfer',
    subject: 'Industrial Pharmacy II',
    semester: 'Sem 7',
    track: ['Industrial'],
    difficulty: 'Beginner',
    shortDescription: 'Scales a lab/pilot tablet formula (unit mass or pilot batch) up to commercial production scale with API potency adjustment.',
    application: 'SUPAC / tech-transfer scale-up from 1,000-tablet R&D batch to 100,000+ tablet commercial batch.',
    formulaLatex: 'M_{\\text{prod}} = M_{\\text{unit}} \\times N_{\\text{batch}} \\times \\frac{100}{\\%\\text{ Potency}}',
    formulaPlain: 'Batch Mass (kg) = (Unit Mass (mg) × Target Batch Units / 1e6) × (100 / % Assay)',
    variables: [
      { key: 'unitMg', symbol: 'm_u', label: 'Unit ingredient weight', description: 'Weight per tablet/capsule (mg)', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, min: 0 },
      { key: 'batchUnits', symbol: 'N', label: 'Commercial batch size (units)', description: 'Number of tablets/capsules in batch', unitFamily: 'none', defaultUnit: 'units', exampleValue: 100000, min: 1, integerOnly: true },
      { key: 'assayPct', symbol: '%_P', label: 'Lot % Assay on as-is basis', description: 'CoA potency (use 100 if no adjustment)', unitFamily: 'none', defaultUnit: '%', exampleValue: 98.5, exclusiveMin: 0, max: 110 },
    ],
    outputUnit: 'kg',
    assumptions: ['Compensate filler/diluent (e.g., MCC/lactose) downward by the extra API mass added for potency correction to maintain total tablet weight.'],
    limitations: ['Process parameters (impeller tip speed, dwell time) require engineering scale-up rules.'],
    commonMistakes: ['Forgetting to deduct potency overage from filler weight.'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-A12', 'CALC-D17'],
    keywords: ['scale up', 'batch size', 'commercial batch', 'potency adjustment'],
    synonyms: ['SUPAC scaling'],
    abbreviations: [],
    example: { scenario: '500 mg unit × 100,000 tablets, API lot assay 98.5%.', inputs: { unitMg: 500, batchUnits: 100000, assayPct: 98.5 }, expectedValue: 50.7614, expectedUnit: 'kg', tolerance: 0.05 },
    computeResult: (v) => {
      const theoKg = (v.unitMg * v.batchUnits) / 1_000_000;
      const adjKg = theoKg * (100 / v.assayPct);
      const extraKg = adjKg - theoKg;
      return {
        value: adjKg,
        secondary: [
          { label: 'Theoretical 100% pure mass', value: fmt(theoKg, 3), unit: 'kg' },
          { label: 'Filler deduction needed', value: fmt(extraKg, 3), unit: 'kg' },
        ],
        substitution: `Theo = (${fmt(v.unitMg)} × ${v.batchUnits}) / 10^6 = ${fmt(theoKg, 3)} kg; Adj = ${fmt(theoKg, 3)} × (100/${fmt(v.assayPct)})`,
        operations: `Adjusted charge = ${fmt(adjKg, 3)} kg (deduct ${fmt(extraKg, 3)} kg from diluent)`,
        interpretation: `Weigh ${fmt(adjKg, 3)} kg of this lot (and reduce main diluent by ${fmt(extraKg, 3)} kg to preserve unit weight).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K11',
    name: 'Dissolution % Drug Release (with Sampling Volume Correction)',
    category: 'K',
    subcategory: 'Dissolution Testing',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Essential', 'Lab', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates cumulative % drug dissolved at sample time point n, correcting for drug removed in earlier aliquots.',
    application: 'USP Apparatus I/II (Basket/Paddle) multipoint dissolution profiles.',
    formulaLatex: 'Q_n\\% = \\frac{C_n V_0 + \\sum_{i=1}^{n-1} C_i V_s}{\\text{Label Claim}} \\times 100',
    formulaPlain: '% Release = ((Cn × V_bath + Cumulative_Prior_Sample_Conc × V_aliquot) / Label Claim) × 100',
    variables: [
      { key: 'cnMcgMl', symbol: 'C_n', label: 'Current sample conc. (µg/mL)', description: 'Concentration in dissolution vessel at time n', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 40, min: 0 },
      { key: 'vBathMl', symbol: 'V₀', label: 'Dissolution medium volume', description: 'Total vessel volume (typically 900 mL)', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 900, exclusiveMin: 0 },
      { key: 'sumPriorConc', symbol: 'ΣC_prev', label: 'Sum of prior sample concs. (µg/mL)', description: 'Sum of concentrations at t1..t(n-1) (0 if first point)', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 60, min: 0 },
      { key: 'vAliquotMl', symbol: 'V_s', label: 'Aliquot volume replaced per point', description: 'Sample volume withdrawn & replaced with fresh medium', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 5, min: 0 },
      { key: 'labelClaimMg', symbol: 'LC', label: 'Tablet label claim (mg)', description: 'Total drug dose per dosage unit', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 40, exclusiveMin: 0 },
    ],
    outputUnit: '% Released',
    assumptions: ['Withdrawn aliquot Vs is replaced with equal volume of fresh pre-warmed medium at 37 ± 0.5°C.'],
    limitations: ['For full multi-timepoint release kinetics & f2 modeling, use the Research Tools Dissolution tab.'],
    commonMistakes: ['Omitting the cumulative drug removed during prior sample withdrawals.'],
    referenceIds: ['REF-USP', 'REF-AULTON'],
    relatedIds: ['CALC-K12', 'CALC-R01', 'CALC-R02'],
    keywords: ['drug release', 'dissolution', 'cumulative release', 'USP apparatus'],
    synonyms: ['percentage drug release', 'cumulative drug release'],
    abbreviations: ['Q%'],
    example: { scenario: 'Cn=40 mcg/mL in 900 mL, prior ΣC=60 mcg/mL (5 mL aliquots), LC=40 mg.', inputs: { cnMcgMl: 40, vBathMl: 900, sumPriorConc: 60, vAliquotMl: 5, labelClaimMg: 40 }, expectedValue: 90.75, expectedUnit: '% Released' },
    computeResult: (v) => {
      const mgInBath = (v.cnMcgMl * v.vBathMl) / 1000;
      const mgRemoved = (v.sumPriorConc * v.vAliquotMl) / 1000;
      const totalMg = mgInBath + mgRemoved;
      const pct = (totalMg / v.labelClaimMg) * 100;
      return {
        value: pct,
        secondary: [
          { label: 'Drug in vessel', value: fmt(mgInBath, 3), unit: 'mg' },
          { label: 'Cumulative removed correction', value: fmt(mgRemoved, 3), unit: 'mg' },
        ],
        substitution: `In bath = ${fmt(mgInBath, 3)} mg; Prior removed = ${fmt(mgRemoved, 3)} mg; Total = ${fmt(totalMg, 3)} mg`,
        operations: `% Release = (${fmt(totalMg, 3)} / ${fmt(v.labelClaimMg)}) × 100 = ${fmt(pct, 2)}%`,
        interpretation: `Corrected cumulative drug release is ${fmt(pct, 2)}% (${fmt(totalMg, 2)} mg of ${fmt(v.labelClaimMg)} mg).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-K12',
    name: 'Dissolution Similarity Factor (f2) & Difference Factor (f1)',
    category: 'K',
    subcategory: 'Dissolution Comparison',
    subject: 'Industrial Pharmacy II',
    semester: 'Sem 7',
    track: ['Research', 'Regulatory', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Computes FDA/EMA Moore & Flanner similarity factor f2 (50–100) and difference factor f1 (0–15) across 4 time points.',
    application: 'Comparing test vs reference dissolution profiles for biowaivers and SUPAC changes.',
    formulaLatex: 'f_2 = 50 \\log_{10}\\left\\{\\left[1 + \\frac{1}{n}\\sum_{t=1}^{n}(R_t - T_t)^2\\right]^{-0.5} \\times 100\\right\\}',
    formulaPlain: 'f2 = 50 × log10((1 + (1/n)Σ(Rt - Tt)^2)^(-0.5) × 100); f1 = (Σ|Rt - Tt| / ΣRt) × 100',
    variables: [
      { key: 'r1', symbol: 'R₁', label: 'Ref % released at t1', description: 'Reference % at time 1', unitFamily: 'none', defaultUnit: '%', exampleValue: 25, min: 0, max: 100 },
      { key: 't1', symbol: 'T₁', label: 'Test % released at t1', description: 'Test % at time 1', unitFamily: 'none', defaultUnit: '%', exampleValue: 23, min: 0, max: 100 },
      { key: 'r2', symbol: 'R₂', label: 'Ref % released at t2', description: 'Reference % at time 2', unitFamily: 'none', defaultUnit: '%', exampleValue: 55, min: 0, max: 100 },
      { key: 't2', symbol: 'T₂', label: 'Test % released at t2', description: 'Test % at time 2', unitFamily: 'none', defaultUnit: '%', exampleValue: 52, min: 0, max: 100 },
      { key: 'r3', symbol: 'R₃', label: 'Ref % released at t3', description: 'Reference % at time 3', unitFamily: 'none', defaultUnit: '%', exampleValue: 80, min: 0, max: 100 },
      { key: 't3', symbol: 'T₃', label: 'Test % released at t3', description: 'Test % at time 3', unitFamily: 'none', defaultUnit: '%', exampleValue: 78, min: 0, max: 100 },
      { key: 'r4', symbol: 'R₄', label: 'Ref % released at t4', description: 'Reference % at time 4', unitFamily: 'none', defaultUnit: '%', exampleValue: 95, min: 0, max: 100 },
      { key: 't4', symbol: 'T₄', label: 'Test % released at t4', description: 'Test % at time 4', unitFamily: 'none', defaultUnit: '%', exampleValue: 93, min: 0, max: 100 },
    ],
    outputUnit: 'f2',
    assumptions: ['Same sampling time points; at most one measurement after >= 85% dissolution; %RSD <= 20% at early points and <= 10% at others.'],
    limitations: ['Use Research Tools Dissolution Kinetics workspace for arbitrary >4 timepoints.'],
    commonMistakes: ['Including multiple points on the > 85% plateau (artificially inflates f2).'],
    referenceIds: ['REF-SHARGEL', 'REF-USP'],
    relatedIds: ['CALC-K11', 'CALC-R04'],
    keywords: ['similarity factor', 'f2', 'f1', 'dissolution profile', 'biowaiver'],
    synonyms: ['Moore Flanner', 'difference factor'],
    abbreviations: ['f2', 'f1'],
    example: { scenario: 'Ref [25,55,80,95] vs Test [23,52,78,93].', inputs: { r1: 25, t1: 23, r2: 55, t2: 52, r3: 80, t3: 78, r4: 95, t4: 93 }, expectedValue: 80.103, expectedUnit: 'f2', tolerance: 0.1 },
    computeResult: (v) => {
      const refs = [v.r1, v.r2, v.r3, v.r4];
      const tests = [v.t1, v.t2, v.t3, v.t4];
      const n = 4;
      const sumSq = refs.reduce((s, r, i) => s + (r - tests[i]) ** 2, 0);
      const sumAbs = refs.reduce((s, r, i) => s + Math.abs(r - tests[i]), 0);
      const sumRef = refs.reduce((s, r) => s + r, 0);
      if (sumRef <= 0) throw new Error('Reference dissolution values must sum > 0.');
      const f2 = 50 * Math.log10(Math.pow(1 + sumSq / n, -0.5) * 100);
      const f1 = (sumAbs / sumRef) * 100;
      const similar = f2 >= 50 && f1 <= 15;
      return {
        value: f2,
        secondary: [
          { label: 'Difference factor (f1)', value: fmt(f1, 2) },
          { label: 'Regulatory similarity (f2 >= 50 & f1 <= 15)', value: similar ? 'Similar Profiles' : 'Dissimilar' },
        ],
        substitution: `Σ(Rt-Tt)² = ${fmt(sumSq, 2)}; Mean Sq Diff = ${fmt(sumSq / n, 3)}`,
        operations: `f2 = ${fmt(f2, 2)}; f1 = ${fmt(f1, 2)}`,
        interpretation: `f2 = ${fmt(f2, 2)} and f1 = ${fmt(f1, 2)} -> ${similar ? 'Profiles are considered similar (f2 >= 50)' : 'Profiles are NOT equivalent (f2 < 50)'}.`,
      };
    },
  }),

  // Category Q: Pharmaceutical Engineering (10)
  defineCalculation({
    id: 'CALC-Q01',
    name: 'Reynolds Number (N_Re) & Flow Regime Classification',
    category: 'Q',
    subcategory: 'Fluid Flow',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates dimensionless Reynolds number to classify pipe flow as laminar (Re < 2100), transitional, or turbulent (Re > 4000).',
    application: 'Design of purified water loops, CIP pipelines, and liquid transfer pumps.',
    formulaLatex: 'N_{Re} = \\frac{D \\cdot u \\cdot \\rho}{\\mu}',
    formulaPlain: 'N_Re = (Pipe Diameter D (m) × Velocity u (m/s) × Density rho (kg/m³)) / Viscosity mu (Pa·s)',
    variables: [
      { key: 'diamM', symbol: 'D', label: 'Pipe inner diameter', description: 'Internal diameter', unitFamily: 'length', defaultUnit: 'm', exampleValue: 0.05, exclusiveMin: 0 },
      { key: 'velMs', symbol: 'u', label: 'Mean fluid velocity', description: 'Linear velocity in m/s', unitFamily: 'none', defaultUnit: 'm/s', exampleValue: 1.2, min: 0 },
      { key: 'rhoKgM3', symbol: 'ρ', label: 'Fluid density', description: 'Density (water = 1000 kg/m³)', unitFamily: 'density', defaultUnit: 'kg/m3', exampleValue: 1000, exclusiveMin: 0 },
      { key: 'muPas', symbol: 'μ', label: 'Dynamic viscosity', description: 'Viscosity (1 cP = 0.001 Pa·s)', unitFamily: 'viscosity', defaultUnit: 'Pa*s', exampleValue: 0.001, exclusiveMin: 0 },
    ],
    outputUnit: 'N_Re',
    assumptions: ['Newtonian incompressible fluid in a full circular pipe.'],
    limitations: ['Non-Newtonian fluids require generalized Metzner-Reed Reynolds number.'],
    commonMistakes: ['Entering viscosity in cP without converting to Pa·s (1 cP = 0.001 Pa·s) or density in g/mL without × 1000.'],
    referenceIds: ['REF-AULTON', 'REF-LACHMAN'],
    relatedIds: ['CALC-Q02', 'CALC-B16'],
    keywords: ['Reynolds number', 'laminar', 'turbulent', 'fluid flow'],
    synonyms: ['flow regime'],
    abbreviations: ['N_Re', 'Re'],
    example: { scenario: 'D=0.05 m, u=1.2 m/s, ρ=1000 kg/m³, μ=0.001 Pa·s.', inputs: { diamM: 0.05, velMs: 1.2, rhoKgM3: 1000, muPas: 0.001 }, expectedValue: 60000, expectedUnit: 'N_Re' },
    computeResult: (v) => {
      const re = (v.diamM * v.velMs * v.rhoKgM3) / v.muPas;
      const regime = re < 2100 ? 'Laminar (Streamline, Re < 2100)' : re <= 4000 ? 'Transitional (2100 <= Re <= 4000)' : 'Turbulent (Re > 4000)';
      return {
        value: re,
        secondary: [{ label: 'Flow regime', value: regime }],
        substitution: `Re = (${fmt(v.diamM)} × ${fmt(v.velMs)} × ${fmt(v.rhoKgM3)}) / ${fmt(v.muPas, 5)}`,
        operations: `Re = ${fmt(re, 0)}`,
        interpretation: `Reynolds Number = ${fmt(re, 0)} -> ${regime}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q02',
    name: 'Darcy-Weisbach Friction Pressure Drop',
    category: 'Q',
    subcategory: 'Fluid Flow',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Industrial'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates frictional head loss and pressure drop ΔP across a straight circular pipe.',
    application: 'Sizing pharmaceutical fluid pumps and piping runs.',
    formulaLatex: '\\Delta P = f_D \\cdot \\frac{L}{D} \\cdot \\frac{\\rho u^2}{2}',
    formulaPlain: 'ΔP (Pa) = f_D × (L / D) × (0.5 × rho × u^2)',
    variables: [
      { key: 'fDarcy', symbol: 'f_D', label: 'Darcy friction factor (fD)', description: 'Moody friction factor (64/Re for laminar)', unitFamily: 'none', defaultUnit: '', exampleValue: 0.02, min: 0 },
      { key: 'lengthM', symbol: 'L', label: 'Pipe length', description: 'Straight length + equivalent fitting length', unitFamily: 'length', defaultUnit: 'm', exampleValue: 50, min: 0 },
      { key: 'diamM', symbol: 'D', label: 'Pipe inner diameter', description: 'Internal diameter', unitFamily: 'length', defaultUnit: 'm', exampleValue: 0.05, exclusiveMin: 0 },
      { key: 'rhoKgM3', symbol: 'ρ', label: 'Fluid density', description: 'Fluid density (kg/m³)', unitFamily: 'density', defaultUnit: 'kg/m3', exampleValue: 1000, exclusiveMin: 0 },
      { key: 'velMs', symbol: 'u', label: 'Fluid velocity', description: 'Mean flow velocity (m/s)', unitFamily: 'none', defaultUnit: 'm/s', exampleValue: 1.5, min: 0 },
    ],
    outputUnit: 'kPa',
    assumptions: ['Darcy friction factor fD = 4 × Fanning friction factor f.'],
    limitations: ['Neglects elevation static head Δz·ρ·g.'],
    commonMistakes: ['Confusing Darcy friction factor fD with Fanning friction factor (4× difference).'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-Q01'],
    keywords: ['Darcy-Weisbach', 'pressure drop', 'friction loss', 'piping'],
    synonyms: ['head loss'],
    abbreviations: ['ΔP'],
    example: { scenario: 'fD=0.02, L=50 m, D=0.05 m, ρ=1000 kg/m³, u=1.5 m/s.', inputs: { fDarcy: 0.02, lengthM: 50, diamM: 0.05, rhoKgM3: 1000, velMs: 1.5 }, expectedValue: 22.5, expectedUnit: 'kPa' },
    computeResult: (v) => {
      const dpPa = v.fDarcy * (v.lengthM / v.diamM) * 0.5 * v.rhoKgM3 * v.velMs * v.velMs;
      const dpKpa = dpPa / 1000;
      const headM = dpPa / (v.rhoKgM3 * 9.80665);
      return {
        value: dpKpa,
        secondary: [{ label: 'Frictional head loss (hf)', value: fmt(headM, 2), unit: 'm' }],
        substitution: `ΔP = ${fmt(v.fDarcy)} × (${fmt(v.lengthM)}/${fmt(v.diamM)}) × 0.5 × ${fmt(v.rhoKgM3)} × ${fmt(v.velMs)}²`,
        operations: `ΔP = ${fmt(dpPa, 1)} Pa = ${fmt(dpKpa, 3)} kPa (head loss = ${fmt(headM, 2)} m)`,
        interpretation: `Frictional pressure drop across the pipe is ${fmt(dpKpa, 2)} kPa (${fmt(headM, 2)} m fluid head).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q03',
    name: "Fourier's Law — Steady-State Heat Conduction",
    category: 'Q',
    subcategory: 'Heat Transfer',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Essential'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates steady-state conductive heat transfer rate Q across a planar wall or jacketed vessel wall.',
    application: 'Heat exchanger and insulated autoclave/reactor wall calculations.',
    formulaLatex: 'Q = \\frac{k \\cdot A \\cdot (T_1 - T_2)}{x}',
    formulaPlain: 'Q (W) = k (W/(m·K)) × A (m²) × ΔT (K or °C) / thickness x (m)',
    variables: [
      { key: 'kCond', symbol: 'k', label: 'Thermal conductivity (k)', description: 'Material conductivity (W/(m·K))', unitFamily: 'none', defaultUnit: 'W/(m·K)', exampleValue: 16, exclusiveMin: 0 },
      { key: 'areaM2', symbol: 'A', label: 'Heat transfer area', description: 'Surface area (m²)', unitFamily: 'area', defaultUnit: 'm2', exampleValue: 2, exclusiveMin: 0 },
      { key: 'deltaT', symbol: 'ΔT', label: 'Temperature difference (T1 - T2)', description: 'Thermal driving force (°C or K)', unitFamily: 'none', defaultUnit: 'K', exampleValue: 50, min: 0 },
      { key: 'thickM', symbol: 'x', label: 'Wall thickness', description: 'Conduction path thickness', unitFamily: 'length', defaultUnit: 'm', exampleValue: 0.01, exclusiveMin: 0 },
    ],
    outputUnit: 'W (J/s)',
    assumptions: ['One-dimensional steady-state conduction with constant k.'],
    limitations: ['Cylindrical thick pipes require log-mean area instead of planar area A.'],
    commonMistakes: ['Entering wall thickness in mm without converting to metres.'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-Q04'],
    keywords: ['Fourier law', 'heat transfer', 'conduction', 'thermal conductivity'],
    synonyms: ['steady state conduction'],
    abbreviations: ['Q'],
    example: { scenario: 'SS316 wall k=16 W/(m·K), A=2 m², ΔT=50 K, x=0.01 m.', inputs: { kCond: 16, areaM2: 2, deltaT: 50, thickM: 0.01 }, expectedValue: 160000, expectedUnit: 'W (J/s)' },
    computeResult: (v) => {
      const watts = (v.kCond * v.areaM2 * v.deltaT) / v.thickM;
      return {
        value: watts,
        secondary: [{ label: 'Heat flux (kW)', value: fmt(watts / 1000, 2), unit: 'kW' }],
        substitution: `Q = (${fmt(v.kCond)} × ${fmt(v.areaM2)} × ${fmt(v.deltaT)}) / ${fmt(v.thickM, 4)}`,
        operations: `Q = ${fmt(watts, 1)} W (${fmt(watts / 1000, 2)} kW)`,
        interpretation: `Steady-state conductive heat transfer rate is ${fmt(watts / 1000, 2)} kW.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q04',
    name: 'Overall Heat Transfer Coefficient (U)',
    category: 'Q',
    subcategory: 'Heat Transfer',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Industrial'],
    difficulty: 'Intermediate',
    shortDescription: 'Combines inside convection, wall conduction, and outside convection thermal resistances to obtain U.',
    application: 'Designing pharmaceutical evaporators, jacketed kettles, and shell-and-tube heat exchangers.',
    formulaLatex: '\\frac{1}{U} = \\frac{1}{h_i} + \\frac{x}{k} + \\frac{1}{h_o}',
    formulaPlain: '1/U = 1/hi + x/k + 1/ho',
    variables: [
      { key: 'hi', symbol: 'h_i', label: 'Inside film coefficient (hi)', description: 'W/(m²·K)', unitFamily: 'none', defaultUnit: 'W/(m²·K)', exampleValue: 2000, exclusiveMin: 0 },
      { key: 'thickM', symbol: 'x', label: 'Wall thickness', description: 'Metal wall thickness (m)', unitFamily: 'length', defaultUnit: 'm', exampleValue: 0.005, min: 0 },
      { key: 'kWall', symbol: 'k', label: 'Wall conductivity (k)', description: 'W/(m·K)', unitFamily: 'none', defaultUnit: 'W/(m·K)', exampleValue: 16, exclusiveMin: 0 },
      { key: 'ho', symbol: 'h_o', label: 'Outside film coefficient (ho)', description: 'W/(m²·K)', unitFamily: 'none', defaultUnit: 'W/(m²·K)', exampleValue: 5000, exclusiveMin: 0 },
    ],
    outputUnit: 'W/(m²·K)',
    assumptions: ['Flat/thin-wall approximation; negligible fouling resistance (add Rf if fouled).'],
    limitations: ['Overall U is always lower than the smallest individual film coefficient.'],
    commonMistakes: ['Averaging hi and ho directly instead of summing thermal resistances 1/h.'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-Q03'],
    keywords: ['overall heat transfer coefficient', 'U value', 'heat exchanger'],
    synonyms: ['heat transfer resistance'],
    abbreviations: ['U'],
    example: { scenario: 'hi=2000, x=0.005 m, k=16, ho=5000.', inputs: { hi: 2000, thickM: 0.005, kWall: 16, ho: 5000 }, expectedValue: 987.654, expectedUnit: 'W/(m²·K)', tolerance: 0.5 },
    computeResult: (v) => {
      const rTotal = 1 / v.hi + v.thickM / v.kWall + 1 / v.ho;
      const u = 1 / rTotal;
      return {
        value: u,
        secondary: [{ label: 'Total thermal resistance (1/U)', value: fmt(rTotal, 6), unit: 'm²·K/W' }],
        substitution: `1/U = 1/${fmt(v.hi)} + ${fmt(v.thickM, 4)}/${fmt(v.kWall)} + 1/${fmt(v.ho)} = ${fmt(rTotal, 6)}`,
        operations: `U = ${fmt(u, 2)} W/(m²·K)`,
        interpretation: `Overall heat transfer coefficient U = ${fmt(u, 2)} W/(m²·K).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q05',
    name: 'Drying Rate, Free Moisture & Critical Moisture Content',
    category: 'Q',
    subcategory: 'Drying',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Essential', 'Lab'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates constant-rate drying flux N (kg/(m²·h)) and free moisture content above equilibrium.',
    application: 'Sizing tray dryers and fluidized-bed dryers for wet granulations.',
    formulaLatex: 'N = \\frac{W_{\\text{dry}}}{A} \\frac{(X_1 - X_2)}{\\Delta t}',
    formulaPlain: 'Drying Rate N (kg/(m²·h)) = (Dry Solid Mass / Tray Area) × ((X1 - X2) / Δt); Free Moisture = X_initial - X_eq',
    variables: [
      { key: 'drySolidKg', symbol: 'W_s', label: 'Bone-dry solid mass', description: 'Mass of dry granules on tray', unitFamily: 'mass', defaultUnit: 'kg', exampleValue: 10, exclusiveMin: 0 },
      { key: 'areaM2', symbol: 'A', label: 'Exposed drying area', description: 'Tray surface area', unitFamily: 'area', defaultUnit: 'm2', exampleValue: 1.0, exclusiveMin: 0 },
      { key: 'x1', symbol: 'X₁', label: 'Initial dry-basis moisture (X1)', description: 'kg water / kg dry solid', unitFamily: 'none', defaultUnit: 'kg/kg', exampleValue: 0.25, min: 0 },
      { key: 'x2', symbol: 'X₂', label: 'Final dry-basis moisture (X2)', description: 'kg water / kg dry solid', unitFamily: 'none', defaultUnit: 'kg/kg', exampleValue: 0.05, min: 0 },
      { key: 'xEq', symbol: 'X*', label: 'Equilibrium moisture (X*)', description: 'EMC at dryer air humidity', unitFamily: 'none', defaultUnit: 'kg/kg', exampleValue: 0.02, min: 0 },
      { key: 'timeH', symbol: 'Δt', label: 'Drying interval', description: 'Elapsed drying time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 2, exclusiveMin: 0 },
    ],
    outputUnit: 'kg/(m²·h)',
    assumptions: ['X1 > X2; top-surface tray drying.'],
    limitations: ['Constant drying rate holds only while X >= Critical Moisture Content (Xc).'],
    commonMistakes: ['Using wet-basis % instead of dry-basis moisture ratio X (kg water / kg dry solid).'],
    referenceIds: ['REF-AULTON', 'REF-LACHMAN'],
    relatedIds: ['CALC-K09'],
    keywords: ['drying rate', 'free moisture', 'equilibrium moisture', 'tray dryer'],
    synonyms: ['constant drying rate'],
    abbreviations: ['EMC'],
    example: { scenario: '10 kg dry solid on 1 m², X1=0.25 -> X2=0.05 in 2h, X*=0.02.', inputs: { drySolidKg: 10, areaM2: 1, x1: 0.25, x2: 0.05, xEq: 0.02, timeH: 2 }, expectedValue: 1, expectedUnit: 'kg/(m²·h)' },
    computeResult: (v) => {
      if (v.x2 > v.x1) throw new Error('Final moisture X2 cannot exceed initial X1 during drying.');
      const rate = (v.drySolidKg / v.areaM2) * ((v.x1 - v.x2) / v.timeH);
      const waterRemoved = v.drySolidKg * (v.x1 - v.x2);
      const freeMoistInit = Math.max(0, v.x1 - v.xEq);
      return {
        value: rate,
        secondary: [
          { label: 'Water evaporated', value: fmt(waterRemoved, 3), unit: 'kg' },
          { label: 'Initial free moisture (X1 - X*)', value: fmt(freeMoistInit, 4), unit: 'kg/kg' },
        ],
        substitution: `N = (${fmt(v.drySolidKg)} / ${fmt(v.areaM2)}) × ((${fmt(v.x1)} - ${fmt(v.x2)}) / ${fmt(v.timeH)})`,
        operations: `N = ${fmt(rate, 4)} kg/(m²·h); Water removed = ${fmt(waterRemoved, 3)} kg`,
        interpretation: `Average drying rate is ${fmt(rate, 3)} kg/(m²·h); initial free moisture available to evaporate is ${fmt(freeMoistInit, 3)} kg/kg dry solid.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q06',
    name: "Size Reduction — Rittinger's, Kick's & Bond's Laws",
    category: 'Q',
    subcategory: 'Milling & Comminution',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Estimates milling energy requirement using Rittinger (fine grinding), Kick (coarse crushing), and Bond Work Index laws.',
    application: 'Selecting ball mill / hammer mill / fluid energy mill power ratings for API micronization.',
    formulaLatex: 'E_R = K_R\\left(\\frac{1}{D_2} - \\frac{1}{D_1}\\right), \\quad E_K = K_K \\ln\\left(\\frac{D_1}{D_2}\\right), \\quad E_B = 2\\, K_B\\left(\\frac{1}{\\sqrt{D_2}} - \\frac{1}{\\sqrt{D_1}}\\right)',
    formulaPlain: 'Rittinger: KR×(1/D2 - 1/D1); Kick: KK×ln(D1/D2); Bond (kWh/ton): 10×Wi×(1/sqrt(P80_µm) - 1/sqrt(F80_µm))',
    variables: [
      { key: 'd1Mm', symbol: 'D₁', label: 'Feed particle size (F80)', description: 'Initial particle size (mm)', unitFamily: 'length', defaultUnit: 'mm', exampleValue: 4.0, exclusiveMin: 0 },
      { key: 'd2Mm', symbol: 'D₂', label: 'Product particle size (P80)', description: 'Target milled particle size (mm)', unitFamily: 'length', defaultUnit: 'mm', exampleValue: 0.1, exclusiveMin: 0 },
      { key: 'workIndex', symbol: 'W_i', label: 'Bond Work Index (Wi)', description: 'kWh/short ton (typical organic solids 8–15)', unitFamily: 'none', defaultUnit: 'kWh/ton', exampleValue: 12, exclusiveMin: 0 },
    ],
    outputUnit: 'kWh/ton (Bond)',
    assumptions: ['D1 > D2; Bond Work Index uses sizes in micrometres inside 10·Wi·(1/√P80 - 1/√F80).'],
    limitations: ['Rittinger best for fine grinding (< 100 µm); Kick best for coarse crushing (> 1 cm); Bond spans intermediate range.'],
    commonMistakes: ['Using mm instead of µm in the standard 10·Wi Bond equation.'],
    referenceIds: ['REF-LACHMAN', 'REF-AULTON'],
    relatedIds: ['CALC-C12', 'CALC-C13'],
    keywords: ['Rittinger', 'Kick', 'Bond law', 'milling', 'size reduction', 'comminution'],
    synonyms: ['work index'],
    abbreviations: ['Wi'],
    example: { scenario: 'Feed 4.0 mm (4000 µm) -> Product 0.1 mm (100 µm), Wi=12 kWh/ton.', inputs: { d1Mm: 4, d2Mm: 0.1, workIndex: 12 }, expectedValue: 10.1026, expectedUnit: 'kWh/ton (Bond)', tolerance: 0.05 },
    computeResult: (v) => {
      if (v.d2Mm >= v.d1Mm) throw new Error('Product size D2 must be smaller than feed size D1.');
      const fUm = v.d1Mm * 1000;
      const pUm = v.d2Mm * 1000;
      const eBond = 10 * v.workIndex * (1 / Math.sqrt(pUm) - 1 / Math.sqrt(fUm));
      const rittingerFactor = 1 / v.d2Mm - 1 / v.d1Mm;
      const kickFactor = Math.log(v.d1Mm / v.d2Mm);
      return {
        value: eBond,
        secondary: [
          { label: 'Reduction ratio (D1 / D2)', value: fmt(v.d1Mm / v.d2Mm, 1) },
          { label: 'Rittinger geometry term (1/D2 - 1/D1)', value: fmt(rittingerFactor, 3), unit: 'mm⁻¹' },
          { label: 'Kick geometry term ln(D1/D2)', value: fmt(kickFactor, 3) },
        ],
        substitution: `F80=${fmt(fUm)} µm, P80=${fmt(pUm)} µm; E_Bond = 10 × ${fmt(v.workIndex)} × (1/√${fmt(pUm)} - 1/√${fmt(fUm)})`,
        operations: `E_Bond = ${fmt(eBond, 3)} kWh/ton`,
        interpretation: `Bond milling energy requirement is ${fmt(eBond, 2)} kWh/ton (reduction ratio ${fmt(v.d1Mm / v.d2Mm, 1)}:1).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q07',
    name: 'Filtration — Poiseuille / Darcy Equation Flow Rate',
    category: 'Q',
    subcategory: 'Filtration',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates volumetric filtration flow rate dV/dt across a filter medium/cake via Darcy law.',
    application: 'Sizing sterile 0.22 µm membrane filters and plate-and-frame filter presses.',
    formulaLatex: '\\frac{dV}{dt} = \\frac{K \\cdot A \\cdot \\Delta P}{\\mu \\cdot L}',
    formulaPlain: 'Flow Rate Q (mL/s) = (K × A × ΔP) / (mu × L)',
    variables: [
      { key: 'permK', symbol: 'K', label: 'Bed permeability (K)', description: 'Darcy permeability (m²)', unitFamily: 'none', defaultUnit: 'm²', exampleValue: 1e-12, exclusiveMin: 0 },
      { key: 'areaM2', symbol: 'A', label: 'Filter cross-sectional area', description: 'Effective membrane/filter area', unitFamily: 'area', defaultUnit: 'm2', exampleValue: 0.05, exclusiveMin: 0 },
      { key: 'dpPa', symbol: 'ΔP', label: 'Pressure drop across filter', description: 'Transmembrane pressure', unitFamily: 'pressure', defaultUnit: 'Pa', exampleValue: 100000, min: 0 },
      { key: 'muPas', symbol: 'μ', label: 'Filtrate viscosity', description: 'Viscosity (Pa·s; water ≈ 0.001)', unitFamily: 'viscosity', defaultUnit: 'Pa*s', exampleValue: 0.001, exclusiveMin: 0 },
      { key: 'thickM', symbol: 'L', label: 'Filter cake / medium thickness', description: 'Bed depth (m)', unitFamily: 'length', defaultUnit: 'm', exampleValue: 0.002, exclusiveMin: 0 },
    ],
    outputUnit: 'mL/s',
    assumptions: ['Laminar pore flow through incompressible uniform porous bed.'],
    limitations: ['Cake thickness L increases over time during slurry filtration.'],
    commonMistakes: ['Entering ΔP in bar/kPa without unit conversion (1 bar = 100,000 Pa).'],
    referenceIds: ['REF-AULTON', 'REF-LACHMAN'],
    relatedIds: ['CALC-Q01', 'CALC-C05'],
    keywords: ['Darcy law', 'Kozeny-Carman', 'filtration', 'membrane filter', 'permeability'],
    synonyms: ['Poiseuille filtration'],
    abbreviations: ['dV/dt'],
    example: { scenario: 'K=1e-12 m², A=0.05 m², ΔP=100,000 Pa, μ=0.001 Pa·s, L=0.002 m.', inputs: { permK: 1e-12, areaM2: 0.05, dpPa: 100000, muPas: 0.001, thickM: 0.002 }, expectedValue: 2500, expectedUnit: 'mL/s' },
    computeResult: (v) => {
      const m3PerS = (v.permK * v.areaM2 * v.dpPa) / (v.muPas * v.thickM);
      const mlPerS = m3PerS * 1e6;
      const lPerMin = (mlPerS * 60) / 1000;
      return {
        value: mlPerS,
        secondary: [{ label: 'Filtration rate (L/min)', value: fmt(lPerMin, 2), unit: 'L/min' }],
        substitution: `Q = (${v.permK.toExponential(1)} × ${fmt(v.areaM2)} × ${fmt(v.dpPa)}) / (${fmt(v.muPas, 4)} × ${fmt(v.thickM, 4)})`,
        operations: `Q = ${m3PerS.toExponential(3)} m³/s = ${fmt(mlPerS, 2)} mL/s (${fmt(lPerMin, 2)} L/min)`,
        interpretation: `Instantaneous filtration flow rate is ${fmt(mlPerS, 1)} mL/s (${fmt(lPerMin, 2)} L/min).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q08',
    name: 'Centrifugation — Relative Centrifugal Force (RCF / g-force)',
    category: 'Q',
    subcategory: 'Centrifugation',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Lab', 'Essential'],
    difficulty: 'Beginner',
    shortDescription: 'Converts centrifuge rotor speed (RPM) and radius (cm) into Relative Centrifugal Force (RCF × g).',
    application: 'Standardizing nanoparticle washing, liposome pelleting, and cell harvesting protocols across rotors.',
    formulaLatex: 'RCF = 1.118 \\times 10^{-5} \\cdot r_{\\text{cm}} \\cdot (RPM)^2',
    formulaPlain: 'RCF (× g) = 1.118 × 10^-5 × radius (cm) × RPM^2',
    variables: [
      { key: 'radiusCm', symbol: 'r', label: 'Rotor radius (axis to tube bottom/mid)', description: 'Radius in cm', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 10, exclusiveMin: 0 },
      { key: 'rpm', symbol: 'RPM', label: 'Rotational speed', description: 'Revolutions per minute', unitFamily: 'none', defaultUnit: 'RPM', exampleValue: 10000, min: 0 },
    ],
    outputUnit: '× g (RCF)',
    assumptions: ['g = 9.80665 m/s² -> constant (2π/60)²/980.665 = 1.118×10⁻⁵ cm⁻¹·min².'],
    limitations: ['Specify r_min, r_avg, or r_max consistently when reporting SOP speeds.'],
    commonMistakes: ['Reporting RPM in publications/SOPs without specifying rotor radius r or converting to × g.'],
    referenceIds: ['REF-LACHMAN', 'REF-AULTON'],
    relatedIds: ['CALC-B17'],
    keywords: ['RCF', 'centrifuge', 'RPM', 'g-force', 'ultracentrifugation'],
    synonyms: ['g force', 'centrifugal force'],
    abbreviations: ['RCF', 'RPM'],
    example: { scenario: 'r = 10 cm at 10,000 RPM.', inputs: { radiusCm: 10, rpm: 10000 }, expectedValue: 11180, expectedUnit: '× g (RCF)', tolerance: 5 },
    computeResult: (v) => {
      const rcf = 1.118e-5 * v.radiusCm * v.rpm * v.rpm;
      return {
        value: rcf,
        substitution: `RCF = 1.118×10⁻⁵ × ${fmt(v.radiusCm)} × (${fmt(v.rpm, 0)})²`,
        operations: `RCF = ${fmt(rcf, 1)} × g`,
        interpretation: `At ${fmt(v.rpm, 0)} RPM and r = ${fmt(v.radiusCm)} cm, centrifugal acceleration is ${fmt(rcf, 0)} × g.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q09',
    name: "Lacey's Mixing Index (Powder Blending Homogeneity)",
    category: 'Q',
    subcategory: 'Solid-Solid Mixing',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Industrial', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: "Quantifies powder blend uniformity on a 0 (unmixed) to 1 (random mixture) scale using Lacey's Index.",
    application: 'V-blender / octagonal blender mixing time validation.',
    formulaLatex: 'M = \\frac{S_0^2 - S^2}{S_0^2 - S_R^2}',
    formulaPlain: 'M = (S0² - S²) / (S0² - SR²), where S0² = p(1-p) and SR² = p(1-p)/n',
    variables: [
      { key: 'propP', symbol: 'p', label: 'Target active fraction (p)', description: 'Overall mass fraction of API in blend (0 < p < 1)', unitFamily: 'none', defaultUnit: 'fraction', exampleValue: 0.2, exclusiveMin: 0, max: 0.9999 },
      { key: 'sampleParticlesN', symbol: 'n', label: 'Particles per spot sample (n)', description: 'Effective number of particles per sample thief pull', unitFamily: 'none', defaultUnit: 'particles', exampleValue: 100, min: 2 },
      { key: 'obsSd', symbol: 'S', label: 'Observed sample SD (S)', description: 'Standard deviation of API fraction across spot samples', unitFamily: 'none', defaultUnit: '', exampleValue: 0.06, min: 0 },
    ],
    outputUnit: 'M (Mixing Index)',
    assumptions: ['Two-component non-cohesive random binary mixture of uniform-size particles.'],
    limitations: ['Values > 1 imply ordered mixing or under-estimated n; M < 0 if S > S0.'],
    commonMistakes: ['Entering sample SD S directly instead of variance S² in Lacey formula.'],
    referenceIds: ['REF-AULTON'],
    relatedIds: ['CALC-M01'],
    keywords: ['Lacey mixing index', 'blend uniformity', 'powder mixing'],
    synonyms: ['mixing index'],
    abbreviations: ['M'],
    example: { scenario: 'p=0.2, n=100, observed SD S=0.06.', inputs: { propP: 0.2, sampleParticlesN: 100, obsSd: 0.06 }, expectedValue: 0.98737, expectedUnit: 'M (Mixing Index)', tolerance: 0.005 },
    computeResult: (v) => {
      const s0Sq = v.propP * (1 - v.propP);
      const srSq = s0Sq / v.sampleParticlesN;
      const sSq = v.obsSd * v.obsSd;
      const m = (s0Sq - sSq) / (s0Sq - srSq);
      return {
        value: m,
        secondary: [
          { label: 'Unmixed variance S0²', value: fmt(s0Sq, 4) },
          { label: 'Ideal random variance SR²', value: fmt(srSq, 6) },
        ],
        substitution: `S0² = ${fmt(s0Sq, 4)}; SR² = ${fmt(srSq, 6)}; S² = ${fmt(sSq, 5)}; M = (${fmt(s0Sq, 4)} - ${fmt(sSq, 5)}) / (${fmt(s0Sq, 4)} - ${fmt(srSq, 6)})`,
        operations: `M = ${fmt(m, 4)}`,
        interpretation: `Lacey's Mixing Index M = ${fmt(m, 4)} (${m >= 0.95 ? 'approaching complete random mixture (1.0)' : 'incomplete mixing'}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-Q10',
    name: "Raoult's Law — Ideal Solution Vapor Pressure",
    category: 'Q',
    subcategory: 'Distillation & Phase Equilibria',
    subject: 'Pharmaceutical Engineering',
    semester: 'Sem 3',
    track: ['Essential'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates partial vapor pressures and total vapor pressure of an ideal binary volatile liquid mixture.',
    application: 'Solvent recovery, distillation column design, and aerosol propellant blending.',
    formulaLatex: 'P_{\\text{total}} = x_A P_A^\\circ + (1 - x_A) P_B^\\circ',
    formulaPlain: 'P_total = xA·PA° + (1 - xA)·PB°',
    variables: [
      { key: 'xa', symbol: 'x_A', label: 'Mole fraction of Component A', description: 'Liquid mole fraction (0 to 1)', unitFamily: 'none', defaultUnit: '', exampleValue: 0.4, min: 0, max: 1 },
      { key: 'pa0', symbol: 'P_A°', label: 'Pure vapor pressure of A', description: 'Vapor pressure at system temperature', unitFamily: 'pressure', defaultUnit: 'mmHg', exampleValue: 400, min: 0 },
      { key: 'pb0', symbol: 'P_B°', label: 'Pure vapor pressure of B', description: 'Vapor pressure at system temperature', unitFamily: 'pressure', defaultUnit: 'mmHg', exampleValue: 100, min: 0 },
    ],
    outputUnit: 'mmHg',
    assumptions: ['Ideal binary liquid mixture with zero enthalpy of mixing.'],
    limitations: ['Azeotropic mixtures (e.g. ethanol-water) show positive/negative deviations from Raoult law.'],
    commonMistakes: ['Using mass fraction or volume fraction instead of liquid mole fraction xA.'],
    referenceIds: ['REF-MARTIN', 'REF-LACHMAN'],
    relatedIds: ['CALC-D03'],
    keywords: ['Raoult law', 'vapor pressure', 'distillation', 'aerosol propellant'],
    synonyms: ['ideal vapor pressure'],
    abbreviations: ['P_tot'],
    example: { scenario: 'xA=0.4 (PA°=400 mmHg) + xB=0.6 (PB°=100 mmHg).', inputs: { xa: 0.4, pa0: 400, pb0: 100 }, expectedValue: 220, expectedUnit: 'mmHg' },
    computeResult: (v) => {
      const xb = 1 - v.xa;
      const pA = v.xa * v.pa0;
      const pB = xb * v.pb0;
      const pTot = pA + pB;
      const yA = pTot > 0 ? pA / pTot : 0;
      return {
        value: pTot,
        secondary: [
          { label: 'Partial pressure PA', value: fmt(pA, 2), unit: 'mmHg' },
          { label: 'Vapor mole fraction yA', value: fmt(yA, 4) },
        ],
        substitution: `P_tot = (${fmt(v.xa)} × ${fmt(v.pa0)}) + (${fmt(xb)} × ${fmt(v.pb0)})`,
        operations: `P_tot = ${fmt(pA, 2)} + ${fmt(pB, 2)} = ${fmt(pTot, 2)} mmHg`,
        interpretation: `Total equilibrium vapor pressure is ${fmt(pTot, 2)} mmHg; vapor phase is enriched in A (yA = ${fmt(yA, 3)}).`,
      };
    },
  }),

  // Category S: Pharmaceutical Manufacturing (6)
  defineCalculation({
    id: 'CALC-S01',
    name: 'Tablet Production Throughput & Machine Cycle Output',
    category: 'S',
    subcategory: 'Rotary Tableting Operations',
    subject: 'Industrial / Manufacturing',
    semester: 'Sem 5 / 7',
    track: ['Industrial'],
    difficulty: 'Beginner',
    shortDescription: 'Computes theoretical hourly output (tablets/h) and batch compression runtime for a rotary tablet press.',
    application: 'Production scheduling on single-rotary or double-rotary tablet presses.',
    formulaLatex: '\\text{Output (tab/h)} = N_{\\text{stations}} \\times RPM \\times N_{\\text{sides}} \\times 60',
    formulaPlain: 'Output (tab/h) = Stations × Turret_RPM × Compression_Sides × 60',
    variables: [
      { key: 'stations', symbol: 'N_st', label: 'Number of die stations', description: 'Total punches/dies on turret (e.g. 27, 35, 45)', unitFamily: 'none', defaultUnit: 'stations', exampleValue: 35, min: 1, integerOnly: true },
      { key: 'rpm', symbol: 'RPM', label: 'Turret speed', description: 'Revolutions per minute', unitFamily: 'none', defaultUnit: 'RPM', exampleValue: 30, exclusiveMin: 0 },
      { key: 'sides', symbol: 'S', label: 'Compression sides (1=Single, 2=Double rotary)', description: '1 for single-sided, 2 for double-sided press', unitFamily: 'none', defaultUnit: 'sides', exampleValue: 1, min: 1, max: 2, integerOnly: true },
      { key: 'batchUnits', symbol: 'B', label: 'Target batch size (tablets)', description: 'Batch count to schedule', unitFamily: 'none', defaultUnit: 'tablets', exampleValue: 250000, min: 1, integerOnly: true },
    ],
    outputUnit: 'tablets/h',
    assumptions: ['100% mechanical duty cycle (actual yield slightly lower due to startup/IPC checks).'],
    limitations: ['Maximum RPM is bounded by powder die-fill dwell time and ejection force.'],
    commonMistakes: ['Omitting × 60 min/h or forgetting double-sided multiplier S=2.'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-K10', 'CALC-S06'],
    keywords: ['tablet press', 'throughput', 'rotary press', 'RPM', 'stations'],
    synonyms: ['compression output'],
    abbreviations: ['RPM'],
    example: { scenario: '35-station single-rotary press at 30 RPM for 250,000 tablets.', inputs: { stations: 35, rpm: 30, sides: 1, batchUnits: 250000 }, expectedValue: 63000, expectedUnit: 'tablets/h' },
    computeResult: (v) => {
      const rate = v.stations * v.rpm * v.sides * 60;
      const hours = v.batchUnits / rate;
      return {
        value: rate,
        secondary: [{ label: 'Estimated compression runtime', value: fmt(hours, 2), unit: 'hours' }],
        substitution: `Rate = ${v.stations} × ${fmt(v.rpm)} × ${v.sides} × 60`,
        operations: `Rate = ${fmt(rate, 0)} tablets/h; Runtime = ${fmt(hours, 2)} h`,
        interpretation: `Press produces ${fmt(rate, 0)} tablets/h (~${fmt(hours, 2)} hours for ${v.batchUnits.toLocaleString()} tablets).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-S02',
    name: 'Ointment / Cream Batch Yield & Tube Fill Overfill',
    category: 'S',
    subcategory: 'Semisolid Manufacturing',
    subject: 'Industrial / Manufacturing',
    semester: 'Sem 5',
    track: ['Industrial', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates total bulk semisolid mass required to fill N tubes including line-holdup and USP tube overfill allowance.',
    application: 'Semisolid tube filling line planning.',
    formulaLatex: 'M_{\\text{bulk}} = N \\cdot W_{\\text{label}} \\cdot \\left(1 + \\frac{\\%_{\\text{overfill}}}{100}\\right)',
    formulaPlain: 'Bulk Mass = Tubes × Label_Wt × (1 + Overfill%/100)',
    variables: [
      { key: 'numTubes', symbol: 'N', label: 'Number of tubes to pack', description: 'Target pack count', unitFamily: 'none', defaultUnit: 'tubes', exampleValue: 5000, min: 1, integerOnly: true },
      { key: 'labelG', symbol: 'W_label', label: 'Labeled net weight per tube', description: 'Declared tube fill weight', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 30, exclusiveMin: 0 },
      { key: 'overfillPct', symbol: '%_OF', label: 'Fill + holdup allowance (%)', description: 'Combined overfill/manufacturing loss allowance (e.g. 5%)', unitFamily: 'none', defaultUnit: '%', exampleValue: 5, min: 0, max: 50 },
    ],
    outputUnit: 'kg (bulk mass)',
    assumptions: ['Uniform density during volumetric piston filling.'],
    limitations: ['Verify minimum fill weight per USP <755>.'],
    commonMistakes: ['Ignoring planetary mixer / hopper dead-space loss when planning batch size.'],
    referenceIds: ['REF-LACHMAN', 'REF-ANSEL'],
    relatedIds: ['CALC-S03', 'CALC-K08'],
    keywords: ['ointment', 'cream', 'tube fill', 'overfill', 'semisolid'],
    synonyms: ['tube overfill'],
    abbreviations: [],
    example: { scenario: '5000 tubes × 30 g with 5% overfill.', inputs: { numTubes: 5000, labelG: 30, overfillPct: 5 }, expectedValue: 157.5, expectedUnit: 'kg (bulk mass)' },
    computeResult: (v) => {
      const bulkG = v.numTubes * v.labelG * (1 + v.overfillPct / 100);
      const bulkKg = bulkG / 1000;
      const fillPerTubeG = v.labelG * (1 + v.overfillPct / 100);
      return {
        value: bulkKg,
        secondary: [{ label: 'Gross target per tube (with % allowance)', value: fmt(fillPerTubeG, 2), unit: 'g' }],
        substitution: `Bulk = (${v.numTubes} × ${fmt(v.labelG)} g × (1 + ${fmt(v.overfillPct)}/100)) / 1000`,
        operations: `Bulk = ${fmt(bulkKg, 3)} kg`,
        interpretation: `Compound ${fmt(bulkKg, 2)} kg of bulk ointment/cream to fill ${v.numTubes.toLocaleString()} × ${fmt(v.labelG)} g tubes.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-S03',
    name: 'Parenteral Vial Overfill Volume (USP <1151>)',
    category: 'S',
    subcategory: 'Sterile Manufacturing',
    subject: 'Industrial / Manufacturing',
    semester: 'Sem 5',
    track: ['Industrial', 'QC'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates actual target fill volume per vial/ampoule including USP <1151> excess extractable volume overfill.',
    application: 'Ensuring healthcare practitioners can withdraw the full labeled volume from vials/ampoules.',
    formulaLatex: 'V_{\\text{target}} = V_{\\text{label}} + V_{\\text{excess}}, \\quad V_{\\text{batch}} = N \\cdot V_{\\text{target}}',
    formulaPlain: 'V_target = Labeled Volume + Excess Overfill; Batch Bulk Volume = N_vials × V_target',
    variables: [
      { key: 'labelMl', symbol: 'V_label', label: 'Labeled vial volume', description: 'Nominal deliverable volume (e.g. 1, 2, 5, 10 mL)', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 5, exclusiveMin: 0 },
      { key: 'excessMl', symbol: 'V_exc', label: 'Recommended excess (USP <1151>)', description: 'Mobile liquid: 1mL->0.10, 2mL->0.15, 5mL->0.30, 10mL->0.50 mL', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.3, min: 0 },
      { key: 'numVials', symbol: 'N', label: 'Batch size (vials)', description: 'Number of vials to fill', unitFamily: 'none', defaultUnit: 'vials', exampleValue: 10000, min: 1, integerOnly: true },
    ],
    outputUnit: 'L (total bulk)',
    assumptions: ['Viscous liquids require larger USP <1151> excess volumes than mobile aqueous liquids.'],
    limitations: ['Verify deliverable volume per USP <697> / IP Container Content for Injections.'],
    commonMistakes: ['Filling exact labeled volume (leaves syringe short due to vial/needle dead-space retention).'],
    referenceIds: ['REF-USP', 'REF-LACHMAN'],
    relatedIds: ['CALC-S02', 'CALC-S04'],
    keywords: ['parenteral overfill', 'USP 1151', 'vial fill', 'extractable volume'],
    synonyms: ['excess volume injection'],
    abbreviations: ['USP <1151>'],
    example: { scenario: '10,000 × 5 mL vials with 0.30 mL USP mobile overfill.', inputs: { labelMl: 5, excessMl: 0.3, numVials: 10000 }, expectedValue: 53, expectedUnit: 'L (total bulk)' },
    computeResult: (v) => {
      const targetMl = v.labelMl + v.excessMl;
      const totalL = (targetMl * v.numVials) / 1000;
      const overfillPct = (v.excessMl / v.labelMl) * 100;
      return {
        value: totalL,
        secondary: [
          { label: 'Target fill per vial', value: fmt(targetMl, 2), unit: 'mL' },
          { label: 'Overfill percentage', value: fmt(overfillPct, 1), unit: '%' },
        ],
        substitution: `V_target = ${fmt(v.labelMl)} + ${fmt(v.excessMl)} = ${fmt(targetMl, 2)} mL; Batch = ${v.numVials} × ${fmt(targetMl, 2)} mL`,
        operations: `Batch Bulk = ${fmt(totalL, 3)} L`,
        interpretation: `Fill ${fmt(targetMl, 2)} mL per vial (+${fmt(overfillPct, 1)}% excess); total bulk required = ${fmt(totalL, 2)} L.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-S04',
    name: 'Lyophilization — Cake Solid Content & Reconstitution Conc.',
    category: 'S',
    subcategory: 'Freeze Drying',
    subject: 'Industrial / Manufacturing',
    semester: 'Sem 7',
    track: ['Industrial'],
    difficulty: 'Intermediate',
    shortDescription: 'Determines dry cake mass per vial, % solids before lyophilization, and reconstituted drug concentration.',
    application: 'Formulating stable freeze-dried parenterals (cake solid target typically 5–20% w/v).',
    formulaLatex: 'W_{\\text{cake}} = \\frac{\\%_{\\text{solids}}}{100} \\cdot 10 \\cdot V_{\\text{fill}}, \\quad C_{\\text{recon}} = \\frac{\\text{API (mg)}}{V_{\\text{recon}} + V_{\\text{disp}}}',
    formulaPlain: 'Dry Cake Mass (mg) = %Solids × 10 × Fill_Vol (mL); Reconstituted Conc = API_mg / Final_Reconstituted_Vol',
    variables: [
      { key: 'apiMg', symbol: 'm_API', label: 'API dose per vial', description: 'Active drug mass per vial', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 100, min: 0 },
      { key: 'excipMg', symbol: 'm_exc', label: 'Lyoprotectant / buffer mass', description: 'Mannitol/sucrose/buffer solids per vial', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 200, min: 0 },
      { key: 'fillVolMl', symbol: 'V_fill', label: 'Pre-lyo liquid fill volume', description: 'Solution volume filled before freeze-drying', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 3.0, exclusiveMin: 0 },
      { key: 'reconVolMl', symbol: 'V_recon', label: 'Diluent added at reconstitution', description: 'WFI/saline added by clinician (incl. displacement if any)', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 5.0, exclusiveMin: 0 },
    ],
    outputUnit: 'mg/mL (reconstituted)',
    assumptions: ['Complete dissolution of cake upon reconstitution without significant displacement unless included in V_recon.'],
    limitations: ['Pre-lyo % solids below 2% may yield fragile, collapsing cakes; > 25% can impede primary drying vapor flow.'],
    commonMistakes: ['Ignoring cake solid displacement volume in high-dose vials (e.g., 1–2 g antibiotics).'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-S03', 'CALC-A02'],
    keywords: ['lyophilization', 'freeze drying', 'cake solids', 'reconstitution'],
    synonyms: ['freeze-dried vial'],
    abbreviations: ['Lyo'],
    example: { scenario: '100 mg API + 200 mg mannitol in 3 mL fill; reconstituted to 5 mL.', inputs: { apiMg: 100, excipMg: 200, fillVolMl: 3, reconVolMl: 5 }, expectedValue: 20, expectedUnit: 'mg/mL (reconstituted)' },
    computeResult: (v) => {
      const cakeMg = v.apiMg + v.excipMg;
      const preLyoSolidsPct = (cakeMg / 1000 / v.fillVolMl) * 100;
      const reconConc = v.apiMg / v.reconVolMl;
      return {
        value: reconConc,
        secondary: [
          { label: 'Total dry cake mass/vial', value: fmt(cakeMg, 1), unit: 'mg' },
          { label: 'Pre-lyophilization % solids', value: fmt(preLyoSolidsPct, 2), unit: '% w/v' },
        ],
        substitution: `Cake = ${fmt(v.apiMg)} + ${fmt(v.excipMg)} = ${fmt(cakeMg)} mg; Pre-lyo % = ${fmt(preLyoSolidsPct, 2)}%; C_recon = ${fmt(v.apiMg)} / ${fmt(v.reconVolMl)}`,
        operations: `C_recon = ${fmt(reconConc, 2)} mg/mL`,
        interpretation: `Dry cake = ${fmt(cakeMg, 1)} mg (${fmt(preLyoSolidsPct, 1)}% pre-lyo solids); reconstituted concentration = ${fmt(reconConc, 2)} mg/mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-S05',
    name: 'Tablet Punch & Die Volume / Theoretical Tablet Weight',
    category: 'S',
    subcategory: 'Tooling & Die Design',
    subject: 'Industrial / Manufacturing',
    semester: 'Sem 5',
    track: ['Industrial'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates die fill cavity volume and maximum tablet weight from punch diameter, fill depth, and powder bulk density.',
    application: 'Matching tablet press die bore and fill cam depth to target tablet weight.',
    formulaLatex: 'V_{\\text{die}} = \\frac{\\pi D^2}{4} h_{\\text{fill}}, \\quad W_{\\text{max}} = V_{\\text{die}} \\cdot \\rho_b',
    formulaPlain: 'Die Cavity Vol (mL) = pi × (D_cm/2)^2 × h_fill_cm; Max Fill Weight (mg) = V_die × rho_b × 1000',
    variables: [
      { key: 'diamMm', symbol: 'D', label: 'Die bore diameter', description: 'Round punch/die diameter (mm)', unitFamily: 'length', defaultUnit: 'mm', exampleValue: 10, exclusiveMin: 0 },
      { key: 'fillDepthMm', symbol: 'h_fill', label: 'Maximum die fill depth', description: 'Lower punch pull-down depth (mm)', unitFamily: 'length', defaultUnit: 'mm', exampleValue: 12, exclusiveMin: 0 },
      { key: 'bulkDensity', symbol: 'ρ_b', label: 'Granule bulk density', description: 'Poured bulk density (g/mL)', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.55, exclusiveMin: 0 },
    ],
    outputUnit: 'mg (max die fill)',
    assumptions: ['Flat-faced cylindrical die cavity; gravity die filling.'],
    limitations: ['High-speed rotary presses with force feeders may achieve slightly higher die fill weights than static ρb.'],
    commonMistakes: ['Forgetting to convert mm³ to mL (1 mL = 1000 mm³).'],
    referenceIds: ['REF-LACHMAN'],
    relatedIds: ['CALC-C01', 'CALC-K04'],
    keywords: ['die fill', 'punch tooling', 'tablet weight', 'cavity volume'],
    synonyms: ['die volume'],
    abbreviations: [],
    example: { scenario: '10 mm die, 12 mm fill depth, bulk density 0.55 g/mL.', inputs: { diamMm: 10, fillDepthMm: 12, bulkDensity: 0.55 }, expectedValue: 518.3628, expectedUnit: 'mg (max die fill)', tolerance: 0.5 },
    computeResult: (v) => {
      const volMm3 = (Math.PI * v.diamMm * v.diamMm * v.fillDepthMm) / 4;
      const volMl = volMm3 / 1000;
      const fillMg = volMl * v.bulkDensity * 1000;
      return {
        value: fillMg,
        secondary: [{ label: 'Die cavity volume', value: fmt(volMl, 4), unit: 'mL' }],
        substitution: `V = π × (${fmt(v.diamMm)})² / 4 × ${fmt(v.fillDepthMm)} = ${fmt(volMm3, 1)} mm³ = ${fmt(volMl, 4)} mL`,
        operations: `Max Fill = ${fmt(volMl, 4)} × ${fmt(v.bulkDensity)} × 1000 = ${fmt(fillMg, 1)} mg`,
        interpretation: `Die cavity holds ${fmt(volMl, 3)} mL (~${fmt(fillMg, 1)} mg at bulk density ${fmt(v.bulkDensity)} g/mL).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-S06',
    name: 'Overall Equipment Effectiveness (OEE)',
    category: 'S',
    subcategory: 'Manufacturing Operations',
    subject: 'Industrial / Manufacturing',
    semester: 'Sem 7',
    track: ['Industrial'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates GMP pharmaceutical line OEE = Availability × Performance × Quality.',
    application: 'Benchmarking blister packaging, tableting, and sterile filling line efficiency (world-class >= 85%).',
    formulaLatex: 'OEE = \\text{Availability} \\times \\text{Performance} \\times \\text{Quality}',
    formulaPlain: 'OEE (%) = (Availability% × Performance% × Quality%) / 10,000',
    variables: [
      { key: 'availabilityPct', symbol: 'A%', label: 'Availability (%)', description: 'Operating time / Planned production time × 100', unitFamily: 'none', defaultUnit: '%', exampleValue: 90, min: 0, max: 100 },
      { key: 'performancePct', symbol: 'P%', label: 'Performance (%)', description: '(Actual output / Ideal run-rate output) × 100', unitFamily: 'none', defaultUnit: '%', exampleValue: 95, min: 0, max: 100 },
      { key: 'qualityPct', symbol: 'Q%', label: 'Quality (%)', description: '(Good units / Total units produced) × 100', unitFamily: 'none', defaultUnit: '%', exampleValue: 99, min: 0, max: 100 },
    ],
    outputUnit: '% (OEE)',
    assumptions: ['Planned downtime (scheduled preventive maintenance/changeover exclusions) defined consistently per plant SOP.'],
    limitations: ['High OEE should never come at the expense of cGMP compliance or quality checks.'],
    commonMistakes: ['Taking the average of A, P, Q instead of multiplying the three proportions.'],
    referenceIds: ['REF-WHO-GMP'],
    relatedIds: ['CALC-S01'],
    keywords: ['OEE', 'overall equipment effectiveness', 'manufacturing efficiency'],
    synonyms: ['line efficiency'],
    abbreviations: ['OEE'],
    example: { scenario: 'A=90%, P=95%, Q=99%.', inputs: { availabilityPct: 90, performancePct: 95, qualityPct: 99 }, expectedValue: 84.645, expectedUnit: '% (OEE)', tolerance: 0.05 },
    computeResult: (v) => {
      const oee = (v.availabilityPct / 100) * (v.performancePct / 100) * (v.qualityPct / 100) * 100;
      return {
        value: oee,
        substitution: `OEE = (${fmt(v.availabilityPct)}/100) × (${fmt(v.performancePct)}/100) × (${fmt(v.qualityPct)}/100) × 100`,
        operations: `OEE = ${fmt(oee, 2)}%`,
        interpretation: `Overall Equipment Effectiveness = ${fmt(oee, 2)}% (${oee >= 85 ? 'World-class >= 85% benchmark' : 'Opportunity to reduce downtime/speed/reject losses'}).`,
      };
    },
  }),
];
