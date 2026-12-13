import { fmt } from '../../engine/stepBuilder';
import type { CalculationDef } from '../../types/pharma';
import { defineCalculation } from './helpers';

export const GENERAL_CALCULATIONS: CalculationDef[] = [
  defineCalculation({
    id: 'CALC-A01',
    name: 'Percentage Weight-in-Weight (% w/w)',
    category: 'A',
    subcategory: 'Percentage & Ratio Strength',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Grams of active drug per 100 grams of total semisolid or powder preparation.',
    application: 'Compounding ointments, creams, pastes, and bulk powder blends.',
    formulaLatex: '\\%\\text{ w/w} = \\frac{m_{\\text{solute}}\\text{ (g)}}{m_{\\text{total}}\\text{ (g)}} \\times 100',
    formulaPlain: '% w/w = (mass of solute in g / total mass of preparation in g) × 100',
    variables: [
      { key: 'soluteMass', symbol: 'm_s', label: 'Mass of solute (active)', description: 'Weight of active ingredient', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 2.5, min: 0 },
      { key: 'totalMass', symbol: 'm_t', label: 'Total preparation mass', description: 'Combined weight of solute and base/vehicle', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 50, exclusiveMin: 0 },
    ],
    outputUnit: '% w/w',
    assumptions: ['Masses are additive and uniformly mixed.', 'Total mass includes both active solute and base.'],
    limitations: ['Cannot exceed 100% w/w for physical mixtures.'],
    commonMistakes: ['Dividing by base weight instead of total formulation weight.'],
    referenceIds: ['REF-ANSEL', 'REF-IP'],
    relatedIds: ['CALC-A02', 'CALC-A03', 'CALC-A08'],
    keywords: ['percentage', 'weight in weight', 'ointment', 'cream', 'concentration'],
    synonyms: ['mass percent', 'w/w strength'],
    abbreviations: ['%w/w', 'w/w'],
    example: { scenario: '2.5 g salicylic acid in 50 g total ointment.', inputs: { soluteMass: 2.5, totalMass: 50 }, expectedValue: 5, expectedUnit: '% w/w' },
    computeResult: (v) => {
      if (v.soluteMass > v.totalMass) throw new Error('Solute mass cannot exceed total preparation mass.');
      const pct = (v.soluteMass / v.totalMass) * 100;
      return {
        value: pct,
        substitution: `% w/w = (${fmt(v.soluteMass)} g / ${fmt(v.totalMass)} g) × 100`,
        operations: `Ratio = ${fmt(v.soluteMass / v.totalMass, 6)}; × 100 = ${fmt(pct, 4)} % w/w`,
        interpretation: `Each 100 g of the preparation contains ${fmt(pct)} g of active ingredient.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A02',
    name: 'Percentage Weight-in-Volume (% w/v)',
    category: 'A',
    subcategory: 'Percentage & Ratio Strength',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Grams of solute dissolved in 100 mL of solution.',
    application: 'Preparing aqueous solutions, syrups, eye drops, and parenteral injections.',
    formulaLatex: '\\%\\text{ w/v} = \\frac{m_{\\text{solute}}\\text{ (g)}}{V_{\\text{solution}}\\text{ (mL)}} \\times 100',
    formulaPlain: '% w/v = (mass of solute in g / volume of solution in mL) × 100',
    variables: [
      { key: 'soluteMass', symbol: 'm_s', label: 'Mass of solute', description: 'Weight of solid solute', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 0.9, min: 0 },
      { key: 'solutionVol', symbol: 'V', label: 'Total solution volume', description: 'Final volume of solution', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: '% w/v',
    assumptions: ['Standard pharmacopoeial convention: 1 g per 100 mL equals 1% w/v.'],
    limitations: ['Temperature changes slightly affect liquid volume.'],
    commonMistakes: ['Adding 100 mL solvent directly instead of making volume up to 100 mL (q.s.).'],
    referenceIds: ['REF-ANSEL', 'REF-IP'],
    relatedIds: ['CALC-A01', 'CALC-A04', 'CALC-A05'],
    keywords: ['weight in volume', 'normal saline', 'percentage strength', 'solution'],
    synonyms: ['w/v percent', 'percent solution'],
    abbreviations: ['%w/v', 'w/v'],
    example: { scenario: '0.9 g NaCl made up to 100 mL water.', inputs: { soluteMass: 0.9, solutionVol: 100 }, expectedValue: 0.9, expectedUnit: '% w/v' },
    computeResult: (v) => {
      const pct = (v.soluteMass / v.solutionVol) * 100;
      const mgPerMl = (v.soluteMass * 1000) / v.solutionVol;
      return {
        value: pct,
        secondary: [{ label: 'Concentration (mg/mL)', value: fmt(mgPerMl), unit: 'mg/mL' }],
        substitution: `% w/v = (${fmt(v.soluteMass)} g / ${fmt(v.solutionVol)} mL) × 100`,
        operations: `${fmt(v.soluteMass / v.solutionVol, 6)} × 100 = ${fmt(pct)} % w/v (${fmt(mgPerMl)} mg/mL)`,
        interpretation: `100 mL of this solution contains ${fmt(pct)} g of solute (${fmt(mgPerMl)} mg/mL).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A03',
    name: 'Percentage Volume-in-Volume (% v/v)',
    category: 'A',
    subcategory: 'Percentage & Ratio Strength',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Millilitres of liquid solute per 100 mL of total liquid preparation.',
    application: 'Hydroalcoholic elixirs, aromatic waters, lotions, and disinfectant alcohols.',
    formulaLatex: '\\%\\text{ v/v} = \\frac{V_{\\text{solute}}\\text{ (mL)}}{V_{\\text{total}}\\text{ (mL)}} \\times 100',
    formulaPlain: '% v/v = (volume of liquid solute in mL / total solution volume in mL) × 100',
    variables: [
      { key: 'soluteVol', symbol: 'V_s', label: 'Solute liquid volume', description: 'Volume of active liquid', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 70, min: 0 },
      { key: 'totalVol', symbol: 'V_t', label: 'Total solution volume', description: 'Final preparation volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: '% v/v',
    assumptions: ['Measured at standard temperature (20°C or 25°C).'],
    limitations: ['Volume contraction occurs on mixing ethanol and water; make final volume q.s.'],
    commonMistakes: ['Assuming 70 mL alcohol + 30 mL water always equals exactly 100 mL.'],
    referenceIds: ['REF-ANSEL', 'REF-IP'],
    relatedIds: ['CALC-A02', 'CALC-A11'],
    keywords: ['volume in volume', 'alcohol percent', 'ethanol', 'v/v'],
    synonyms: ['volume fraction percentage'],
    abbreviations: ['%v/v', 'v/v'],
    example: { scenario: '70 mL absolute ethanol diluted to 100 mL.', inputs: { soluteVol: 70, totalVol: 100 }, expectedValue: 70, expectedUnit: '% v/v' },
    computeResult: (v) => {
      if (v.soluteVol > v.totalVol) throw new Error('Solute volume cannot exceed total volume.');
      const pct = (v.soluteVol / v.totalVol) * 100;
      return {
        value: pct,
        substitution: `% v/v = (${fmt(v.soluteVol)} mL / ${fmt(v.totalVol)} mL) × 100`,
        operations: `${fmt(v.soluteVol / v.totalVol, 6)} × 100 = ${fmt(pct)} % v/v`,
        interpretation: `Every 100 mL of final preparation contains ${fmt(pct)} mL of the liquid solute.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A04',
    name: 'Ratio Strength to Percentage Strength',
    category: 'A',
    subcategory: 'Percentage & Ratio Strength',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Converts 1 : N ratio strength (e.g., 1:1000 epinephrine) into percentage strength and mg/mL.',
    application: 'Interpreting dilute parenteral, topical, and disinfectant solutions.',
    formulaLatex: '\\%\\text{ Strength} = \\frac{1}{N} \\times 100',
    formulaPlain: '% Strength = (1 / N) × 100 for 1 : N ratio strength',
    variables: [
      { key: 'ratioDenominator', symbol: 'N', label: 'Ratio denominator (1 : N)', description: 'Parts of total preparation containing 1 part solute', unitFamily: 'none', defaultUnit: 'parts', exampleValue: 1000, exclusiveMin: 0 },
    ],
    outputUnit: '%',
    assumptions: ['Standard pharmaceutical ratio 1:N represents 1 g per N mL (w/v) or 1 g per N g (w/w).'],
    limitations: ['Only valid for 1:N format; divide by numerator first if A:B.'],
    commonMistakes: ['Confusing 1:1000 (0.1%) with 1:10000 (0.01%).'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-A02', 'CALC-A05'],
    keywords: ['ratio strength', 'epinephrine', 'potassium permanganate', '1:1000'],
    synonyms: ['ratio to percent'],
    abbreviations: ['1:N'],
    example: { scenario: 'Convert 1:1000 solution to percentage.', inputs: { ratioDenominator: 1000 }, expectedValue: 0.1, expectedUnit: '%' },
    computeResult: (v) => {
      const pct = 100 / v.ratioDenominator;
      const mgPerMl = 1000 / v.ratioDenominator;
      const ppm = 1_000_000 / v.ratioDenominator;
      return {
        value: pct,
        secondary: [
          { label: 'Concentration (if w/v)', value: fmt(mgPerMl), unit: 'mg/mL' },
          { label: 'Parts per million', value: fmt(ppm), unit: 'ppm' },
        ],
        substitution: `% = (1 / ${fmt(v.ratioDenominator)}) × 100`,
        operations: `100 / ${fmt(v.ratioDenominator)} = ${fmt(pct, 6)} %`,
        interpretation: `1:${fmt(v.ratioDenominator)} equals ${fmt(pct, 6)}% (${fmt(mgPerMl, 4)} mg/mL if w/v, or ${fmt(ppm, 2)} ppm).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A05',
    name: 'Parts Per Million (ppm) & ppb Strength',
    category: 'A',
    subcategory: 'Percentage & Ratio Strength',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates trace concentration in ppm (mg/L or mg/kg) and ppb.',
    application: 'Fluoride preparations, trace elemental impurities, and water quality testing.',
    formulaLatex: '\\text{ppm} = \\frac{m_{\\text{solute}}\\text{ (mg)}}{V_{\\text{solution}}\\text{ (L)}}',
    formulaPlain: 'ppm = mass of solute (mg) / volume or mass of sample (L or kg)',
    variables: [
      { key: 'soluteMass', symbol: 'm_s', label: 'Solute mass', description: 'Mass of trace constituent', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 5, min: 0 },
      { key: 'sampleVolume', symbol: 'V', label: 'Solution volume', description: 'Total aqueous volume', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 2, exclusiveMin: 0 },
    ],
    outputUnit: 'ppm',
    assumptions: ['Dilute aqueous solution density assumed ≈ 1.0 g/mL (1 mg/L ≈ 1 ppm).'],
    limitations: ['For non-aqueous solvents with density ≠ 1, divide by solution mass in kg instead.'],
    commonMistakes: ['Using mL instead of L in the denominator (creates 1000-fold error).'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-A02', 'CALC-A04'],
    keywords: ['ppm', 'ppb', 'parts per million', 'trace', 'fluoride'],
    synonyms: ['mg/L', 'microgram per mL'],
    abbreviations: ['ppm', 'ppb'],
    example: { scenario: '5 mg solute in 2 L aqueous solution.', inputs: { soluteMass: 5, sampleVolume: 2 }, expectedValue: 2.5, expectedUnit: 'ppm' },
    computeResult: (v) => {
      const ppm = v.soluteMass / v.sampleVolume;
      const ppb = ppm * 1000;
      const pct = ppm / 10000;
      return {
        value: ppm,
        secondary: [
          { label: 'Parts per billion', value: fmt(ppb), unit: 'ppb' },
          { label: 'Percentage equivalent', value: fmt(pct, 6), unit: '%' },
        ],
        substitution: `ppm = ${fmt(v.soluteMass)} mg / ${fmt(v.sampleVolume)} L`,
        operations: `${fmt(v.soluteMass)} / ${fmt(v.sampleVolume)} = ${fmt(ppm)} ppm (= ${fmt(ppb)} ppb)`,
        interpretation: `Concentration is ${fmt(ppm)} ppm (${fmt(ppm)} µg/mL or ${fmt(pct, 6)}%).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A06',
    name: 'Stock Solution Dilution (C1V1 = C2V2)',
    category: 'A',
    subcategory: 'Dilution & Concentration',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates required stock solution volume V1 to prepare a target volume V2 at concentration C2.',
    application: 'Preparing working standards, buffers, reagents, and compounded dilutions.',
    formulaLatex: 'V_1 = \\frac{C_2 \\cdot V_2}{C_1}',
    formulaPlain: 'V1 = (C2 × V2) / C1; Diluent volume = V2 - V1',
    variables: [
      { key: 'c1', symbol: 'C_1', label: 'Stock concentration', description: 'Concentration of stock solution', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 100, exclusiveMin: 0 },
      { key: 'c2', symbol: 'C_2', label: 'Target concentration', description: 'Desired final concentration', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 10, min: 0 },
      { key: 'v2', symbol: 'V_2', label: 'Target final volume', description: 'Final desired volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 250, exclusiveMin: 0 },
    ],
    outputUnit: 'mL',
    assumptions: ['C2 <= C1 (cannot concentrate by adding diluent).', 'Volumes are approximately additive.'],
    limitations: ['For large ethanol/water contractions, make up to mark in a volumetric flask.'],
    commonMistakes: ['Swapping C1 and C2 or adding V2 diluent instead of making total volume up to V2.'],
    referenceIds: ['REF-ANSEL', 'REF-VOGEL'],
    relatedIds: ['CALC-A07', 'CALC-D01'],
    keywords: ['dilution', 'stock solution', 'c1v1', 'working standard'],
    synonyms: ['c1v1=c2v2', 'concentration dilution'],
    abbreviations: ['C1V1'],
    example: { scenario: 'Prepare 250 mL of 10 mg/mL from 100 mg/mL stock.', inputs: { c1: 100, c2: 10, v2: 250 }, expectedValue: 25, expectedUnit: 'mL' },
    computeResult: (v) => {
      if (v.c2 > v.c1) throw new Error('Target concentration C2 cannot exceed stock concentration C1.');
      const v1 = (v.c2 * v.v2) / v.c1;
      const diluent = v.v2 - v1;
      return {
        value: v1,
        secondary: [{ label: 'Diluent volume needed (q.s.)', value: fmt(diluent), unit: 'mL' }],
        substitution: `V1 = (${fmt(v.c2)} mg/mL × ${fmt(v.v2)} mL) / ${fmt(v.c1)} mg/mL`,
        operations: `V1 = ${fmt(v.c2 * v.v2)} / ${fmt(v.c1)} = ${fmt(v1)} mL; Diluent = ${fmt(v.v2)} - ${fmt(v1)} = ${fmt(diluent)} mL`,
        interpretation: `Measure ${fmt(v1)} mL of stock solution and dilute with solvent to a final volume of ${fmt(v.v2)} mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A07',
    name: 'Serial Dilution Factor & Final Concentration',
    category: 'A',
    subcategory: 'Dilution & Concentration',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Determines total dilution factor and final concentration after N identical serial transfer steps.',
    application: 'UV calibration standards, MIC broth microdilution, and microbial plate counts.',
    formulaLatex: 'C_n = C_0 \\left(\\frac{V_t}{V_t + V_d}\\right)^n',
    formulaPlain: 'Cn = C0 × (Vt / (Vt + Vd))^n; Total Dilution Factor = ((Vt + Vd)/Vt)^n',
    variables: [
      { key: 'c0', symbol: 'C_0', label: 'Initial concentration', description: 'Starting stock concentration', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 1000, min: 0 },
      { key: 'vt', symbol: 'V_t', label: 'Transfer volume per step', description: 'Aliquot transferred to next tube', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 1, exclusiveMin: 0 },
      { key: 'vd', symbol: 'V_d', label: 'Diluent volume per tube', description: 'Pre-filled diluent in each tube', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 9, min: 0 },
      { key: 'steps', symbol: 'n', label: 'Number of dilution steps', description: 'Number of serial transfers', unitFamily: 'none', defaultUnit: 'steps', exampleValue: 3, min: 1, max: 20, integerOnly: true },
    ],
    outputUnit: 'mcg/mL',
    assumptions: ['Complete mixing occurs at each step before transferring the next aliquot.'],
    limitations: ['Pipetting errors compound across many steps.'],
    commonMistakes: ['Dividing by diluent volume (9) instead of total tube volume (1 + 9 = 10).'],
    referenceIds: ['REF-ANSEL', 'REF-HUGO'],
    relatedIds: ['CALC-A06', 'CALC-J01'],
    keywords: ['serial dilution', 'dilution factor', 'fold dilution', 'transfer'],
    synonyms: ['ten-fold dilution', 'two-fold dilution'],
    abbreviations: ['DF'],
    example: { scenario: '1000 mcg/mL diluted 1 mL into 9 mL across 3 steps.', inputs: { c0: 1000, vt: 1, vd: 9, steps: 3 }, expectedValue: 1, expectedUnit: 'mcg/mL' },
    computeResult: (v) => {
      const stepFactor = (v.vt + v.vd) / v.vt;
      const totalFactor = Math.pow(stepFactor, v.steps);
      const cn = v.c0 / totalFactor;
      return {
        value: cn,
        secondary: [
          { label: 'Step dilution factor', value: `1:${fmt(stepFactor)}` },
          { label: 'Total dilution factor', value: `1:${fmt(totalFactor)}` },
        ],
        substitution: `Cn = ${fmt(v.c0)} × (${fmt(v.vt)} / (${fmt(v.vt)} + ${fmt(v.vd)}))^${v.steps}`,
        operations: `Step ratio = 1/${fmt(stepFactor)}; Total DF = ${fmt(totalFactor)}; Cn = ${fmt(v.c0)} / ${fmt(totalFactor)} = ${fmt(cn)} mcg/mL`,
        interpretation: `After ${v.steps} steps (total 1:${fmt(totalFactor)} dilution), concentration is ${fmt(cn)} mcg/mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A08',
    name: 'Alligation Medial (Weighted Average Strength)',
    category: 'A',
    subcategory: 'Alligation',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Finds the resulting percentage strength when mixing two preparations of known quantities and strengths.',
    application: 'Combining two stock alcohols, creams, or solutions of different strengths.',
    formulaLatex: 'C_{\\text{mix}} = \\frac{Q_1 C_1 + Q_2 C_2}{Q_1 + Q_2}',
    formulaPlain: 'C_mix = (Q1×C1 + Q2×C2) / (Q1 + Q2)',
    variables: [
      { key: 'q1', symbol: 'Q_1', label: 'Quantity 1', description: 'Amount of first component', unitFamily: 'none', defaultUnit: 'parts', exampleValue: 200, min: 0 },
      { key: 'c1', symbol: 'C_1', label: 'Strength 1', description: 'Percentage strength of component 1', unitFamily: 'none', defaultUnit: '%', exampleValue: 10, min: 0, max: 100 },
      { key: 'q2', symbol: 'Q_2', label: 'Quantity 2', description: 'Amount of second component', unitFamily: 'none', defaultUnit: 'parts', exampleValue: 300, min: 0 },
      { key: 'c2', symbol: 'C_2', label: 'Strength 2', description: 'Percentage strength of component 2', unitFamily: 'none', defaultUnit: '%', exampleValue: 5, min: 0, max: 100 },
    ],
    outputUnit: '%',
    assumptions: ['Q1 and Q2 share the same mass or volume basis.', 'Densities are comparable or quantities are mass-based.'],
    limitations: ['For ethanol-water mixtures, account for volume contraction if high precision is needed.'],
    commonMistakes: ['Taking a simple arithmetic mean (C1 + C2)/2 when Q1 ≠ Q2.'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-A09', 'CALC-A01'],
    keywords: ['alligation medial', 'mixture strength', 'weighted average'],
    synonyms: ['mixing concentrations'],
    abbreviations: [],
    example: { scenario: 'Mix 200 g of 10% with 300 g of 5% ointment.', inputs: { q1: 200, c1: 10, q2: 300, c2: 5 }, expectedValue: 7, expectedUnit: '%' },
    computeResult: (v) => {
      const totalQ = v.q1 + v.q2;
      if (totalQ <= 0) throw new Error('Total quantity Q1 + Q2 must be greater than zero.');
      const cmix = (v.q1 * v.c1 + v.q2 * v.c2) / totalQ;
      return {
        value: cmix,
        secondary: [{ label: 'Total mixture quantity', value: fmt(totalQ) }],
        substitution: `C_mix = (${fmt(v.q1)} × ${fmt(v.c1)} + ${fmt(v.q2)} × ${fmt(v.c2)}) / (${fmt(v.q1)} + ${fmt(v.q2)})`,
        operations: `Numerator = ${fmt(v.q1 * v.c1 + v.q2 * v.c2)}; Total Q = ${fmt(totalQ)}; C_mix = ${fmt(cmix)}%`,
        interpretation: `The resulting mixture of ${fmt(totalQ)} parts has a strength of ${fmt(cmix)}%.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A09',
    name: 'Alligation Alternate (Mixing Two Strengths)',
    category: 'A',
    subcategory: 'Alligation',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Determines exact quantities of a higher strength and lower strength (or diluent) needed for a target strength.',
    application: 'Compounding intermediate-strength creams, alcohols, or IV dextrose solutions.',
    formulaLatex: 'Q_{\\text{high}} = Q_{\\text{total}} \\frac{C_{\\text{target}} - C_{\\text{low}}}{C_{\\text{high}} - C_{\\text{low}}}',
    formulaPlain: 'Parts high = C_target - C_low; Parts low = C_high - C_target',
    variables: [
      { key: 'cHigh', symbol: 'C_H', label: 'Higher strength', description: 'Stronger stock concentration (%)', unitFamily: 'none', defaultUnit: '%', exampleValue: 95, exclusiveMin: 0, max: 100 },
      { key: 'cLow', symbol: 'C_L', label: 'Lower strength (0 for diluent)', description: 'Weaker stock or 0% diluent', unitFamily: 'none', defaultUnit: '%', exampleValue: 20, min: 0, max: 100 },
      { key: 'cTarget', symbol: 'C_T', label: 'Desired target strength', description: 'Intermediate desired concentration', unitFamily: 'none', defaultUnit: '%', exampleValue: 50, exclusiveMin: 0, max: 100 },
      { key: 'totalQty', symbol: 'Q_T', label: 'Total desired quantity', description: 'Total mass (g) or volume (mL) to prepare', unitFamily: 'none', defaultUnit: 'parts', exampleValue: 300, exclusiveMin: 0 },
    ],
    outputUnit: 'parts (High)',
    assumptions: ['C_Low < C_Target < C_High.', 'Both stocks share identical concentration expression (% w/w or % v/v).'],
    limitations: ['Target strength cannot lie outside [C_Low, C_High].'],
    commonMistakes: ['Reversing the parts assigned to high and low strengths.'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-A08', 'CALC-A11'],
    keywords: ['alligation alternate', 'mixing', 'alcohol dilution', 'dextrose'],
    synonyms: ['alligation method'],
    abbreviations: [],
    example: { scenario: 'Prepare 300 mL of 50% from 95% and 20% stocks.', inputs: { cHigh: 95, cLow: 20, cTarget: 50, totalQty: 300 }, expectedValue: 120, expectedUnit: 'parts (High)' },
    computeResult: (v) => {
      if (v.cHigh <= v.cLow) throw new Error('Higher strength must be strictly greater than lower strength.');
      if (v.cTarget <= v.cLow || v.cTarget >= v.cHigh) {
        throw new Error('Target strength must lie strictly between lower strength and higher strength.');
      }
      const partsHigh = v.cTarget - v.cLow;
      const partsLow = v.cHigh - v.cTarget;
      const totalParts = partsHigh + partsLow;
      const qtyHigh = (partsHigh / totalParts) * v.totalQty;
      const qtyLow = (partsLow / totalParts) * v.totalQty;
      return {
        value: qtyHigh,
        secondary: [
          { label: 'Quantity of lower strength', value: fmt(qtyLow), unit: 'parts' },
          { label: 'Parts ratio (High : Low)', value: `${fmt(partsHigh)} : ${fmt(partsLow)}` },
        ],
        substitution: `Parts High = ${fmt(v.cTarget)} - ${fmt(v.cLow)} = ${fmt(partsHigh)}; Parts Low = ${fmt(v.cHigh)} - ${fmt(v.cTarget)} = ${fmt(partsLow)}`,
        operations: `Total parts = ${fmt(totalParts)}; Qty High = (${fmt(partsHigh)}/${fmt(totalParts)}) × ${fmt(v.totalQty)} = ${fmt(qtyHigh)}; Qty Low = ${fmt(qtyLow)}`,
        interpretation: `Mix ${fmt(qtyHigh)} parts of ${fmt(v.cHigh)}% with ${fmt(qtyLow)} parts of ${fmt(v.cLow)}% to obtain ${fmt(v.totalQty)} parts of ${fmt(v.cTarget)}%.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A10',
    name: 'Specific Gravity, Weight & Volume Interconversion',
    category: 'A',
    subcategory: 'Density & Specific Gravity',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential'],
    difficulty: 'Beginner',
    shortDescription: 'Converts liquid volume to mass using specific gravity (and checks mass-to-volume ratio).',
    application: 'Weighing viscous liquids (glycerin, syrups, acids, oils) instead of measuring by volume.',
    formulaLatex: 'm\\text{ (g)} = V\\text{ (mL)} \\times SG',
    formulaPlain: 'Weight (g) = Volume (mL) × Specific Gravity (SG)',
    variables: [
      { key: 'volume', symbol: 'V', label: 'Liquid volume', description: 'Volume of liquid', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 250, min: 0 },
      { key: 'sg', symbol: 'SG', label: 'Specific gravity', description: 'Ratio of substance density to water at 25°C', unitFamily: 'none', defaultUnit: '', exampleValue: 1.25, exclusiveMin: 0, max: 25 },
    ],
    outputUnit: 'g',
    assumptions: ['Water density approximated as 1.000 g/mL at standard reference temperature.'],
    limitations: ['Specific gravity is temperature-dependent.'],
    commonMistakes: ['Dividing by SG instead of multiplying when converting mL to g.'],
    referenceIds: ['REF-ANSEL', 'REF-REMINGTON'],
    relatedIds: ['CALC-A01', 'CALC-C01'],
    keywords: ['specific gravity', 'glycerin', 'density', 'weight to volume'],
    synonyms: ['relative density'],
    abbreviations: ['SG'],
    example: { scenario: 'Weight of 250 mL glycerin (SG = 1.25).', inputs: { volume: 250, sg: 1.25 }, expectedValue: 312.5, expectedUnit: 'g' },
    computeResult: (v) => {
      const mass = v.volume * v.sg;
      return {
        value: mass,
        substitution: `m = ${fmt(v.volume)} mL × ${fmt(v.sg)}`,
        operations: `${fmt(v.volume)} × ${fmt(v.sg)} = ${fmt(mass)} g`,
        interpretation: `${fmt(v.volume)} mL of liquid with SG ${fmt(v.sg)} weighs ${fmt(mass)} g.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A11',
    name: 'Proof Spirit & Proof Strength (Alcohol Dilution)',
    category: 'A',
    subcategory: 'Alcohol & Proof Calculations',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Converts % v/v ethanol to Indian/UK Proof Spirit (57.1% v/v = 100° Proof) and US Proof (2 × % v/v).',
    application: 'Excise alcohol accounting, tinctures, and spirit compounding.',
    formulaLatex: '\\text{US Proof} = 2 \\times \\%\\text{ v/v}, \\quad \\text{UK/Indian Proof} = \\frac{\\%\\text{ v/v}}{0.571}',
    formulaPlain: 'UK/Indian Proof = (% v/v × 1.753) or over/under proof relative to 57.1% v/v; US Proof = 2 × (% v/v)',
    variables: [
      { key: 'percentVv', symbol: '% v/v', label: 'Alcohol strength (% v/v)', description: 'Ethanol percentage by volume', unitFamily: 'none', defaultUnit: '% v/v', exampleValue: 95, min: 0, max: 100 },
      { key: 'volume', symbol: 'V', label: 'Volume of alcohol', description: 'Bulk volume of alcohol', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 10, min: 0 },
    ],
    outputUnit: '° Proof (UK/IN)',
    assumptions: ['UK/Indian standard proof spirit = 57.1% v/v ethanol (approx. 1.753 × % v/v).', 'US proof = 2 × % v/v ethanol.'],
    limitations: ['Always verify local excise jurisdiction standard (Indian/UK O.P./U.P. vs US Proof).'],
    commonMistakes: ['Mixing up US Proof (50% = 100 proof) with UK/Indian Proof (57.1% = 100° proof).'],
    referenceIds: ['REF-ANSEL', 'REF-IP'],
    relatedIds: ['CALC-A03', 'CALC-A09'],
    keywords: ['proof spirit', 'over proof', 'under proof', 'alcohol', 'excise'],
    synonyms: ['proof gallons', 'ethanol proof'],
    abbreviations: ['OP', 'UP'],
    example: { scenario: '10 L of 95% v/v rectified spirit.', inputs: { percentVv: 95, volume: 10 }, expectedValue: 166.3748, expectedUnit: '° Proof (UK/IN)', tolerance: 0.2 },
    computeResult: (v) => {
      const ukProof = (v.percentVv / 57.1) * 100;
      const opUp = ukProof - 100;
      const usProof = v.percentVv * 2;
      const proofLitres = v.volume * (ukProof / 100);
      return {
        value: ukProof,
        secondary: [
          { label: 'Over/Under Proof (UK/IN)', value: opUp >= 0 ? `${fmt(opUp, 2)}° O.P.` : `${fmt(Math.abs(opUp), 2)}° U.P.` },
          { label: 'US Proof', value: fmt(usProof, 2), unit: 'Proof' },
          { label: 'Bulk Proof Litres (UK/IN)', value: fmt(proofLitres, 3), unit: 'Proof L' },
        ],
        substitution: `UK/IN Proof = (${fmt(v.percentVv)} / 57.1) × 100; US Proof = 2 × ${fmt(v.percentVv)}`,
        operations: `UK/IN Proof = ${fmt(ukProof, 2)}° (${opUp >= 0 ? `${fmt(opUp, 2)}° O.P.` : `${fmt(Math.abs(opUp), 2)}° U.P.`}); US Proof = ${fmt(usProof, 1)}`,
        interpretation: `${fmt(v.percentVv)}% v/v alcohol is ${fmt(ukProof, 2)}° Proof (${opUp >= 0 ? `${fmt(opUp, 2)}° O.P.` : `${fmt(Math.abs(opUp), 2)}° U.P.`}) and ${fmt(usProof, 1)} US Proof.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A12',
    name: 'Enlarging & Reducing Master Formulas (Factor Method)',
    category: 'A',
    subcategory: 'Formula Scaling',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Practice'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates the scaling factor and adjusted ingredient quantity when enlarging or reducing a master formula.',
    application: 'Compounding prescriptions and scaling pilot laboratory batches.',
    formulaLatex: 'Q_{\\text{new}} = Q_{\\text{master}} \\times \\frac{T_{\\text{desired}}}{T_{\\text{master}}}',
    formulaPlain: 'Scaling Factor = Desired Total / Master Total; New Qty = Master Qty × Factor',
    variables: [
      { key: 'masterTotal', symbol: 'T_m', label: 'Master formula total', description: 'Original master batch size', unitFamily: 'none', defaultUnit: 'units', exampleValue: 1000, exclusiveMin: 0 },
      { key: 'desiredTotal', symbol: 'T_d', label: 'Desired batch total', description: 'Target quantity to prepare', unitFamily: 'none', defaultUnit: 'units', exampleValue: 250, exclusiveMin: 0 },
      { key: 'ingredientMaster', symbol: 'Q_m', label: 'Ingredient qty in master', description: 'Quantity of specific ingredient in master', unitFamily: 'none', defaultUnit: 'g', exampleValue: 40, min: 0 },
    ],
    outputUnit: 'g (scaled)',
    assumptions: ['Proportional linear scaling holds for non-process-dependent ingredients.'],
    limitations: ['Process parameters (granulation fluid, mixing time) may not scale linearly in industrial batches.'],
    commonMistakes: ['Inverting the scaling factor (master/desired instead of desired/master).'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-K10', 'CALC-A01'],
    keywords: ['reducing formula', 'enlarging formula', 'factor method', 'master formula'],
    synonyms: ['batch scaling'],
    abbreviations: [],
    example: { scenario: 'Scale 40 g ingredient from 1000-unit master to 250 units.', inputs: { masterTotal: 1000, desiredTotal: 250, ingredientMaster: 40 }, expectedValue: 10, expectedUnit: 'g (scaled)' },
    computeResult: (v) => {
      const factor = v.desiredTotal / v.masterTotal;
      const scaled = v.ingredientMaster * factor;
      return {
        value: scaled,
        secondary: [{ label: 'Scaling Factor', value: fmt(factor, 6) }],
        substitution: `Factor = ${fmt(v.desiredTotal)} / ${fmt(v.masterTotal)} = ${fmt(factor, 6)}; Q_new = ${fmt(v.ingredientMaster)} × ${fmt(factor, 6)}`,
        operations: `Q_new = ${fmt(scaled)}`,
        interpretation: `Multiply every master ingredient by ${fmt(factor, 4)} -> this ingredient requires ${fmt(scaled)} units.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A13',
    name: 'Aliquot Method of Weighing (Small Quantities)',
    category: 'A',
    subcategory: 'Aliquot & Precision',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Lab'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates diluent mass and aliquot weight required when prescribed drug mass is below balance sensitivity.',
    application: 'Compounding potent low-dose powders (e.g., atropine, digoxin, clonidine) within 5% balance error.',
    formulaLatex: 'W_{\\text{total}} = W_{\\text{drug}} \\times \\frac{W_{\\text{aliquot}}}{W_{\\text{target}}}',
    formulaPlain: 'Least Weighable Quantity (LWQ) = (Sensitivity Req × 100) / Max % Error; Diluent = Total Mix - Weighed Drug',
    variables: [
      { key: 'targetDrugMass', symbol: 'W_t', label: 'Required drug mass', description: 'Small prescribed mass below LWQ', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 10, exclusiveMin: 0 },
      { key: 'weighedDrugMass', symbol: 'W_w', label: 'Weighed drug mass (>= LWQ)', description: 'Multiple of drug weighed cleanly on balance', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 120, exclusiveMin: 0 },
      { key: 'aliquotMass', symbol: 'W_a', label: 'Aliquot mass to weigh (>= LWQ)', description: 'Final aliquot weight containing target drug', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 150, exclusiveMin: 0 },
    ],
    outputUnit: 'mg (total mixture)',
    assumptions: ['Weighed drug mass and aliquot mass are both >= Least Weighable Quantity (typically 120 mg for 6 mg SR at 5% error).', 'Complete geometric trituration.'],
    limitations: ['Incomplete powder mixing invalidates the aliquot dose.'],
    commonMistakes: ['Forgetting to subtract weighed drug mass from total mixture mass when calculating diluent.'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-A14', 'CALC-A15'],
    keywords: ['aliquot', 'weighing', 'least weighable quantity', 'trituration'],
    synonyms: ['powder aliquot'],
    abbreviations: ['LWQ'],
    example: { scenario: 'Need 10 mg drug; weigh 120 mg drug and take 150 mg aliquot.', inputs: { targetDrugMass: 10, weighedDrugMass: 120, aliquotMass: 150 }, expectedValue: 1800, expectedUnit: 'mg (total mixture)' },
    computeResult: (v) => {
      if (v.targetDrugMass >= v.weighedDrugMass) {
        throw new Error('Weighed drug mass should be larger than target drug mass for an aliquot dilution.');
      }
      const multiple = v.weighedDrugMass / v.targetDrugMass;
      const totalMix = multiple * v.aliquotMass;
      const diluentMass = totalMix - v.weighedDrugMass;
      if (diluentMass < 0) throw new Error('Aliquot mass must exceed target drug mass.');
      return {
        value: totalMix,
        secondary: [
          { label: 'Diluent (lactose) needed', value: fmt(diluentMass), unit: 'mg' },
          { label: 'Dilution multiple', value: `${fmt(multiple, 2)}×` },
        ],
        substitution: `Multiple = ${fmt(v.weighedDrugMass)} / ${fmt(v.targetDrugMass)} = ${fmt(multiple)}; Total Mix = ${fmt(multiple)} × ${fmt(v.aliquotMass)}`,
        operations: `Total Mix = ${fmt(totalMix)} mg; Diluent = ${fmt(totalMix)} - ${fmt(v.weighedDrugMass)} = ${fmt(diluentMass)} mg`,
        interpretation: `Triturate ${fmt(v.weighedDrugMass)} mg drug with ${fmt(diluentMass)} mg diluent (total ${fmt(totalMix)} mg), then weigh ${fmt(v.aliquotMass)} mg aliquot to obtain ${fmt(v.targetDrugMass)} mg drug.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A14',
    name: 'Aliquot Method of Measuring Liquids',
    category: 'A',
    subcategory: 'Aliquot & Precision',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Lab'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates solvent dilution volume to accurately measure tiny liquid volumes on a graduated cylinder.',
    application: 'Measuring sub-millilitre liquid doses using standard laboratory graduates.',
    formulaLatex: 'V_{\\text{mix}} = \\left(\\frac{V_{\\text{measured}}}{V_{\\text{needed}}}\\right) \\times V_{\\text{aliquot}}',
    formulaPlain: 'Total Diluted Volume = (Measured Stock Vol / Needed Vol) × Aliquot Vol',
    variables: [
      { key: 'neededVol', symbol: 'V_n', label: 'Required active liquid vol', description: 'Small liquid volume required', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.25, exclusiveMin: 0 },
      { key: 'measuredVol', symbol: 'V_m', label: 'Measurable liquid vol', description: 'Larger measurable volume of active liquid', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 1, exclusiveMin: 0 },
      { key: 'aliquotVol', symbol: 'V_a', label: 'Measurable aliquot vol', description: 'Volume of diluted solution to measure', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 5, exclusiveMin: 0 },
    ],
    outputUnit: 'mL (total mix)',
    assumptions: ['Active liquid is completely miscible with the chosen solvent.'],
    limitations: ['Both V_m and V_a must exceed the graduate minimum measurable volume.'],
    commonMistakes: ['Using an incompatible solvent or forgetting V_m > V_n.'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-A13', 'CALC-A06'],
    keywords: ['liquid aliquot', 'graduate', 'small volume'],
    synonyms: ['aliquot liquid'],
    abbreviations: [],
    example: { scenario: 'Need 0.25 mL; measure 1 mL and take 5 mL aliquot.', inputs: { neededVol: 0.25, measuredVol: 1, aliquotVol: 5 }, expectedValue: 20, expectedUnit: 'mL (total mix)' },
    computeResult: (v) => {
      if (v.measuredVol <= v.neededVol) throw new Error('Measurable liquid volume must exceed required volume.');
      const totalMix = (v.measuredVol / v.neededVol) * v.aliquotVol;
      const solvent = totalMix - v.measuredVol;
      return {
        value: totalMix,
        secondary: [{ label: 'Solvent to add (q.s. to total)', value: fmt(solvent), unit: 'mL' }],
        substitution: `V_mix = (${fmt(v.measuredVol)} / ${fmt(v.neededVol)}) × ${fmt(v.aliquotVol)}`,
        operations: `V_mix = ${fmt(totalMix)} mL; Solvent = ${fmt(totalMix)} - ${fmt(v.measuredVol)} = ${fmt(solvent)} mL`,
        interpretation: `Dilute ${fmt(v.measuredVol)} mL active liquid to ${fmt(totalMix)} mL with solvent, then withdraw ${fmt(v.aliquotVol)} mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A15',
    name: 'Percentage Error of Balance / Measurement',
    category: 'A',
    subcategory: 'Aliquot & Precision',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates potential percentage weighing error from balance sensitivity requirement and quantity weighed.',
    application: 'Ensuring Class A prescription balances stay within the USP ≤ 5% potential error limit.',
    formulaLatex: '\\%\\text{ Error} = \\frac{\\text{Sensitivity Requirement (mg)}}{\\text{Quantity Weighed (mg)}} \\times 100',
    formulaPlain: '% Error = (SR / Quantity Weighed) × 100; LWQ (at 5%) = 20 × SR',
    variables: [
      { key: 'sr', symbol: 'SR', label: 'Sensitivity requirement', description: 'Minimum weight causing 1-division pointer deflection', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 6, exclusiveMin: 0 },
      { key: 'weighed', symbol: 'W', label: 'Quantity weighed', description: 'Mass placed on balance pan', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 120, exclusiveMin: 0 },
    ],
    outputUnit: '%',
    assumptions: ['Standard Class A prescription balance SR = 6 mg; max tolerable compounding error = 5%.'],
    limitations: ['Does not replace periodic balance calibration with certified weights.'],
    commonMistakes: ['Using grams for W while keeping SR in mg.'],
    referenceIds: ['REF-ANSEL', 'REF-VOGEL'],
    relatedIds: ['CALC-A13'],
    keywords: ['percentage error', 'sensitivity requirement', 'balance', 'lwq'],
    synonyms: ['potential weighing error'],
    abbreviations: ['SR', 'LWQ'],
    example: { scenario: 'SR = 6 mg, Weighed = 120 mg.', inputs: { sr: 6, weighed: 120 }, expectedValue: 5, expectedUnit: '%' },
    computeResult: (v) => {
      const err = (v.sr / v.weighed) * 100;
      const lwq5 = v.sr * 20;
      return {
        value: err,
        secondary: [{ label: 'Least Weighable Qty (for ≤ 5% error)', value: fmt(lwq5), unit: 'mg' }],
        substitution: `% Error = (${fmt(v.sr)} mg / ${fmt(v.weighed)} mg) × 100`,
        operations: `${fmt(v.sr / v.weighed, 6)} × 100 = ${fmt(err)}%`,
        interpretation: err <= 5 ? `Potential error is ${fmt(err)}% (within standard 5% compounding tolerance).` : `Potential error is ${fmt(err)}% (> 5%); use the aliquot method.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-A16',
    name: 'Milliequivalents (mEq) & Millimoles (mmol)',
    category: 'A',
    subcategory: 'Electrolytes',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Clinical'],
    difficulty: 'Intermediate',
    shortDescription: 'Converts electrolyte mass (mg) to milliequivalents (mEq) and millimoles (mmol) using molecular weight and valence.',
    application: 'Preparing IV electrolyte infusions (NaCl, KCl, CaCl2, MgSO4).',
    formulaLatex: '\\text{mEq} = \\frac{\\text{Mass (mg)} \\times \\text{Valence}}{MW\\text{ (g/mol)}}',
    formulaPlain: 'mEq = (mg × valence) / MW; mmol = mg / MW',
    variables: [
      { key: 'mass', symbol: 'm', label: 'Electrolyte mass', description: 'Mass of salt or ion', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 1490, min: 0 },
      { key: 'mw', symbol: 'MW', label: 'Molecular / formula weight', description: 'Formula weight in g/mol', unitFamily: 'none', defaultUnit: 'g/mol', exampleValue: 74.5, exclusiveMin: 0 },
      { key: 'valence', symbol: 'z', label: 'Valence', description: 'Total positive or negative ionic charge per formula unit', unitFamily: 'none', defaultUnit: '', exampleValue: 1, min: 1, max: 6, integerOnly: true },
    ],
    outputUnit: 'mEq',
    assumptions: ['Complete ionic dissociation in aqueous solution.'],
    limitations: ['Verify hydrated vs anhydrous molecular weight (e.g., CaCl2·2H2O MW = 147 vs anhydrous 111).'],
    commonMistakes: ['Omitting valence (e.g., valence = 2 for Ca2+ or Mg2+) or using anhydrous MW for hydrated salt.'],
    referenceIds: ['REF-ANSEL', 'REF-REMINGTON'],
    relatedIds: ['CALC-B08', 'CALC-P07'],
    keywords: ['milliequivalent', 'millimole', 'electrolyte', 'potassium', 'sodium', 'iv'],
    synonyms: ['mEq calculation', 'ionic equivalents'],
    abbreviations: ['mEq', 'mmol'],
    example: { scenario: '1490 mg KCl (MW 74.5, valence 1).', inputs: { mass: 1490, mw: 74.5, valence: 1 }, expectedValue: 20, expectedUnit: 'mEq' },
    computeResult: (v) => {
      const mmol = v.mass / v.mw;
      const meq = mmol * v.valence;
      return {
        value: meq,
        secondary: [{ label: 'Millimoles', value: fmt(mmol), unit: 'mmol' }],
        substitution: `mmol = ${fmt(v.mass)} / ${fmt(v.mw)} = ${fmt(mmol)}; mEq = ${fmt(mmol)} × ${v.valence}`,
        operations: `mEq = ${fmt(meq)} mEq`,
        interpretation: `${fmt(v.mass)} mg of this electrolyte provides ${fmt(meq)} mEq (${fmt(mmol)} mmol).`,
      };
    },
  }),
];
