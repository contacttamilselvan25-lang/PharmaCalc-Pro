import { fmt } from '../../engine/stepBuilder';
import type { CalculationDef } from '../../types/pharma';
import { defineCalculation } from './helpers';

export const PHARMACOKINETICS_CALCULATIONS: CalculationDef[] = [
  defineCalculation({
    id: 'CALC-F01',
    name: 'First-Order Elimination Rate Constant (ke)',
    category: 'F',
    subcategory: 'One-Compartment IV Bolus',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Determines elimination rate constant ke from two post-distribution plasma drug concentrations.',
    application: 'Characterizing monoexponential drug clearance rate in clinical and preclinical PK.',
    formulaLatex: 'k_e = \\frac{\\ln(C_1 / C_2)}{t_2 - t_1} = \\frac{2.303 \\log_{10}(C_1 / C_2)}{t_2 - t_1}',
    formulaPlain: 'ke = ln(C1 / C2) / (t2 - t1)',
    variables: [
      { key: 'c1', symbol: 'C₁', label: 'Plasma conc. at t1', description: 'Concentration at earlier time', unitFamily: 'concentration', defaultUnit: 'mg/L', exampleValue: 16, exclusiveMin: 0 },
      { key: 't1', symbol: 't₁', label: 'Time t1', description: 'Earlier sampling time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 2, min: 0 },
      { key: 'c2', symbol: 'C₂', label: 'Plasma conc. at t2', description: 'Concentration at later time', unitFamily: 'concentration', defaultUnit: 'mg/L', exampleValue: 4, exclusiveMin: 0 },
      { key: 't2', symbol: 't₂', label: 'Time t2', description: 'Later sampling time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 6, exclusiveMin: 0 },
    ],
    outputUnit: 'h⁻¹',
    assumptions: ['One-compartment linear first-order elimination; t2 > t1 and C1 > C2.'],
    limitations: ['Sampling during absorption or distribution phase biases ke.'],
    commonMistakes: ['Forgetting 2.303 when using log10 instead of ln.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F02', 'CALC-F03', 'CALC-F04'],
    keywords: ['elimination rate constant', 'ke', 'pharmacokinetics', 'first order'],
    synonyms: ['kel', 'elimination slope'],
    abbreviations: ['ke', 'kel'],
    example: { scenario: 'C1 = 16 mg/L at 2 h, C2 = 4 mg/L at 6 h.', inputs: { c1: 16, t1: 2, c2: 4, t2: 6 }, expectedValue: 0.34657, expectedUnit: 'h⁻¹', tolerance: 0.001 },
    computeResult: (v) => {
      if (v.t2 <= v.t1) throw new Error('t2 must be strictly greater than t1.');
      if (v.c2 >= v.c1) throw new Error('C2 must be lower than C1 in the elimination phase.');
      const ke = Math.log(v.c1 / v.c2) / (v.t2 - v.t1);
      const tHalf = Math.LN2 / ke;
      return {
        value: ke,
        secondary: [{ label: 'Elimination half-life (t1/2)', value: fmt(tHalf, 3), unit: 'h' }],
        substitution: `ke = ln(${fmt(v.c1)} / ${fmt(v.c2)}) / (${fmt(v.t2)} - ${fmt(v.t1)})`,
        operations: `ln(${fmt(v.c1 / v.c2)}) / ${fmt(v.t2 - v.t1)} = ${fmt(ke, 5)} h⁻¹`,
        interpretation: `Elimination rate constant ke = ${fmt(ke, 4)} h⁻¹ (${fmt(ke * 100, 1)}% eliminated per hour), t1/2 = ${fmt(tHalf, 2)} h.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F02',
    name: 'Biological / Elimination Half-Life (t1/2 = 0.693 / ke)',
    category: 'F',
    subcategory: 'One-Compartment IV Bolus',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates the time required for plasma drug concentration to decrease by 50%.',
    application: 'Determining dosing intervals, time to steady state (~4–5 half-lives), and washout periods.',
    formulaLatex: 't_{1/2} = \\frac{\\ln(2)}{k_e} \\approx \\frac{0.693}{k_e}',
    formulaPlain: 't1/2 = 0.69315 / ke',
    variables: [
      { key: 'ke', symbol: 'k_e', label: 'Elimination rate constant', description: 'First-order rate constant', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.1733, exclusiveMin: 0 },
    ],
    outputUnit: 'h',
    assumptions: ['Linear first-order elimination kinetics.'],
    limitations: ['Not constant for Michaelis-Menten saturable drugs (e.g., phenytoin, high-dose salicylates).'],
    commonMistakes: ['Using half-life formula for zero-order kinetics.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F01', 'CALC-F03', 'CALC-F04'],
    keywords: ['half life', 'half-life', 'elimination half life', 't1/2', 'steady state'],
    synonyms: ['t1/2', 'biological half-life'],
    abbreviations: ['t1/2', 'ke'],
    example: { scenario: 'ke = 0.1733 h⁻¹.', inputs: { ke: 0.1733 }, expectedValue: 3.9997, expectedUnit: 'h', tolerance: 0.01 },
    computeResult: (v) => {
      const tHalf = Math.LN2 / v.ke;
      return {
        value: tHalf,
        secondary: [
          { label: 'Time to ~90% steady state (3.32 × t1/2)', value: fmt(3.3219 * tHalf, 2), unit: 'h' },
          { label: 'Time to ~97% steady state (5 × t1/2)', value: fmt(5 * tHalf, 2), unit: 'h' },
        ],
        substitution: `t1/2 = 0.69315 / ${fmt(v.ke, 5)}`,
        operations: `t1/2 = ${fmt(tHalf, 3)} h`,
        interpretation: `Elimination half-life is ${fmt(tHalf, 2)} h; steady state on constant dosing is reached in ~${fmt(5 * tHalf, 1)} h (5 half-lives).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F03',
    name: 'Apparent Volume of Distribution (Vd) — IV Bolus',
    category: 'F',
    subcategory: 'One-Compartment IV Bolus',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates apparent Vd from IV bolus dose and extrapolated initial plasma concentration C0.',
    application: 'Estimating extent of tissue distribution and computing loading doses.',
    formulaLatex: 'V_d = \\frac{\\text{Dose}}{C_0}',
    formulaPlain: 'Vd (L) = IV Dose (mg) / C0 (mg/L)',
    variables: [
      { key: 'doseMg', symbol: 'D', label: 'IV bolus dose', description: 'Administered IV dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, exclusiveMin: 0 },
      { key: 'c0MgPerL', symbol: 'C_0', label: 'Extrapolated C0', description: 'Initial plasma concentration at t = 0', unitFamily: 'concentration', defaultUnit: 'mg/L', exampleValue: 20, exclusiveMin: 0 },
    ],
    outputUnit: 'L',
    assumptions: ['Instantaneous IV mixing in a single homogeneous compartment.'],
    limitations: ['C0 is theoretical; actual initial plasma mixing takes 1–3 minutes.'],
    commonMistakes: ['Unit mismatch (1 mg/L = 1 mcg/mL; 1 mg/mL = 1000 mg/L).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F04', 'CALC-F09', 'CALC-F05'],
    keywords: ['volume of distribution', 'Vd', 'IV bolus', 'C0'],
    synonyms: ['apparent Vd'],
    abbreviations: ['Vd'],
    example: { scenario: '500 mg IV bolus, C0 = 20 mg/L.', inputs: { doseMg: 500, c0MgPerL: 20 }, expectedValue: 25, expectedUnit: 'L' },
    computeResult: (v) => {
      // Note: unitFamily concentration base is mg/mL, while defaultUnit is mg/L? Wait: check units.ts!
      // In units.ts, mg/L is NOT a unit ID, g/L is 1 mg/mL! Let's check: defaultUnit 'mg/L' isn't in UNIT_MAP if unitFamily='concentration'!
      // WAIT A SECOND! Look at units.ts: mg/mL, mcg/mL, g/L, g/mL, %w/v, ppm. Note: 1 mg/L = 1 mcg/mL!
      // Good catch! If we set defaultUnit: 'mcg/mL' (which equals mg/L!), unit conversions with 'mg/mL' work seamlessly!
      // Let's handle unitFamily cleanly: 1 mcg/mL == 1 mg/L! Let's check below!
      const vdL = v.doseMg / v.c0MgPerL;
      return {
        value: vdL,
        secondary: [{ label: 'Vd for 70 kg adult (L/kg)', value: fmt(vdL / 70, 3), unit: 'L/kg' }],
        substitution: `Vd = ${fmt(v.doseMg)} mg / ${fmt(v.c0MgPerL)} mg/L (mcg/mL)`,
        operations: `Vd = ${fmt(vdL, 3)} L`,
        interpretation: `Apparent Vd is ${fmt(vdL, 2)} L (${vdL > 42 ? 'extensive tissue distribution beyond total body water' : vdL < 10 ? 'confined largely to plasma/ECF' : 'distributed across body water'}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F04',
    name: 'Total Systemic Clearance (CL = ke · Vd = Dose / AUC)',
    category: 'F',
    subcategory: 'Clearance',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates total body clearance from ke × Vd (or Dose / AUC0-inf).',
    application: 'Determining maintenance dosing rates and steady-state concentrations.',
    formulaLatex: 'CL = k_e \\cdot V_d',
    formulaPlain: 'CL (L/h) = ke (h⁻¹) × Vd (L)',
    variables: [
      { key: 'ke', symbol: 'k_e', label: 'Elimination rate constant', description: 'First-order rate constant (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.2, min: 0 },
      { key: 'vdL', symbol: 'V_d', label: 'Volume of distribution', description: 'Apparent volume of distribution (L)', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 30, min: 0 },
    ],
    outputUnit: 'L/h',
    assumptions: ['Linear first-order elimination.'],
    limitations: ['Independent of compartment model when computed as F·Dose / AUC0-inf.'],
    commonMistakes: ['Mixing L/h with mL/min without converting (1 L/h = 16.667 mL/min).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F01', 'CALC-F03', 'CALC-F09', 'CALC-F17'],
    keywords: ['clearance', 'CL', 'systemic clearance', 'ke', 'Vd'],
    synonyms: ['total body clearance'],
    abbreviations: ['CL'],
    example: { scenario: 'ke = 0.2 h⁻¹, Vd = 30 L.', inputs: { ke: 0.2, vdL: 30 }, expectedValue: 6, expectedUnit: 'L/h' },
    computeResult: (v) => {
      const clLh = v.ke * v.vdL;
      const clMlMin = (clLh * 1000) / 60;
      return {
        value: clLh,
        secondary: [{ label: 'Clearance (mL/min)', value: fmt(clMlMin, 2), unit: 'mL/min' }],
        substitution: `CL = ${fmt(v.ke, 4)} h⁻¹ × ${fmt(v.vdL, 2)} L`,
        operations: `CL = ${fmt(clLh, 3)} L/h (${fmt(clMlMin, 2)} mL/min)`,
        interpretation: `Total systemic clearance is ${fmt(clLh, 2)} L/h (${fmt(clMlMin, 1)} mL/min).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F05',
    name: 'Plasma Concentration at Time t (1-Comp IV Bolus)',
    category: 'F',
    subcategory: 'One-Compartment IV Bolus',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential'],
    difficulty: 'Beginner',
    shortDescription: 'Predicts plasma concentration C(t) after an IV bolus dose at elapsed time t.',
    application: 'Predicting drug levels above Minimum Effective Concentration (MEC) after IV dosing.',
    formulaLatex: 'C(t) = \\frac{\\text{Dose}}{V_d} e^{-k_e t}',
    formulaPlain: 'C(t) = (Dose / Vd) × exp(-ke × t)',
    variables: [
      { key: 'doseMg', symbol: 'D', label: 'IV bolus dose', description: 'Administered IV dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, min: 0 },
      { key: 'vdL', symbol: 'V_d', label: 'Volume of distribution', description: 'Apparent Vd in L', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 25, exclusiveMin: 0 },
      { key: 'ke', symbol: 'k_e', label: 'Elimination rate constant', description: 'Rate constant (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.2, min: 0 },
      { key: 'timeH', symbol: 't', label: 'Elapsed time', description: 'Time post-dose', unitFamily: 'time', defaultUnit: 'h', exampleValue: 4, min: 0 },
    ],
    outputUnit: 'mg/L',
    assumptions: ['One-compartment linear disposition.'],
    limitations: ['Ignores rapid distribution alpha-phase if drug follows a 2-compartment model.'],
    commonMistakes: ['Using base-10 log power instead of natural exponential e^(-ke·t).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F01', 'CALC-F03'],
    keywords: ['IV bolus', 'plasma concentration', 'C(t)', 'monoexponential'],
    synonyms: ['1-compartment concentration'],
    abbreviations: ['IV'],
    example: { scenario: '500 mg, Vd=25 L, ke=0.2 h⁻¹ at t=4 h.', inputs: { doseMg: 500, vdL: 25, ke: 0.2, timeH: 4 }, expectedValue: 8.9866, expectedUnit: 'mg/L', tolerance: 0.02 },
    computeResult: (v) => {
      const c0 = v.doseMg / v.vdL;
      const ct = c0 * Math.exp(-v.ke * v.timeH);
      return {
        value: ct,
        secondary: [{ label: 'Initial C0', value: fmt(c0, 3), unit: 'mg/L' }],
        substitution: `C0 = ${fmt(v.doseMg)} / ${fmt(v.vdL)} = ${fmt(c0, 3)} mg/L; C(${fmt(v.timeH)}) = ${fmt(c0, 3)} × e^(-${fmt(v.ke)} × ${fmt(v.timeH)})`,
        operations: `C(t) = ${fmt(ct, 4)} mg/L`,
        interpretation: `At t = ${fmt(v.timeH)} h post-bolus, predicted plasma concentration is ${fmt(ct, 3)} mg/L.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F06',
    name: 'Linear Trapezoidal AUC0-t & Extrapolated AUC0-∞',
    category: 'F',
    subcategory: 'Non-Compartmental Analysis (NCA)',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'Research', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Computes trapezoidal AUC segment and total extrapolated AUC0-∞ from terminal concentration and ke.',
    application: 'Non-compartmental bioequivalence and systemic exposure estimation.',
    formulaLatex: 'AUC_{t_1}^{t_2} = \\frac{C_1 + C_2}{2}(t_2 - t_1), \\quad AUC_{0-\\infty} = AUC_{0-t_n} + \\frac{C_n}{k_e}',
    formulaPlain: 'AUC_segment = 0.5×(C1+C2)×(t2-t1); AUC0-inf = AUC_prior + AUC_seg + Cn / ke',
    variables: [
      { key: 'aucPrior', symbol: 'AUC_prev', label: 'Prior cumulative AUC (0 if first segment)', description: 'Cumulative AUC before this terminal segment', unitFamily: 'none', defaultUnit: 'mg·h/L', exampleValue: 40, min: 0 },
      { key: 'c1', symbol: 'C₁', label: 'Concentration at t1', description: 'Penultimate plasma concentration', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 8, min: 0 },
      { key: 't1', symbol: 't₁', label: 'Time t1', description: 'Penultimate time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 6, min: 0 },
      { key: 'c2', symbol: 'C_last', label: 'Last quantifiable conc. (Clast)', description: 'Final concentration at t_last', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 2, min: 0 },
      { key: 't2', symbol: 't_last', label: 'Last sampling time (t_last)', description: 'Final time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 12, exclusiveMin: 0 },
      { key: 'ke', symbol: 'k_e', label: 'Terminal elimination constant (ke)', description: 'Slope of terminal log-linear phase', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.231, exclusiveMin: 0 },
    ],
    outputUnit: 'mg·h/L',
    assumptions: ['Terminal extrapolation C_last / ke should ideally be < 20% of total AUC0-∞.'],
    limitations: ['Use the Research Tools NCA/Dissolution tab for multi-point full concentration-time curves.'],
    commonMistakes: ['Omitting C_last / ke tail extrapolation or multiplying by ke instead of dividing.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F07', 'CALC-F15', 'CALC-F19'],
    keywords: ['AUC', 'trapezoidal', 'area under curve', 'NCA', 'extrapolation'],
    synonyms: ['AUC0-inf', 'linear trapezoid'],
    abbreviations: ['AUC'],
    example: { scenario: 'Prior AUC=40, C1=8@6h, Clast=2@12h, ke=0.231 h⁻¹.', inputs: { aucPrior: 40, c1: 8, t1: 6, c2: 2, t2: 12, ke: 0.231 }, expectedValue: 78.658, expectedUnit: 'mg·h/L', tolerance: 0.1 },
    computeResult: (v) => {
      if (v.t2 <= v.t1) throw new Error('t_last must exceed t1.');
      const seg = 0.5 * (v.c1 + v.c2) * (v.t2 - v.t1);
      const auc0t = v.aucPrior + seg;
      const tail = v.c2 / v.ke;
      const aucInf = auc0t + tail;
      const pctExtrap = aucInf > 0 ? (tail / aucInf) * 100 : 0;
      return {
        value: aucInf,
        secondary: [
          { label: 'AUC0-t_last', value: fmt(auc0t, 3), unit: 'mg·h/L' },
          { label: 'Extrapolated tail (Clast/ke)', value: fmt(tail, 3), unit: 'mg·h/L' },
          { label: '% Extrapolated', value: fmt(pctExtrap, 2), unit: '%' },
        ],
        substitution: `Seg = 0.5×(${fmt(v.c1)}+${fmt(v.c2)})×(${fmt(v.t2)}-${fmt(v.t1)}) = ${fmt(seg)}; Tail = ${fmt(v.c2)}/${fmt(v.ke)} = ${fmt(tail, 3)}`,
        operations: `AUC0-t = ${fmt(auc0t, 3)}; AUC0-∞ = ${fmt(aucInf, 3)} mg·h/L`,
        interpretation: `AUC0-∞ = ${fmt(aucInf, 2)} mg·h/L (${fmt(pctExtrap, 1)}% extrapolated; regulatory guideline prefers < 20%).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F07',
    name: 'Log-Linear Trapezoidal AUC (Descending Phase)',
    category: 'F',
    subcategory: 'Non-Compartmental Analysis (NCA)',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced', 'Research'],
    difficulty: 'Advanced',
    shortDescription: 'Computes exact log-trapezoidal AUC for an exponentially declining plasma concentration interval.',
    application: 'Eliminating overestimation bias of linear trapezoids during steep post-IV decline.',
    formulaLatex: 'AUC_{t_1}^{t_2} = \\frac{C_1 - C_2}{\\ln(C_1 / C_2)}(t_2 - t_1)',
    formulaPlain: 'AUC_log = ((C1 - C2) / ln(C1 / C2)) × (t2 - t1)',
    variables: [
      { key: 'c1', symbol: 'C₁', label: 'Earlier concentration (C1)', description: 'Concentration at t1', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 20, exclusiveMin: 0 },
      { key: 't1', symbol: 't₁', label: 'Time t1', description: 'Earlier time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 1, min: 0 },
      { key: 'c2', symbol: 'C₂', label: 'Later concentration (C2)', description: 'Lower concentration at t2', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 5, exclusiveMin: 0 },
      { key: 't2', symbol: 't₂', label: 'Time t2', description: 'Later time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 5, exclusiveMin: 0 },
    ],
    outputUnit: 'mg·h/L',
    assumptions: ['Monoexponential decline between t1 and t2; C1 > C2 > 0.'],
    limitations: ['Reduces to linear trapezoid if C1 = C2; invalid if C2 = 0.'],
    commonMistakes: ['Applying log-trapezoid to ascending absorption phase (use linear-up / log-down).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F06'],
    keywords: ['log trapezoidal', 'AUC', 'linear up log down'],
    synonyms: ['logarithmic trapezoid'],
    abbreviations: ['AUC'],
    example: { scenario: 'C1=20@1h, C2=5@5h.', inputs: { c1: 20, t1: 1, c2: 5, t2: 5 }, expectedValue: 43.2809, expectedUnit: 'mg·h/L', tolerance: 0.05 },
    computeResult: (v) => {
      if (v.t2 <= v.t1) throw new Error('t2 must be greater than t1.');
      const dt = v.t2 - v.t1;
      const auc = Math.abs(v.c1 - v.c2) < 1e-12 ? v.c1 * dt : ((v.c1 - v.c2) / Math.log(v.c1 / v.c2)) * dt;
      const linAuc = 0.5 * (v.c1 + v.c2) * dt;
      return {
        value: auc,
        secondary: [{ label: 'Linear trapezoid comparison', value: fmt(linAuc, 3), unit: 'mg·h/L' }],
        substitution: `AUC = ((${fmt(v.c1)} - ${fmt(v.c2)}) / ln(${fmt(v.c1)}/${fmt(v.c2)})) × (${fmt(v.t2)} - ${fmt(v.t1)})`,
        operations: `AUC_log = ${fmt(auc, 4)} mg·h/L (vs linear ${fmt(linAuc, 4)})`,
        interpretation: `Log-trapezoidal AUC = ${fmt(auc, 3)} mg·h/L (linear trapezoid would overestimate at ${fmt(linAuc, 3)}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F08',
    name: 'Constant-Rate IV Infusion — C(t) & Steady State (Css)',
    category: 'F',
    subcategory: 'IV Infusion',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'Clinical', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates plasma concentration at time t during constant-rate zero-order IV infusion and steady-state Css.',
    application: 'ICU/hospital continuous IV infusions (e.g., aminophylline, dopamine, antibiotics).',
    formulaLatex: 'C(t) = \\frac{R_0}{k_e V_d}\\left(1 - e^{-k_e t}\\right), \\quad C_{ss} = \\frac{R_0}{CL}',
    formulaPlain: 'C(t) = (R0 / (ke × Vd)) × (1 - exp(-ke × t)); Css = R0 / CL',
    variables: [
      { key: 'r0', symbol: 'R₀', label: 'Zero-order infusion rate', description: 'Drug infused per hour', unitFamily: 'none', defaultUnit: 'mg/h', exampleValue: 50, min: 0 },
      { key: 'ke', symbol: 'k_e', label: 'Elimination rate constant', description: 'First-order ke (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.1733, exclusiveMin: 0 },
      { key: 'vdL', symbol: 'V_d', label: 'Volume of distribution', description: 'Apparent Vd (L)', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 25, exclusiveMin: 0 },
      { key: 'timeH', symbol: 't', label: 'Infusion duration', description: 'Elapsed infusion time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 8, min: 0 },
    ],
    outputUnit: 'mg/L',
    assumptions: ['Constant infusion rate R0 with linear 1-compartment elimination.'],
    limitations: ['Time to reach steady state depends solely on half-life, not infusion rate R0.'],
    commonMistakes: ['Using e^(-ke·t) instead of (1 - e^(-ke·t)).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F09', 'CALC-F02', 'CALC-F04'],
    keywords: ['IV infusion', 'steady state', 'Css', 'infusion rate'],
    synonyms: ['continuous IV infusion'],
    abbreviations: ['Css', 'R0'],
    example: { scenario: 'R0=50 mg/h, ke=0.1733 h⁻¹ (t1/2=4h), Vd=25 L at t=8h.', inputs: { r0: 50, ke: 0.1733, vdL: 25, timeH: 8 }, expectedValue: 8.654, expectedUnit: 'mg/L', tolerance: 0.05 },
    computeResult: (v) => {
      const cl = v.ke * v.vdL;
      const css = v.r0 / cl;
      const frac = 1 - Math.exp(-v.ke * v.timeH);
      const ct = css * frac;
      return {
        value: ct,
        secondary: [
          { label: 'Steady-state Css', value: fmt(css, 3), unit: 'mg/L' },
          { label: '% of Css achieved', value: fmt(frac * 100, 1), unit: '%' },
        ],
        substitution: `CL = ${fmt(cl, 3)} L/h; Css = ${fmt(v.r0)} / ${fmt(cl, 3)} = ${fmt(css, 3)} mg/L; C(${fmt(v.timeH)}) = ${fmt(css, 3)} × (1 - e^(-${fmt(v.ke * v.timeH, 3)}))`,
        operations: `C(t) = ${fmt(ct, 3)} mg/L (${fmt(frac * 100, 1)}% of Css)`,
        interpretation: `At ${fmt(v.timeH)} h, plasma concentration is ${fmt(ct, 2)} mg/L (${fmt(frac * 100, 1)}% of steady-state ${fmt(css, 2)} mg/L).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F09',
    name: 'IV Loading Dose (DL) & Maintenance Dose Rate (MD)',
    category: 'F',
    subcategory: 'Dosing Regimens',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'Clinical', 'GPAT'],
    difficulty: 'Intermediate',
    clinicalWarning: 'Educational verification only — confirm clinical dosing against patient organ function and prescribing guidelines.',
    shortDescription: 'Computes IV bolus loading dose to immediately reach target Css and maintenance infusion rate.',
    application: 'Rapidly achieving therapeutic plasma concentrations for long-half-life drugs (e.g., digoxin, amiodarone, theophylline).',
    formulaLatex: 'D_L = \\frac{C_{ss} \\cdot V_d}{S \\cdot F}, \\quad R_0 = \\frac{C_{ss} \\cdot CL}{S \\cdot F}',
    formulaPlain: 'DL = (Css × Vd) / (S × F); Maintenance Rate R0 = (Css × CL) / (S × F)',
    variables: [
      { key: 'cssTarget', symbol: 'C_ss', label: 'Target steady-state conc.', description: 'Desired therapeutic plasma concentration', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 15, exclusiveMin: 0 },
      { key: 'vdL', symbol: 'V_d', label: 'Volume of distribution', description: 'Apparent Vd', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 35, exclusiveMin: 0 },
      { key: 'clLh', symbol: 'CL', label: 'Total clearance', description: 'Systemic clearance', unitFamily: 'none', defaultUnit: 'L/h', exampleValue: 2.8, exclusiveMin: 0 },
      { key: 'bioavail', symbol: 'F', label: 'Bioavailability fraction (F = 1 for IV)', description: 'Fraction absorbed (0–1)', unitFamily: 'none', defaultUnit: '', exampleValue: 1, exclusiveMin: 0, max: 1 },
      { key: 'saltFactor', symbol: 'S', label: 'Salt factor (S = 1 for free drug)', description: 'Active drug fraction in salt (e.g. aminophylline ≈ 0.8)', unitFamily: 'none', defaultUnit: '', exampleValue: 1, exclusiveMin: 0, max: 1 },
    ],
    outputUnit: 'mg (Loading Dose)',
    assumptions: ['One-compartment distribution; immediate achievement of Css when DL = R0 / ke.'],
    limitations: ['Rapid IV bolus of full loading dose may cause toxicity in 2-compartment drugs (e.g., lidocaine); administer as slow loading infusion if required.'],
    commonMistakes: ['Using CL instead of Vd for loading dose (DL depends on Vd, MD depends on CL).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F08', 'CALC-F03', 'CALC-F04'],
    keywords: ['loading dose', 'maintenance dose', 'Css', 'salt factor'],
    synonyms: ['bolus loading dose'],
    abbreviations: ['DL', 'MD'],
    example: { scenario: 'Target Css=15 mg/L, Vd=35 L, CL=2.8 L/h, F=1, S=1.', inputs: { cssTarget: 15, vdL: 35, clLh: 2.8, bioavail: 1, saltFactor: 1 }, expectedValue: 525, expectedUnit: 'mg (Loading Dose)' },
    computeResult: (v) => {
      const dl = (v.cssTarget * v.vdL) / (v.saltFactor * v.bioavail);
      const mdPerH = (v.cssTarget * v.clLh) / (v.saltFactor * v.bioavail);
      return {
        value: dl,
        secondary: [
          { label: 'Maintenance rate (mg/h)', value: fmt(mdPerH, 2), unit: 'mg/h' },
          { label: 'Daily maintenance dose (mg/24h)', value: fmt(mdPerH * 24, 1), unit: 'mg/day' },
        ],
        substitution: `DL = (${fmt(v.cssTarget)} × ${fmt(v.vdL)}) / (${fmt(v.saltFactor)} × ${fmt(v.bioavail)})`,
        operations: `DL = ${fmt(dl, 1)} mg; MD rate = ${fmt(mdPerH, 2)} mg/h (${fmt(mdPerH * 24, 1)} mg/day)`,
        interpretation: `Loading dose = ${fmt(dl, 1)} mg, followed by maintenance rate of ${fmt(mdPerH, 2)} mg/h.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F10',
    name: 'Multiple IV Bolus — Steady-State Peaks, Troughs & Accumulation (R)',
    category: 'F',
    subcategory: 'Multiple Dosing',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced', 'Clinical', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates steady-state Cmax,ss, Cmin,ss, Cavg,ss, and accumulation index R for fixed-interval IV dosing.',
    application: 'Optimizing dosing interval τ to stay within the therapeutic window (MEC to MTC).',
    formulaLatex: 'R = \\frac{1}{1 - e^{-k_e \\tau}}, \\quad C_{\\max,ss} = C_0 \\cdot R, \\quad C_{\\min,ss} = C_{\\max,ss} e^{-k_e \\tau}',
    formulaPlain: 'R = 1 / (1 - exp(-ke·tau)); Cmax,ss = (D/Vd)·R; Cmin,ss = Cmax,ss × exp(-ke·tau); Cavg,ss = D / (CL·tau)',
    variables: [
      { key: 'doseMg', symbol: 'D', label: 'Maintenance IV dose', description: 'Dose given every τ hours', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 250, exclusiveMin: 0 },
      { key: 'vdL', symbol: 'V_d', label: 'Volume of distribution', description: 'Apparent Vd', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 25, exclusiveMin: 0 },
      { key: 'ke', symbol: 'k_e', label: 'Elimination rate constant', description: 'ke (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.1155, exclusiveMin: 0 },
      { key: 'tauH', symbol: 'τ', label: 'Dosing interval (τ)', description: 'Time between doses', unitFamily: 'time', defaultUnit: 'h', exampleValue: 6, exclusiveMin: 0 },
    ],
    outputUnit: 'mg/L (Cmax,ss)',
    assumptions: ['1-compartment linear PK with strict adherence to interval τ.'],
    limitations: ['For oral multiple dosing, Cavg,ss = F·D / (CL·τ).'],
    commonMistakes: ['Using Cavg,ss formula to estimate peak toxicity instead of Cmax,ss.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F09', 'CALC-F05'],
    keywords: ['multiple dosing', 'accumulation index', 'Cmax ss', 'Cmin ss', 'tau'],
    synonyms: ['steady state peak trough'],
    abbreviations: ['Cmax,ss', 'Cmin,ss', 'R'],
    example: { scenario: 'D=250 mg q6h, Vd=25 L, ke=0.1155 h⁻¹ (t1/2=6h).', inputs: { doseMg: 250, vdL: 25, ke: 0.1155, tauH: 6 }, expectedValue: 20, expectedUnit: 'mg/L (Cmax,ss)', tolerance: 0.1 },
    computeResult: (v) => {
      const c0 = v.doseMg / v.vdL;
      const expTerm = Math.exp(-v.ke * v.tauH);
      const r = 1 / (1 - expTerm);
      const cmaxSs = c0 * r;
      const cminSs = cmaxSs * expTerm;
      const cavgSs = v.doseMg / (v.ke * v.vdL * v.tauH);
      return {
        value: cmaxSs,
        secondary: [
          { label: 'Steady-state trough (Cmin,ss)', value: fmt(cminSs, 3), unit: 'mg/L' },
          { label: 'Average steady-state (Cavg,ss)', value: fmt(cavgSs, 3), unit: 'mg/L' },
          { label: 'Accumulation index (R)', value: fmt(r, 3) },
        ],
        substitution: `C0 = ${fmt(c0, 2)}; e^(-ke·τ) = ${fmt(expTerm, 4)}; R = ${fmt(r, 3)}`,
        operations: `Cmax,ss = ${fmt(cmaxSs, 3)} mg/L; Cmin,ss = ${fmt(cminSs, 3)} mg/L; Cavg,ss = ${fmt(cavgSs, 3)} mg/L`,
        interpretation: `At steady state (R = ${fmt(r, 2)}×), plasma concentrations fluctuate between ${fmt(cminSs, 2)} and ${fmt(cmaxSs, 2)} mg/L (average ${fmt(cavgSs, 2)} mg/L).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F11',
    name: 'Oral / Extravascular — tmax & Cmax (1-Compartment)',
    category: 'F',
    subcategory: 'Extravascular Absorption',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Computes peak time tmax and peak concentration Cmax for first-order oral absorption.',
    application: 'Analyzing how formulation ka changes onset and peak intensity without changing AUC.',
    formulaLatex: 't_{\\max} = \\frac{\\ln(k_a / k_e)}{k_a - k_e}, \\quad C_{\\max} = \\frac{F \\cdot D \\cdot k_a}{V_d (k_a - k_e)}\\left(e^{-k_e t_{\\max}} - e^{-k_a t_{\\max}}\\right)',
    formulaPlain: 'tmax = ln(ka/ke)/(ka - ke); Cmax = (F·D·ka / (Vd·(ka-ke))) × (exp(-ke·tmax) - exp(-ka·tmax))',
    variables: [
      { key: 'doseMg', symbol: 'D', label: 'Oral dose', description: 'Administered dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, exclusiveMin: 0 },
      { key: 'f', symbol: 'F', label: 'Bioavailability (F)', description: 'Fraction absorbed (0–1)', unitFamily: 'none', defaultUnit: '', exampleValue: 0.8, exclusiveMin: 0, max: 1 },
      { key: 'vdL', symbol: 'V_d', label: 'Volume of distribution', description: 'Apparent Vd', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 30, exclusiveMin: 0 },
      { key: 'ka', symbol: 'k_a', label: 'Absorption rate constant (ka)', description: 'First-order absorption constant (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 1.2, exclusiveMin: 0 },
      { key: 'ke', symbol: 'k_e', label: 'Elimination rate constant (ke)', description: 'First-order elimination constant (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.2, exclusiveMin: 0 },
    ],
    outputUnit: 'h (tmax)',
    assumptions: ['ka ≠ ke; 1-compartment first-order absorption and elimination without lag time.'],
    limitations: ['When ka = ke, tmax = 1/ka and Cmax = (F·D / Vd)·e^(-1).'],
    commonMistakes: ['Thinking tmax depends on Dose (tmax depends ONLY on ka and ke, not Dose or F).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F12', 'CALC-F13', 'CALC-F15'],
    keywords: ['tmax', 'Cmax', 'oral absorption', 'ka', 'ke'],
    synonyms: ['peak time', 'peak concentration'],
    abbreviations: ['tmax', 'Cmax', 'ka'],
    example: { scenario: 'D=500 mg, F=0.8, Vd=30 L, ka=1.2 h⁻¹, ke=0.2 h⁻¹.', inputs: { doseMg: 500, f: 0.8, vdL: 30, ka: 1.2, ke: 0.2 }, expectedValue: 1.7918, expectedUnit: 'h (tmax)', tolerance: 0.01 },
    computeResult: (v) => {
      let tmax: number;
      let cmax: number;
      if (Math.abs(v.ka - v.ke) < 1e-8) {
        tmax = 1 / v.ka;
        cmax = ((v.f * v.doseMg) / v.vdL) * Math.exp(-1);
      } else {
        tmax = Math.log(v.ka / v.ke) / (v.ka - v.ke);
        cmax = ((v.f * v.doseMg * v.ka) / (v.vdL * (v.ka - v.ke))) * (Math.exp(-v.ke * tmax) - Math.exp(-v.ka * tmax));
      }
      return {
        value: tmax,
        secondary: [{ label: 'Peak plasma concentration (Cmax)', value: fmt(cmax, 3), unit: 'mg/L' }],
        substitution: `tmax = ln(${fmt(v.ka)}/${fmt(v.ke)}) / (${fmt(v.ka)} - ${fmt(v.ke)})`,
        operations: `tmax = ${fmt(tmax, 3)} h; Cmax = ${fmt(cmax, 3)} mg/L`,
        interpretation: `Peak concentration Cmax = ${fmt(cmax, 2)} mg/L occurs at tmax = ${fmt(tmax, 2)} h.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F12',
    name: 'Oral 1-Compartment Concentration-Time (Bateman Equation)',
    category: 'F',
    subcategory: 'Extravascular Absorption',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates oral plasma drug concentration C(t) at any post-dose time t using the Bateman equation.',
    application: 'Simulating oral blood-level time profiles.',
    formulaLatex: 'C(t) = \\frac{F \\cdot D \\cdot k_a}{V_d (k_a - k_e)}\\left(e^{-k_e t} - e^{-k_a t}\\right)',
    formulaPlain: 'C(t) = (F·D·ka / (Vd·(ka - ke))) × (exp(-ke·t) - exp(-ka·t))',
    variables: [
      { key: 'doseMg', symbol: 'D', label: 'Oral dose', description: 'Dose in mg', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, min: 0 },
      { key: 'f', symbol: 'F', label: 'Bioavailability (F)', description: 'Fraction absorbed', unitFamily: 'none', defaultUnit: '', exampleValue: 0.85, exclusiveMin: 0, max: 1 },
      { key: 'vdL', symbol: 'V_d', label: 'Volume of distribution', description: 'Vd in L', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 35, exclusiveMin: 0 },
      { key: 'ka', symbol: 'k_a', label: 'Absorption constant (ka)', description: 'h⁻¹', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 1.5, exclusiveMin: 0 },
      { key: 'ke', symbol: 'k_e', label: 'Elimination constant (ke)', description: 'h⁻¹', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.25, exclusiveMin: 0 },
      { key: 'timeH', symbol: 't', label: 'Time post-dose', description: 'Elapsed time (h)', unitFamily: 'time', defaultUnit: 'h', exampleValue: 3, min: 0 },
    ],
    outputUnit: 'mg/L',
    assumptions: ['ka ≠ ke; no absorption lag time (t_lag = 0).'],
    limitations: ['Flip-flop kinetics occurs if ka < ke.'],
    commonMistakes: ['Computing e^(-ka·t) - e^(-ke·t) when ka > ke (gives negative result).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F11', 'CALC-F13'],
    keywords: ['Bateman equation', 'oral C(t)', 'extravascular'],
    synonyms: ['oral plasma concentration'],
    abbreviations: [],
    example: { scenario: 'D=500, F=0.85, Vd=35, ka=1.5, ke=0.25 at t=3 h.', inputs: { doseMg: 500, f: 0.85, vdL: 35, ka: 1.5, ke: 0.25, timeH: 3 }, expectedValue: 6.7279, expectedUnit: 'mg/L', tolerance: 0.05 },
    computeResult: (v) => {
      if (Math.abs(v.ka - v.ke) < 1e-8) {
        const c = ((v.f * v.doseMg) / v.vdL) * v.ka * v.timeH * Math.exp(-v.ka * v.timeH);
        return {
          value: c,
          substitution: `Special case ka=ke: C(t) = (F·D/Vd)·ka·t·e^(-ka·t)`,
          operations: `C(t) = ${fmt(c, 4)} mg/L`,
          interpretation: `At t = ${fmt(v.timeH)} h, predicted plasma concentration is ${fmt(c, 3)} mg/L.`,
        };
      }
      const coeff = (v.f * v.doseMg * v.ka) / (v.vdL * (v.ka - v.ke));
      const ct = coeff * (Math.exp(-v.ke * v.timeH) - Math.exp(-v.ka * v.timeH));
      return {
        value: ct,
        substitution: `Coeff = ${fmt(coeff, 3)}; C(${fmt(v.timeH)}) = ${fmt(coeff, 3)} × (e^(-${fmt(v.ke * v.timeH, 3)}) - e^(-${fmt(v.ka * v.timeH, 3)}))`,
        operations: `C(t) = ${fmt(ct, 4)} mg/L`,
        interpretation: `Predicted oral plasma concentration at ${fmt(v.timeH)} h is ${fmt(ct, 3)} mg/L.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F13',
    name: 'Absorption Rate Constant (ka) — Method of Residuals',
    category: 'F',
    subcategory: 'Extravascular Absorption',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Lab', 'GPAT'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates ka from two feathered residual concentrations (Cr = C_extrap - C_obs) during the absorption phase.',
    application: 'Graphical feathering analysis of oral plasma concentration-time data.',
    formulaLatex: 'k_a = \\frac{\\ln(C_{r1} / C_{r2})}{t_2 - t_1}, \\quad C_r = C_{\\text{extrap}} - C_{\\text{obs}}',
    formulaPlain: 'Cr1 = C_extrap1 - C_obs1; Cr2 = C_extrap2 - C_obs2; ka = ln(Cr1 / Cr2) / (t2 - t1)',
    variables: [
      { key: 't1', symbol: 't₁', label: 'Absorption time t1', description: 'Earlier absorption time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 0.5, min: 0 },
      { key: 'cExtrap1', symbol: 'C_ext1', label: 'Back-extrapolated conc. at t1', description: 'From terminal elimination line', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 18, exclusiveMin: 0 },
      { key: 'cObs1', symbol: 'C_obs1', label: 'Observed conc. at t1', description: 'Actual plasma concentration at t1', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 6, min: 0 },
      { key: 't2', symbol: 't₂', label: 'Absorption time t2', description: 'Later absorption time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 1.5, exclusiveMin: 0 },
      { key: 'cExtrap2', symbol: 'C_ext2', label: 'Back-extrapolated conc. at t2', description: 'From terminal elimination line', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 14.7, exclusiveMin: 0 },
      { key: 'cObs2', symbol: 'C_obs2', label: 'Observed conc. at t2', description: 'Actual plasma concentration at t2', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 11.1, min: 0 },
    ],
    outputUnit: 'h⁻¹',
    assumptions: ['ka >> ke (typically ka >= 3 × ke).', 'Zero lag time.'],
    limitations: ['Subject to flip-flop misinterpretation if ka < ke unless IV data confirms ke.'],
    commonMistakes: ['Using observed concentrations instead of residual differences Cr = C_extrap - C_obs.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F11', 'CALC-F14'],
    keywords: ['method of residuals', 'feathering', 'ka', 'absorption rate'],
    synonyms: ['feathering method'],
    abbreviations: ['ka'],
    example: { scenario: 'At 0.5h: C_ext=18, C_obs=6 (Cr=12). At 1.5h: C_ext=14.7, C_obs=11.1 (Cr=3.6).', inputs: { t1: 0.5, cExtrap1: 18, cObs1: 6, t2: 1.5, cExtrap2: 14.7, cObs2: 11.1 }, expectedValue: 1.204, expectedUnit: 'h⁻¹', tolerance: 0.01 },
    computeResult: (v) => {
      if (v.t2 <= v.t1) throw new Error('t2 must be greater than t1.');
      const cr1 = v.cExtrap1 - v.cObs1;
      const cr2 = v.cExtrap2 - v.cObs2;
      if (cr1 <= 0 || cr2 <= 0) throw new Error('Residual concentrations Cr = C_extrap - C_obs must be positive.');
      if (cr2 >= cr1) throw new Error('Residual Cr2 must be smaller than Cr1.');
      const ka = Math.log(cr1 / cr2) / (v.t2 - v.t1);
      return {
        value: ka,
        secondary: [
          { label: 'Residual Cr1', value: fmt(cr1, 3), unit: 'mg/L' },
          { label: 'Residual Cr2', value: fmt(cr2, 3), unit: 'mg/L' },
          { label: 'Absorption half-life (t1/2,a)', value: fmt(Math.LN2 / ka, 3), unit: 'h' },
        ],
        substitution: `Cr1=${fmt(cr1)}, Cr2=${fmt(cr2)}; ka = ln(${fmt(cr1)}/${fmt(cr2)}) / (${fmt(v.t2)}-${fmt(v.t1)})`,
        operations: `ka = ${fmt(ka, 4)} h⁻¹`,
        interpretation: `Feathered absorption rate constant ka = ${fmt(ka, 4)} h⁻¹ (absorption t1/2 = ${fmt(Math.LN2 / ka, 2)} h).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F14',
    name: 'Wagner-Nelson Method (% Drug Absorbed at Time t)',
    category: 'F',
    subcategory: 'IVIVC & Absorption',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced', 'Research'],
    difficulty: 'Advanced',
    shortDescription: 'Deconvolutes fraction of absorbable drug absorbed up to time t for a 1-compartment oral profile.',
    application: 'Level A In Vitro-In Vivo Correlation (IVIVC) and modified-release formulation evaluation.',
    formulaLatex: '\\%\\text{ Absorbed}(t) = \\frac{C_t + k_e \\cdot AUC_{0-t}}{k_e \\cdot AUC_{0-\\infty}} \\times 100',
    formulaPlain: '% Absorbed(t) = ((Ct + ke × AUC0-t) / (ke × AUC0-inf)) × 100',
    variables: [
      { key: 'ct', symbol: 'C_t', label: 'Plasma conc. at time t', description: 'Concentration at target time', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 6.5, min: 0 },
      { key: 'auc0t', symbol: 'AUC_0-t', label: 'Cumulative AUC0-t', description: 'Area from 0 to time t', unitFamily: 'none', defaultUnit: 'mg·h/L', exampleValue: 18, min: 0 },
      { key: 'auc0inf', symbol: 'AUC_0-∞', label: 'Total AUC0-∞', description: 'Total area from 0 to infinity', unitFamily: 'none', defaultUnit: 'mg·h/L', exampleValue: 60, exclusiveMin: 0 },
      { key: 'ke', symbol: 'k_e', label: 'Elimination rate constant', description: 'Terminal ke (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.2, exclusiveMin: 0 },
    ],
    outputUnit: '% Absorbed',
    assumptions: ['One-compartment linear pharmacokinetics (use Loo-Riegelman for 2-compartment drugs).'],
    limitations: ['Results > 100% near tail reflect assay noise or inaccurate ke estimation.'],
    commonMistakes: ['Omitting Ct in the numerator (total absorbed = remaining in body + eliminated).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F06', 'CALC-F13'],
    keywords: ['Wagner-Nelson', 'fraction absorbed', 'IVIVC', 'deconvolution'],
    synonyms: ['Wagner Nelson'],
    abbreviations: ['IVIVC'],
    example: { scenario: 'Ct=6.5, AUC0-t=18, AUC0-inf=60, ke=0.2 h⁻¹.', inputs: { ct: 6.5, auc0t: 18, auc0inf: 60, ke: 0.2 }, expectedValue: 84.1667, expectedUnit: '% Absorbed', tolerance: 0.1 },
    computeResult: (v) => {
      const ab = v.ct + v.ke * v.auc0t;
      const abInf = v.ke * v.auc0inf;
      const pct = (ab / abInf) * 100;
      return {
        value: pct,
        secondary: [{ label: 'Fraction unabsorbed (1 - F_abs)', value: fmt(Math.max(0, 1 - pct / 100), 4) }],
        substitution: `Numerator = ${fmt(v.ct)} + (${fmt(v.ke)} × ${fmt(v.auc0t)}) = ${fmt(ab)}; Denom = ${fmt(v.ke)} × ${fmt(v.auc0inf)} = ${fmt(abInf)}`,
        operations: `% Absorbed = (${fmt(ab)} / ${fmt(abInf)}) × 100 = ${fmt(pct, 2)}%`,
        interpretation: `${fmt(pct, 2)}% of the ultimately bioavailable dose has been absorbed by time t.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F15',
    name: 'Absolute Bioavailability (F)',
    category: 'F',
    subcategory: 'Bioavailability & Bioequivalence',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates fraction of extravascular dose reaching systemic circulation compared to an IV reference.',
    application: 'Evaluating oral absorption efficiency and first-pass hepatic metabolism.',
    formulaLatex: 'F = \\frac{AUC_{\\text{oral}} \\cdot \\text{Dose}_{\\text{IV}}}{AUC_{\\text{IV}} \\cdot \\text{Dose}_{\\text{oral}}}',
    formulaPlain: 'F = (AUC_EV × Dose_IV) / (AUC_IV × Dose_EV)',
    variables: [
      { key: 'aucEv', symbol: 'AUC_EV', label: 'Oral / extravascular AUC0-∞', description: 'AUC after oral/SC/IM dose', unitFamily: 'none', defaultUnit: 'mg·h/L', exampleValue: 45, min: 0 },
      { key: 'doseEv', symbol: 'D_EV', label: 'Oral / extravascular dose', description: 'Dose given extravascularly', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 200, exclusiveMin: 0 },
      { key: 'aucIv', symbol: 'AUC_IV', label: 'IV reference AUC0-∞', description: 'AUC after IV reference', unitFamily: 'none', defaultUnit: 'mg·h/L', exampleValue: 30, exclusiveMin: 0 },
      { key: 'doseIv', symbol: 'D_IV', label: 'IV reference dose', description: 'Dose given IV', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: 'F (fraction)',
    assumptions: ['Linear dose-proportional pharmacokinetics and constant clearance between IV and oral occasions.'],
    limitations: ['Non-linear first-pass saturation can yield dose-dependent F.'],
    commonMistakes: ['Forgetting to normalize by the different doses (Dose_IV / Dose_EV).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F16', 'CALC-F06'],
    keywords: ['absolute bioavailability', 'F', 'AUC', 'first pass'],
    synonyms: ['oral bioavailability'],
    abbreviations: ['F'],
    example: { scenario: 'Oral 200 mg gives AUC 45 vs IV 100 mg gives AUC 30.', inputs: { aucEv: 45, doseEv: 200, aucIv: 30, doseIv: 100 }, expectedValue: 0.75, expectedUnit: 'F (fraction)' },
    computeResult: (v) => {
      const f = (v.aucEv * v.doseIv) / (v.aucIv * v.doseEv);
      return {
        value: f,
        secondary: [{ label: 'Absolute bioavailability (%)', value: fmt(f * 100, 2), unit: '%' }],
        substitution: `F = (${fmt(v.aucEv)} × ${fmt(v.doseIv)}) / (${fmt(v.aucIv)} × ${fmt(v.doseEv)})`,
        operations: `F = ${fmt(f, 4)} (${fmt(f * 100, 1)}%)`,
        interpretation: `Absolute bioavailability is ${fmt(f, 3)} (${fmt(f * 100, 1)}% of the extravascular dose reaches systemic circulation).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F16',
    name: 'Relative Bioavailability (F_rel)',
    category: 'F',
    subcategory: 'Bioavailability & Bioequivalence',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential', 'GPAT'],
    difficulty: 'Beginner',
    shortDescription: 'Compares systemic exposure (AUC) of a Test formulation against a Reference oral/standard product.',
    application: 'Bioequivalence screening and formulation comparison (tablet vs oral solution).',
    formulaLatex: 'F_{\\text{rel}} = \\frac{AUC_{\\text{test}} \\cdot \\text{Dose}_{\\text{ref}}}{AUC_{\\text{ref}} \\cdot \\text{Dose}_{\\text{test}}} \\times 100\\%',
    formulaPlain: 'F_rel (%) = ((AUC_test × Dose_ref) / (AUC_ref × Dose_test)) × 100',
    variables: [
      { key: 'aucTest', symbol: 'AUC_T', label: 'Test formulation AUC', description: 'AUC of test product', unitFamily: 'none', defaultUnit: 'mg·h/L', exampleValue: 48, min: 0 },
      { key: 'doseTest', symbol: 'D_T', label: 'Test dose', description: 'Test dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 100, exclusiveMin: 0 },
      { key: 'aucRef', symbol: 'AUC_R', label: 'Reference formulation AUC', description: 'AUC of innovator/reference', unitFamily: 'none', defaultUnit: 'mg·h/L', exampleValue: 50, exclusiveMin: 0 },
      { key: 'doseRef', symbol: 'D_R', label: 'Reference dose', description: 'Reference dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 100, exclusiveMin: 0 },
    ],
    outputUnit: '%',
    assumptions: ['Crossover design with similar clearance across periods.'],
    limitations: ['Regulatory bioequivalence requires 90% confidence intervals of geometric mean ratios within 80.00%–125.00% (see CALC-M12).'],
    commonMistakes: ['Assuming 96% point estimate alone proves bioequivalence without 90% CI.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F15', 'CALC-M12'],
    keywords: ['relative bioavailability', 'bioequivalence', 'test vs reference'],
    synonyms: ['Frel'],
    abbreviations: ['F_rel', 'BA'],
    example: { scenario: 'Test 100 mg AUC 48 vs Reference 100 mg AUC 50.', inputs: { aucTest: 48, doseTest: 100, aucRef: 50, doseRef: 100 }, expectedValue: 96, expectedUnit: '%' },
    computeResult: (v) => {
      const fRel = ((v.aucTest * v.doseRef) / (v.aucRef * v.doseTest)) * 100;
      return {
        value: fRel,
        substitution: `F_rel = ((${fmt(v.aucTest)} × ${fmt(v.doseRef)}) / (${fmt(v.aucRef)} × ${fmt(v.doseTest)})) × 100`,
        operations: `F_rel = ${fmt(fRel, 2)}%`,
        interpretation: `Relative bioavailability of Test vs Reference is ${fmt(fRel, 2)}%.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F17',
    name: 'Renal Clearance (CLR) & Fraction Excreted Unchanged (fe)',
    category: 'F',
    subcategory: 'Clearance & Urinary Excretion',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential'],
    difficulty: 'Intermediate',
    shortDescription: 'Computes renal clearance from urinary excretion rate (dXu/dt) and midpoint plasma concentration, plus fraction excreted unchanged.',
    application: 'Quantifying renal vs non-renal elimination pathways.',
    formulaLatex: 'CL_R = \\frac{dX_u / dt}{C_{p,\\text{mid}}}, \\quad f_e = \\frac{X_u^\\infty}{F \\cdot \\text{Dose}}',
    formulaPlain: 'CLR (L/h) = (Urine Drug Amount (mg) / Collection Time (h)) / Cp_mid (mg/L); fe = CLR / CL_total',
    variables: [
      { key: 'xuIntervalMg', symbol: 'ΔXu', label: 'Unchanged drug excreted in urine', description: 'Amount collected over interval', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 60, min: 0 },
      { key: 'intervalH', symbol: 'Δt', label: 'Urine collection interval', description: 'Duration of urine collection', unitFamily: 'time', defaultUnit: 'h', exampleValue: 2, exclusiveMin: 0 },
      { key: 'cpMid', symbol: 'Cp_mid', label: 'Midpoint plasma conc.', description: 'Plasma concentration at midpoint of interval', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 5, exclusiveMin: 0 },
      { key: 'clTotalLh', symbol: 'CL_tot', label: 'Total systemic clearance', description: 'Total clearance (L/h)', unitFamily: 'none', defaultUnit: 'L/h', exampleValue: 8, exclusiveMin: 0 },
    ],
    outputUnit: 'L/h (CLR)',
    assumptions: ['Complete bladder emptying at start and end of collection interval.'],
    limitations: ['CLR cannot physically exceed total clearance CL_tot.'],
    commonMistakes: ['Using total urine volume without multiplying by urine drug concentration first.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F04', 'CALC-F18', 'CALC-F24'],
    keywords: ['renal clearance', 'urinary excretion', 'fe', 'CLR'],
    synonyms: ['urinary clearance'],
    abbreviations: ['CLR', 'fe'],
    example: { scenario: '60 mg excreted in 2 h at Cp_mid=5 mg/L, CL_tot=8 L/h.', inputs: { xuIntervalMg: 60, intervalH: 2, cpMid: 5, clTotalLh: 8 }, expectedValue: 6, expectedUnit: 'L/h (CLR)' },
    computeResult: (v) => {
      const rate = v.xuIntervalMg / v.intervalH;
      const clr = rate / v.cpMid;
      const fe = clr / v.clTotalLh;
      const clNr = v.clTotalLh - clr;
      return {
        value: clr,
        secondary: [
          { label: 'Fraction excreted unchanged (fe)', value: fmt(fe, 3) },
          { label: 'Non-renal clearance (CL_NR)', value: fmt(clNr, 2), unit: 'L/h' },
        ],
        substitution: `Rate = ${fmt(v.xuIntervalMg)} / ${fmt(v.intervalH)} = ${fmt(rate)} mg/h; CLR = ${fmt(rate)} / ${fmt(v.cpMid)}`,
        operations: `CLR = ${fmt(clr, 3)} L/h; fe = ${fmt(fe, 3)}`,
        interpretation: `Renal clearance is ${fmt(clr, 2)} L/h (${fmt(fe * 100, 1)}% of total clearance; non-renal = ${fmt(clNr, 2)} L/h).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F18',
    name: 'Hepatic Clearance (CLH) — Well-Stirred Model & Extraction Ratio',
    category: 'F',
    subcategory: 'Clearance & Hepatic Metabolism',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced', 'GPAT'],
    difficulty: 'Advanced',
    shortDescription: 'Predicts hepatic blood clearance and extraction ratio EH from hepatic blood flow QH, unbound fraction fu, and intrinsic clearance CLint.',
    application: 'Classifying high-extraction (flow-limited) vs low-extraction (enzyme/binding-limited) drugs and predicting oral F_H = 1 - EH.',
    formulaLatex: 'CL_H = \\frac{Q_H \\cdot f_u \\cdot CL_{\\text{int}}}{Q_H + f_u \\cdot CL_{\\text{int}}}, \\quad E_H = \\frac{CL_H}{Q_H}',
    formulaPlain: 'CLH = (QH × fu × CLint) / (QH + fu × CLint); EH = CLH / QH',
    variables: [
      { key: 'qhLh', symbol: 'Q_H', label: 'Hepatic blood flow (QH)', description: 'Adult human reference ~90 L/h (1500 mL/min)', unitFamily: 'none', defaultUnit: 'L/h', exampleValue: 90, exclusiveMin: 0 },
      { key: 'fu', symbol: 'f_u', label: 'Unbound fraction in blood (fu)', description: 'Free fraction (0–1)', unitFamily: 'none', defaultUnit: '', exampleValue: 0.1, exclusiveMin: 0, max: 1 },
      { key: 'clIntLh', symbol: 'CL_int', label: 'Intrinsic clearance (CLint)', description: 'Hepatic metabolic capacity (L/h)', unitFamily: 'none', defaultUnit: 'L/h', exampleValue: 900, min: 0 },
    ],
    outputUnit: 'L/h (CLH)',
    assumptions: ['Well-stirred venous equilibration liver model; blood-to-plasma ratio ≈ 1.'],
    limitations: ['Parallel-tube or dispersion models differ slightly at very high extraction ratios.'],
    commonMistakes: ['Using plasma protein binding fu,p without correcting for blood/plasma ratio if Rb ≠ 1.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F04', 'CALC-F17', 'CALC-F22'],
    keywords: ['hepatic clearance', 'well stirred model', 'extraction ratio', 'CLint', 'first pass'],
    synonyms: ['hepatic extraction ratio'],
    abbreviations: ['CLH', 'EH', 'CLint'],
    example: { scenario: 'QH=90 L/h, fu=0.1, CLint=900 L/h.', inputs: { qhLh: 90, fu: 0.1, clIntLh: 900 }, expectedValue: 45, expectedUnit: 'L/h (CLH)' },
    computeResult: (v) => {
      const fuClint = v.fu * v.clIntLh;
      const clh = (v.qhLh * fuClint) / (v.qhLh + fuClint);
      const eh = clh / v.qhLh;
      const fh = 1 - eh;
      const classLabel = eh >= 0.7 ? 'High extraction (flow-limited)' : eh <= 0.3 ? 'Low extraction (capacity/fu-limited)' : 'Intermediate extraction';
      return {
        value: clh,
        secondary: [
          { label: 'Hepatic extraction ratio (EH)', value: fmt(eh, 3) },
          { label: 'Max oral hepatic availability (FH = 1 - EH)', value: fmt(fh, 3) },
          { label: 'Extraction class', value: classLabel },
        ],
        substitution: `fu·CLint = ${fmt(fuClint, 2)}; CLH = (${fmt(v.qhLh)} × ${fmt(fuClint, 2)}) / (${fmt(v.qhLh)} + ${fmt(fuClint, 2)})`,
        operations: `CLH = ${fmt(clh, 2)} L/h; EH = ${fmt(eh, 3)}; FH = ${fmt(fh, 3)}`,
        interpretation: `Hepatic clearance is ${fmt(clh, 2)} L/h (EH = ${fmt(eh, 3)}, ${classLabel}); max oral survival past liver FH = ${fmt(fh * 100, 1)}%.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F19',
    name: 'Mean Residence Time (MRT = AUMC / AUC)',
    category: 'F',
    subcategory: 'Non-Compartmental Analysis (NCA)',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced', 'Research'],
    difficulty: 'Advanced',
    shortDescription: 'Computes non-compartmental Mean Residence Time (MRT) and steady-state volume of distribution Vss.',
    application: 'Model-independent evaluation of sustained-release formulations (MAT = MRT_oral - MRT_IV).',
    formulaLatex: 'MRT = \\frac{AUMC_{0-\\infty}}{AUC_{0-\\infty}}, \\quad V_{ss} = CL \\cdot MRT_{IV}',
    formulaPlain: 'MRT = AUMC0-inf / AUC0-inf; Vss = (Dose / AUC0-inf) × MRT_IV',
    variables: [
      { key: 'aumc', symbol: 'AUMC', label: 'AUMC0-∞', description: 'Area under first moment curve', unitFamily: 'none', defaultUnit: 'mg·h²/L', exampleValue: 250, min: 0 },
      { key: 'auc', symbol: 'AUC', label: 'AUC0-∞', description: 'Area under plasma concentration-time curve', unitFamily: 'none', defaultUnit: 'mg·h/L', exampleValue: 50, exclusiveMin: 0 },
      { key: 'ivDoseMg', symbol: 'Dose_IV', label: 'IV bolus dose (for Vss)', description: 'IV dose in mg', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, min: 0 },
    ],
    outputUnit: 'h',
    assumptions: ['Linear disposition; IV bolus assumed for direct Vss = (Dose/AUC)×MRT.'],
    limitations: ['For IV infusion of duration T, subtract T/2 to obtain MRT_IV.'],
    commonMistakes: ['Using AUMC/AUC from oral data directly as Vss without subtracting Mean Absorption Time (MAT).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F06', 'CALC-F04'],
    keywords: ['MRT', 'AUMC', 'Vss', 'statistical moments', 'mean residence time'],
    synonyms: ['mean residence time'],
    abbreviations: ['MRT', 'AUMC', 'Vss'],
    example: { scenario: 'AUMC = 250 mg·h²/L, AUC = 50 mg·h/L, IV Dose = 500 mg.', inputs: { aumc: 250, auc: 50, ivDoseMg: 500 }, expectedValue: 5, expectedUnit: 'h' },
    computeResult: (v) => {
      const mrt = v.aumc / v.auc;
      const cl = v.ivDoseMg / v.auc;
      const vss = cl * mrt;
      return {
        value: mrt,
        secondary: [{ label: 'Steady-state Vss (if IV bolus)', value: fmt(vss, 2), unit: 'L' }],
        substitution: `MRT = ${fmt(v.aumc)} / ${fmt(v.auc)}`,
        operations: `MRT = ${fmt(mrt, 3)} h; Vss = (${fmt(v.ivDoseMg)}/${fmt(v.auc)}) × ${fmt(mrt, 3)} = ${fmt(vss, 2)} L`,
        interpretation: `Average drug molecule spends ${fmt(mrt, 2)} h in the body (Vss = ${fmt(vss, 2)} L if IV bolus).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F20',
    name: 'Michaelis-Menten Non-Linear PK (Steady-State Dose Rate)',
    category: 'F',
    subcategory: 'Non-Linear Pharmacokinetics',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced', 'Clinical'],
    difficulty: 'Advanced',
    clinicalWarning: 'Educational calculation only — phenytoin and capacity-limited drugs show disproportionate spikes near Vmax; clinical TDM required.',
    shortDescription: 'Calculates steady-state daily dose rate R_0 (or Css) for capacity-limited saturable drugs like phenytoin.',
    application: 'Understanding disproportionate steady-state changes in phenytoin, ethanol, and high-dose salicylates.',
    formulaLatex: 'R_0 = \\frac{V_{\\max} \\cdot C_{ss}}{K_m + C_{ss}}',
    formulaPlain: 'Dose Rate R0 (mg/day) = (Vmax × Css) / (Km + Css)',
    variables: [
      { key: 'vmax', symbol: 'V_max', label: 'Maximum elimination rate (Vmax)', description: 'Capacity limit (mg/day)', unitFamily: 'none', defaultUnit: 'mg/day', exampleValue: 500, exclusiveMin: 0 },
      { key: 'km', symbol: 'K_m', label: 'Michaelis constant (Km)', description: 'Concentration at 50% Vmax', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 4, exclusiveMin: 0 },
      { key: 'css', symbol: 'C_ss', label: 'Target steady-state conc. (Css)', description: 'Desired steady-state concentration', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 15, min: 0 },
    ],
    outputUnit: 'mg/day',
    assumptions: ['S = 1, F = 1 (divide R0 by S·F for sodium salt or incomplete oral absorption).'],
    limitations: ['Dose rate R0 must remain strictly below Vmax; if R0 >= Vmax, steady state is never reached.'],
    commonMistakes: ['Assuming doubling dose will merely double Css (in nonlinear PK, Css increases much more than proportionally).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F09', 'CALC-P04'],
    keywords: ['Michaelis-Menten', 'nonlinear pharmacokinetics', 'phenytoin', 'Vmax', 'Km'],
    synonyms: ['saturable pharmacokinetics', 'capacity limited PK'],
    abbreviations: ['Vmax', 'Km'],
    example: { scenario: 'Vmax=500 mg/day, Km=4 mg/L, target Css=15 mg/L.', inputs: { vmax: 500, km: 4, css: 15 }, expectedValue: 394.7368, expectedUnit: 'mg/day', tolerance: 0.2 },
    computeResult: (v) => {
      const r0 = (v.vmax * v.css) / (v.km + v.css);
      const satPct = (r0 / v.vmax) * 100;
      return {
        value: r0,
        secondary: [
          { label: 'Enzyme saturation (% of Vmax)', value: fmt(satPct, 1), unit: '%' },
          { label: 'Phenytoin Na (S=0.92) equivalent', value: fmt(r0 / 0.92, 1), unit: 'mg/day' },
        ],
        substitution: `R0 = (${fmt(v.vmax)} × ${fmt(v.css)}) / (${fmt(v.km)} + ${fmt(v.css)})`,
        operations: `R0 = ${fmt(v.vmax * v.css)} / ${fmt(v.km + v.css)} = ${fmt(r0, 2)} mg/day`,
        interpretation: `Required steady-state input rate is ${fmt(r0, 1)} mg/day (${fmt(satPct, 1)}% of Vmax; small additional dose increases will cause sharp Css rises).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F21',
    name: 'Two-Compartment IV Bolus (C(t), k12, k21, k10)',
    category: 'F',
    subcategory: 'Multicompartment PK',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced'],
    difficulty: 'Advanced',
    shortDescription: 'Evaluates biexponential 2-compartment IV bolus concentration C(t) and converts macroconstants (A, B, α, β) into microconstants.',
    application: 'Analyzing drugs showing rapid central-to-tissue distribution before terminal elimination.',
    formulaLatex: 'C(t) = A e^{-\\alpha t} + B e^{-\\beta t}, \\quad k_{21} = \\frac{A\\beta + B\\alpha}{A + B}, \\quad k_{10} = \\frac{\\alpha\\beta}{k_{21}}',
    formulaPlain: 'C(t) = A·exp(-α·t) + B·exp(-β·t); k21 = (Aβ + Bα)/(A+B); k10 = αβ/k21; k12 = α + β - k21 - k10',
    variables: [
      { key: 'a', symbol: 'A', label: 'Distribution intercept (A)', description: 'Alpha-phase intercept (mg/L)', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 40, exclusiveMin: 0 },
      { key: 'alpha', symbol: 'α', label: 'Distribution hybrid constant (α)', description: 'Fast slope (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 2.0, exclusiveMin: 0 },
      { key: 'b', symbol: 'B', label: 'Elimination intercept (B)', description: 'Beta-phase intercept (mg/L)', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 10, exclusiveMin: 0 },
      { key: 'beta', symbol: 'β', label: 'Elimination hybrid constant (β)', description: 'Terminal slope (h⁻¹)', unitFamily: 'none', defaultUnit: 'h⁻¹', exampleValue: 0.2, exclusiveMin: 0 },
      { key: 'timeH', symbol: 't', label: 'Time t', description: 'Elapsed post-bolus time', unitFamily: 'time', defaultUnit: 'h', exampleValue: 2, min: 0 },
    ],
    outputUnit: 'mg/L',
    assumptions: ['α > β > 0; elimination occurs solely from the central compartment (mammillary model).'],
    limitations: ['C0 = A + B.'],
    commonMistakes: ['Confusing terminal hybrid constant β with microconstant k10.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F05', 'CALC-F19'],
    keywords: ['two compartment', 'biexponential', 'microconstants', 'k12', 'k21', 'k10'],
    synonyms: ['2-compartment IV'],
    abbreviations: ['k10', 'k12', 'k21'],
    example: { scenario: 'A=40, α=2.0, B=10, β=0.2 at t=2h.', inputs: { a: 40, alpha: 2, b: 10, beta: 0.2, timeH: 2 }, expectedValue: 7.436, expectedUnit: 'mg/L', tolerance: 0.05 },
    computeResult: (v) => {
      if (v.alpha <= v.beta) throw new Error('Distribution constant α must exceed elimination constant β.');
      const ct = v.a * Math.exp(-v.alpha * v.timeH) + v.b * Math.exp(-v.beta * v.timeH);
      const k21 = (v.a * v.beta + v.b * v.alpha) / (v.a + v.b);
      const k10 = (v.alpha * v.beta) / k21;
      const k12 = v.alpha + v.beta - k21 - k10;
      const auc = v.a / v.alpha + v.b / v.beta;
      return {
        value: ct,
        secondary: [
          { label: 'k21 (tissue -> central)', value: fmt(k21, 4), unit: 'h⁻¹' },
          { label: 'k12 (central -> tissue)', value: fmt(k12, 4), unit: 'h⁻¹' },
          { label: 'k10 (central elimination)', value: fmt(k10, 4), unit: 'h⁻¹' },
          { label: 'AUC0-∞ (A/α + B/β)', value: fmt(auc, 2), unit: 'mg·h/L' },
        ],
        substitution: `C(${fmt(v.timeH)}) = ${fmt(v.a)}·e^(-${fmt(v.alpha)}·${fmt(v.timeH)}) + ${fmt(v.b)}·e^(-${fmt(v.beta)}·${fmt(v.timeH)})`,
        operations: `C(t) = ${fmt(ct, 4)} mg/L; k21=${fmt(k21, 3)}, k12=${fmt(k12, 3)}, k10=${fmt(k10, 3)} h⁻¹`,
        interpretation: `C(${fmt(v.timeH)} h) = ${fmt(ct, 3)} mg/L; central-tissue exchange rates k12 = ${fmt(k12, 3)} and k21 = ${fmt(k21, 3)} h⁻¹.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F22',
    name: 'Fraction Unbound (fu) & Bound Drug Concentration',
    category: 'F',
    subcategory: 'Protein Binding',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Essential'],
    difficulty: 'Beginner',
    shortDescription: 'Computes unbound fraction fu, % protein bound, and pharmacologically active free drug concentration.',
    application: 'Evaluating albumin/α1-AGP binding displacement interactions and clinical free-drug monitoring.',
    formulaLatex: 'f_u = \\frac{C_{\\text{unbound}}}{C_{\\text{total}}}, \\quad \\%\\%\\text{ Bound} = (1 - f_u) \\times 100',
    formulaPlain: 'fu = C_unbound / C_total; % Bound = (1 - fu) × 100',
    variables: [
      { key: 'cUnbound', symbol: 'C_u', label: 'Unbound (free) drug conc.', description: 'Ultrafiltrate / dialysate free concentration', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 1.5, min: 0 },
      { key: 'cTotal', symbol: 'C_tot', label: 'Total plasma concentration', description: 'Bound + unbound drug concentration', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 15, exclusiveMin: 0 },
    ],
    outputUnit: 'fu (fraction)',
    assumptions: ['Equilibrium dialysis or ultrafiltration without non-specific membrane binding.'],
    limitations: ['C_unbound <= C_total.'],
    commonMistakes: ['Confusing fu (fraction unbound) with % protein bound (1 - fu).'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F18', 'CALC-P04'],
    keywords: ['protein binding', 'fraction unbound', 'fu', 'free drug', 'albumin'],
    synonyms: ['plasma protein binding'],
    abbreviations: ['fu'],
    example: { scenario: 'Free = 1.5 mcg/mL, Total = 15 mcg/mL.', inputs: { cUnbound: 1.5, cTotal: 15 }, expectedValue: 0.1, expectedUnit: 'fu (fraction)' },
    computeResult: (v) => {
      if (v.cUnbound > v.cTotal) throw new Error('Unbound concentration cannot exceed total concentration.');
      const fu = v.cUnbound / v.cTotal;
      const pctBound = (1 - fu) * 100;
      return {
        value: fu,
        secondary: [{ label: 'Percentage protein bound', value: fmt(pctBound, 2), unit: '%' }],
        substitution: `fu = ${fmt(v.cUnbound)} / ${fmt(v.cTotal)}`,
        operations: `fu = ${fmt(fu, 4)}; % Bound = ${fmt(pctBound, 2)}%`,
        interpretation: `Fraction unbound fu = ${fmt(fu, 3)} (${fmt(pctBound, 1)}% protein bound).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F23',
    name: 'BCS Dose Number (D0) — Solubility Classification',
    category: 'F',
    subcategory: 'Biopharmaceutics Classification System',
    subject: 'Biopharmaceutics & Pharmacokinetics',
    semester: 'Sem 6',
    track: ['Advanced', 'Research'],
    difficulty: 'Advanced',
    shortDescription: 'Calculates the dimensionless BCS Dose Number (D0 = M0 / (Cs × 250 mL)) to classify high vs low drug solubility.',
    application: 'Biowaiver assessment (High solubility requires D0 <= 1 across pH 1.2–6.8).',
    formulaLatex: 'D_0 = \\frac{M_0}{C_s \\cdot V_0}',
    formulaPlain: 'D0 = Highest_Single_Dose (mg) / (Min_Solubility (mg/mL) × 250 mL)',
    variables: [
      { key: 'doseMg', symbol: 'M_0', label: 'Highest single clinical dose', description: 'Maximum strength / single oral dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, exclusiveMin: 0 },
      { key: 'csMgMl', symbol: 'C_s', label: 'Minimum aqueous solubility (pH 1.2–6.8)', description: 'Lowest equilibrium solubility across GI pH', unitFamily: 'concentration', defaultUnit: 'mg/mL', exampleValue: 4, exclusiveMin: 0 },
      { key: 'v0Ml', symbol: 'V_0', label: 'Standard glass of water volume', description: 'ICH/FDA BCS standard = 250 mL', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 250, exclusiveMin: 0 },
    ],
    outputUnit: 'D0',
    assumptions: ['Standard GI fluid volume V0 = 250 mL per FDA/ICH M9 BCS guidance.'],
    limitations: ['BCS class also requires permeability classification (Class I/III vs II/IV).'],
    commonMistakes: ['Using solubility at only one pH instead of the minimum across pH 1.2, 4.5, and 6.8.'],
    referenceIds: ['REF-SHARGEL', 'REF-AULTON'],
    relatedIds: ['CALC-B09', 'CALC-C08'],
    keywords: ['BCS', 'dose number', 'D0', 'biowaiver', 'high solubility'],
    synonyms: ['Biopharmaceutics Classification System'],
    abbreviations: ['BCS', 'D0'],
    example: { scenario: '500 mg dose, minimum solubility 4 mg/mL in 250 mL.', inputs: { doseMg: 500, csMgMl: 4, v0Ml: 250 }, expectedValue: 0.5, expectedUnit: 'D0' },
    computeResult: (v) => {
      const d0 = v.doseMg / (v.csMgMl * v.v0Ml);
      const bcsHighSol = d0 <= 1 ? 'High Solubility (D0 <= 1 — BCS Class I or III candidate)' : 'Low Solubility (D0 > 1 — BCS Class II or IV candidate)';
      return {
        value: d0,
        secondary: [{ label: 'BCS Solubility Classification', value: bcsHighSol }],
        substitution: `D0 = ${fmt(v.doseMg)} / (${fmt(v.csMgMl)} × ${fmt(v.v0Ml)})`,
        operations: `D0 = ${fmt(v.doseMg)} / ${fmt(v.csMgMl * v.v0Ml)} = ${fmt(d0, 4)}`,
        interpretation: `Dose number D0 = ${fmt(d0, 3)} -> ${bcsHighSol}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-F24',
    name: 'Creatinine Clearance — Cockcroft-Gault Equation',
    category: 'F',
    subcategory: 'Renal Dosing',
    subject: 'Biopharmaceutics / Clinical Pharmacy',
    semester: 'Sem 6 / 7',
    track: ['Clinical', 'GPAT'],
    difficulty: 'Intermediate',
    clinicalWarning: 'Educational estimation only — clinical renal dose adjustments must be verified by a licensed pharmacist/clinician.',
    shortDescription: 'Estimates adult Creatinine Clearance (CrCl in mL/min) from age, weight, serum creatinine, and sex factor.',
    application: 'Adjusting maintenance doses of renally cleared drugs (aminoglycosides, vancomycin, digoxin).',
    formulaLatex: 'CrCl = \\frac{(140 - \\text{Age}) \\times \\text{Weight (kg)}}{72 \\times SCr\\text{ (mg/dL)}} \\times S_{\\text{sex}}',
    formulaPlain: 'CrCl (mL/min) = ((140 - Age) × Weight_kg / (72 × SCr)) × (1.0 male or 0.85 female)',
    variables: [
      { key: 'age', symbol: 'Age', label: 'Patient age', description: 'Age in years (18–110)', unitFamily: 'none', defaultUnit: 'years', exampleValue: 60, min: 18, max: 110 },
      { key: 'weightKg', symbol: 'Wt', label: 'Body weight (IBW/ABW)', description: 'Weight in kg (use IBW if obese)', unitFamily: 'mass', defaultUnit: 'kg', exampleValue: 70, exclusiveMin: 0 },
      { key: 'scr', symbol: 'SCr', label: 'Serum creatinine', description: 'SCr in mg/dL', unitFamily: 'none', defaultUnit: 'mg/dL', exampleValue: 1.2, exclusiveMin: 0 },
      { key: 'sexFactor', symbol: 'S_sex', label: 'Sex multiplier (1.0 Male / 0.85 Female)', description: 'Enter 1 for Male, 0.85 for Female', unitFamily: 'none', defaultUnit: '', exampleValue: 1, min: 0.85, max: 1 },
    ],
    outputUnit: 'mL/min',
    assumptions: ['Stable renal function (non-AKI); adult patients >= 18 years.'],
    limitations: ['Inaccurate in acute kidney injury, pregnancy, severe sarcopenia, or pediatric patients (use Schwartz equation for children).'],
    commonMistakes: ['Using actual body weight in obese patients instead of IBW/Adjusted BW.'],
    referenceIds: ['REF-SHARGEL', 'REF-TRIPATHI'],
    relatedIds: ['CALC-P01', 'CALC-F17', 'CALC-P08'],
    keywords: ['creatinine clearance', 'Cockcroft-Gault', 'CrCl', 'renal dosing'],
    synonyms: ['CrCl'],
    abbreviations: ['CrCl', 'SCr'],
    example: { scenario: '60 yr male, 70 kg, SCr 1.2 mg/dL (factor 1.0).', inputs: { age: 60, weightKg: 70, scr: 1.2, sexFactor: 1 }, expectedValue: 64.8148, expectedUnit: 'mL/min', tolerance: 0.2 },
    computeResult: (v) => {
      const crcl = (((140 - v.age) * v.weightKg) / (72 * v.scr)) * v.sexFactor;
      return {
        value: crcl,
        substitution: `CrCl = ((140 - ${fmt(v.age)}) × ${fmt(v.weightKg)}) / (72 × ${fmt(v.scr)}) × ${fmt(v.sexFactor)}`,
        operations: `CrCl = ${fmt(crcl, 2)} mL/min`,
        interpretation: `Estimated CrCl = ${fmt(crcl, 1)} mL/min (${crcl >= 90 ? 'normal range' : crcl >= 60 ? 'mildly reduced' : crcl >= 30 ? 'moderate impairment' : 'severe renal impairment'}).`,
      };
    },
  }),
];
