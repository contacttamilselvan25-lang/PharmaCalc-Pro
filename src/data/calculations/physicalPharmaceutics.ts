import { fmt } from '../../engine/stepBuilder';
import type { CalculationDef } from '../../types/pharma';
import { defineCalculation } from './helpers';

export const PHYSICAL_PHARMACEUTICS_CALCULATIONS: CalculationDef[] = [
  defineCalculation({
    id: 'CALC-B01',
    name: 'Henderson-Hasselbalch Equation (Weak Acid pH & % Ionization)',
    category: 'B',
    subcategory: 'pH & Buffers',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates buffer pH and percentage ionization of a weak acid from pKa, conjugate base [A-], and acid [HA].',
    application: 'Formulating buffered ophthalmic, parenteral, and oral liquid preparations.',
    formulaLatex: '\\text{pH} = \\text{p}K_a + \\log_{10}\\left(\\frac{[A^-]}{[HA]}\\right)',
    formulaPlain: 'pH = pKa + log10([A-] / [HA]); % Ionized (acid) = 100 / (1 + 10^(pKa - pH))',
    variables: [
      { key: 'pka', symbol: 'pKa', label: 'Acid dissociation constant (pKa)', description: 'Negative log of Ka', unitFamily: 'none', defaultUnit: '', exampleValue: 4.76, min: -2, max: 16 },
      { key: 'saltConc', symbol: '[A-]', label: 'Conjugate base / salt conc.', description: 'Molar concentration of ionized form', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 0.1, exclusiveMin: 0 },
      { key: 'acidConc', symbol: '[HA]', label: 'Weak acid conc.', description: 'Molar concentration of unionized acid', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 0.1, exclusiveMin: 0 },
    ],
    outputUnit: 'pH',
    assumptions: ['Dilute aqueous solution (activity coefficients ≈ 1).', 'Negligible water auto-ionization compared to buffer concentration.'],
    limitations: ['Inaccurate for very dilute buffers (< 10^-4 M) or extreme pH (< 2 or > 12).'],
    commonMistakes: ['Inverting the [Salt]/[Acid] ratio inside the logarithm.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B02', 'CALC-B03', 'CALC-B09'],
    keywords: ['pH', 'pKa', 'Henderson-Hasselbalch', 'buffer', 'ionization', 'weak acid'],
    synonyms: ['buffer pH', 'percentage ionized acid'],
    abbreviations: ['HH', 'pKa'],
    example: { scenario: 'Equimolar acetic acid/sodium acetate (pKa 4.76, 0.1 M each).', inputs: { pka: 4.76, saltConc: 0.1, acidConc: 0.1 }, expectedValue: 4.76, expectedUnit: 'pH' },
    computeResult: (v) => {
      const ratio = v.saltConc / v.acidConc;
      const ph = v.pka + Math.log10(ratio);
      const pctIonized = 100 / (1 + Math.pow(10, v.pka - ph));
      return {
        value: ph,
        secondary: [{ label: 'Percentage ionized', value: fmt(pctIonized, 2), unit: '%' }],
        substitution: `pH = ${fmt(v.pka)} + log10(${fmt(v.saltConc)} / ${fmt(v.acidConc)})`,
        operations: `Ratio = ${fmt(ratio)}; log10 = ${fmt(Math.log10(ratio))}; pH = ${fmt(ph)}`,
        interpretation: `Buffer pH is ${fmt(ph)}, at which ${fmt(pctIonized, 2)}% of the weak acid is ionized.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B02',
    name: 'Henderson-Hasselbalch Equation (Weak Base pH & % Ionization)',
    category: 'B',
    subcategory: 'pH & Buffers',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates pH and percentage ionization of a weak base using conjugate acid pKa (or pKb).',
    application: 'Determining ionization and GI absorption of basic drugs (alkaloids, amines).',
    formulaLatex: '\\text{pH} = \\text{p}K_a + \\log_{10}\\left(\\frac{[B]}{[BH^+]}\\right)',
    formulaPlain: 'pH = pKa + log10([B] / [BH+]); % Ionized (base) = 100 / (1 + 10^(pH - pKa))',
    variables: [
      { key: 'pka', symbol: 'pKa', label: 'Conjugate acid pKa (14 - pKb)', description: 'pKa of protonated base BH+', unitFamily: 'none', defaultUnit: '', exampleValue: 9.25, min: 0, max: 16 },
      { key: 'baseConc', symbol: '[B]', label: 'Free base conc.', description: 'Unionized weak base concentration', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 0.05, exclusiveMin: 0 },
      { key: 'conjAcidConc', symbol: '[BH+]', label: 'Protonated salt conc.', description: 'Ionized conjugate acid concentration', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 0.1, exclusiveMin: 0 },
    ],
    outputUnit: 'pH',
    assumptions: ['Uses pKa of conjugate acid BH+ (at 25°C, pKa + pKb = 14).'],
    limitations: ['Assumes ideal dilute activity.'],
    commonMistakes: ['Entering pKb directly as pKa or using the acid % ionization formula for a base.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B01', 'CALC-B03', 'CALC-B09'],
    keywords: ['weak base', 'pH', 'pKa', 'pKb', 'ionization'],
    synonyms: ['basic drug ionization'],
    abbreviations: ['pKb'],
    example: { scenario: 'Ammonia/NH4Cl buffer (pKa 9.25, [B]=0.05 M, [BH+]=0.1 M).', inputs: { pka: 9.25, baseConc: 0.05, conjAcidConc: 0.1 }, expectedValue: 8.949, expectedUnit: 'pH', tolerance: 0.01 },
    computeResult: (v) => {
      const ratio = v.baseConc / v.conjAcidConc;
      const ph = v.pka + Math.log10(ratio);
      const pctIonized = 100 / (1 + Math.pow(10, ph - v.pka));
      return {
        value: ph,
        secondary: [{ label: 'Percentage ionized (BH+)', value: fmt(pctIonized, 2), unit: '%' }],
        substitution: `pH = ${fmt(v.pka)} + log10(${fmt(v.baseConc)} / ${fmt(v.conjAcidConc)})`,
        operations: `log10(${fmt(ratio)}) = ${fmt(Math.log10(ratio))}; pH = ${fmt(ph)}`,
        interpretation: `Solution pH is ${fmt(ph)}, with ${fmt(pctIonized, 2)}% of the weak base in protonated ionized form.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B03',
    name: 'Buffer Capacity (Van Slyke Equation)',
    category: 'B',
    subcategory: 'pH & Buffers',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Quantifies buffer resistance to pH change upon addition of strong acid or base.',
    application: 'Optimizing ophthalmic and parenteral buffer capacity (typical therapeutic range 0.01–0.1).',
    formulaLatex: '\\beta = 2.303\\, C \\frac{K_a [H_3O^+]}{(K_a + [H_3O^+])^2}',
    formulaPlain: 'beta = 2.303 × C × (Ka × [H3O+]) / (Ka + [H3O+])^2',
    variables: [
      { key: 'totalConc', symbol: 'C', label: 'Total buffer conc.', description: 'Sum [HA] + [A-]', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 0.1, exclusiveMin: 0 },
      { key: 'pka', symbol: 'pKa', label: 'Buffer pKa', description: 'pKa of buffer acid', unitFamily: 'none', defaultUnit: '', exampleValue: 4.76, min: -2, max: 16 },
      { key: 'ph', symbol: 'pH', label: 'Target buffer pH', description: 'Operating pH of buffer', unitFamily: 'none', defaultUnit: '', exampleValue: 4.76, min: 0, max: 14 },
    ],
    outputUnit: 'mol/(L·pH)',
    assumptions: ['Monoprotic buffer system; maximum capacity occurs at pH = pKa (beta_max = 0.576 × C).'],
    limitations: ['Neglects water contribution at pH < 3 or pH > 11.'],
    commonMistakes: ['Using buffer ratio instead of total molar concentration C = [HA] + [A-].'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B01', 'CALC-B02'],
    keywords: ['buffer capacity', 'van slyke', 'beta', 'maximum buffer'],
    synonyms: ['buffer index', 'buffer value'],
    abbreviations: ['beta'],
    example: { scenario: '0.1 M acetate buffer (pKa 4.76) at pH 4.76.', inputs: { totalConc: 0.1, pka: 4.76, ph: 4.76 }, expectedValue: 0.057575, expectedUnit: 'mol/(L·pH)', tolerance: 0.0005 },
    computeResult: (v) => {
      const ka = Math.pow(10, -v.pka);
      const h = Math.pow(10, -v.ph);
      const beta = 2.303 * v.totalConc * ((ka * h) / Math.pow(ka + h, 2));
      const betaMax = 0.57575 * v.totalConc;
      return {
        value: beta,
        secondary: [{ label: 'Max possible β (at pH = pKa)', value: fmt(betaMax, 5), unit: 'mol/(L·pH)' }],
        substitution: `Ka = 10^(-${fmt(v.pka)}); [H3O+] = 10^(-${fmt(v.ph)}); β = 2.303 × ${fmt(v.totalConc)} × (Ka·[H3O+])/(Ka+[H3O+])²`,
        operations: `β = ${fmt(beta, 5)}`,
        interpretation: `Buffer capacity is ${fmt(beta, 5)} (max possible at pH = pKa is ${fmt(betaMax, 5)}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B04',
    name: 'Isotonicity — Sodium Chloride Equivalent (E-Value) Method',
    category: 'B',
    subcategory: 'Isotonicity',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'Lab', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates grams of NaCl needed to make a drug solution isotonic with blood/tears (0.9% w/v NaCl eq.).',
    application: 'Adjusting tonicity of eye drops, nasal sprays, and parenterals.',
    formulaLatex: 'm_{\\text{NaCl}} = 0.009\\, V - (m_{\\text{drug}} \\cdot E)',
    formulaPlain: 'NaCl needed (g) = (0.009 × Volume in mL) - (Drug mass in g × E-value)',
    variables: [
      { key: 'drugMass', symbol: 'w', label: 'Drug mass', description: 'Weight of active drug in preparation', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 1, min: 0 },
      { key: 'eValue', symbol: 'E', label: 'NaCl equivalent (E-value)', description: 'Grams of NaCl equivalent to 1 g of drug', unitFamily: 'none', defaultUnit: '', exampleValue: 0.24, min: 0, max: 3 },
      { key: 'volume', symbol: 'V', label: 'Total solution volume', description: 'Final volume of isotonic solution', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: 'g NaCl',
    assumptions: ['Isotonic reference is 0.9% w/v NaCl (0.009 g/mL).', 'If a different adjuster (e.g. boric acid, E=0.52) is used, divide NaCl mass by adjuster E-value.'],
    limitations: ['Negative result means the solution is already hypertonic and cannot be adjusted by adding NaCl.'],
    commonMistakes: ['Using 0.9 instead of 0.009 per mL, or forgetting to divide by adjuster E-value when not using NaCl.'],
    referenceIds: ['REF-ANSEL', 'REF-MARTIN'],
    relatedIds: ['CALC-B05', 'CALC-B06', 'CALC-B07', 'CALC-B08'],
    keywords: ['isotonicity', 'E value', 'sodium chloride equivalent', 'ophthalmic', 'tonicity'],
    synonyms: ['NaCl equivalent method'],
    abbreviations: ['E-value'],
    example: { scenario: '1 g pilocarpine HCl (E = 0.24) in 100 mL.', inputs: { drugMass: 1, eValue: 0.24, volume: 100 }, expectedValue: 0.66, expectedUnit: 'g NaCl' },
    computeResult: (v) => {
      const totalIsoNacl = 0.009 * v.volume;
      const drugContribution = v.drugMass * v.eValue;
      const needed = totalIsoNacl - drugContribution;
      if (needed < 0) {
        return {
          value: 0,
          warnings: [`Solution is already hypertonic by ${fmt(Math.abs(needed))} g NaCl equivalent; no NaCl should be added.`],
          substitution: `0.009 × ${fmt(v.volume)} - (${fmt(v.drugMass)} × ${fmt(v.eValue)}) = ${fmt(needed)} g`,
          operations: `Drug contribution (${fmt(drugContribution)} g) exceeds isotonic target (${fmt(totalIsoNacl)} g).`,
          interpretation: 'Hypertonic solution; dilute volume or reduce drug concentration rather than adding tonicity adjuster.',
        };
      }
      return {
        value: needed,
        secondary: [
          { label: 'Boric acid equivalent (E = 0.52)', value: fmt(needed / 0.52), unit: 'g' },
          { label: 'Dextrose anhydrous eq. (E = 0.18)', value: fmt(needed / 0.18), unit: 'g' },
        ],
        substitution: `m_NaCl = (0.009 × ${fmt(v.volume)}) - (${fmt(v.drugMass)} × ${fmt(v.eValue)})`,
        operations: `${fmt(totalIsoNacl)} - ${fmt(drugContribution)} = ${fmt(needed)} g NaCl`,
        interpretation: `Add ${fmt(needed)} g NaCl (or ${fmt(needed / 0.52)} g boric acid) and make up to ${fmt(v.volume)} mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B05',
    name: 'Isotonicity — Freezing Point Depression (ΔTf) Method',
    category: 'B',
    subcategory: 'Isotonicity',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'Lab', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Determines % w/v of tonicity adjuster required to lower freezing point to -0.52°C.',
    application: 'Compounding isotonic ophthalmic and parenteral formulations using ΔTf (1%) values.',
    formulaLatex: '\\%\\text{ Adjuster} = \\frac{0.52 - a}{b}',
    formulaPlain: '% Adjuster (w/v) = (0.52 - (%Drug × ΔTf_1%_drug)) / ΔTf_1%_adjuster',
    variables: [
      { key: 'drugPercent', symbol: 'c', label: 'Drug concentration (% w/v)', description: 'Strength of drug in % w/v', unitFamily: 'none', defaultUnit: '% w/v', exampleValue: 1, min: 0 },
      { key: 'dtfDrug', symbol: 'ΔTf(drug)', label: 'Drug ΔTf (1% solution)', description: 'Freezing point depression of 1% w/v drug (°C)', unitFamily: 'none', defaultUnit: '°C', exampleValue: 0.13, min: 0 },
      { key: 'dtfAdj', symbol: 'b', label: 'Adjuster ΔTf (1% solution)', description: 'Freezing point depression of 1% w/v adjuster (NaCl = 0.576°C)', unitFamily: 'none', defaultUnit: '°C', exampleValue: 0.576, exclusiveMin: 0 },
      { key: 'volume', symbol: 'V', label: 'Preparation volume', description: 'Volume to prepare (for mass output)', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: '% w/v adjuster',
    assumptions: ['Normal blood serum and lacrimal fluid freeze at -0.52°C.'],
    limitations: ['Colligative behavior deviates slightly at high concentrations.'],
    commonMistakes: ['Forgetting to multiply ΔTf(1%) of drug by the drug % w/v concentration.'],
    referenceIds: ['REF-ANSEL', 'REF-MARTIN'],
    relatedIds: ['CALC-B04', 'CALC-B06', 'CALC-B07'],
    keywords: ['freezing point depression', 'isotonic', 'delta tf', '0.52'],
    synonyms: ['cryoscopic method'],
    abbreviations: ['ΔTf'],
    example: { scenario: '1% procaine HCl (ΔTf1% = 0.13) adjusted with NaCl (0.576) for 100 mL.', inputs: { drugPercent: 1, dtfDrug: 0.13, dtfAdj: 0.576, volume: 100 }, expectedValue: 0.6771, expectedUnit: '% w/v adjuster', tolerance: 0.01 },
    computeResult: (v) => {
      const a = v.drugPercent * v.dtfDrug;
      const pctAdj = (0.52 - a) / v.dtfAdj;
      if (pctAdj < 0) {
        return {
          value: 0,
          warnings: ['Solution is already hypertonic (ΔTf > 0.52°C).'],
          substitution: `a = ${fmt(v.drugPercent)} × ${fmt(v.dtfDrug)} = ${fmt(a)}°C (> 0.52°C)`,
          operations: `0.52 - ${fmt(a)} = ${fmt(0.52 - a)}°C`,
          interpretation: 'Solution is hypertonic; no adjuster should be added.',
        };
      }
      const massG = (pctAdj / 100) * v.volume;
      return {
        value: pctAdj,
        secondary: [{ label: `Adjuster mass for ${fmt(v.volume)} mL`, value: fmt(massG), unit: 'g' }],
        substitution: `a = ${fmt(v.drugPercent)} × ${fmt(v.dtfDrug)} = ${fmt(a)}; % = (0.52 - ${fmt(a)}) / ${fmt(v.dtfAdj)}`,
        operations: `% = ${fmt(0.52 - a)} / ${fmt(v.dtfAdj)} = ${fmt(pctAdj)} % w/v (${fmt(massG)} g in ${fmt(v.volume)} mL)`,
        interpretation: `Add ${fmt(pctAdj)}% w/v (${fmt(massG)} g per ${fmt(v.volume)} mL) of the adjusting agent.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B06',
    name: 'Isotonicity — White-Vincent Method',
    category: 'B',
    subcategory: 'Isotonicity',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates the volume of water V_iso needed to make a given drug weight isotonic before topping up with isotonic vehicle.',
    application: 'Two-step compounding of isotonic eye drops using buffered isotonic diluting vehicles.',
    formulaLatex: 'V_{\\text{iso}} = w \\cdot E \\cdot 111.1',
    formulaPlain: 'V_iso (mL) = w (g) × E × 111.1; Isotonic Vehicle = V_total - V_iso',
    variables: [
      { key: 'drugMass', symbol: 'w', label: 'Drug mass', description: 'Weight of drug', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 0.6, min: 0 },
      { key: 'eValue', symbol: 'E', label: 'NaCl equivalent (E)', description: 'E-value of drug', unitFamily: 'none', defaultUnit: '', exampleValue: 0.21, min: 0 },
      { key: 'totalVol', symbol: 'V_t', label: 'Final desired volume', description: 'Target total volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 30, exclusiveMin: 0 },
    ],
    outputUnit: 'mL (purified water)',
    assumptions: ['Factor 111.1 = 100 / 0.9 (1 g NaCl makes 111.1 mL of 0.9% isotonic solution).'],
    limitations: ['V_iso must be <= V_total; otherwise the solution is hypertonic.'],
    commonMistakes: ['Using 100 instead of 111.1, or adding purified water to final volume instead of isotonic vehicle.'],
    referenceIds: ['REF-ANSEL', 'REF-MARTIN'],
    relatedIds: ['CALC-B04', 'CALC-B07'],
    keywords: ['White-Vincent', 'isotonic volume', '111.1', 'ophthalmic'],
    synonyms: ['White Vincent method'],
    abbreviations: ['V_iso'],
    example: { scenario: '0.6 g procaine HCl (E=0.21) in 30 mL final volume.', inputs: { drugMass: 0.6, eValue: 0.21, totalVol: 30 }, expectedValue: 13.9986, expectedUnit: 'mL (purified water)', tolerance: 0.05 },
    computeResult: (v) => {
      const vIso = v.drugMass * v.eValue * 111.1;
      const vehicle = v.totalVol - vIso;
      const warnings = vehicle < 0 ? ['V_iso exceeds final desired volume (hypertonic).'] : undefined;
      return {
        value: vIso,
        warnings,
        secondary: [{ label: 'Isotonic buffered vehicle to add', value: fmt(Math.max(0, vehicle)), unit: 'mL' }],
        substitution: `V_iso = ${fmt(v.drugMass)} × ${fmt(v.eValue)} × 111.1`,
        operations: `V_iso = ${fmt(vIso)} mL; Isotonic vehicle = ${fmt(v.totalVol)} - ${fmt(vIso)} = ${fmt(vehicle)} mL`,
        interpretation: vehicle >= 0
          ? `Dissolve ${fmt(v.drugMass)} g drug in ${fmt(vIso)} mL purified water, then add isotonic vehicle q.s. to ${fmt(v.totalVol)} mL.`
          : `V_iso (${fmt(vIso)} mL) > target volume (${fmt(v.totalVol)} mL); formulation is hypertonic.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B07',
    name: 'Isotonicity — Sprowls Method',
    category: 'B',
    subcategory: 'Isotonicity',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential'],
    difficulty: 'Intermediate',
    shortDescription: 'Simplified White-Vincent method fixed for 0.3 g of drug (1% w/v in 30 mL prescription).',
    application: 'Standardizing 30 mL (1 fl oz) ophthalmic prescriptions containing 0.3 g drug.',
    formulaLatex: 'V_{\\text{Sprowls}} = 0.3 \\cdot E \\cdot 111.1 = 33.33\\, E',
    formulaPlain: 'V_Sprowls (mL for 0.3 g drug) = 0.3 × E × 111.1',
    variables: [
      { key: 'eValue', symbol: 'E', label: 'NaCl equivalent (E)', description: 'E-value of the drug', unitFamily: 'none', defaultUnit: '', exampleValue: 0.24, min: 0 },
      { key: 'finalVol', symbol: 'V_t', label: 'Final volume', description: 'Standard 30 mL or custom volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 30, exclusiveMin: 0 },
    ],
    outputUnit: 'mL (water for 0.3 g drug)',
    assumptions: ['Drug mass fixed at 0.3 g (standard 1% in 30 mL).'],
    limitations: ['Use White-Vincent directly if drug mass differs from 0.3 g.'],
    commonMistakes: ['Applying Sprowls value without checking if drug mass is 0.3 g.'],
    referenceIds: ['REF-ANSEL', 'REF-MARTIN'],
    relatedIds: ['CALC-B06', 'CALC-B04'],
    keywords: ['Sprowls method', 'isotonicity', 'ophthalmic'],
    synonyms: ['Sprowls isotonic'],
    abbreviations: [],
    example: { scenario: 'Drug E = 0.24 in 30 mL (0.3 g drug).', inputs: { eValue: 0.24, finalVol: 30 }, expectedValue: 7.9992, expectedUnit: 'mL (water for 0.3 g drug)', tolerance: 0.05 },
    computeResult: (v) => {
      const vIso = 0.3 * v.eValue * 111.1;
      const vehicle = v.finalVol - vIso;
      return {
        value: vIso,
        secondary: [{ label: 'Isotonic vehicle q.s.', value: fmt(Math.max(0, vehicle)), unit: 'mL' }],
        substitution: `V_Sprowls = 0.3 × ${fmt(v.eValue)} × 111.1`,
        operations: `V_Sprowls = ${fmt(vIso)} mL; Vehicle = ${fmt(v.finalVol)} - ${fmt(vIso)} = ${fmt(vehicle)} mL`,
        interpretation: `Dissolve 0.3 g drug in ${fmt(vIso)} mL water and q.s. with isotonic vehicle to ${fmt(v.finalVol)} mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B08',
    name: 'Osmolarity & Osmolality (mOsm/L)',
    category: 'B',
    subcategory: 'Isotonicity & Colligative Properties',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'Clinical'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates milliosmoles per litre (mOsm/L) from concentration, molecular weight, and dissociation factor i.',
    application: 'Evaluating tonicity of parenteral infusions, TPN solutions, and eye drops (normal serum ≈ 280–300 mOsm/L).',
    formulaLatex: '\\text{mOsm/L} = \\frac{C\\text{ (g/L)}}{MW\\text{ (g/mol)}} \\times i \\times 1000',
    formulaPlain: 'mOsm/L = (Concentration in g/L / MW) × i × 1000',
    variables: [
      { key: 'concGperL', symbol: 'C', label: 'Solution concentration', description: 'Mass of solute per litre (1% w/v = 10 g/L)', unitFamily: 'concentration', defaultUnit: 'g/L', exampleValue: 9, min: 0 },
      { key: 'mw', symbol: 'MW', label: 'Molecular weight', description: 'Formula weight in g/mol', unitFamily: 'none', defaultUnit: 'g/mol', exampleValue: 58.44, exclusiveMin: 0 },
      { key: 'iFactor', symbol: 'i', label: 'Dissociation factor (i)', description: 'Number of particles per molecule (NaCl ≈ 2, Glucose = 1)', unitFamily: 'none', defaultUnit: 'particles', exampleValue: 2, min: 1, max: 10 },
    ],
    outputUnit: 'mOsm/L',
    assumptions: ['Ideal dissociation factor i (e.g., 2 for NaCl, 1 for non-electrolytes, 3 for CaCl2).'],
    limitations: ['Real concentrated electrolytes exhibit osmotic coefficients < 1 (e.g., 0.93 for 0.9% NaCl -> ~286 mOsm/L).'],
    commonMistakes: ['Forgetting factor i or using % w/v directly without converting to g/L (multiply % w/v by 10).'],
    referenceIds: ['REF-ANSEL', 'REF-MARTIN'],
    relatedIds: ['CALC-A16', 'CALC-B04', 'CALC-P06'],
    keywords: ['osmolarity', 'osmolality', 'mOsm/L', 'tonicity', 'isotonic'],
    synonyms: ['ideal osmolarity'],
    abbreviations: ['mOsm/L'],
    example: { scenario: '0.9% NaCl (9 g/L, MW 58.44, i = 2).', inputs: { concGperL: 9, mw: 58.44, iFactor: 2 }, expectedValue: 308.008, expectedUnit: 'mOsm/L', tolerance: 0.5 },
    computeResult: (v) => {
      const mosm = (v.concGperL / v.mw) * v.iFactor * 1000;
      let tonicity = 'Isotonic range (~270–310 mOsm/L)';
      if (mosm < 270) tonicity = 'Hypotonic (< 270 mOsm/L)';
      else if (mosm > 310) tonicity = 'Hypertonic (> 310 mOsm/L)';
      return {
        value: mosm,
        secondary: [{ label: 'Tonicity assessment', value: tonicity }],
        substitution: `mOsm/L = (${fmt(v.concGperL)} / ${fmt(v.mw)}) × ${fmt(v.iFactor)} × 1000`,
        operations: `Molarity = ${fmt(v.concGperL / v.mw, 5)} mol/L; × ${fmt(v.iFactor)} × 1000 = ${fmt(mosm, 2)} mOsm/L`,
        interpretation: `Ideal calculated osmolarity is ${fmt(mosm, 2)} mOsm/L (${tonicity}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B09',
    name: 'pH-Solubility Profile (Weak Acid)',
    category: 'B',
    subcategory: 'Solubility',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Advanced', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates total equilibrium solubility of a weak acid at a given pH from intrinsic solubility S0 and pKa.',
    application: 'Predicting precipitation pH (pHp) in parenteral admixtures and salt solubilization.',
    formulaLatex: 'S = S_0 \\left(1 + 10^{\\text{pH} - \\text{p}K_a}\\right)',
    formulaPlain: 'S = S0 × (1 + 10^(pH - pKa))',
    variables: [
      { key: 's0', symbol: 'S_0', label: 'Intrinsic solubility (S0)', description: 'Solubility of unionized free acid', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 0.2, exclusiveMin: 0 },
      { key: 'pka', symbol: 'pKa', label: 'Drug pKa', description: 'Acid dissociation pKa', unitFamily: 'none', defaultUnit: '', exampleValue: 4.2, min: -2, max: 16 },
      { key: 'ph', symbol: 'pH', label: 'Solution pH', description: 'Target formulation pH', unitFamily: 'none', defaultUnit: '', exampleValue: 6.2, min: 0, max: 14 },
    ],
    outputUnit: 'mg/mL',
    assumptions: ['Saturated solution with excess unionized solid present; ideal activity.'],
    limitations: ['At very high pH, common-ion salt solubility (Ksp) caps total solubility.'],
    commonMistakes: ['Using 10^(pKa - pH) instead of 10^(pH - pKa) for a weak acid.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B01', 'CALC-B10'],
    keywords: ['pH solubility', 'intrinsic solubility', 'precipitation pH', 'weak acid'],
    synonyms: ['pHp calculation'],
    abbreviations: ['S0', 'pHp'],
    example: { scenario: 'S0 = 0.2 mg/mL, pKa = 4.2, pH = 6.2.', inputs: { s0: 0.2, pka: 4.2, ph: 6.2 }, expectedValue: 20.2, expectedUnit: 'mg/mL' },
    computeResult: (v) => {
      const s = v.s0 * (1 + Math.pow(10, v.ph - v.pka));
      return {
        value: s,
        secondary: [{ label: 'Solubility enhancement factor', value: `${fmt(s / v.s0, 2)}×` }],
        substitution: `S = ${fmt(v.s0)} × (1 + 10^(${fmt(v.ph)} - ${fmt(v.pka)}))`,
        operations: `10^(${fmt(v.ph - v.pka)}) = ${fmt(Math.pow(10, v.ph - v.pka))}; S = ${fmt(s)} mg/mL`,
        interpretation: `Total solubility at pH ${fmt(v.ph)} is ${fmt(s)} mg/mL (${fmt(s / v.s0, 2)}× intrinsic solubility).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B10',
    name: 'Partition Coefficient (Ko/w & log P)',
    category: 'B',
    subcategory: 'Solubility & Distribution',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates octanol-water partition coefficient P and lipophilicity index log P.',
    application: 'Evaluating drug membrane permeability, Lipinski Rule of 5, and preservative partitioning.',
    formulaLatex: 'K_{o/w} = \\frac{C_{\\text{oil}}}{C_{\\text{water}}}, \\quad \\log P = \\log_{10}(K_{o/w})',
    formulaPlain: 'P = C_organic / C_aqueous; log P = log10(P)',
    variables: [
      { key: 'cOrg', symbol: 'C_o', label: 'Organic (octanol) conc.', description: 'Equilibrium concentration in organic phase', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 12.5, exclusiveMin: 0 },
      { key: 'cAq', symbol: 'C_w', label: 'Aqueous phase conc.', description: 'Equilibrium concentration in aqueous phase', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 0.25, exclusiveMin: 0 },
    ],
    outputUnit: 'log P',
    assumptions: ['Measured at pH where drug is predominantly unionized; same molecular species in both phases.'],
    limitations: ['Dimerization or ionization alters apparent distribution (use log D instead).'],
    commonMistakes: ['Inverting C_aq / C_org or forgetting to take log10.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B11', 'CALC-B09'],
    keywords: ['partition coefficient', 'log P', 'lipophilicity', 'octanol water'],
    synonyms: ['distribution ratio'],
    abbreviations: ['log P', 'Ko/w'],
    example: { scenario: 'C_octanol = 12.5 mg/mL, C_water = 0.25 mg/mL.', inputs: { cOrg: 12.5, cAq: 0.25 }, expectedValue: 1.69897, expectedUnit: 'log P', tolerance: 0.01 },
    computeResult: (v) => {
      const p = v.cOrg / v.cAq;
      const logP = Math.log10(p);
      return {
        value: logP,
        secondary: [{ label: 'Partition Coefficient (P)', value: fmt(p, 4) }],
        substitution: `P = ${fmt(v.cOrg)} / ${fmt(v.cAq)} = ${fmt(p)}; log P = log10(${fmt(p)})`,
        operations: `log P = ${fmt(logP, 4)}`,
        interpretation: `P = ${fmt(p)} and log P = ${fmt(logP, 4)} (${logP > 0 ? 'lipophilic' : 'hydrophilic'}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B11',
    name: 'Distribution Coefficient (log D) at Given pH',
    category: 'B',
    subcategory: 'Solubility & Distribution',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Advanced'],
    difficulty: 'Advanced',
    shortDescription: 'Estimates apparent pH-dependent distribution coefficient log D for a monoprotic weak acid from log P and pKa.',
    application: 'Predicting GI absorption and extraction efficiency across physiological pH (1.2 to 7.4).',
    formulaLatex: '\\log D = \\log P - \\log_{10}\\left(1 + 10^{\\text{pH} - \\text{p}K_a}\\right)',
    formulaPlain: 'log D (weak acid) = log P - log10(1 + 10^(pH - pKa))',
    variables: [
      { key: 'logP', symbol: 'log P', label: 'Intrinsic log P', description: 'Partition coefficient of unionized acid', unitFamily: 'none', defaultUnit: '', exampleValue: 2.5, min: -5, max: 12 },
      { key: 'pka', symbol: 'pKa', label: 'Acid pKa', description: 'Dissociation constant', unitFamily: 'none', defaultUnit: '', exampleValue: 4.5, min: -2, max: 16 },
      { key: 'ph', symbol: 'pH', label: 'Aqueous pH', description: 'Experimental or physiological pH', unitFamily: 'none', defaultUnit: '', exampleValue: 7.4, min: 0, max: 14 },
    ],
    outputUnit: 'log D',
    assumptions: ['Only unionized species partitions appreciably into octanol (weak acid model).'],
    limitations: ['Ion-pair partitioning at extreme concentrations is neglected.'],
    commonMistakes: ['Confusing log D (pH-dependent) with log P (unionized intrinsic).'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B10', 'CALC-B01'],
    keywords: ['log D', 'distribution coefficient', 'pH partitioning'],
    synonyms: ['apparent partition coefficient'],
    abbreviations: ['log D'],
    example: { scenario: 'Weak acid log P = 2.5, pKa = 4.5 at plasma pH 7.4.', inputs: { logP: 2.5, pka: 4.5, ph: 7.4 }, expectedValue: -0.4005, expectedUnit: 'log D', tolerance: 0.01 },
    computeResult: (v) => {
      const corr = Math.log10(1 + Math.pow(10, v.ph - v.pka));
      const logD = v.logP - corr;
      return {
        value: logD,
        secondary: [{ label: 'Apparent D', value: fmt(Math.pow(10, logD), 4) }],
        substitution: `log D = ${fmt(v.logP)} - log10(1 + 10^(${fmt(v.ph)} - ${fmt(v.pka)}))`,
        operations: `Correction = ${fmt(corr, 4)}; log D = ${fmt(logD, 4)}`,
        interpretation: `At pH ${fmt(v.ph)}, apparent lipophilicity drops from log P ${fmt(v.logP)} to log D ${fmt(logD, 4)}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B12',
    name: 'Surface Tension — Capillary Rise Method',
    category: 'B',
    subcategory: 'Interfacial Phenomena',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Lab'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates liquid surface tension from capillary radius, column rise height, and density.',
    application: 'Physical pharmacy lab measurement of surfactant solutions and wetting agents.',
    formulaLatex: '\\gamma = \\frac{1}{2}\\, r\\, h\\, \\rho\\, g',
    formulaPlain: 'gamma (mN/m) = 0.5 × r(cm) × h(cm) × rho(g/mL) × 980.665 (dyn/cm)',
    variables: [
      { key: 'radius', symbol: 'r', label: 'Capillary inner radius', description: 'Internal radius of glass capillary', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 0.025, exclusiveMin: 0 },
      { key: 'height', symbol: 'h', label: 'Capillary rise height', description: 'Meniscus height above reservoir', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 5.9, min: 0 },
      { key: 'density', symbol: 'ρ', label: 'Liquid density', description: 'Density at test temperature', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.997, exclusiveMin: 0 },
    ],
    outputUnit: 'mN/m (dyn/cm)',
    assumptions: ['Zero contact angle (cos θ = 1) for clean glass and aqueous liquids.', 'g = 980.665 cm/s².'],
    limitations: ['Invalid if liquid does not wet glass (contact angle > 0°).'],
    commonMistakes: ['Entering capillary diameter instead of radius r.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B13', 'CALC-B14'],
    keywords: ['surface tension', 'capillary rise', 'dyn/cm', 'mN/m'],
    synonyms: ['capillary elevation'],
    abbreviations: ['γ'],
    example: { scenario: 'r = 0.025 cm, h = 5.9 cm, density = 0.997 g/mL.', inputs: { radius: 0.025, height: 5.9, density: 0.997 }, expectedValue: 72.107, expectedUnit: 'mN/m (dyn/cm)', tolerance: 0.5 },
    computeResult: (v) => {
      const gamma = 0.5 * v.radius * v.height * v.density * 980.665;
      return {
        value: gamma,
        substitution: `γ = 0.5 × ${fmt(v.radius)} × ${fmt(v.height)} × ${fmt(v.density)} × 980.665`,
        operations: `γ = ${fmt(gamma, 2)} dyn/cm (= mN/m)`,
        interpretation: `Measured surface tension is ${fmt(gamma, 2)} mN/m (water reference at 25°C ≈ 72.0 mN/m).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B13',
    name: 'Surface Tension — Stalagmometer (Drop Number / Weight)',
    category: 'B',
    subcategory: 'Interfacial Phenomena',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates unknown liquid surface tension relative to water using Traube stalagmometer drop counts.',
    application: 'Determining CMC of surfactants and comparing interfacial lowering.',
    formulaLatex: '\\gamma_2 = \\gamma_1 \\frac{n_1 \\cdot \\rho_2}{n_2 \\cdot \\rho_1}',
    formulaPlain: 'gamma_2 = gamma_1 × (n1 × rho2) / (n2 × rho1)',
    variables: [
      { key: 'gamma1', symbol: 'γ₁', label: 'Reference surface tension (water)', description: 'Usually 72.0 mN/m at 25°C', unitFamily: 'surfaceTension', defaultUnit: 'mN/m', exampleValue: 72, exclusiveMin: 0 },
      { key: 'n1', symbol: 'n₁', label: 'Drops of reference (water)', description: 'Drop count for water between marks', unitFamily: 'none', defaultUnit: 'drops', exampleValue: 30, exclusiveMin: 0 },
      { key: 'rho1', symbol: 'ρ₁', label: 'Density of reference', description: 'Water density (g/mL)', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.997, exclusiveMin: 0 },
      { key: 'n2', symbol: 'n₂', label: 'Drops of test liquid', description: 'Drop count for test liquid between same marks', unitFamily: 'none', defaultUnit: 'drops', exampleValue: 60, exclusiveMin: 0 },
      { key: 'rho2', symbol: 'ρ₂', label: 'Density of test liquid', description: 'Test liquid density (g/mL)', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.85, exclusiveMin: 0 },
    ],
    outputUnit: 'mN/m',
    assumptions: ['Same stalagmometer and same temperature used for both liquids.'],
    limitations: ['Correction factors (Harkins-Brown) needed for high-precision work if drop sizes vary wildly.'],
    commonMistakes: ['Putting n2 in the numerator instead of denominator (more drops = lower surface tension).'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B12', 'CALC-B16'],
    keywords: ['stalagmometer', 'drop number', 'surface tension', 'CMC'],
    synonyms: ['drop count method'],
    abbreviations: [],
    example: { scenario: 'Water 30 drops (γ=72, ρ=0.997) vs test 60 drops (ρ=0.85).', inputs: { gamma1: 72, n1: 30, rho1: 0.997, n2: 60, rho2: 0.85 }, expectedValue: 30.692, expectedUnit: 'mN/m', tolerance: 0.1 },
    computeResult: (v) => {
      const g2 = v.gamma1 * ((v.n1 * v.rho2) / (v.n2 * v.rho1));
      return {
        value: g2,
        substitution: `γ₂ = ${fmt(v.gamma1)} × (${fmt(v.n1)} × ${fmt(v.rho2)}) / (${fmt(v.n2)} × ${fmt(v.rho1)})`,
        operations: `γ₂ = ${fmt(g2, 3)} mN/m`,
        interpretation: `The test liquid has a surface tension of ${fmt(g2, 2)} mN/m.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B14',
    name: "HLB Value — Griffin's Method (Non-Ionic Surfactants)",
    category: 'B',
    subcategory: 'Surfactants & Emulsions',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates Hydrophilic-Lipophilic Balance (HLB) from saponification number and fatty acid number.',
    application: 'Classifying surfactants as W/O emulsifiers (3–6), wetting agents (7–9), O/W emulsifiers (8–18), or solubilizers (15–18).',
    formulaLatex: '\\text{HLB} = 20\\left(1 - \\frac{S}{A}\\right)',
    formulaPlain: 'HLB = 20 × (1 - S / A)',
    variables: [
      { key: 's', symbol: 'S', label: 'Saponification number of ester', description: 'mg KOH to saponify 1 g surfactant', unitFamily: 'none', defaultUnit: '', exampleValue: 161, min: 0 },
      { key: 'a', symbol: 'A', label: 'Acid number of recovered fatty acid', description: 'mg KOH to neutralize 1 g fatty acid', unitFamily: 'none', defaultUnit: '', exampleValue: 198, exclusiveMin: 0 },
    ],
    outputUnit: 'HLB',
    assumptions: ['Applies to polyhydric alcohol fatty acid esters (e.g., Tween/Span series).'],
    limitations: ['Not applicable to ionic surfactants (which can have HLB > 20 on Davies scale) or nitrogen/propylene oxide surfactants.'],
    commonMistakes: ['Swapping S and A, yielding negative HLB values.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-B15', 'CALC-C14'],
    keywords: ['HLB', 'Griffin', 'surfactant', 'Tween', 'Span', 'emulsifier'],
    synonyms: ['hydrophilic lipophilic balance'],
    abbreviations: ['HLB'],
    example: { scenario: 'Glyceryl monostearate: S = 161, A = 198.', inputs: { s: 161, a: 198 }, expectedValue: 3.7374, expectedUnit: 'HLB', tolerance: 0.05 },
    computeResult: (v) => {
      if (v.s > v.a) throw new Error('Saponification number S cannot exceed fatty acid number A for Griffin ester formula.');
      const hlb = 20 * (1 - v.s / v.a);
      let role = 'Antifoaming agent (1–3)';
      if (hlb >= 3 && hlb <= 6) role = 'W/O emulsifying agent (3–6)';
      else if (hlb > 6 && hlb < 8) role = 'Wetting / spreading agent (7–9)';
      else if (hlb >= 8 && hlb < 13) role = 'O/W emulsifying agent (8–18)';
      else if (hlb >= 13 && hlb < 15) role = 'Detergent (13–15)';
      else if (hlb >= 15) role = 'Solubilizing / hydrotropic agent (15–18)';
      return {
        value: hlb,
        secondary: [{ label: 'Primary functional class', value: role }],
        substitution: `HLB = 20 × (1 - ${fmt(v.s)} / ${fmt(v.a)})`,
        operations: `1 - ${fmt(v.s / v.a, 4)} = ${fmt(1 - v.s / v.a, 4)}; × 20 = ${fmt(hlb, 2)}`,
        interpretation: `HLB is ${fmt(hlb, 2)}, classifying it typically as: ${role}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B15',
    name: 'Required HLB for Blended Emulsifier System',
    category: 'B',
    subcategory: 'Surfactants & Emulsions',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'Lab', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates the exact % blend of a high-HLB and low-HLB surfactant to match an oil phase required HLB.',
    application: 'Formulating stable O/W or W/O pharmaceutical emulsions (e.g., Tween 80 + Span 80).',
    formulaLatex: '\\%\\text{ High HLB} = \\frac{\\text{HLB}_{\\text{req}} - \\text{HLB}_{\\text{low}}}{\\text{HLB}_{\\text{high}} - \\text{HLB}_{\\text{low}}} \\times 100',
    formulaPlain: '% High HLB = ((HLB_req - HLB_low) / (HLB_high - HLB_low)) × 100',
    variables: [
      { key: 'hlbHigh', symbol: 'HLB_H', label: 'High-HLB surfactant (e.g. Tween 80)', description: 'Higher HLB surfactant value', unitFamily: 'none', defaultUnit: '', exampleValue: 15, exclusiveMin: 0, max: 40 },
      { key: 'hlbLow', symbol: 'HLB_L', label: 'Low-HLB surfactant (e.g. Span 80)', description: 'Lower HLB surfactant value', unitFamily: 'none', defaultUnit: '', exampleValue: 4.3, min: 0, max: 40 },
      { key: 'hlbReq', symbol: 'HLB_req', label: 'Target required HLB', description: 'Required HLB of oil phase', unitFamily: 'none', defaultUnit: '', exampleValue: 10.5, min: 0, max: 40 },
    ],
    outputUnit: '% High-HLB surfactant',
    assumptions: ['HLB_low <= HLB_req <= HLB_high.', 'HLB values of non-ionic blends combine linearly by weight fraction.'],
    limitations: ['Target HLB cannot fall outside [HLB_low, HLB_high].'],
    commonMistakes: ['Using volume fraction instead of weight fraction of emulsifiers.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-B14', 'CALC-A09'],
    keywords: ['required HLB', 'emulsifier blend', 'Tween 80', 'Span 80'],
    synonyms: ['HLB blend'],
    abbreviations: ['RHLB'],
    example: { scenario: 'Match RHLB = 10.5 using Tween 80 (15.0) and Span 80 (4.3).', inputs: { hlbHigh: 15, hlbLow: 4.3, hlbReq: 10.5 }, expectedValue: 57.9439, expectedUnit: '% High-HLB surfactant', tolerance: 0.05 },
    computeResult: (v) => {
      if (v.hlbHigh <= v.hlbLow) throw new Error('High HLB must be greater than Low HLB.');
      if (v.hlbReq < v.hlbLow || v.hlbReq > v.hlbHigh) {
        throw new Error('Required HLB must lie between Low HLB and High HLB.');
      }
      const pctHigh = ((v.hlbReq - v.hlbLow) / (v.hlbHigh - v.hlbLow)) * 100;
      const pctLow = 100 - pctHigh;
      return {
        value: pctHigh,
        secondary: [{ label: '% Low-HLB surfactant', value: fmt(pctLow, 2), unit: '%' }],
        substitution: `% High = ((${fmt(v.hlbReq)} - ${fmt(v.hlbLow)}) / (${fmt(v.hlbHigh)} - ${fmt(v.hlbLow)})) × 100`,
        operations: `(${fmt(v.hlbReq - v.hlbLow)} / ${fmt(v.hlbHigh - v.hlbLow)}) × 100 = ${fmt(pctHigh, 2)}% High / ${fmt(pctLow, 2)}% Low`,
        interpretation: `Use ${fmt(pctHigh, 2)}% of the high-HLB surfactant and ${fmt(pctLow, 2)}% of the low-HLB surfactant by weight.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B16',
    name: 'Ostwald Viscometer Relative & Dynamic Viscosity',
    category: 'B',
    subcategory: 'Rheology',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates absolute dynamic viscosity of a Newtonian liquid from Ostwald viscometer flow times and densities.',
    application: 'Characterizing Newtonian syrups, solutions, and polymer intrinsic viscosity.',
    formulaLatex: '\\eta_2 = \\eta_1 \\frac{\\rho_2 \\cdot t_2}{\\rho_1 \\cdot t_1}',
    formulaPlain: 'eta_2 = eta_1 × (rho2 × t2) / (rho1 × t1)',
    variables: [
      { key: 'eta1', symbol: 'η₁', label: 'Reference viscosity (water)', description: 'Water viscosity (0.8904 cP at 25°C)', unitFamily: 'viscosity', defaultUnit: 'cP', exampleValue: 0.8904, exclusiveMin: 0 },
      { key: 'rho1', symbol: 'ρ₁', label: 'Reference density', description: 'Water density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.997, exclusiveMin: 0 },
      { key: 't1', symbol: 't₁', label: 'Reference flow time', description: 'Efflux time of water', unitFamily: 'time', defaultUnit: 's', exampleValue: 45, exclusiveMin: 0 },
      { key: 'rho2', symbol: 'ρ₂', label: 'Sample density', description: 'Test liquid density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 1.15, exclusiveMin: 0 },
      { key: 't2', symbol: 't₂', label: 'Sample flow time', description: 'Efflux time of test liquid', unitFamily: 'time', defaultUnit: 's', exampleValue: 120, exclusiveMin: 0 },
    ],
    outputUnit: 'cP (mPa·s)',
    assumptions: ['Newtonian fluid behavior; laminar capillary flow (Poiseuille law); identical liquid volume loaded.'],
    limitations: ['Not valid for non-Newtonian gels or suspensions (use rotational viscometer).'],
    commonMistakes: ['Omitting density ratio ρ2/ρ1 when converting kinematic flow time to dynamic viscosity.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B17', 'CALC-B13'],
    keywords: ['Ostwald viscometer', 'viscosity', 'rheology', 'centipoise'],
    synonyms: ['capillary viscometry'],
    abbreviations: ['η', 'cP'],
    example: { scenario: 'Water t1=45s (0.8904 cP, 0.997 g/mL), sample t2=120s (1.15 g/mL).', inputs: { eta1: 0.8904, rho1: 0.997, t1: 45, rho2: 1.15, t2: 120 }, expectedValue: 2.7388, expectedUnit: 'cP (mPa·s)', tolerance: 0.02 },
    computeResult: (v) => {
      const rel = (v.rho2 * v.t2) / (v.rho1 * v.t1);
      const eta2 = v.eta1 * rel;
      return {
        value: eta2,
        secondary: [{ label: 'Relative viscosity (η_rel)', value: fmt(rel, 4) }],
        substitution: `η₂ = ${fmt(v.eta1)} × (${fmt(v.rho2)} × ${fmt(v.t2)}) / (${fmt(v.rho1)} × ${fmt(v.t1)})`,
        operations: `η_rel = ${fmt(rel, 4)}; η₂ = ${fmt(eta2, 4)} cP`,
        interpretation: `Dynamic viscosity is ${fmt(eta2, 4)} cP (relative viscosity = ${fmt(rel, 4)}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B17',
    name: "Stokes' Law — Sedimentation Velocity",
    category: 'B',
    subcategory: 'Coarse Dispersions',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates terminal settling velocity of spherical suspension particles under gravity.',
    application: 'Predicting suspension stability and optimizing particle size / vehicle viscosity.',
    formulaLatex: 'v = \\frac{d^2 (\\rho_s - \\rho_0) g}{18\\, \\eta_0}',
    formulaPlain: 'v = d^2 × (rho_s - rho_0) × g / (18 × eta_0)',
    variables: [
      { key: 'diameterCm', symbol: 'd', label: 'Particle diameter', description: 'Mean spherical particle diameter', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 0.002, exclusiveMin: 0 },
      { key: 'rhoS', symbol: 'ρ_s', label: 'Particle density', description: 'True density of dispersed solid', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 1.5, exclusiveMin: 0 },
      { key: 'rho0', symbol: 'ρ₀', label: 'Medium density', description: 'Density of suspending vehicle', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 1.0, exclusiveMin: 0 },
      { key: 'etaPoise', symbol: 'η₀', label: 'Medium viscosity', description: 'Viscosity of vehicle (1 P = 100 cP)', unitFamily: 'viscosity', defaultUnit: 'P', exampleValue: 0.01, exclusiveMin: 0 },
    ],
    outputUnit: 'cm/s',
    assumptions: ['Dilute suspension (< 2% solids), spherical non-interacting particles, laminar flow (Re < 0.2), g = 980.665 cm/s².'],
    limitations: ['Concentrated pharmaceutical suspensions exhibit hindered settling.'],
    commonMistakes: ['Using radius instead of diameter, or cP instead of Poise (1 P = 100 cP) in CGS units.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-B18', 'CALC-B16'],
    keywords: ['Stokes law', 'sedimentation', 'suspension', 'settling velocity'],
    synonyms: ['terminal settling velocity'],
    abbreviations: [],
    example: { scenario: '20 µm (0.002 cm) particle, ρs=1.5, ρ0=1.0, η0=0.01 P (1 cP).', inputs: { diameterCm: 0.002, rhoS: 1.5, rho0: 1.0, etaPoise: 0.01 }, expectedValue: 0.010896, expectedUnit: 'cm/s', tolerance: 0.0005 },
    computeResult: (v) => {
      const vel = (Math.pow(v.diameterCm, 2) * (v.rhoS - v.rho0) * 980.665) / (18 * v.etaPoise);
      const cmPerHour = vel * 3600;
      return {
        value: vel,
        secondary: [{ label: 'Settling rate (cm/hour)', value: fmt(cmPerHour, 3), unit: 'cm/h' }],
        substitution: `v = (${fmt(v.diameterCm, 5)}² × (${fmt(v.rhoS)} - ${fmt(v.rho0)}) × 980.665) / (18 × ${fmt(v.etaPoise, 4)})`,
        operations: `v = ${fmt(vel, 6)} cm/s (${fmt(cmPerHour, 2)} cm/h)`,
        interpretation: vel >= 0
          ? `Particles settle downward at ${fmt(vel, 6)} cm/s (${fmt(cmPerHour, 2)} cm/h).`
          : `Negative velocity (${fmt(vel, 6)} cm/s) indicates upward creaming since ρ_s < ρ_0.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B18',
    name: 'Sedimentation Volume (F) & Degree of Flocculation (β)',
    category: 'B',
    subcategory: 'Coarse Dispersions',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Lab', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Evaluates suspension flocculation quality using ultimate sediment height Vu vs initial volume V0.',
    application: 'Quality comparison of flocculated vs deflocculated suspensions.',
    formulaLatex: 'F = \\frac{V_u}{V_0}, \\quad \\beta = \\frac{F}{F_\\infty}',
    formulaPlain: 'F = Vu / V0; beta = F / F_infinity (deflocculated)',
    variables: [
      { key: 'vu', symbol: 'V_u', label: 'Ultimate sediment volume', description: 'Final settled sediment volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 42, min: 0 },
      { key: 'v0', symbol: 'V_0', label: 'Initial suspension volume', description: 'Total suspension volume at t=0', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 50, exclusiveMin: 0 },
      { key: 'fDefloc', symbol: 'F_∞', label: 'Deflocculated F (optional ref)', description: 'Sedimentation volume of deflocculated control', unitFamily: 'none', defaultUnit: '', exampleValue: 0.14, exclusiveMin: 0, max: 1 },
    ],
    outputUnit: 'F (ratio)',
    assumptions: ['Measured in graduated cylinder after undisturbed standing.'],
    limitations: ['F rarely exceeds 1 unless clear supernatant is absent (loose floc network).'],
    commonMistakes: ['Confusing F (Vu/V0) with β (F/F_infinity).'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B17'],
    keywords: ['sedimentation volume', 'flocculation', 'beta', 'suspension'],
    synonyms: ['degree of flocculation'],
    abbreviations: ['F', 'β'],
    example: { scenario: 'Vu = 42 mL, V0 = 50 mL, F_∞ = 0.14.', inputs: { vu: 42, v0: 50, fDefloc: 0.14 }, expectedValue: 0.84, expectedUnit: 'F (ratio)' },
    computeResult: (v) => {
      const f = v.vu / v.v0;
      const beta = f / v.fDefloc;
      return {
        value: f,
        secondary: [{ label: 'Degree of flocculation (β)', value: fmt(beta, 2) }],
        substitution: `F = ${fmt(v.vu)} / ${fmt(v.v0)}; β = F / ${fmt(v.fDefloc)}`,
        operations: `F = ${fmt(f, 4)}; β = ${fmt(beta, 2)}`,
        interpretation: `Sedimentation volume F = ${fmt(f, 3)} (${f >= 0.7 ? 'well-flocculated, easy to redisperse' : 'moderate/low sediment volume'}) and β = ${fmt(beta, 2)}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B19',
    name: 'Zero-Order Reaction Rate Constant & Shelf-Life (t90, t50)',
    category: 'B',
    subcategory: 'Chemical Kinetics',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates zero-order rate constant k0, half-life t50, and 90% shelf-life t90.',
    application: 'Stability of suspensions and constant-rate drug degradation.',
    formulaLatex: 'k_0 = \\frac{C_0 - C_t}{t}, \\quad t_{90} = \\frac{0.1\\, C_0}{k_0}, \\quad t_{1/2} = \\frac{C_0}{2 k_0}',
    formulaPlain: 'k0 = (C0 - Ct) / t; t90 = 0.1 × C0 / k0; t50 = 0.5 × C0 / k0',
    variables: [
      { key: 'c0', symbol: 'C_0', label: 'Initial concentration', description: 'Concentration at t = 0', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 100, exclusiveMin: 0 },
      { key: 'ct', symbol: 'C_t', label: 'Concentration at time t', description: 'Remaining concentration', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 85, min: 0 },
      { key: 'time', symbol: 't', label: 'Elapsed time', description: 'Time interval', unitFamily: 'time', defaultUnit: 'd', exampleValue: 30, exclusiveMin: 0 },
    ],
    outputUnit: 'mg/(mL·d)',
    assumptions: ['Ct < C0 (degradation occurring).', 'Zero-order kinetics holds until 90% potency.'],
    limitations: ['Zero-order t90 and t50 depend on initial concentration C0.'],
    commonMistakes: ['Using first-order 0.1054/k formula for zero-order suspension kinetics.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B20', 'CALC-B21', 'CALC-B22'],
    keywords: ['zero order', 'shelf life', 't90', 'half life', 'stability', 'kinetics'],
    synonyms: ['zero-order degradation'],
    abbreviations: ['k0', 't90'],
    example: { scenario: 'C0=100 mg/mL drops to 85 mg/mL in 30 days.', inputs: { c0: 100, ct: 85, time: 30 }, expectedValue: 0.5, expectedUnit: 'mg/(mL·d)' },
    computeResult: (v) => {
      if (v.ct >= v.c0) throw new Error('Concentration Ct must be less than initial C0 to compute a positive degradation constant.');
      const k0 = (v.c0 - v.ct) / v.time;
      const t90 = (0.1 * v.c0) / k0;
      const t50 = (0.5 * v.c0) / k0;
      return {
        value: k0,
        secondary: [
          { label: 'Shelf-life (t90)', value: fmt(t90, 2), unit: 'days' },
          { label: 'Half-life (t50)', value: fmt(t50, 2), unit: 'days' },
        ],
        substitution: `k0 = (${fmt(v.c0)} - ${fmt(v.ct)}) / ${fmt(v.time)}`,
        operations: `k0 = ${fmt(k0, 5)} mg/(mL·d); t90 = ${fmt(t90, 2)} d; t50 = ${fmt(t50, 2)} d`,
        interpretation: `Degradation rate is ${fmt(k0, 4)} mg/(mL·d), giving a 90% shelf-life of ${fmt(t90, 2)} days.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B20',
    name: 'First-Order Reaction Rate Constant & Shelf-Life (t90, t50)',
    category: 'B',
    subcategory: 'Chemical Kinetics',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates first-order rate constant k1, t90 (10% degradation), and half-life t50.',
    application: 'Most solution-state hydrolysis/oxidation drug stability studies.',
    formulaLatex: 'k_1 = \\frac{2.303}{t} \\log_{10}\\left(\\frac{C_0}{C_t}\\right), \\quad t_{90} = \\frac{0.1054}{k_1}',
    formulaPlain: 'k1 = (1/t) × ln(C0 / Ct); t90 = 0.10536 / k1; t50 = 0.69315 / k1',
    variables: [
      { key: 'c0', symbol: 'C_0', label: 'Initial concentration', description: 'Concentration at t = 0', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 100, exclusiveMin: 0 },
      { key: 'ct', symbol: 'C_t', label: 'Concentration at time t', description: 'Remaining concentration', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 90, exclusiveMin: 0 },
      { key: 'time', symbol: 't', label: 'Elapsed time', description: 'Storage duration', unitFamily: 'time', defaultUnit: 'd', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: 'd⁻¹',
    assumptions: ['First-order degradation kinetics at constant temperature & pH.'],
    limitations: ['C0 > Ct > 0 required.'],
    commonMistakes: ['Omitting the 2.303 factor when using log10 instead of natural log ln.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B19', 'CALC-B22', 'CALC-L07'],
    keywords: ['first order', 'shelf life', 't90', 't50', 'rate constant'],
    synonyms: ['first-order stability'],
    abbreviations: ['k1', 't90', 't50'],
    example: { scenario: '100 mg/mL drops to 90 mg/mL in 100 days.', inputs: { c0: 100, ct: 90, time: 100 }, expectedValue: 0.0010536, expectedUnit: 'd⁻¹', tolerance: 0.0001 },
    computeResult: (v) => {
      if (v.ct >= v.c0) throw new Error('Remaining concentration Ct must be strictly less than C0.');
      const k1 = Math.log(v.c0 / v.ct) / v.time;
      const t90 = -Math.log(0.9) / k1;
      const t50 = Math.LN2 / k1;
      return {
        value: k1,
        secondary: [
          { label: 'Shelf-life (t90)', value: fmt(t90, 2), unit: 'days' },
          { label: 'Half-life (t50)', value: fmt(t50, 2), unit: 'days' },
        ],
        substitution: `k1 = ln(${fmt(v.c0)} / ${fmt(v.ct)}) / ${fmt(v.time)}`,
        operations: `ln(C0/Ct) = ${fmt(Math.log(v.c0 / v.ct), 5)}; k1 = ${fmt(k1, 6)} d⁻¹; t90 = ${fmt(t90, 2)} d`,
        interpretation: `k1 = ${fmt(k1, 6)} d⁻¹; independent of initial concentration, t90 = ${fmt(t90, 2)} days and t1/2 = ${fmt(t50, 2)} days.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B21',
    name: 'Second-Order Reaction Rate Constant & Half-Life',
    category: 'B',
    subcategory: 'Chemical Kinetics',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Advanced'],
    difficulty: 'Advanced',
    shortDescription: 'Computes second-order rate constant k2 (equal initial reactant concentrations) and first half-life.',
    application: 'Bimolecular drug-excipient incompatibility or ester saponification kinetics.',
    formulaLatex: 'k_2 = \\frac{1}{t}\\left(\\frac{1}{C_t} - \\frac{1}{C_0}\\right), \\quad t_{1/2} = \\frac{1}{k_2 C_0}',
    formulaPlain: 'k2 = (1/t) × (1/Ct - 1/C0); t1/2 = 1 / (k2 × C0)',
    variables: [
      { key: 'c0', symbol: 'C_0', label: 'Initial concentration', description: 'Initial molar concentration (A = B)', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 0.05, exclusiveMin: 0 },
      { key: 'ct', symbol: 'C_t', label: 'Concentration at time t', description: 'Remaining concentration', unitFamily: 'molarity', defaultUnit: 'mol/L', exampleValue: 0.025, exclusiveMin: 0 },
      { key: 'time', symbol: 't', label: 'Elapsed time', description: 'Reaction time', unitFamily: 'time', defaultUnit: 'min', exampleValue: 20, exclusiveMin: 0 },
    ],
    outputUnit: 'L/(mol·min)',
    assumptions: ['Equal initial concentrations [A]0 = [B]0 = C0.'],
    limitations: ['Use pseudo-first-order model if one reactant is in large excess.'],
    commonMistakes: ['Assuming second-order half-life is constant (in fact each successive half-life doubles).'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-B20', 'CALC-B19'],
    keywords: ['second order', 'rate constant', 'bimolecular', 'kinetics'],
    synonyms: ['second-order kinetics'],
    abbreviations: ['k2'],
    example: { scenario: 'C0=0.05 M drops to 0.025 M in 20 min.', inputs: { c0: 0.05, ct: 0.025, time: 20 }, expectedValue: 1, expectedUnit: 'L/(mol·min)' },
    computeResult: (v) => {
      if (v.ct >= v.c0) throw new Error('Ct must be less than C0.');
      const k2 = (1 / v.ct - 1 / v.c0) / v.time;
      const t50 = 1 / (k2 * v.c0);
      return {
        value: k2,
        secondary: [{ label: 'First half-life (t1/2)', value: fmt(t50, 2), unit: 'min' }],
        substitution: `k2 = (1/${fmt(v.ct)} - 1/${fmt(v.c0)}) / ${fmt(v.time)}`,
        operations: `(1/Ct - 1/C0) = ${fmt(1 / v.ct - 1 / v.c0)}; k2 = ${fmt(k2, 5)} L/(mol·min)`,
        interpretation: `Second-order rate constant k2 = ${fmt(k2, 4)} L/(mol·min), initial t1/2 = ${fmt(t50, 2)} min.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-B22',
    name: 'Arrhenius Equation (Activation Energy & Accelerated Shelf-Life)',
    category: 'B',
    subcategory: 'Chemical Kinetics & Stability',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Advanced', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Computes activation energy Ea from rate constants at two temperatures and predicts rate constant at a target storage temperature.',
    application: 'ICH accelerated stability extrapolation (e.g., 40°C / 50°C back to 25°C).',
    formulaLatex: 'E_a = R \\frac{\\ln(k_2 / k_1)}{\\frac{1}{T_1} - \\frac{1}{T_2}}',
    formulaPlain: 'Ea = R × ln(k2/k1) / (1/T1 - 1/T2); R = 8.31446 J/(mol·K)',
    variables: [
      { key: 't1C', symbol: 'T₁', label: 'Lower temperature', description: 'First experimental temperature', unitFamily: 'temperature', defaultUnit: 'C', exampleValue: 25, min: -50, max: 200 },
      { key: 'k1', symbol: 'k₁', label: 'Rate constant at T1', description: 'Degradation rate constant at T1', unitFamily: 'none', defaultUnit: 'd⁻¹', exampleValue: 0.001, exclusiveMin: 0 },
      { key: 't2C', symbol: 'T₂', label: 'Higher temperature', description: 'Accelerated test temperature', unitFamily: 'temperature', defaultUnit: 'C', exampleValue: 40, min: -50, max: 200 },
      { key: 'k2', symbol: 'k₂', label: 'Rate constant at T2', description: 'Degradation rate constant at T2', unitFamily: 'none', defaultUnit: 'd⁻¹', exampleValue: 0.005, exclusiveMin: 0 },
    ],
    outputUnit: 'kJ/mol',
    assumptions: ['Same degradation mechanism across T1 and T2.', 'No phase change or moisture shift between temperatures.'],
    limitations: ['Non-Arrhenius behavior occurs near melting points or glass transitions.'],
    commonMistakes: ['Using Celsius instead of Kelvin (K = °C + 273.15).'],
    referenceIds: ['REF-MARTIN', 'REF-ICH-Q1A'],
    relatedIds: ['CALC-B20', 'CALC-L07'],
    keywords: ['Arrhenius', 'activation energy', 'accelerated stability', 'shelf life'],
    synonyms: ['Ea stability'],
    abbreviations: ['Ea'],
    example: { scenario: 'k1 = 0.001 at 25°C, k2 = 0.005 at 40°C.', inputs: { t1C: 25, k1: 0.001, t2C: 40, k2: 0.005 }, expectedValue: 83.237, expectedUnit: 'kJ/mol', tolerance: 0.5 },
    computeResult: (v) => {
      if (v.t1C === v.t2C) throw new Error('Temperatures T1 and T2 must be distinct.');
      const T1 = v.t1C + 273.15;
      const T2 = v.t2C + 273.15;
      const R = 8.314462618;
      const eaJ = (R * Math.log(v.k2 / v.k1)) / (1 / T1 - 1 / T2);
      const eaKj = eaJ / 1000;
      const q10 = Math.pow(v.k2 / v.k1, 10 / (T2 - T1));
      return {
        value: eaKj,
        secondary: [
          { label: 'Activation energy (kcal/mol)', value: fmt(eaKj / 4.184, 3), unit: 'kcal/mol' },
          { label: 'Q10 temperature coefficient', value: fmt(q10, 2) },
        ],
        substitution: `T1 = ${fmt(T1)} K, T2 = ${fmt(T2)} K; Ea = 8.3145 × ln(${fmt(v.k2)}/${fmt(v.k1)}) / (1/${fmt(T1)} - 1/${fmt(T2)})`,
        operations: `Ea = ${fmt(eaJ, 1)} J/mol = ${fmt(eaKj, 3)} kJ/mol`,
        interpretation: `Activation energy is ${fmt(eaKj, 2)} kJ/mol (Q10 ≈ ${fmt(q10, 2)}), typical for pharmaceutical hydrolysis/oxidation (40–125 kJ/mol).`,
      };
    },
  }),
];
