import { fmt } from '../../engine/stepBuilder';
import type { CalculationDef } from '../../types/pharma';
import { defineCalculation } from './helpers';

export const FORMULATION_CALCULATIONS: CalculationDef[] = [
  defineCalculation({
    id: 'CALC-C01',
    name: 'Bulk Density & Tapped Density',
    category: 'C',
    subcategory: 'Micromeritics & Powder Flow',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential', 'Lab'],
    difficulty: 'Beginner',
    shortDescription: 'Determines poured bulk density (ρb) and tapped density (ρt) of pharmaceutical powders or granules.',
    application: 'Capsule filling, tablet die fill, and calculating Carr index / Hausner ratio.',
    formulaLatex: '\\rho_b = \\frac{M}{V_0}, \\quad \\rho_t = \\frac{M}{V_f}',
    formulaPlain: 'Bulk Density = Mass / Bulk Volume; Tapped Density = Mass / Tapped Volume',
    variables: [
      { key: 'mass', symbol: 'M', label: 'Powder mass', description: 'Weight of powder sample', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 50, exclusiveMin: 0 },
      { key: 'bulkVol', symbol: 'V_0', label: 'Unsettled bulk volume', description: 'Initial volume in graduated cylinder', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 100, exclusiveMin: 0 },
      { key: 'tappedVol', symbol: 'V_f', label: 'Final tapped volume', description: 'Volume after mechanical tapping (USP <616>)', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 82, exclusiveMin: 0 },
    ],
    outputUnit: 'g/mL (Bulk)',
    assumptions: ['Tapped volume Vf <= bulk volume V0.'],
    limitations: ['Dependent on cylinder diameter and tapping drop height.'],
    commonMistakes: ['Recording tapped volume larger than initial bulk volume.'],
    referenceIds: ['REF-AULTON', 'REF-USP'],
    relatedIds: ['CALC-C02', 'CALC-C03', 'CALC-C05'],
    keywords: ['bulk density', 'tapped density', 'powder', 'granules', 'micromeritics'],
    synonyms: ['poured density', 'consolidated density'],
    abbreviations: ['ρb', 'ρt'],
    example: { scenario: '50 g granules: V0 = 100 mL, Vf = 82 mL.', inputs: { mass: 50, bulkVol: 100, tappedVol: 82 }, expectedValue: 0.5, expectedUnit: 'g/mL (Bulk)' },
    computeResult: (v) => {
      if (v.tappedVol > v.bulkVol) throw new Error('Tapped volume Vf cannot exceed unsettled bulk volume V0.');
      const rhoB = v.mass / v.bulkVol;
      const rhoT = v.mass / v.tappedVol;
      return {
        value: rhoB,
        secondary: [{ label: 'Tapped density (ρt)', value: fmt(rhoT, 4), unit: 'g/mL' }],
        substitution: `ρb = ${fmt(v.mass)} / ${fmt(v.bulkVol)}; ρt = ${fmt(v.mass)} / ${fmt(v.tappedVol)}`,
        operations: `ρb = ${fmt(rhoB, 4)} g/mL; ρt = ${fmt(rhoT, 4)} g/mL`,
        interpretation: `Bulk density = ${fmt(rhoB, 4)} g/mL and tapped density = ${fmt(rhoT, 4)} g/mL.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C02',
    name: "Carr's Compressibility Index (%)",
    category: 'C',
    subcategory: 'Micromeritics & Powder Flow',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential', 'Lab', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Evaluates powder flowability and compressibility from tapped and bulk densities per USP <1174>.',
    application: 'Preformulation screening of tablet blends and directly compressible excipients.',
    formulaLatex: 'CI(\\%) = \\frac{\\rho_t - \\rho_b}{\\rho_t} \\times 100',
    formulaPlain: 'Carr Index (%) = ((Tapped Density - Bulk Density) / Tapped Density) × 100',
    variables: [
      { key: 'rhoB', symbol: 'ρ_b', label: 'Bulk density', description: 'Poured bulk density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.5, exclusiveMin: 0 },
      { key: 'rhoT', symbol: 'ρ_t', label: 'Tapped density', description: 'Tapped density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.61, exclusiveMin: 0 },
    ],
    outputUnit: '%',
    assumptions: ['ρt >= ρb.'],
    limitations: ['Indirect indicator; cohesive powders may bridge in hoppers despite moderate CI.'],
    commonMistakes: ['Dividing by bulk density instead of tapped density in the denominator.'],
    referenceIds: ['REF-AULTON', 'REF-USP'],
    relatedIds: ['CALC-C01', 'CALC-C03', 'CALC-C04'],
    keywords: ['Carr index', 'compressibility index', 'tablet flow', 'powder flow'],
    synonyms: ['Carrs index', 'compressibility'],
    abbreviations: ['CI'],
    example: { scenario: 'ρb = 0.50 g/mL, ρt = 0.61 g/mL.', inputs: { rhoB: 0.5, rhoT: 0.61 }, expectedValue: 18.0328, expectedUnit: '%', tolerance: 0.05 },
    computeResult: (v) => {
      if (v.rhoT < v.rhoB) throw new Error('Tapped density cannot be less than bulk density.');
      const ci = ((v.rhoT - v.rhoB) / v.rhoT) * 100;
      let flow = 'Very, very poor (> 38%)';
      if (ci <= 10) flow = 'Excellent (<= 10%)';
      else if (ci <= 15) flow = 'Good (11–15%)';
      else if (ci <= 20) flow = 'Fair (16–20%)';
      else if (ci <= 25) flow = 'Passable (21–25%)';
      else if (ci <= 31) flow = 'Poor (26–31%)';
      else if (ci <= 37) flow = 'Very poor (32–37%)';
      return {
        value: ci,
        secondary: [{ label: 'USP <1174> Flow Character', value: flow }],
        substitution: `CI = ((${fmt(v.rhoT)} - ${fmt(v.rhoB)}) / ${fmt(v.rhoT)}) × 100`,
        operations: `CI = ${fmt(ci, 2)}%`,
        interpretation: `Carr's Index is ${fmt(ci, 2)}% — USP <1174> flow character: ${flow}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C03',
    name: 'Hausner Ratio',
    category: 'C',
    subcategory: 'Micromeritics & Powder Flow',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential', 'Lab', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Measures interparticulate friction of powders as the ratio of tapped density to bulk density.',
    application: 'Predicting tablet blend flowability (values < 1.25 indicate free-flowing powder).',
    formulaLatex: 'HR = \\frac{\\rho_t}{\\rho_b}',
    formulaPlain: 'Hausner Ratio = Tapped Density / Bulk Density',
    variables: [
      { key: 'rhoB', symbol: 'ρ_b', label: 'Bulk density', description: 'Poured bulk density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.5, exclusiveMin: 0 },
      { key: 'rhoT', symbol: 'ρ_t', label: 'Tapped density', description: 'Tapped density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.61, exclusiveMin: 0 },
    ],
    outputUnit: 'ratio',
    assumptions: ['ρt >= ρb.'],
    limitations: ['Same volume-based limitations as Carr index.'],
    commonMistakes: ['Inverting ρb / ρt (Hausner ratio is always >= 1.0).'],
    referenceIds: ['REF-AULTON', 'REF-USP'],
    relatedIds: ['CALC-C02', 'CALC-C04', 'CALC-C01'],
    keywords: ['Hausner ratio', 'tablet flow', 'powder flow'],
    synonyms: ['tapped to bulk ratio'],
    abbreviations: ['HR'],
    example: { scenario: 'ρb = 0.50 g/mL, ρt = 0.61 g/mL.', inputs: { rhoB: 0.5, rhoT: 0.61 }, expectedValue: 1.22, expectedUnit: 'ratio' },
    computeResult: (v) => {
      if (v.rhoT < v.rhoB) throw new Error('Tapped density cannot be less than bulk density.');
      const hr = v.rhoT / v.rhoB;
      let flow = 'Very, very poor (> 1.60)';
      if (hr <= 1.11) flow = 'Excellent (1.00–1.11)';
      else if (hr <= 1.18) flow = 'Good (1.12–1.18)';
      else if (hr <= 1.25) flow = 'Fair (1.19–1.25)';
      else if (hr <= 1.34) flow = 'Passable (1.26–1.34)';
      else if (hr <= 1.45) flow = 'Poor (1.35–1.45)';
      else if (hr <= 1.59) flow = 'Very poor (1.46–1.59)';
      return {
        value: hr,
        secondary: [{ label: 'USP <1174> Flow Character', value: flow }],
        substitution: `HR = ${fmt(v.rhoT)} / ${fmt(v.rhoB)}`,
        operations: `HR = ${fmt(hr, 4)}`,
        interpretation: `Hausner ratio is ${fmt(hr, 3)} — USP <1174> flow rating: ${flow}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C04',
    name: 'Angle of Repose (θ = arctan(h / r))',
    category: 'C',
    subcategory: 'Micromeritics & Powder Flow',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential', 'Lab', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates the maximum cone angle of a poured powder heap relative to the horizontal base.',
    application: 'Assessing granule flow into tablet press dies and selecting glidant concentration.',
    formulaLatex: '\\theta = \\arctan\\left(\\frac{h}{r}\\right)',
    formulaPlain: 'theta (deg) = arctan(h / r) × (180 / pi)',
    variables: [
      { key: 'height', symbol: 'h', label: 'Height of powder cone', description: 'Vertical apex height of heap', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 2.5, min: 0 },
      { key: 'radius', symbol: 'r', label: 'Radius of cone base', description: 'Half of average base diameter', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 5, exclusiveMin: 0 },
    ],
    outputUnit: '°',
    assumptions: ['Fixed-funnel / fixed-base cone method without vibration.'],
    limitations: ['Sensitive to funnel height and operator technique.'],
    commonMistakes: ['Using base diameter instead of radius r = d/2.'],
    referenceIds: ['REF-AULTON', 'REF-USP'],
    relatedIds: ['CALC-C02', 'CALC-C03'],
    keywords: ['angle of repose', 'tablet flow', 'granules', 'glidant'],
    synonyms: ['powder cone angle'],
    abbreviations: ['θ'],
    example: { scenario: 'Cone height h = 2.5 cm, base radius r = 5 cm.', inputs: { height: 2.5, radius: 5 }, expectedValue: 26.565, expectedUnit: '°', tolerance: 0.05 },
    computeResult: (v) => {
      const theta = (Math.atan(v.height / v.radius) * 180) / Math.PI;
      let flow = 'Very, very poor (> 66°)';
      if (theta <= 30) flow = 'Excellent (25–30°)';
      else if (theta <= 35) flow = 'Good (31–35°)';
      else if (theta <= 40) flow = 'Fair (36–40°)';
      else if (theta <= 45) flow = 'Passable (41–45°)';
      else if (theta <= 55) flow = 'Poor (46–55°)';
      else if (theta <= 65) flow = 'Very poor (56–65°)';
      return {
        value: theta,
        secondary: [{ label: 'USP <1174> Flow Character', value: flow }],
        substitution: `θ = arctan(${fmt(v.height)} / ${fmt(v.radius)})`,
        operations: `tan(θ) = ${fmt(v.height / v.radius, 4)}; θ = ${fmt(theta, 2)}°`,
        interpretation: `Angle of repose is ${fmt(theta, 2)}° — ${flow}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C05',
    name: 'Porosity & Void Fraction (True vs Bulk Density)',
    category: 'C',
    subcategory: 'Micromeritics & Powder Flow',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates percentage porosity (ε%) of a powder bed or tablet compact from bulk and true densities.',
    application: 'Evaluating tablet compression porosity, liquid penetration, and capsule fill.',
    formulaLatex: '\\varepsilon(\\%) = \\left(1 - \\frac{\\rho_b}{\\rho_{\\text{true}}}\\right) \\times 100',
    formulaPlain: 'Porosity (%) = (1 - Bulk Density / True Density) × 100',
    variables: [
      { key: 'rhoBulk', symbol: 'ρ_b', label: 'Bulk or apparent density', description: 'Powder bed or tablet envelope density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.6, exclusiveMin: 0 },
      { key: 'rhoTrue', symbol: 'ρ_true', label: 'True density', description: 'Helium pycnometer true skeletal density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 1.5, exclusiveMin: 0 },
    ],
    outputUnit: '%',
    assumptions: ['True density >= bulk density.'],
    limitations: ['Does not distinguish open vs closed intraparticle pores unless helium pycnometry is used.'],
    commonMistakes: ['Using tapped density in place of true density when calculating total void fraction.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-C01', 'CALC-K05'],
    keywords: ['porosity', 'void fraction', 'true density', 'pycnometer'],
    synonyms: ['voidage'],
    abbreviations: ['ε'],
    example: { scenario: 'ρ_bulk = 0.6 g/mL, ρ_true = 1.5 g/mL.', inputs: { rhoBulk: 0.6, rhoTrue: 1.5 }, expectedValue: 60, expectedUnit: '%' },
    computeResult: (v) => {
      if (v.rhoBulk > v.rhoTrue) throw new Error('Bulk density cannot exceed true density.');
      const eps = 1 - v.rhoBulk / v.rhoTrue;
      const pct = eps * 100;
      return {
        value: pct,
        secondary: [{ label: 'Void fraction (ε)', value: fmt(eps, 4) }],
        substitution: `ε% = (1 - ${fmt(v.rhoBulk)} / ${fmt(v.rhoTrue)}) × 100`,
        operations: `(1 - ${fmt(v.rhoBulk / v.rhoTrue, 4)}) × 100 = ${fmt(pct, 2)}%`,
        interpretation: `Porosity is ${fmt(pct, 2)}% (solid fraction = ${fmt(100 - pct, 2)}%).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C06',
    name: 'Displacement Value Calculation for Suppositories',
    category: 'C',
    subcategory: 'Suppository Compounding',
    subject: 'Pharmaceutics I',
    semester: 'Sem 1',
    track: ['Essential', 'Lab', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates required suppository base mass accounting for drug density displacement and mold overage.',
    application: 'Compounding cocoa butter / PEG suppositories without under- or over-dosing.',
    formulaLatex: 'W_{\\text{base}} = N \\cdot M_0 - \\frac{N \\cdot W_{\\text{drug}}}{DV}',
    formulaPlain: 'Base Weight = (N_mold × Mold_Blank) - (Total_Drug / Displacement_Value)',
    variables: [
      { key: 'numSupps', symbol: 'N', label: 'Number of suppositories (incl. excess)', description: 'Number of molds to prepare', unitFamily: 'none', defaultUnit: 'units', exampleValue: 12, min: 1, integerOnly: true },
      { key: 'moldCap', symbol: 'M_0', label: 'Blank mold capacity (base weight)', description: 'Weight of pure base per mold', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 2, exclusiveMin: 0 },
      { key: 'drugPerSupp', symbol: 'W_d', label: 'Drug per suppository', description: 'Active dose per unit', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 0.4, min: 0 },
      { key: 'dv', symbol: 'DV', label: 'Displacement value of drug', description: 'Grams of drug displacing 1 g of base', unitFamily: 'none', defaultUnit: '', exampleValue: 2, exclusiveMin: 0 },
    ],
    outputUnit: 'g (base)',
    assumptions: ['Mold calibrated with pure base (blank weight M0).'],
    limitations: ['Verify DV against the specific base used (theobroma oil vs glycero-gelatin vs PEG).'],
    commonMistakes: ['Multiplying by DV instead of dividing drug mass by DV.'],
    referenceIds: ['REF-ANSEL', 'REF-AULTON'],
    relatedIds: ['CALC-A12'],
    keywords: ['suppository', 'displacement value', 'cocoa butter', 'theobroma oil'],
    synonyms: ['density factor suppository'],
    abbreviations: ['DV'],
    example: { scenario: '12 suppositories (2 g mold), 0.4 g drug each, DV = 2.0.', inputs: { numSupps: 12, moldCap: 2, drugPerSupp: 0.4, dv: 2 }, expectedValue: 21.6, expectedUnit: 'g (base)' },
    computeResult: (v) => {
      const totalDrug = v.numSupps * v.drugPerSupp;
      const baseDisplaced = totalDrug / v.dv;
      const totalBlank = v.numSupps * v.moldCap;
      const baseNeeded = totalBlank - baseDisplaced;
      if (baseNeeded < 0) throw new Error('Drug volume exceeds total mold capacity.');
      return {
        value: baseNeeded,
        secondary: [
          { label: 'Total drug required', value: fmt(totalDrug), unit: 'g' },
          { label: 'Base displaced by drug', value: fmt(baseDisplaced), unit: 'g' },
        ],
        substitution: `Total drug = ${v.numSupps} × ${fmt(v.drugPerSupp)} = ${fmt(totalDrug)} g; Base = (${v.numSupps} × ${fmt(v.moldCap)}) - (${fmt(totalDrug)} / ${fmt(v.dv)})`,
        operations: `Base = ${fmt(totalBlank)} - ${fmt(baseDisplaced)} = ${fmt(baseNeeded)} g`,
        interpretation: `Weigh ${fmt(totalDrug)} g of drug and ${fmt(baseNeeded)} g of suppository base for ${v.numSupps} units.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C07',
    name: 'Capsule Size & Fill Weight Capacity Estimation',
    category: 'C',
    subcategory: 'Solid Dosage Forms',
    subject: 'Industrial Pharmacy I',
    semester: 'Sem 5',
    track: ['Essential', 'Lab'],
    difficulty: 'Intermediate',
    shortDescription: 'Estimates total powder fill capacity of standard hard gelatin capsule sizes (#000 to #5) from tapped density.',
    application: 'Selecting capsule shell size and diluent requirement during formulation.',
    formulaLatex: 'W_{\\text{cap}} = V_{\\text{body}} \\times \\rho_t',
    formulaPlain: 'Max Fill Weight (mg) = Capsule Body Volume (mL) × Tapped Density (g/mL) × 1000',
    variables: [
      { key: 'capVol', symbol: 'V_body', label: 'Capsule body volume (e.g. #0 = 0.68 mL, #1 = 0.50, #2 = 0.37)', description: 'Standard hard capsule body volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 0.5, exclusiveMin: 0, max: 2 },
      { key: 'tappedDensity', symbol: 'ρ_t', label: 'Powder tapped density', description: 'Tapped density of formulation blend', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 0.72, exclusiveMin: 0 },
      { key: 'drugMassMg', symbol: 'D', label: 'Active dose per capsule', description: 'Drug weight per capsule', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 250, min: 0 },
    ],
    outputUnit: 'mg (max fill)',
    assumptions: ['Standard capsule volumes: #000=1.37, #00=0.95, #0=0.68, #1=0.50, #2=0.37, #3=0.30, #4=0.21, #5=0.13 mL.'],
    limitations: ['Compression during auger/dosator filling may allow slightly higher weights (~5–10%).'],
    commonMistakes: ['Using bulk density instead of tapped density, overestimating required capsule size.'],
    referenceIds: ['REF-LACHMAN', 'REF-AULTON'],
    relatedIds: ['CALC-C01', 'CALC-K01'],
    keywords: ['capsule size', 'fill weight', 'hard gelatin capsule', 'diluent'],
    synonyms: ['capsule capacity'],
    abbreviations: [],
    example: { scenario: 'Size #1 capsule (0.50 mL), tapped density 0.72 g/mL, 250 mg drug.', inputs: { capVol: 0.5, tappedDensity: 0.72, drugMassMg: 250 }, expectedValue: 360, expectedUnit: 'mg (max fill)' },
    computeResult: (v) => {
      const capMg = v.capVol * v.tappedDensity * 1000;
      const diluentMg = capMg - v.drugMassMg;
      return {
        value: capMg,
        warnings: diluentMg < 0 ? ['Active dose exceeds estimated capsule fill capacity; choose a larger capsule size.'] : undefined,
        secondary: [{ label: 'Available space for excipients', value: fmt(Math.max(0, diluentMg), 1), unit: 'mg' }],
        substitution: `Capacity = ${fmt(v.capVol)} mL × ${fmt(v.tappedDensity)} g/mL × 1000`,
        operations: `Capacity = ${fmt(capMg, 1)} mg; Excipient space = ${fmt(capMg, 1)} - ${fmt(v.drugMassMg, 1)} = ${fmt(diluentMg, 1)} mg`,
        interpretation: `Capsule body holds ~${fmt(capMg, 1)} mg; with ${fmt(v.drugMassMg, 1)} mg drug, add ~${fmt(Math.max(0, diluentMg), 1)} mg excipients.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C08',
    name: 'Noyes-Whitney Dissolution Rate',
    category: 'C',
    subcategory: 'Dissolution & Diffusion',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Predicts drug dissolution rate (dM/dt) from diffusion coefficient, surface area, boundary thickness, and concentration gradient.',
    application: 'Understanding micronization, salt formation, and sink conditions.',
    formulaLatex: '\\frac{dM}{dt} = \\frac{D \\cdot A}{h} (C_s - C_b)',
    formulaPlain: 'dM/dt = (D × A / h) × (Cs - Cb)',
    variables: [
      { key: 'diffCoeff', symbol: 'D', label: 'Diffusion coefficient', description: 'Drug diffusivity in medium (cm²/s)', unitFamily: 'none', defaultUnit: 'cm²/s', exampleValue: 5e-6, exclusiveMin: 0 },
      { key: 'area', symbol: 'A', label: 'Effective surface area', description: 'Wetted surface area of solid', unitFamily: 'area', defaultUnit: 'cm2', exampleValue: 100, exclusiveMin: 0 },
      { key: 'thickness', symbol: 'h', label: 'Diffusion layer thickness', description: 'Stagnant boundary layer thickness', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 0.005, exclusiveMin: 0 },
      { key: 'cs', symbol: 'C_s', label: 'Saturation solubility', description: 'Solubility in stagnant layer', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 2.0, exclusiveMin: 0 },
      { key: 'cb', symbol: 'C_b', label: 'Bulk solution conc.', description: 'Bulk concentration (<< Cs under sink conditions)', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 0.1, min: 0 },
    ],
    outputUnit: 'mg/s',
    assumptions: ['Flat plate / constant surface area during initial interval.', 'Diffusion across stagnant layer is rate-limiting.'],
    limitations: ['Surface area A shrinks over time as particles dissolve (see Hixson-Crowell).'],
    commonMistakes: ['Inconsistent length/concentration units (use cm and mg/mL = mg/cm³).'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-C09', 'CALC-K11', 'CALC-R03'],
    keywords: ['Noyes-Whitney', 'dissolution rate', 'sink conditions', 'micronization'],
    synonyms: ['dissolution flux'],
    abbreviations: ['dM/dt'],
    example: { scenario: 'D=5e-6 cm²/s, A=100 cm², h=0.005 cm, Cs=2.0, Cb=0.1 mg/mL.', inputs: { diffCoeff: 5e-6, area: 100, thickness: 0.005, cs: 2, cb: 0.1 }, expectedValue: 0.19, expectedUnit: 'mg/s' },
    computeResult: (v) => {
      if (v.cb > v.cs) throw new Error('Bulk concentration Cb cannot exceed saturation solubility Cs.');
      const rate = ((v.diffCoeff * v.area) / v.thickness) * (v.cs - v.cb);
      const sinkMet = v.cb <= 0.1 * v.cs;
      return {
        value: rate,
        secondary: [
          { label: 'Dissolution rate (mg/min)', value: fmt(rate * 60, 3), unit: 'mg/min' },
          { label: 'Sink condition (Cb <= 10% Cs)', value: sinkMet ? 'Yes (Sink met)' : 'No (Non-sink)' },
        ],
        substitution: `dM/dt = (${v.diffCoeff.toExponential(2)} × ${fmt(v.area)} / ${fmt(v.thickness, 4)}) × (${fmt(v.cs)} - ${fmt(v.cb)})`,
        operations: `D·A/h = ${fmt((v.diffCoeff * v.area) / v.thickness, 4)} cm³/s; × ${fmt(v.cs - v.cb)} = ${fmt(rate, 5)} mg/s`,
        interpretation: `Dissolution rate is ${fmt(rate, 5)} mg/s (${fmt(rate * 60, 2)} mg/min). Sink condition is ${sinkMet ? 'satisfied' : 'not satisfied'}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C09',
    name: "Fick's First Law of Diffusion (Steady-State Flux)",
    category: 'C',
    subcategory: 'Dissolution & Diffusion',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Advanced'],
    difficulty: 'Intermediate',
    shortDescription: 'Computes steady-state mass flux J across a membrane barrier from diffusivity, partition coefficient, thickness, and gradient.',
    application: 'Transdermal patches, dialysis, and membrane-controlled drug release.',
    formulaLatex: 'J = \\frac{D \\cdot K}{h} (C_1 - C_2)',
    formulaPlain: 'J (mg/(cm²·h)) = (D × K / h) × (C1 - C2)',
    variables: [
      { key: 'diff', symbol: 'D', label: 'Membrane diffusivity', description: 'Diffusion coefficient in membrane (cm²/h)', unitFamily: 'none', defaultUnit: 'cm²/h', exampleValue: 0.002, exclusiveMin: 0 },
      { key: 'kPart', symbol: 'K', label: 'Membrane/vehicle partition coeff.', description: 'Partition coefficient K', unitFamily: 'none', defaultUnit: '', exampleValue: 1.5, exclusiveMin: 0 },
      { key: 'thick', symbol: 'h', label: 'Membrane thickness', description: 'Path length across membrane', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 0.01, exclusiveMin: 0 },
      { key: 'c1', symbol: 'C_1', label: 'Donor concentration', description: 'Donor compartment concentration', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 10, min: 0 },
      { key: 'c2', symbol: 'C_2', label: 'Receptor concentration', description: 'Receptor concentration (0 for sink)', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 0, min: 0 },
    ],
    outputUnit: 'mg/(cm²·h)',
    assumptions: ['Steady-state linear concentration gradient across homogeneous membrane.'],
    limitations: ['Does not describe pre-steady-state lag phase.'],
    commonMistakes: ['Omitting partition coefficient K when donor concentration is measured in vehicle rather than membrane.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-C08', 'CALC-R05'],
    keywords: ['Fick first law', 'flux', 'diffusion', 'permeability', 'transdermal'],
    synonyms: ['steady state flux'],
    abbreviations: ['J'],
    example: { scenario: 'D=0.002 cm²/h, K=1.5, h=0.01 cm, C1=10 mg/mL, C2=0.', inputs: { diff: 0.002, kPart: 1.5, thick: 0.01, c1: 10, c2: 0 }, expectedValue: 3, expectedUnit: 'mg/(cm²·h)' },
    computeResult: (v) => {
      if (v.c2 > v.c1) throw new Error('Receptor concentration C2 cannot exceed donor C1.');
      const kp = (v.diff * v.kPart) / v.thick;
      const flux = kp * (v.c1 - v.c2);
      return {
        value: flux,
        secondary: [{ label: 'Permeability coefficient (Kp)', value: fmt(kp, 4), unit: 'cm/h' }],
        substitution: `J = (${fmt(v.diff, 5)} × ${fmt(v.kPart)} / ${fmt(v.thick, 4)}) × (${fmt(v.c1)} - ${fmt(v.c2)})`,
        operations: `Kp = ${fmt(kp, 4)} cm/h; J = ${fmt(flux, 4)} mg/(cm²·h)`,
        interpretation: `Steady-state flux is ${fmt(flux, 4)} mg/(cm²·h) with permeability Kp = ${fmt(kp, 4)} cm/h.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C10',
    name: 'Freundlich Adsorption Isotherm',
    category: 'C',
    subcategory: 'Adsorption',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Lab', 'Advanced'],
    difficulty: 'Intermediate',
    shortDescription: 'Predicts amount of adsorbate per gram of adsorbent (x/m) using empirical Freundlich constants k and n.',
    application: 'Activated charcoal toxin adsorption, preservative loss onto clay/container surfaces.',
    formulaLatex: '\\frac{x}{m} = k \\cdot C^{1/n}',
    formulaPlain: 'x/m = k × C^(1/n)',
    variables: [
      { key: 'k', symbol: 'k', label: 'Freundlich capacity constant (k)', description: 'Adsorption capacity constant', unitFamily: 'none', defaultUnit: '', exampleValue: 12.5, exclusiveMin: 0 },
      { key: 'conc', symbol: 'C', label: 'Equilibrium concentration', description: 'Unadsorbed concentration at equilibrium', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 4, exclusiveMin: 0 },
      { key: 'n', symbol: 'n', label: 'Freundlich exponent (n)', description: 'Intensity parameter (typically > 1)', unitFamily: 'none', defaultUnit: '', exampleValue: 2, exclusiveMin: 0 },
    ],
    outputUnit: 'mg/g',
    assumptions: ['Empirical multilayer/heterogeneous surface adsorption at constant temperature.'],
    limitations: ['Does not predict saturation plateau at very high concentrations.'],
    commonMistakes: ['Raising C to power n instead of 1/n.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-C11'],
    keywords: ['Freundlich', 'adsorption isotherm', 'charcoal'],
    synonyms: ['adsorption x/m'],
    abbreviations: ['x/m'],
    example: { scenario: 'k = 12.5, C = 4 mg/mL, n = 2.', inputs: { k: 12.5, conc: 4, n: 2 }, expectedValue: 25, expectedUnit: 'mg/g' },
    computeResult: (v) => {
      const xm = v.k * Math.pow(v.conc, 1 / v.n);
      return {
        value: xm,
        substitution: `x/m = ${fmt(v.k)} × (${fmt(v.conc)})^(1/${fmt(v.n)})`,
        operations: `${fmt(v.conc)}^${fmt(1 / v.n, 4)} = ${fmt(Math.pow(v.conc, 1 / v.n), 4)}; × ${fmt(v.k)} = ${fmt(xm, 3)} mg/g`,
        interpretation: `Each gram of adsorbent binds ${fmt(xm, 3)} mg of solute at equilibrium.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C11',
    name: 'Langmuir Adsorption Isotherm',
    category: 'C',
    subcategory: 'Adsorption',
    subject: 'Physical Pharmaceutics I',
    semester: 'Sem 3',
    track: ['Advanced'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates monolayer surface adsorption x/m from monolayer capacity ym and Langmuir affinity constant b.',
    application: 'Modeling saturable drug binding to excipients, kaolin, or silica.',
    formulaLatex: '\\frac{x}{m} = \\frac{y_m\\, b\\, C}{1 + b\\, C}',
    formulaPlain: 'x/m = (ym × b × C) / (1 + b × C)',
    variables: [
      { key: 'ym', symbol: 'y_m', label: 'Monolayer capacity (ym)', description: 'Maximum adsorption per gram', unitFamily: 'none', defaultUnit: 'mg/g', exampleValue: 100, exclusiveMin: 0 },
      { key: 'b', symbol: 'b', label: 'Langmuir constant (b)', description: 'Affinity constant (mL/mg)', unitFamily: 'none', defaultUnit: 'mL/mg', exampleValue: 0.5, exclusiveMin: 0 },
      { key: 'conc', symbol: 'C', label: 'Equilibrium conc. (C)', description: 'Free solute concentration', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 2, min: 0 },
    ],
    outputUnit: 'mg/g',
    assumptions: ['Homogeneous monolayer adsorption with no lateral interaction between adsorbed molecules.'],
    limitations: ['Underpredicts if multilayer adsorption occurs.'],
    commonMistakes: ['Dropping the "1 +" in the denominator.'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-C10'],
    keywords: ['Langmuir', 'monolayer adsorption', 'isotherm'],
    synonyms: ['Langmuir binding'],
    abbreviations: ['ym'],
    example: { scenario: 'ym = 100 mg/g, b = 0.5 mL/mg, C = 2 mg/mL.', inputs: { ym: 100, b: 0.5, conc: 2 }, expectedValue: 50, expectedUnit: 'mg/g' },
    computeResult: (v) => {
      const xm = (v.ym * v.b * v.conc) / (1 + v.b * v.conc);
      const fracSat = (xm / v.ym) * 100;
      return {
        value: xm,
        secondary: [{ label: 'Surface coverage (% saturation)', value: fmt(fracSat, 2), unit: '%' }],
        substitution: `x/m = (${fmt(v.ym)} × ${fmt(v.b)} × ${fmt(v.conc)}) / (1 + ${fmt(v.b)} × ${fmt(v.conc)})`,
        operations: `Numerator = ${fmt(v.ym * v.b * v.conc)}; Denominator = ${fmt(1 + v.b * v.conc)}; x/m = ${fmt(xm, 3)} mg/g`,
        interpretation: `Adsorbed amount is ${fmt(xm, 3)} mg/g (${fmt(fracSat, 1)}% of monolayer capacity).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C12',
    name: 'Particle Size — Mean Diameters (d_ln, d_vs Sauter Mean)',
    category: 'C',
    subcategory: 'Micromeritics',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Lab', 'Advanced'],
    difficulty: 'Intermediate',
    shortDescription: 'Computes arithmetic length-number mean (d_ln) and surface-volume Sauter mean diameter (d_vs) for a 3-class particle distribution.',
    application: 'Optical microscopy particle sizing for aerosols, suspensions, and powders.',
    formulaLatex: 'd_{ln} = \\frac{\\sum n_i d_i}{\\sum n_i}, \\quad d_{vs} = \\frac{\\sum n_i d_i^3}{\\sum n_i d_i^2}',
    formulaPlain: 'd_ln = Σ(ni·di)/Σni; d_vs = Σ(ni·di³)/Σ(ni·di²)',
    variables: [
      { key: 'd1', symbol: 'd₁', label: 'Class 1 midpoint diameter', description: 'Diameter of bin 1', unitFamily: 'length', defaultUnit: 'mcm', exampleValue: 10, exclusiveMin: 0 },
      { key: 'n1', symbol: 'n₁', label: 'Class 1 particle count', description: 'Count in bin 1', unitFamily: 'none', defaultUnit: 'particles', exampleValue: 50, min: 0 },
      { key: 'd2', symbol: 'd₂', label: 'Class 2 midpoint diameter', description: 'Diameter of bin 2', unitFamily: 'length', defaultUnit: 'mcm', exampleValue: 20, exclusiveMin: 0 },
      { key: 'n2', symbol: 'n₂', label: 'Class 2 particle count', description: 'Count in bin 2', unitFamily: 'none', defaultUnit: 'particles', exampleValue: 30, min: 0 },
      { key: 'd3', symbol: 'd₃', label: 'Class 3 midpoint diameter', description: 'Diameter of bin 3', unitFamily: 'length', defaultUnit: 'mcm', exampleValue: 30, exclusiveMin: 0 },
      { key: 'n3', symbol: 'n₃', label: 'Class 3 particle count', description: 'Count in bin 3', unitFamily: 'none', defaultUnit: 'particles', exampleValue: 20, min: 0 },
    ],
    outputUnit: 'µm (d_vs)',
    assumptions: ['Spherical equivalent particle diameter across size classes.'],
    limitations: ['Use the Research Tools module if you need arbitrary >3 bin particle size distributions.'],
    commonMistakes: ['Confusing number-average d_ln with volume-surface mean d_vs used in surface area calculations.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-C13', 'CALC-B17'],
    keywords: ['Sauter mean diameter', 'particle size', 'micromeritics', 'dvs', 'dln'],
    synonyms: ['volume-surface diameter'],
    abbreviations: ['d_vs', 'd_ln'],
    example: { scenario: '50@10 µm, 30@20 µm, 20@30 µm.', inputs: { d1: 10, n1: 50, d2: 20, n2: 30, d3: 30, n3: 20 }, expectedValue: 23.7143, expectedUnit: 'µm (d_vs)', tolerance: 0.05 },
    computeResult: (v) => {
      const sumN = v.n1 + v.n2 + v.n3;
      if (sumN <= 0) throw new Error('Total particle count must be positive.');
      const sumNd = v.n1 * v.d1 + v.n2 * v.d2 + v.n3 * v.d3;
      const sumNd2 = v.n1 * v.d1 ** 2 + v.n2 * v.d2 ** 2 + v.n3 * v.d3 ** 2;
      const sumNd3 = v.n1 * v.d1 ** 3 + v.n2 * v.d2 ** 3 + v.n3 * v.d3 ** 3;
      const dln = sumNd / sumN;
      const dvs = sumNd3 / sumNd2;
      return {
        value: dvs,
        secondary: [{ label: 'Length-number mean (d_ln)', value: fmt(dln, 2), unit: 'µm' }],
        substitution: `Σnd³ = ${fmt(sumNd3)}; Σnd² = ${fmt(sumNd2)}; d_vs = Σnd³/Σnd²`,
        operations: `d_vs = ${fmt(dvs, 3)} µm; d_ln = ${fmt(dln, 3)} µm`,
        interpretation: `Sauter mean diameter d_vs = ${fmt(dvs, 2)} µm (larger than arithmetic mean d_ln = ${fmt(dln, 2)} µm).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C13',
    name: 'Specific Surface Area (Sw = 6 / (ρ · d_vs))',
    category: 'C',
    subcategory: 'Micromeritics',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Advanced'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates specific surface area per gram (cm²/g or m²/g) from true density and Sauter mean diameter.',
    application: 'Correlating micronization particle size with dissolution enhancement.',
    formulaLatex: 'S_w = \\frac{6}{\\rho \\cdot d_{vs}}',
    formulaPlain: 'Sw (cm²/g) = 6 / (rho (g/cm³) × d_vs (cm))',
    variables: [
      { key: 'rho', symbol: 'ρ', label: 'True solid density', description: 'Particle true density', unitFamily: 'density', defaultUnit: 'g/mL', exampleValue: 1.5, exclusiveMin: 0 },
      { key: 'dvsCm', symbol: 'd_vs', label: 'Sauter mean diameter', description: 'Volume-surface mean diameter', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 0.001, exclusiveMin: 0 },
    ],
    outputUnit: 'cm²/g',
    assumptions: ['Smooth non-porous spherical particles (shape factor α_s/α_v = 6).'],
    limitations: ['Porous or irregular particles have larger BET surface area than geometric Sw.'],
    commonMistakes: ['Entering d_vs in µm without converting to cm (10 µm = 0.001 cm).'],
    referenceIds: ['REF-MARTIN'],
    relatedIds: ['CALC-C12', 'CALC-C08'],
    keywords: ['specific surface area', 'Sw', 'Sauter mean', 'micronization'],
    synonyms: ['surface area per gram'],
    abbreviations: ['Sw'],
    example: { scenario: 'ρ = 1.5 g/mL, d_vs = 0.001 cm (10 µm).', inputs: { rho: 1.5, dvsCm: 0.001 }, expectedValue: 4000, expectedUnit: 'cm²/g' },
    computeResult: (v) => {
      const swCm2 = 6 / (v.rho * v.dvsCm);
      const swM2 = swCm2 / 10000;
      return {
        value: swCm2,
        secondary: [{ label: 'Specific surface area (m²/g)', value: fmt(swM2, 4), unit: 'm²/g' }],
        substitution: `Sw = 6 / (${fmt(v.rho)} × ${fmt(v.dvsCm, 6)})`,
        operations: `Sw = ${fmt(swCm2, 1)} cm²/g = ${fmt(swM2, 4)} m²/g`,
        interpretation: `1 g of this powder exposes ${fmt(swCm2, 1)} cm² (${fmt(swM2, 4)} m²) of geometric surface area.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-C14',
    name: 'Emulsion Phase Volume Ratio (φ)',
    category: 'C',
    subcategory: 'Emulsions',
    subject: 'Physical Pharmaceutics II',
    semester: 'Sem 4',
    track: ['Essential'],
    difficulty: 'Beginner',
    shortDescription: 'Computes dispersed internal phase volume fraction φ and checks phase-inversion threshold (0.74).',
    application: 'Predicting emulsion type stability and close-packing limit.',
    formulaLatex: '\\phi = \\frac{V_{\\text{dispersed}}}{V_{\\text{total}}}',
    formulaPlain: 'phi = V_dispersed / V_total',
    variables: [
      { key: 'vDispersed', symbol: 'V_d', label: 'Dispersed (internal) phase vol.', description: 'Volume of internal phase', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 30, min: 0 },
      { key: 'vTotal', symbol: 'V_t', label: 'Total emulsion volume', description: 'Combined oil + aqueous volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: 'fraction (φ)',
    assumptions: ['Uniform monodisperse spherical droplets pack tightly up to Ostwald limit φ ≈ 0.74.'],
    limitations: ['Polydisperse droplets can exceed 0.74 in high-internal-phase emulsions.'],
    commonMistakes: ['Dividing internal phase volume by continuous phase volume instead of total volume.'],
    referenceIds: ['REF-MARTIN', 'REF-AULTON'],
    relatedIds: ['CALC-B14', 'CALC-B15'],
    keywords: ['phase volume ratio', 'emulsion', 'Ostwald', 'phase inversion'],
    synonyms: ['internal phase fraction'],
    abbreviations: ['φ'],
    example: { scenario: '30 mL oil phase in 100 mL total O/W emulsion.', inputs: { vDispersed: 30, vTotal: 100 }, expectedValue: 0.3, expectedUnit: 'fraction (φ)' },
    computeResult: (v) => {
      if (v.vDispersed > v.vTotal) throw new Error('Dispersed phase volume cannot exceed total emulsion volume.');
      const phi = v.vDispersed / v.vTotal;
      return {
        value: phi,
        secondary: [{ label: 'Internal phase %', value: fmt(phi * 100, 1), unit: '% v/v' }],
        substitution: `φ = ${fmt(v.vDispersed)} / ${fmt(v.vTotal)}`,
        operations: `φ = ${fmt(phi, 4)} (${fmt(phi * 100, 1)}%)`,
        interpretation: phi > 0.74
          ? `φ = ${fmt(phi, 3)} exceeds 0.74 close-packing limit; high risk of phase inversion or creaming instability.`
          : `φ = ${fmt(phi, 3)} (${fmt(phi * 100, 1)}%), within stable dispersed-phase packing range (< 0.74).`,
      };
    },
  }),
];
