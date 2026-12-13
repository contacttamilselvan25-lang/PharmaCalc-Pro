import { fmt } from '../../engine/stepBuilder';
import type { CalculationDef } from '../../types/pharma';
import { defineCalculation } from './helpers';

export const PHARMACOLOGY_CALCULATIONS: CalculationDef[] = [
  // Category G: Pharmacology (10)
  defineCalculation({
    id: 'CALC-G01',
    name: 'Therapeutic Index (TI) & Margin of Safety',
    category: 'G',
    subcategory: 'Pharmacodynamics & Toxicology',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates preclinical Therapeutic Index (LD50 / ED50) and Certain Safety Factor (LD1 / ED99).',
    application: 'Quantifying safety margin of drugs (narrow TI drugs include warfarin, digoxin, lithium, phenytoin).',
    formulaLatex: 'TI = \\frac{LD_{50}}{ED_{50}}, \\quad \\text{CSF} = \\frac{LD_1}{ED_{99}}',
    formulaPlain: 'TI = LD50 / ED50; Margin of Safety (%) = ((LD1 - ED99) / ED99) × 100',
    variables: [
      { key: 'ld50', symbol: 'LD₅₀', label: 'Median lethal / toxic dose (LD50)', description: 'Dose causing lethality/toxicity in 50% of animals', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 200, exclusiveMin: 0 },
      { key: 'ed50', symbol: 'ED₅₀', label: 'Median effective dose (ED50)', description: 'Dose producing desired response in 50%', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 20, exclusiveMin: 0 },
      { key: 'ld1', symbol: 'LD₁', label: '1% lethal dose (LD1)', description: 'Dose lethal in 1% (optional safety factor)', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 100, exclusiveMin: 0 },
      { key: 'ed99', symbol: 'ED₉₉', label: '99% effective dose (ED99)', description: 'Dose effective in 99%', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 50, exclusiveMin: 0 },
    ],
    outputUnit: 'TI (ratio)',
    assumptions: ['Quantal dose-response curves obtained in the same species and route.'],
    limitations: ['Parallel slopes are not guaranteed; TI alone can mislead if ED and LD slopes cross (hence CSF = LD1/ED99).'],
    commonMistakes: ['Inverting ED50 / LD50.'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G02', 'CALC-G09'],
    keywords: ['therapeutic index', 'LD50', 'ED50', 'margin of safety', 'narrow therapeutic index'],
    synonyms: ['safety ratio', 'certain safety factor'],
    abbreviations: ['TI', 'LD50', 'ED50'],
    example: { scenario: 'LD50=200 mg, ED50=20 mg, LD1=100 mg, ED99=50 mg.', inputs: { ld50: 200, ed50: 20, ld1: 100, ed99: 50 }, expectedValue: 10, expectedUnit: 'TI (ratio)' },
    computeResult: (v) => {
      const ti = v.ld50 / v.ed50;
      const csf = v.ld1 / v.ed99;
      const mosPct = ((v.ld1 - v.ed99) / v.ed99) * 100;
      return {
        value: ti,
        secondary: [
          { label: 'Certain Safety Factor (LD1 / ED99)', value: fmt(csf, 2) },
          { label: 'Standard Margin of Safety (%)', value: fmt(mosPct, 1), unit: '%' },
        ],
        substitution: `TI = ${fmt(v.ld50)} / ${fmt(v.ed50)}; CSF = ${fmt(v.ld1)} / ${fmt(v.ed99)}`,
        operations: `TI = ${fmt(ti, 2)}; CSF = ${fmt(csf, 2)}; MOS = ${fmt(mosPct, 1)}%`,
        interpretation: `Therapeutic Index = ${fmt(ti, 2)} (${ti < 2 ? 'narrow therapeutic window' : 'broad median index'}); Certain Safety Factor = ${fmt(csf, 2)}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G02',
    name: 'Hill / Emax Dose-Response Equation',
    category: 'G',
    subcategory: 'Pharmacodynamics',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Essential', 'Research'],
    difficulty: 'Intermediate',
    shortDescription: 'Predicts pharmacological response E at concentration C from Emax, EC50, and Hill slope n.',
    application: 'Modeling graded concentration-effect curves in receptor pharmacology.',
    formulaLatex: 'E = \\frac{E_{\\max} \\cdot C^n}{EC_{50}^n + C^n}',
    formulaPlain: 'E = (Emax × C^n) / (EC50^n + C^n)',
    variables: [
      { key: 'emax', symbol: 'E_max', label: 'Maximum response (Emax)', description: 'Asymptotic maximal effect', unitFamily: 'none', defaultUnit: '%', exampleValue: 100, exclusiveMin: 0 },
      { key: 'conc', symbol: 'C', label: 'Drug concentration (C)', description: 'Agonist concentration', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 1e-6, min: 0 },
      { key: 'ec50', symbol: 'EC₅₀', label: 'Half-maximal conc. (EC50)', description: 'Concentration producing 50% Emax', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 1e-6, exclusiveMin: 0 },
      { key: 'hillN', symbol: 'n', label: 'Hill coefficient (n)', description: 'Slope / cooperativity factor (default 1)', unitFamily: 'none', defaultUnit: '', exampleValue: 1, exclusiveMin: 0, max: 10 },
    ],
    outputUnit: '% effect',
    assumptions: ['Reversible equilibrium receptor-ligand interaction.'],
    limitations: ['Baseline effect E0 = 0 assumed; add E0 if baseline is non-zero.'],
    commonMistakes: ['Unit mismatch between C and EC50.'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G03', 'CALC-G04', 'CALC-G05'],
    keywords: ['Emax', 'Hill equation', 'EC50', 'dose response', 'pharmacodynamics'],
    synonyms: ['sigmoid Emax'],
    abbreviations: ['Emax', 'EC50'],
    example: { scenario: 'Emax=100%, C=1e-6 M, EC50=1e-6 M, n=1.', inputs: { emax: 100, conc: 1e-6, ec50: 1e-6, hillN: 1 }, expectedValue: 50, expectedUnit: '% effect' },
    computeResult: (v) => {
      const cn = Math.pow(v.conc, v.hillN);
      const ec50n = Math.pow(v.ec50, v.hillN);
      const eff = (v.emax * cn) / (ec50n + cn);
      return {
        value: eff,
        secondary: [{ label: '% of Emax achieved', value: fmt((eff / v.emax) * 100, 2), unit: '%' }],
        substitution: `E = (${fmt(v.emax)} × (${v.conc.toExponential(2)})^${fmt(v.hillN)}) / ((${v.ec50.toExponential(2)})^${fmt(v.hillN)} + (${v.conc.toExponential(2)})^${fmt(v.hillN)})`,
        operations: `E = ${fmt(eff, 3)}`,
        interpretation: `At C = ${v.conc.toExponential(2)} M, predicted response is ${fmt(eff, 2)} (${fmt((eff / v.emax) * 100, 1)}% of Emax).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G03',
    name: 'Receptor Occupancy & Dissociation Constant (Kd)',
    category: 'G',
    subcategory: 'Receptor Binding',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Essential'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates fractional receptor occupancy [DR]/[Rt] from free ligand concentration [D] and dissociation constant Kd.',
    application: 'Clark occupancy theory and radioligand receptor binding kinetics.',
    formulaLatex: 'f_{\\text{occ}} = \\frac{[D]}{K_d + [D]}',
    formulaPlain: 'Fractional Occupancy = [D] / (Kd + [D])',
    variables: [
      { key: 'ligand', symbol: '[D]', label: 'Free drug concentration', description: 'Unbound agonist/ligand concentration', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 3e-8, min: 0 },
      { key: 'kd', symbol: 'K_d', label: 'Dissociation constant (Kd)', description: 'Concentration occupying 50% of receptors (nM -> mol/L)', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 1e-8, exclusiveMin: 0 },
    ],
    outputUnit: '% occupancy',
    assumptions: ['Single class of non-interacting binding sites at equilibrium.'],
    limitations: ['Due to spare receptors, 50% physiological effect may occur at < 50% receptor occupancy.'],
    commonMistakes: ['Confusing Kd (concentration for 50% binding) with affinity Ka = 1/Kd.'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G02', 'CALC-G04'],
    keywords: ['receptor occupancy', 'Kd', 'affinity', 'Clark theory'],
    synonyms: ['fractional occupancy'],
    abbreviations: ['Kd'],
    example: { scenario: '[D] = 3e-8 M, Kd = 1e-8 M.', inputs: { ligand: 3e-8, kd: 1e-8 }, expectedValue: 75, expectedUnit: '% occupancy' },
    computeResult: (v) => {
      const frac = v.ligand / (v.kd + v.ligand);
      return {
        value: frac * 100,
        secondary: [{ label: 'Affinity constant Ka (1/Kd)', value: (1 / v.kd).toExponential(3), unit: 'L/mol' }],
        substitution: `f_occ = ${v.ligand.toExponential(2)} / (${v.kd.toExponential(2)} + ${v.ligand.toExponential(2)})`,
        operations: `f_occ = ${fmt(frac, 4)} (${fmt(frac * 100, 2)}%)`,
        interpretation: `${fmt(frac * 100, 2)}% of receptors are occupied at [D] = ${v.ligand.toExponential(2)} mol/L.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G04',
    name: 'Competitive Antagonist pA2 Value (Schild Analysis)',
    category: 'G',
    subcategory: 'Receptor Pharmacology',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Advanced', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates antagonist affinity pA2 and Schild Kb from agonist Dose Ratio (DR) at antagonist concentration [B].',
    application: 'Quantifying competitive antagonist potency (e.g., atropine vs acetylcholine, propranolol vs isoprenaline).',
    formulaLatex: 'pA_2 = \\log_{10}(DR - 1) - \\log_{10}[B], \\quad K_B = \\frac{[B]}{DR - 1}',
    formulaPlain: 'DR = EC50_with_antagonist / EC50_control; KB = [B] / (DR - 1); pA2 = -log10(KB)',
    variables: [
      { key: 'ec50Control', symbol: 'EC₅₀', label: 'Control agonist EC50', description: 'Agonist EC50 without antagonist', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 1e-7, exclusiveMin: 0 },
      { key: 'ec50Antag', symbol: "EC₅₀'", label: 'Agonist EC50 with antagonist', description: 'Right-shifted EC50 in presence of antagonist', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 1e-6, exclusiveMin: 0 },
      { key: 'antagConc', symbol: '[B]', label: 'Antagonist molar conc. [B]', description: 'Fixed molar concentration of antagonist', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 1e-8, exclusiveMin: 0 },
    ],
    outputUnit: 'pA2',
    assumptions: ['Competitive, surmountable antagonism with Schild regression slope = 1.'],
    limitations: ['Non-competitive antagonists depress Emax and invalidate Gaddum-Schild pA2.'],
    commonMistakes: ['Using log(DR) instead of log(DR - 1) or entering [B] in µM instead of mol/L.'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G02', 'CALC-G03'],
    keywords: ['pA2', 'Schild', 'dose ratio', 'antagonist', 'KB'],
    synonyms: ['Gaddum Schild'],
    abbreviations: ['pA2', 'DR'],
    example: { scenario: 'EC50 shifts 1e-7 -> 1e-6 M (DR=10) with [B]=1e-8 M.', inputs: { ec50Control: 1e-7, ec50Antag: 1e-6, antagConc: 1e-8 }, expectedValue: 8.9542, expectedUnit: 'pA2', tolerance: 0.05 },
    computeResult: (v) => {
      const dr = v.ec50Antag / v.ec50Control;
      if (dr <= 1) throw new Error('Antagonist EC50 must exceed control EC50 (Dose Ratio DR > 1).');
      const kb = v.antagConc / (dr - 1);
      const pa2 = -Math.log10(kb);
      return {
        value: pa2,
        secondary: [
          { label: 'Dose Ratio (DR)', value: fmt(dr, 2) },
          { label: 'Dissociation constant KB', value: kb.toExponential(3), unit: 'mol/L' },
        ],
        substitution: `DR = ${fmt(dr, 2)}; KB = ${v.antagConc.toExponential(2)} / (${fmt(dr, 2)} - 1) = ${kb.toExponential(3)} M`,
        operations: `pA2 = -log10(${kb.toExponential(3)}) = ${fmt(pa2, 3)}`,
        interpretation: `pA2 = ${fmt(pa2, 2)} (KB = ${kb.toExponential(2)} M), indicating the -log10[B] needed to double agonist EC50.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G05',
    name: 'Relative Potency Ratio of Agonists',
    category: 'G',
    subcategory: 'Pharmacodynamics',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Essential'],
    difficulty: 'Beginner',
    shortDescription: 'Compares molar potency of a test agonist relative to a reference standard using EC50 / ED50 values.',
    application: 'Ranking drug potency within a pharmacological class (e.g., opioid or corticosteroid potency).',
    formulaLatex: '\\text{Potency Ratio} = \\frac{EC_{50,\\text{std}}}{EC_{50,\\text{test}}}',
    formulaPlain: 'Relative Potency = EC50_standard / EC50_test',
    variables: [
      { key: 'ec50Std', symbol: 'EC₅₀,std', label: 'Reference standard EC50', description: 'EC50 or ED50 of reference drug', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 1e-6, exclusiveMin: 0 },
      { key: 'ec50Test', symbol: 'EC₅₀,test', label: 'Test drug EC50', description: 'EC50 or ED50 of test drug', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 2e-7, exclusiveMin: 0 },
    ],
    outputUnit: '× (fold potency)',
    assumptions: ['Both agonists achieve comparable Emax with parallel log-dose curves.'],
    limitations: ['Potency does not equal clinical efficacy (ceiling Emax).'],
    commonMistakes: ['Inverting EC50_test / EC50_std (lower EC50 means higher potency).'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G02'],
    keywords: ['potency ratio', 'EC50', 'ED50', 'agonist'],
    synonyms: ['relative potency'],
    abbreviations: [],
    example: { scenario: 'Standard EC50 = 1e-6 M, Test EC50 = 2e-7 M.', inputs: { ec50Std: 1e-6, ec50Test: 2e-7 }, expectedValue: 5, expectedUnit: '× (fold potency)' },
    computeResult: (v) => {
      const ratio = v.ec50Std / v.ec50Test;
      return {
        value: ratio,
        substitution: `Potency Ratio = ${v.ec50Std.toExponential(2)} / ${v.ec50Test.toExponential(2)}`,
        operations: `Ratio = ${fmt(ratio, 3)}×`,
        interpretation: `Test drug is ${fmt(ratio, 2)}× as potent as the reference standard.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G06',
    name: 'Agonist Molar Concentration in Organ Bath',
    category: 'G',
    subcategory: 'Isolated Tissue Prep',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Lab'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates final molar bath concentration after adding a stock drug aliquot to an isolated tissue organ bath.',
    application: 'Rat ileum, guinea pig ileum, and frog rectus abdominis DRC experiments.',
    formulaLatex: 'C_{\\text{bath}} = \\frac{V_{\\text{added}}}{V_{\\text{bath}}} \\times \\frac{C_{\\text{stock}}\\text{ (mg/mL)}}{MW}',
    formulaPlain: 'C_bath (mol/L) = (V_added / V_bath) × (C_stock (g/L) / MW)',
    variables: [
      { key: 'stockMgMl', symbol: 'C_stock', label: 'Stock concentration', description: 'Stock drug concentration', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 100, min: 0 },
      { key: 'volAddedMl', symbol: 'V_add', label: 'Volume added to bath', description: 'Volume pipetted into organ bath', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.2, min: 0 },
      { key: 'bathVolMl', symbol: 'V_bath', label: 'Organ bath volume', description: 'Total physiological salt solution volume in bath', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 20, exclusiveMin: 0 },
      { key: 'mw', symbol: 'MW', label: 'Drug molecular weight', description: 'Formula weight of drug salt', unitFamily: 'none', defaultUnit: 'g/mol', exampleValue: 181.66, exclusiveMin: 0 },
    ],
    outputUnit: 'µmol/L (µM)',
    assumptions: ['Uniform instantaneous mixing in organ bath; cumulative volume change small or accounted in V_bath.'],
    limitations: ['For cumulative DRCs, update V_bath or track cumulative concentration.'],
    commonMistakes: ['Forgetting MW salt form (e.g., acetylcholine chloride MW 181.66 vs free base).'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-A06', 'CALC-H01'],
    keywords: ['organ bath', 'acetylcholine', 'histamine', 'isolated tissue', 'DRC'],
    synonyms: ['bath molarity'],
    abbreviations: ['DRC'],
    example: { scenario: '0.2 mL of 100 mcg/mL ACh (MW 181.66) in 20 mL bath.', inputs: { stockMgMl: 100, volAddedMl: 0.2, bathVolMl: 20, mw: 181.66 }, expectedValue: 5.5048, expectedUnit: 'µmol/L (µM)', tolerance: 0.05 },
    computeResult: (v) => {
      // stockMgMl defaultUnit is mcg/mL (= mg/L = 0.001 g/L)
      const bathMcgMl = (v.stockMgMl * v.volAddedMl) / v.bathVolMl; // mcg/mL = mg/L
      const bathMolar = bathMcgMl / 1000 / v.mw; // mol/L
      const bathMicroM = bathMolar * 1e6;
      return {
        value: bathMicroM,
        secondary: [
          { label: 'Bath conc. (µg/mL)', value: fmt(bathMcgMl, 4), unit: 'µg/mL' },
          { label: 'Bath conc. (mol/L)', value: bathMolar.toExponential(3), unit: 'mol/L' },
        ],
        substitution: `C_bath = (${fmt(v.stockMgMl)} × ${fmt(v.volAddedMl)}) / ${fmt(v.bathVolMl)} = ${fmt(bathMcgMl, 4)} µg/mL`,
        operations: `Molarity = ${bathMolar.toExponential(3)} M = ${fmt(bathMicroM, 3)} µM`,
        interpretation: `Final organ bath concentration is ${fmt(bathMicroM, 3)} µmol/L (${fmt(bathMcgMl, 3)} µg/mL).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G07',
    name: 'Percentage Inhibition / Percentage Response',
    category: 'G',
    subcategory: 'Pharmacodynamics',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Normalizes raw contraction/enzyme/absorbance readings into % maximum response or % inhibition.',
    application: 'Constructing normalized dose-response and enzyme inhibition (IC50) plots.',
    formulaLatex: '\\%\\text{ Inhibition} = \\frac{R_{\\text{control}} - R_{\\text{test}}}{R_{\\text{control}}} \\times 100',
    formulaPlain: '% Inhibition = ((R_control - R_test) / R_control) × 100',
    variables: [
      { key: 'rControl', symbol: 'R_ctrl', label: 'Control (uninhibited) response', description: 'Baseline / vehicle control response', unitFamily: 'none', defaultUnit: 'units', exampleValue: 64, exclusiveMin: 0 },
      { key: 'rTest', symbol: 'R_test', label: 'Test drug response', description: 'Response in presence of drug/inhibitor', unitFamily: 'none', defaultUnit: 'units', exampleValue: 16, min: 0 },
    ],
    outputUnit: '%',
    assumptions: ['Baseline background subtracted prior to entry.'],
    limitations: ['If test stimulates above control, % inhibition is negative (activation).'],
    commonMistakes: ['Dividing by R_test instead of R_control.'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-H05', 'CALC-H06'],
    keywords: ['percentage inhibition', 'percent response', 'IC50', 'bioassay'],
    synonyms: ['% inhibition'],
    abbreviations: [],
    example: { scenario: 'Control 64 mm, Test 16 mm.', inputs: { rControl: 64, rTest: 16 }, expectedValue: 75, expectedUnit: '%' },
    computeResult: (v) => {
      const inh = ((v.rControl - v.rTest) / v.rControl) * 100;
      return {
        value: inh,
        substitution: `% Inhibition = ((${fmt(v.rControl)} - ${fmt(v.rTest)}) / ${fmt(v.rControl)}) × 100`,
        operations: `% Inhibition = ${fmt(inh, 2)}%`,
        interpretation: `Treatment produced ${fmt(inh, 2)}% inhibition relative to control.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G08',
    name: 'Animal-to-Human Equivalent Dose (HED via Km BSA Scaling)',
    category: 'G',
    subcategory: 'Translational Pharmacology',
    subject: 'Pharmacology / Preclinical',
    semester: 'Sem 6',
    track: ['Research'],
    difficulty: 'Intermediate',
    clinicalWarning: 'Preclinical educational scaling only — First-in-Human starting doses require regulatory safety factor margins (MRSD).',
    shortDescription: 'Converts animal NOAEL dose (mg/kg) to Human Equivalent Dose (HED) using body surface area Km factors.',
    application: 'Preclinical-to-clinical translational pharmacology (Mouse Km=3, Rat Km=6, Rabbit Km=12, Dog Km=20, Human Km=37).',
    formulaLatex: 'HED\\text{ (mg/kg)} = \\text{Animal Dose} \\times \\frac{K_{m,\\text{animal}}}{K_{m,\\text{human}}}',
    formulaPlain: 'HED (mg/kg) = Animal Dose (mg/kg) × (Km_animal / Km_human)',
    variables: [
      { key: 'animalDose', symbol: 'D_anim', label: 'Animal dose (NOAEL)', description: 'Preclinical dose in mg/kg', unitFamily: 'none', defaultUnit: 'mg/kg', exampleValue: 100, min: 0 },
      { key: 'kmAnimal', symbol: 'Km_anim', label: 'Animal Km factor (Mouse=3, Rat=6, Dog=20)', description: 'Species body weight / BSA ratio (kg/m²)', unitFamily: 'none', defaultUnit: '', exampleValue: 6, exclusiveMin: 0 },
      { key: 'kmHuman', symbol: 'Km_hum', label: 'Human Km factor (Adult=37, Child=25)', description: 'Human Km (standard 60 kg adult = 37)', unitFamily: 'none', defaultUnit: '', exampleValue: 37, exclusiveMin: 0 },
    ],
    outputUnit: 'mg/kg (HED)',
    assumptions: ['FDA 2005 allometric BSA Km scaling (Mouse=3, Rat=6, Guinea pig=8, Rabbit=12, Monkey=12, Dog=20, Human=37).'],
    limitations: ['Not applicable to large biologics (mAbs) or topically/locally acting drugs.'],
    commonMistakes: ['Inverting Km_human / Km_animal (human mg/kg dose is ALWAYS smaller than small-rodent mg/kg dose).'],
    referenceIds: ['REF-TRIPATHI', 'REF-WHO-GMP'],
    relatedIds: ['CALC-H08', 'CALC-O04'],
    keywords: ['HED', 'human equivalent dose', 'Km factor', 'NOAEL', 'BSA scaling'],
    synonyms: ['allometric dose scaling'],
    abbreviations: ['HED', 'NOAEL'],
    example: { scenario: 'Rat (Km=6) NOAEL 100 mg/kg -> Adult Human (Km=37).', inputs: { animalDose: 100, kmAnimal: 6, kmHuman: 37 }, expectedValue: 16.2162, expectedUnit: 'mg/kg (HED)', tolerance: 0.05 },
    computeResult: (v) => {
      const hed = v.animalDose * (v.kmAnimal / v.kmHuman);
      const total60kg = hed * 60;
      return {
        value: hed,
        secondary: [{ label: 'Total dose for 60 kg adult', value: fmt(total60kg, 1), unit: 'mg' }],
        substitution: `HED = ${fmt(v.animalDose)} × (${fmt(v.kmAnimal)} / ${fmt(v.kmHuman)})`,
        operations: `HED = ${fmt(hed, 3)} mg/kg (${fmt(total60kg, 1)} mg for 60 kg adult)`,
        interpretation: `Human Equivalent Dose is ${fmt(hed, 2)} mg/kg (divide further by a safety factor >= 10 for First-in-Human MRSD).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G09',
    name: "Median Lethal / Effective Dose (LD50 / ED50) — Karber's Method",
    category: 'G',
    subcategory: 'Toxicology',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Lab', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Estimates LD50 using Spearman-Karber arithmetic summation across 4 equally spaced dose groups.',
    application: 'Acute toxicity and quantal ED50 evaluation.',
    formulaLatex: 'LD_{50} = LD_{100} - \\frac{\\sum (a \\times b)}{n}',
    formulaPlain: 'LD50 = Highest_Dose_100%_Mortality - (Σ(Dose_Diff × Mean_Mortality) / Group_Size_n)',
    variables: [
      { key: 'dMax', symbol: 'LD₁₀₀', label: 'Lowest dose giving 100% response', description: 'Top dose D4 (mg/kg)', unitFamily: 'none', defaultUnit: 'mg/kg', exampleValue: 400, exclusiveMin: 0 },
      { key: 'stepSize', symbol: 'a', label: 'Constant dose interval (a)', description: 'Spacing between consecutive doses', unitFamily: 'none', defaultUnit: 'mg/kg', exampleValue: 100, exclusiveMin: 0 },
      { key: 'nPerGroup', symbol: 'n', label: 'Animals per group (n)', description: 'Number of animals per dose group', unitFamily: 'none', defaultUnit: 'animals', exampleValue: 10, min: 1, integerOnly: true },
      { key: 'm1', symbol: 'm₁', label: 'Dead at Dose 1 (lowest, 0% group)', description: 'Deaths at D1', unitFamily: 'none', defaultUnit: 'dead', exampleValue: 0, min: 0 },
      { key: 'm2', symbol: 'm₂', label: 'Dead at Dose 2', description: 'Deaths at D2', unitFamily: 'none', defaultUnit: 'dead', exampleValue: 2, min: 0 },
      { key: 'm3', symbol: 'm₃', label: 'Dead at Dose 3', description: 'Deaths at D3', unitFamily: 'none', defaultUnit: 'dead', exampleValue: 6, min: 0 },
      { key: 'm4', symbol: 'm₄', label: 'Dead at Dose 4 (LD100)', description: 'Deaths at D4 (= n)', unitFamily: 'none', defaultUnit: 'dead', exampleValue: 10, min: 0 },
    ],
    outputUnit: 'mg/kg',
    assumptions: ['Equal dose increments a and equal group sizes n across D1..D4.'],
    limitations: ['Modern OECD 423/425 guidelines prefer Up-and-Down / Fixed-Dose methods to minimize animal use.'],
    commonMistakes: ['Summing raw deaths instead of adjacent mean deaths b = (m_i + m_{i+1})/2.'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G01', 'CALC-G10'],
    keywords: ['Karber', 'LD50', 'ED50', 'acute toxicity'],
    synonyms: ['Spearman Karber'],
    abbreviations: ['LD50'],
    example: { scenario: 'D4=400, step=100, n=10, deaths=[0, 2, 6, 10].', inputs: { dMax: 400, stepSize: 100, nPerGroup: 10, m1: 0, m2: 2, m3: 6, m4: 10 }, expectedValue: 270, expectedUnit: 'mg/kg' },
    computeResult: (v) => {
      const b12 = (v.m1 + v.m2) / 2;
      const b23 = (v.m2 + v.m3) / 2;
      const b34 = (v.m3 + v.m4) / 2;
      const sumAb = v.stepSize * (b12 + b23 + b34);
      const ld50 = v.dMax - sumAb / v.nPerGroup;
      return {
        value: ld50,
        secondary: [{ label: 'Σ(a × b)', value: fmt(sumAb, 2) }],
        substitution: `Mean deaths b = [${fmt(b12)}, ${fmt(b23)}, ${fmt(b34)}]; Σ(a·b) = ${fmt(v.stepSize)} × ${fmt(b12 + b23 + b34)} = ${fmt(sumAb)}`,
        operations: `LD50 = ${fmt(v.dMax)} - (${fmt(sumAb)} / ${v.nPerGroup}) = ${fmt(ld50, 2)} mg/kg`,
        interpretation: `Estimated LD50 / ED50 by Karber's method is ${fmt(ld50, 2)} mg/kg.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-G10',
    name: 'Probit / Log-Dose Interpolation Estimator',
    category: 'G',
    subcategory: 'Toxicology & Quantal Bioassay',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Advanced', 'Research'],
    difficulty: 'Advanced',
    shortDescription: 'Interpolates median effective/lethal dose (ED50/LD50) from two bracketing log-doses and Bliss Probit values (Probit 5 = 50%).',
    application: 'Finney / Miller-Tainter probit mortality analysis.',
    formulaLatex: '\\log_{10}(ED_{50}) = x_1 + \\frac{5 - P_1}{P_2 - P_1}(x_2 - x_1)',
    formulaPlain: 'log10(ED50) = log10(D1) + ((5 - P1)/(P2 - P1)) × (log10(D2) - log10(D1))',
    variables: [
      { key: 'd1', symbol: 'D₁', label: 'Lower bracketing dose', description: 'Dose with Probit < 5 (< 50%)', unitFamily: 'none', defaultUnit: 'mg/kg', exampleValue: 50, exclusiveMin: 0 },
      { key: 'p1', symbol: 'P₁', label: 'Probit at D1 (e.g. 16% -> 4.01)', description: 'Bliss Probit unit at D1', unitFamily: 'none', defaultUnit: 'probit', exampleValue: 4.16, min: 1, max: 9 },
      { key: 'd2', symbol: 'D₂', label: 'Upper bracketing dose', description: 'Dose with Probit > 5 (> 50%)', unitFamily: 'none', defaultUnit: 'mg/kg', exampleValue: 100, exclusiveMin: 0 },
      { key: 'p2', symbol: 'P₂', label: 'Probit at D2 (e.g. 84% -> 5.99)', description: 'Bliss Probit unit at D2', unitFamily: 'none', defaultUnit: 'probit', exampleValue: 5.84, min: 1, max: 9 },
    ],
    outputUnit: 'mg/kg (ED50)',
    assumptions: ['Probit = 5.0 corresponds to 50% quantal response.'],
    limitations: ['Two-point linear interpolation on log10(dose) vs Probit scale.'],
    commonMistakes: ['Interpolating on raw dose instead of log10(dose).'],
    referenceIds: ['REF-TRIPATHI', 'REF-BOLTON'],
    relatedIds: ['CALC-G09', 'CALC-G01'],
    keywords: ['probit', 'Finney', 'Miller-Tainter', 'LD50', 'ED50'],
    synonyms: ['probit analysis'],
    abbreviations: ['ED50'],
    example: { scenario: 'D1=50 (P1=4.16), D2=100 (P2=5.84).', inputs: { d1: 50, p1: 4.16, d2: 100, p2: 5.84 }, expectedValue: 70.7107, expectedUnit: 'mg/kg (ED50)', tolerance: 0.2 },
    computeResult: (v) => {
      if (v.p2 === v.p1) throw new Error('Probit values P1 and P2 cannot be equal.');
      const x1 = Math.log10(v.d1);
      const x2 = Math.log10(v.d2);
      const logEd50 = x1 + ((5 - v.p1) / (v.p2 - v.p1)) * (x2 - x1);
      const ed50 = Math.pow(10, logEd50);
      return {
        value: ed50,
        secondary: [{ label: 'log10(ED50)', value: fmt(logEd50, 4) }],
        substitution: `log10(ED50) = ${fmt(x1, 4)} + ((5 - ${fmt(v.p1)})/(${fmt(v.p2)} - ${fmt(v.p1)})) × (${fmt(x2, 4)} - ${fmt(x1, 4)})`,
        operations: `log10(ED50) = ${fmt(logEd50, 4)}; ED50 = 10^${fmt(logEd50, 4)} = ${fmt(ed50, 2)} mg/kg`,
        interpretation: `Interpolated median dose at Probit 5.0 (50%) is ${fmt(ed50, 2)} mg/kg.`,
      };
    },
  }),

  // Category H: Experimental Pharmacology (8)
  defineCalculation({
    id: 'CALC-H01',
    name: 'Matching Bioassay Unknown Potency',
    category: 'H',
    subcategory: 'Bioassays',
    subject: 'Pharmacology II',
    semester: 'Sem 5',
    track: ['Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates concentration of unknown agonist solution matching the submaximal standard dose response.',
    application: 'Histamine or acetylcholine matching bioassay on guinea pig / rat ileum.',
    formulaLatex: 'C_t = \\frac{V_s \\cdot C_s}{V_t}',
    formulaPlain: 'C_test = (V_standard × C_standard) / V_test',
    variables: [
      { key: 'vStd', symbol: 'V_s', label: 'Matched standard volume', description: 'Volume of standard giving matched contraction', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.4, exclusiveMin: 0 },
      { key: 'cStd', symbol: 'C_s', label: 'Standard concentration', description: 'Concentration of standard stock', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 10, exclusiveMin: 0 },
      { key: 'vTest', symbol: 'V_t', label: 'Matched test volume', description: 'Volume of unknown giving identical contraction', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.8, exclusiveMin: 0 },
    ],
    outputUnit: 'µg/mL',
    assumptions: ['Response falls in the sensitive submaximal range (~40–60% max).'],
    limitations: ['Provides no error estimate or parallelism check (prefer 3-point or 4-point bioassay).'],
    commonMistakes: ['Inverting Vs and Vt.'],
    referenceIds: ['REF-TRIPATHI', 'REF-IP'],
    relatedIds: ['CALC-H02', 'CALC-H03', 'CALC-H04'],
    keywords: ['matching bioassay', 'histamine', 'acetylcholine', 'ileum'],
    synonyms: ['bioassay matching'],
    abbreviations: [],
    example: { scenario: '0.4 mL of 10 mcg/mL std matched by 0.8 mL unknown.', inputs: { vStd: 0.4, cStd: 10, vTest: 0.8 }, expectedValue: 5, expectedUnit: 'µg/mL' },
    computeResult: (v) => {
      const ct = (v.vStd * v.cStd) / v.vTest;
      return {
        value: ct,
        substitution: `Ct = (${fmt(v.vStd)} × ${fmt(v.cStd)}) / ${fmt(v.vTest)}`,
        operations: `Ct = ${fmt(ct, 3)} µg/mL`,
        interpretation: `Unknown test sample concentration is ${fmt(ct, 3)} µg/mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-H02',
    name: 'Bracketing Bioassay Potency Estimation',
    category: 'H',
    subcategory: 'Bioassays',
    subject: 'Pharmacology II',
    semester: 'Sem 5',
    track: ['Lab'],
    difficulty: 'Intermediate',
    shortDescription: 'Interpolates unknown test concentration bracketed between two closely spaced standard responses (S1 < T < S2).',
    application: 'Rapid interpolation bioassay on isolated smooth muscle.',
    formulaLatex: 'C_t = \\frac{1}{V_t}\\left[V_{s1} + \\frac{R_t - R_{s1}}{R_{s2} - R_{s1}}(V_{s2} - V_{s1})\\right] C_s',
    formulaPlain: 'V_eq = Vs1 + ((Rt - Rs1)/(Rs2 - Rs1))×(Vs2 - Vs1); Ct = (V_eq × Cs) / Vt',
    variables: [
      { key: 'vs1', symbol: 'V_s1', label: 'Lower standard volume', description: 'Volume of S1', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.2, min: 0 },
      { key: 'rs1', symbol: 'R_s1', label: 'Lower standard response', description: 'Contraction height for S1 (mm)', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 20, min: 0 },
      { key: 'vs2', symbol: 'V_s2', label: 'Upper standard volume', description: 'Volume of S2', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.6, exclusiveMin: 0 },
      { key: 'rs2', symbol: 'R_s2', label: 'Upper standard response', description: 'Contraction height for S2 (mm)', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 40, exclusiveMin: 0 },
      { key: 'vt', symbol: 'V_t', label: 'Test volume added', description: 'Volume of unknown', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.5, exclusiveMin: 0 },
      { key: 'rt', symbol: 'R_t', label: 'Test response (between Rs1 & Rs2)', description: 'Contraction height for T (mm)', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 30, min: 0 },
      { key: 'cStd', symbol: 'C_s', label: 'Standard stock conc.', description: 'Concentration of standard (µg/mL)', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 10, exclusiveMin: 0 },
    ],
    outputUnit: 'µg/mL',
    assumptions: ['Response is approximately linear between closely bracketed doses S1 and S2.'],
    limitations: ['Log-dose interpolation (3-point/4-point) is more accurate over wider dose ranges.'],
    commonMistakes: ['Allowing Rt outside [Rs1, Rs2].'],
    referenceIds: ['REF-TRIPATHI', 'REF-IP'],
    relatedIds: ['CALC-H01', 'CALC-H03'],
    keywords: ['bracketing bioassay', 'interpolation bioassay'],
    synonyms: ['bracketing method'],
    abbreviations: [],
    example: { scenario: 'S1=0.2mL(20mm), S2=0.6mL(40mm), T=0.5mL(30mm), Cs=10 mcg/mL.', inputs: { vs1: 0.2, rs1: 20, vs2: 0.6, rs2: 40, vt: 0.5, rt: 30, cStd: 10 }, expectedValue: 8, expectedUnit: 'µg/mL' },
    computeResult: (v) => {
      if (v.rs2 <= v.rs1) throw new Error('Upper standard response Rs2 must exceed Rs1.');
      const vEq = v.vs1 + ((v.rt - v.rs1) / (v.rs2 - v.rs1)) * (v.vs2 - v.vs1);
      const ct = (vEq * v.cStd) / v.vt;
      return {
        value: ct,
        secondary: [{ label: 'Equivalent standard volume', value: fmt(vEq, 4), unit: 'mL' }],
        substitution: `V_eq = ${fmt(v.vs1)} + ((${fmt(v.rt)}-${fmt(v.rs1)})/(${fmt(v.rs2)}-${fmt(v.rs1)}))×(${fmt(v.vs2)}-${fmt(v.vs1)}) = ${fmt(vEq, 4)} mL`,
        operations: `Ct = (${fmt(vEq, 4)} × ${fmt(v.cStd)}) / ${fmt(v.vt)} = ${fmt(ct, 3)} µg/mL`,
        interpretation: `Test concentration is ${fmt(ct, 3)} µg/mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-H03',
    name: 'Three-Point (2+1) Bioassay Potency Calculation',
    category: 'H',
    subcategory: 'Bioassays',
    subject: 'Pharmacology II',
    semester: 'Sem 5',
    track: ['Lab', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates unknown test concentration using two log-spaced standard doses (S1, S2) and one bracketed test dose (T).',
    application: 'Standard B.Pharm pharmacology lab bioassay on isolated tissue.',
    formulaLatex: 'C_t = \\frac{n_1}{t} \\cdot \\text{antilog}\\left(\\frac{T - S_1}{S_2 - S_1} \\log\\frac{n_2}{n_1}\\right) C_s',
    formulaPlain: 'Ct = (n1 / t) × antilog(((T - S1)/(S2 - S1)) × log10(n2 / n1)) × Cs',
    variables: [
      { key: 'n1', symbol: 'n₁', label: 'Lower standard volume (n1)', description: 'Smaller standard dose volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.2, exclusiveMin: 0 },
      { key: 's1', symbol: 'S₁', label: 'Response to n1', description: 'Mean response height (mm)', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 22, min: 0 },
      { key: 'n2', symbol: 'n₂', label: 'Higher standard volume (n2)', description: 'Larger standard dose volume (usually 2× n1)', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.4, exclusiveMin: 0 },
      { key: 's2', symbol: 'S₂', label: 'Response to n2', description: 'Mean response height (mm)', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 42, exclusiveMin: 0 },
      { key: 'tVol', symbol: 't', label: 'Test volume (t)', description: 'Volume of unknown', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.4, exclusiveMin: 0 },
      { key: 'tResp', symbol: 'T', label: 'Test response (T)', description: 'Mean response height for unknown', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 32, min: 0 },
      { key: 'cStd', symbol: 'C_s', label: 'Standard stock conc.', description: 'Stock concentration (µg/mL)', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 10, exclusiveMin: 0 },
    ],
    outputUnit: 'µg/mL',
    assumptions: ['S1 < T < S2 on linear log-dose response segment; n2 > n1.'],
    limitations: ['Cannot test parallelism of test vs standard curves (use 4-point 2+2 assay for parallelism).'],
    commonMistakes: ['Using linear ratio instead of log10(n2/n1) antilog interpolation.'],
    referenceIds: ['REF-TRIPATHI', 'REF-IP'],
    relatedIds: ['CALC-H04', 'CALC-H02'],
    keywords: ['three point bioassay', '2+1 bioassay', 'histamine', 'log dose'],
    synonyms: ['3-point bioassay'],
    abbreviations: ['2+1'],
    example: { scenario: 'n1=0.2(22mm), n2=0.4(42mm), t=0.4(32mm), Cs=10 mcg/mL.', inputs: { n1: 0.2, s1: 22, n2: 0.4, s2: 42, tVol: 0.4, tResp: 32, cStd: 10 }, expectedValue: 7.0711, expectedUnit: 'µg/mL', tolerance: 0.05 },
    computeResult: (v) => {
      if (v.n2 <= v.n1) throw new Error('n2 must exceed n1.');
      if (v.s2 <= v.s1) throw new Error('S2 must exceed S1.');
      const expo = ((v.tResp - v.s1) / (v.s2 - v.s1)) * Math.log10(v.n2 / v.n1);
      const ct = (v.n1 / v.tVol) * Math.pow(10, expo) * v.cStd;
      return {
        value: ct,
        substitution: `Exponent = ((${fmt(v.tResp)}-${fmt(v.s1)})/(${fmt(v.s2)}-${fmt(v.s1)})) × log10(${fmt(v.n2)}/${fmt(v.n1)}) = ${fmt(expo, 4)}`,
        operations: `Ct = (${fmt(v.n1)}/${fmt(v.tVol)}) × 10^${fmt(expo, 4)} × ${fmt(v.cStd)} = ${fmt(ct, 3)} µg/mL`,
        interpretation: `3-point bioassay estimated test concentration = ${fmt(ct, 3)} µg/mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-H04',
    name: 'Four-Point (2+2) Bioassay Potency Ratio',
    category: 'H',
    subcategory: 'Bioassays',
    subject: 'Pharmacology II',
    semester: 'Sem 5',
    track: ['Lab', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates potency ratio M and test concentration from balanced 2+2 parallel-line bioassay (S1, S2, T1, T2).',
    application: 'Pharmacopoeial bioassays (oxytocin, insulin, histamine) with parallel dose-ratio verification.',
    formulaLatex: 'M = \\frac{(T_1 + T_2) - (S_1 + S_2)}{(S_2 - S_1) + (T_2 - T_1)} \\log_{10}(r), \\quad C_t = C_s \\cdot \\frac{V_{s1}}{V_{t1}} \\cdot 10^M',
    formulaPlain: 'M = ((T1+T2)-(S1+S2)) / ((S2-S1)+(T2-T1)) × log10(dose_ratio); Ct = Cs × (Vs1/Vt1) × 10^M',
    variables: [
      { key: 's1', symbol: 'S₁', label: 'Mean response to low std (S1)', description: 'Low standard dose response', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 20, min: 0 },
      { key: 's2', symbol: 'S₂', label: 'Mean response to high std (S2)', description: 'High standard dose response (ratio r × S1)', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 40, exclusiveMin: 0 },
      { key: 't1', symbol: 'T₁', label: 'Mean response to low test (T1)', description: 'Low test dose response', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 25, min: 0 },
      { key: 't2', symbol: 'T₂', label: 'Mean response to high test (T2)', description: 'High test dose response (same ratio r × T1)', unitFamily: 'none', defaultUnit: 'mm', exampleValue: 45, exclusiveMin: 0 },
      { key: 'doseRatio', symbol: 'r', label: 'Dose ratio (High / Low = r)', description: 'Equal ratio for std & test (typically 2.0)', unitFamily: 'none', defaultUnit: '×', exampleValue: 2, exclusiveMin: 1 },
      { key: 'vs1', symbol: 'V_s1', label: 'Low standard volume (Vs1)', description: 'Volume of low standard', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.2, exclusiveMin: 0 },
      { key: 'vt1', symbol: 'V_t1', label: 'Low test volume (Vt1)', description: 'Volume of low test', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.2, exclusiveMin: 0 },
      { key: 'cStd', symbol: 'C_s', label: 'Standard stock conc.', description: 'Concentration of standard', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 10, exclusiveMin: 0 },
    ],
    outputUnit: 'µg/mL',
    assumptions: ['Equal dose ratio r = Vs2/Vs1 = Vt2/Vt1; lines are parallel ((S2-S1) ≈ (T2-T1)).'],
    limitations: ['Large deviation between (S2-S1) and (T2-T1) indicates non-parallelism (invalid assay).'],
    commonMistakes: ['Using unequal dose ratios for standard and test pairs.'],
    referenceIds: ['REF-TRIPATHI', 'REF-IP', 'REF-BOLTON'],
    relatedIds: ['CALC-H03', 'CALC-J08'],
    keywords: ['four point bioassay', '2+2 bioassay', 'parallel line', 'oxytocin'],
    synonyms: ['4-point bioassay'],
    abbreviations: ['2+2'],
    example: { scenario: 'S1=20, S2=40, T1=25, T2=45, r=2, Vs1=0.2, Vt1=0.2, Cs=10.', inputs: { s1: 20, s2: 40, t1: 25, t2: 45, doseRatio: 2, vs1: 0.2, vt1: 0.2, cStd: 10 }, expectedValue: 11.892, expectedUnit: 'µg/mL', tolerance: 0.05 },
    computeResult: (v) => {
      const denom = (v.s2 - v.s1) + (v.t2 - v.t1);
      if (denom <= 0) throw new Error('Sum of slopes (S2-S1)+(T2-T1) must be positive.');
      const m = (((v.t1 + v.t2) - (v.s1 + v.s2)) / denom) * Math.log10(v.doseRatio);
      const potRatio = Math.pow(10, m);
      const ct = v.cStd * (v.vs1 / v.vt1) * potRatio;
      const slopeDiffPct = (Math.abs((v.s2 - v.s1) - (v.t2 - v.t1)) / (denom / 2)) * 100;
      return {
        value: ct,
        secondary: [
          { label: 'Potency ratio (antilog M)', value: fmt(potRatio, 4) },
          { label: 'Slope divergence (parallelism check)', value: fmt(slopeDiffPct, 1), unit: '%' },
        ],
        substitution: `M = ((${fmt(v.t1 + v.t2)} - ${fmt(v.s1 + v.s2)}) / ${fmt(denom)}) × log10(${fmt(v.doseRatio)}) = ${fmt(m, 4)}`,
        operations: `10^M = ${fmt(potRatio, 4)}; Ct = ${fmt(v.cStd)} × (${fmt(v.vs1)}/${fmt(v.vt1)}) × ${fmt(potRatio, 4)} = ${fmt(ct, 3)} µg/mL`,
        interpretation: `4-point parallel-line bioassay concentration = ${fmt(ct, 3)} µg/mL (slope divergence ${fmt(slopeDiffPct, 1)}%).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-H05',
    name: 'Percentage Edema Inhibition (Anti-Inflammatory Assay)',
    category: 'H',
    subcategory: 'In Vivo Screening',
    subject: 'Pharmacology II',
    semester: 'Sem 5',
    track: ['Lab', 'Research'],
    difficulty: 'Beginner',
    shortDescription: 'Computes % inhibition of carrageenan-induced rat paw edema from control vs treated paw volume increases.',
    application: 'In vivo NSAID / herbal anti-inflammatory screening.',
    formulaLatex: '\\%\\text{ Inhibition} = \\frac{V_c - V_t}{V_c} \\times 100',
    formulaPlain: '% Edema Inhibition = ((Mean_Control_Edema Vc - Mean_Test_Edema Vt) / Vc) × 100',
    variables: [
      { key: 'vc', symbol: 'V_c', label: 'Control paw edema increase (Vc)', description: 'Mean Δ paw volume in vehicle control group', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.85, exclusiveMin: 0 },
      { key: 'vt', symbol: 'V_t', label: 'Treated paw edema increase (Vt)', description: 'Mean Δ paw volume in test drug group', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.34, min: 0 },
    ],
    outputUnit: '%',
    assumptions: ['Vc and Vt represent net increase (V_t - V_0) relative to each animal baseline.'],
    limitations: ['Compare across multiple time points (1h, 3h, 5h) with statistical ANOVA.'],
    commonMistakes: ['Using raw total paw volume instead of net edema delta (V_time - V_0).'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G07', 'CALC-H06'],
    keywords: ['carrageenan', 'paw edema', 'anti-inflammatory', 'plethysmometer'],
    synonyms: ['edema inhibition'],
    abbreviations: [],
    example: { scenario: 'Vc = 0.85 mL, Vt = 0.34 mL.', inputs: { vc: 0.85, vt: 0.34 }, expectedValue: 60, expectedUnit: '%' },
    computeResult: (v) => {
      const pct = ((v.vc - v.vt) / v.vc) * 100;
      return {
        value: pct,
        substitution: `% Inhibition = ((${fmt(v.vc)} - ${fmt(v.vt)}) / ${fmt(v.vc)}) × 100`,
        operations: `% Inhibition = ${fmt(pct, 2)}%`,
        interpretation: `Test compound inhibited acute paw edema by ${fmt(pct, 2)}% compared to vehicle control.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-H06',
    name: 'Percentage Analgesic Activity (Tail-Flick MPE% / Writhing)',
    category: 'H',
    subcategory: 'In Vivo Screening',
    subject: 'Pharmacology II',
    semester: 'Sem 5',
    track: ['Lab', 'Research'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates % Maximum Possible Effect (% MPE) in Eddy hot-plate / tail-flick analgesia models.',
    application: 'Quantifying central analgesic activity with cut-off latency protection.',
    formulaLatex: '\\%\\text{ MPE} = \\frac{T_{\\text{test}} - T_{\\text{basal}}}{T_{\\text{cutoff}} - T_{\\text{basal}}} \\times 100',
    formulaPlain: '% MPE = ((Post_Drug_Latency - Basal_Latency) / (Cutoff_Time - Basal_Latency)) × 100',
    variables: [
      { key: 'tTest', symbol: 'T_test', label: 'Post-drug reaction latency', description: 'Latency after analgesic dosing', unitFamily: 'time', defaultUnit: 's', exampleValue: 10.5, min: 0 },
      { key: 'tBasal', symbol: 'T_basal', label: 'Basal control latency', description: 'Pre-drug baseline reaction time', unitFamily: 'time', defaultUnit: 's', exampleValue: 3.0, min: 0 },
      { key: 'tCutoff', symbol: 'T_cutoff', label: 'Ethical cut-off time', description: 'Maximum allowed exposure time (e.g. 15 s)', unitFamily: 'time', defaultUnit: 's', exampleValue: 15.0, exclusiveMin: 0 },
    ],
    outputUnit: '% MPE',
    assumptions: ['T_cutoff > T_basal; cap T_test at T_cutoff to prevent tissue injury.'],
    limitations: ['For acetic acid writhing, use % Inhibition = ((Wc - Wt)/Wc) × 100 (see CALC-G07).'],
    commonMistakes: ['Dividing by T_cutoff instead of (T_cutoff - T_basal).'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G07', 'CALC-H05'],
    keywords: ['analgesic', 'tail flick', 'hot plate', 'MPE', 'latency'],
    synonyms: ['maximum possible effect'],
    abbreviations: ['% MPE'],
    example: { scenario: 'Basal=3 s, Post-drug=10.5 s, Cutoff=15 s.', inputs: { tTest: 10.5, tBasal: 3, tCutoff: 15 }, expectedValue: 62.5, expectedUnit: '% MPE' },
    computeResult: (v) => {
      if (v.tCutoff <= v.tBasal) throw new Error('Cutoff time must exceed basal latency.');
      const capped = Math.min(v.tTest, v.tCutoff);
      const mpe = ((capped - v.tBasal) / (v.tCutoff - v.tBasal)) * 100;
      return {
        value: mpe,
        substitution: `% MPE = ((${fmt(capped)} - ${fmt(v.tBasal)}) / (${fmt(v.tCutoff)} - ${fmt(v.tBasal)})) × 100`,
        operations: `% MPE = (${fmt(capped - v.tBasal)} / ${fmt(v.tCutoff - v.tBasal)}) × 100 = ${fmt(mpe, 2)}%`,
        interpretation: `Maximum Possible Analgesic Effect (% MPE) = ${fmt(mpe, 2)}%.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-H07',
    name: 'Physiological Salt Solution (Tyrode / Krebs) Batch Scaling',
    category: 'H',
    subcategory: 'Laboratory Preparation',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Scales a standard 1 L Tyrode/Krebs/Ringer salt recipe to any desired organ-bath reservoir volume.',
    application: 'Preparing fresh physiological salt solutions for isolated tissue baths.',
    formulaLatex: 'W_{\\text{scaled}} = W_{1\\text{L}} \\times V_{\\text{target}}\\text{ (L)}',
    formulaPlain: 'Scaled Mass (g) = Standard 1-L Mass (g/L) × Target Volume (L)',
    variables: [
      { key: 'stdPerLitreG', symbol: 'W_1L', label: 'Standard salt weight per 1 L', description: 'Recipe weight for 1000 mL (e.g. NaCl in Tyrode = 8.0 g/L)', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 8, min: 0 },
      { key: 'targetVolL', symbol: 'V_L', label: 'Target reservoir volume', description: 'Desired batch volume', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 2.5, exclusiveMin: 0 },
    ],
    outputUnit: 'g',
    assumptions: ['Add CaCl2 last after diluting and aerating to avoid CaCO3 precipitation.'],
    limitations: ['Prepare fresh daily with glucose added just before experiment.'],
    commonMistakes: ['Adding CaCl2 before NaHCO3 dissolves completely, causing turbidity.'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-A12', 'CALC-D01'],
    keywords: ['Tyrode', 'Krebs', 'Ringer', 'physiological salt solution'],
    synonyms: ['PSS preparation'],
    abbreviations: ['PSS'],
    example: { scenario: '8.0 g/L NaCl scaled to 2.5 L Tyrode.', inputs: { stdPerLitreG: 8, targetVolL: 2.5 }, expectedValue: 20, expectedUnit: 'g' },
    computeResult: (v) => {
      const mass = v.stdPerLitreG * v.targetVolL;
      return {
        value: mass,
        substitution: `W = ${fmt(v.stdPerLitreG)} g/L × ${fmt(v.targetVolL)} L`,
        operations: `W = ${fmt(mass, 4)} g`,
        interpretation: `Weigh ${fmt(mass, 4)} g of the salt for ${fmt(v.targetVolL)} L of physiological salt solution.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-H08',
    name: 'Body Weight Based Animal Dosing Volume',
    category: 'H',
    subcategory: 'In Vivo Dosing',
    subject: 'Pharmacology I',
    semester: 'Sem 4',
    track: ['Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates exact oral gavage / IP injection volume (mL) for an animal given body weight, mg/kg dose, and stock concentration.',
    application: 'Ensuring accurate dosing within standard rodent volume limits (typically <= 10 mL/kg PO/IP).',
    formulaLatex: 'V\\text{ (mL)} = \\frac{\\text{Dose (mg/kg)} \\times W\\text{ (kg)}}{C_{\\text{stock}}\\text{ (mg/mL)}}',
    formulaPlain: 'Volume (mL) = (Dose (mg/kg) × Animal Weight (kg)) / Stock Conc (mg/mL)',
    variables: [
      { key: 'doseMgKg', symbol: 'D', label: 'Target dose (mg/kg)', description: 'Prescribed dose per kg body weight', unitFamily: 'none', defaultUnit: 'mg/kg', exampleValue: 50, min: 0 },
      { key: 'bodyWtG', symbol: 'W', label: 'Animal body weight', description: 'Individual animal weight', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 200, exclusiveMin: 0 },
      { key: 'stockMgMl', symbol: 'C', label: 'Stock solution/suspension conc.', description: 'Concentration of prepared dosing vehicle', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 10, exclusiveMin: 0 },
    ],
    outputUnit: 'mL',
    assumptions: ['Uniform suspension/solution homogeneity during withdrawal.'],
    limitations: ['Check species/route maximum volume limits (e.g., mouse PO <= 10 mL/kg, IV <= 5 mL/kg).'],
    commonMistakes: ['Entering animal weight in grams without dividing by 1000 to get kg.'],
    referenceIds: ['REF-TRIPATHI'],
    relatedIds: ['CALC-G08', 'CALC-A02'],
    keywords: ['animal dosing', 'rat', 'mouse', 'gavage', 'mg/kg'],
    synonyms: ['preclinical dosing volume'],
    abbreviations: ['PO', 'IP'],
    example: { scenario: '50 mg/kg for 200 g (0.2 kg) rat using 10 mg/mL stock.', inputs: { doseMgKg: 50, bodyWtG: 200, stockMgMl: 10 }, expectedValue: 1, expectedUnit: 'mL' },
    computeResult: (v) => {
      const wtKg = v.bodyWtG / 1000;
      const totalMg = v.doseMgKg * wtKg;
      const volMl = totalMg / v.stockMgMl;
      const mlPerKg = volMl / wtKg;
      return {
        value: volMl,
        secondary: [
          { label: 'Total drug administered', value: fmt(totalMg, 3), unit: 'mg' },
          { label: 'Dosing volume per kg', value: fmt(mlPerKg, 2), unit: 'mL/kg' },
        ],
        substitution: `Wt = ${fmt(wtKg, 4)} kg; Drug = ${fmt(v.doseMgKg)} × ${fmt(wtKg, 4)} = ${fmt(totalMg, 3)} mg; V = ${fmt(totalMg, 3)} / ${fmt(v.stockMgMl)}`,
        operations: `V = ${fmt(volMl, 3)} mL (${fmt(mlPerKg, 2)} mL/kg)`,
        interpretation: `Administer ${fmt(volMl, 2)} mL (${fmt(totalMg, 2)} mg drug; ${fmt(mlPerKg, 1)} mL/kg).`,
      };
    },
  }),
];
