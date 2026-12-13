import { fmt } from '../../engine/stepBuilder';
import type { CalculationDef } from '../../types/pharma';
import { defineCalculation } from './helpers';

const CLINICAL_DISCLAIMER =
  'Educational verification tool only — confirm all patient-specific doses, laboratory interpretations, and infusions with a licensed pharmacist/physician and current official prescribing guidelines.';

export const CLINICAL_PRACTICE_CALCULATIONS: CalculationDef[] = [
  // Category O: Pharmacy Practice (8)
  defineCalculation({
    id: 'CALC-O01',
    name: "Young's Rule (Pediatric Dose)",
    category: 'O',
    subcategory: 'Pediatric Dosing',
    subject: 'Pharmacy Practice',
    semester: 'Sem 7',
    track: ['Practice', 'GPAT'],
    difficulty: 'Beginner',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: "Estimates child's dose (ages 1–12 years) from adult dose using Young's age-based formula.",
    application: 'Historical/exam B.Pharm & GPAT pediatric dosing calculation (clinical practice prefers mg/kg or BSA).',
    formulaLatex: '\\text{Child Dose} = \\frac{\\text{Age (years)}}{\\text{Age (years)} + 12} \\times \\text{Adult Dose}',
    formulaPlain: "Child Dose = (Age_years / (Age_years + 12)) × Adult Dose",
    variables: [
      { key: 'ageYears', symbol: 'Age', label: 'Child age', description: 'Age in years (1 to 12)', unitFamily: 'none', defaultUnit: 'years', exampleValue: 4, exclusiveMin: 0, max: 18 },
      { key: 'adultDoseMg', symbol: 'D_adult', label: 'Standard adult dose', description: 'Usual adult single dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, min: 0 },
    ],
    outputUnit: 'mg',
    assumptions: ['Intended for children aged ~1–12 years; educational formula only.'],
    limitations: ['Ignores wide weight variation among children of identical age; mg/kg or BSA dosing is clinically preferred.'],
    commonMistakes: ["Confusing Young's (Age/(Age+12)) with Dilling's (Age/20) or Fried's (months/150)."],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-O02', 'CALC-O03', 'CALC-O04'],
    keywords: ['Youngs rule', 'pediatric dose', 'child dose', 'GPAT'],
    synonyms: ["Young's formula"],
    abbreviations: [],
    example: { scenario: '4-year-old child, adult dose 500 mg.', inputs: { ageYears: 4, adultDoseMg: 500 }, expectedValue: 125, expectedUnit: 'mg' },
    computeResult: (v) => {
      const dose = (v.ageYears / (v.ageYears + 12)) * v.adultDoseMg;
      return {
        value: dose,
        substitution: `Dose = (${fmt(v.ageYears)} / (${fmt(v.ageYears)} + 12)) × ${fmt(v.adultDoseMg)}`,
        operations: `Dose = (${fmt(v.ageYears)} / ${fmt(v.ageYears + 12)}) × ${fmt(v.adultDoseMg)} = ${fmt(dose, 2)} mg`,
        interpretation: `Young's rule estimate = ${fmt(dose, 2)} mg (${fmt((v.ageYears / (v.ageYears + 12)) * 100, 1)}% of adult dose).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-O02',
    name: "Clark's Rule (Weight-Based Pediatric Dose)",
    category: 'O',
    subcategory: 'Pediatric Dosing',
    subject: 'Pharmacy Practice',
    semester: 'Sem 7',
    track: ['Practice', 'GPAT'],
    difficulty: 'Beginner',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: "Estimates pediatric dose from child's body weight (kg or converted from 150 lb ≈ 68.04 kg adult reference).",
    application: 'Weight-proportioned pediatric dosing calculations in pharmacy practice and GPAT.',
    formulaLatex: '\\text{Child Dose} = \\frac{W_{\\text{child}}\\text{ (lb)}}{150} \\times \\text{Adult Dose}',
    formulaPlain: "Child Dose = (Weight_lb / 150) × Adult Dose (where 1 kg = 2.20462 lb)",
    variables: [
      { key: 'childKg', symbol: 'W', label: 'Child weight', description: 'Body weight (converted automatically from kg to lb)', unitFamily: 'mass', defaultUnit: 'kg', exampleValue: 20, exclusiveMin: 0 },
      { key: 'adultDoseMg', symbol: 'D_adult', label: 'Standard adult dose', description: 'Usual adult dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 300, min: 0 },
    ],
    outputUnit: 'mg',
    assumptions: ['Standard adult reference weight = 150 lb (68.039 kg).'],
    limitations: ['Underestimates clearance/volume in infants/toddlers for some drugs; check official pediatric mg/kg guidelines.'],
    commonMistakes: ['Dividing weight in kg by 150 instead of converting kg to pounds (or dividing kg by 68–70).'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-O01', 'CALC-O03', 'CALC-O04'],
    keywords: ['Clarks rule', 'pediatric dose', '150 lb'],
    synonyms: ["Clark's formula"],
    abbreviations: [],
    example: { scenario: '20 kg child (44.09 lb), adult dose 300 mg.', inputs: { childKg: 20, adultDoseMg: 300 }, expectedValue: 88.185, expectedUnit: 'mg', tolerance: 0.2 },
    computeResult: (v) => {
      const lb = v.childKg * 2.20462262;
      const dose = (lb / 150) * v.adultDoseMg;
      return {
        value: dose,
        secondary: [{ label: 'Child weight in pounds', value: fmt(lb, 2), unit: 'lb' }],
        substitution: `W_lb = ${fmt(v.childKg)} × 2.2046 = ${fmt(lb, 2)} lb; Dose = (${fmt(lb, 2)} / 150) × ${fmt(v.adultDoseMg)}`,
        operations: `Dose = ${fmt(dose, 2)} mg`,
        interpretation: `Clark's rule estimate = ${fmt(dose, 2)} mg.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-O03',
    name: "Fried's Rule (Infant Dose < 2 Years)",
    category: 'O',
    subcategory: 'Pediatric Dosing',
    subject: 'Pharmacy Practice',
    semester: 'Sem 7',
    track: ['Practice', 'GPAT'],
    difficulty: 'Beginner',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: "Estimates infant dose (under 2 years) from age in months using Fried's rule (Months / 150 × Adult Dose).",
    application: 'Pharmacy practice & GPAT infant dosing problems.',
    formulaLatex: '\\text{Infant Dose} = \\frac{\\text{Age (months)}}{150} \\times \\text{Adult Dose}',
    formulaPlain: 'Infant Dose = (Age_months / 150) × Adult Dose',
    variables: [
      { key: 'ageMonths', symbol: 'Age_m', label: 'Infant age (months)', description: 'Age in months (typically < 24)', unitFamily: 'none', defaultUnit: 'months', exampleValue: 15, exclusiveMin: 0, max: 36 },
      { key: 'adultDoseMg', symbol: 'D_adult', label: 'Standard adult dose', description: 'Adult dose', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, min: 0 },
    ],
    outputUnit: 'mg',
    assumptions: ['Assumes 150 months (~12.5 years) equivalent adult milestone.'],
    limitations: ['Neonates have immature renal/hepatic clearance (CYP/UGT); never use Fried rule alone for neonatal dosing.'],
    commonMistakes: ['Entering age in years instead of months.'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-O01', 'CALC-O02', 'CALC-O04'],
    keywords: ['Frieds rule', 'infant dose', 'months/150'],
    synonyms: ["Fried's formula"],
    abbreviations: [],
    example: { scenario: '15-month infant, adult dose 500 mg.', inputs: { ageMonths: 15, adultDoseMg: 500 }, expectedValue: 50, expectedUnit: 'mg' },
    computeResult: (v) => {
      const dose = (v.ageMonths / 150) * v.adultDoseMg;
      return {
        value: dose,
        substitution: `Dose = (${fmt(v.ageMonths)} / 150) × ${fmt(v.adultDoseMg)}`,
        operations: `Dose = ${fmt(dose, 2)} mg`,
        interpretation: `Fried's rule estimate = ${fmt(dose, 2)} mg (${fmt((v.ageMonths / 150) * 100, 1)}% of adult dose).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-O04',
    name: 'Body Surface Area (Mosteller BSA) & BSA Dosing',
    category: 'O',
    subcategory: 'BSA & Oncology Dosing',
    subject: 'Pharmacy Practice',
    semester: 'Sem 7',
    track: ['Essential', 'Practice', 'GPAT'],
    difficulty: 'Intermediate',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Calculates patient BSA (m²) via Mosteller formula and derives BSA-scaled pediatric or chemotherapy dose.',
    application: 'Oncology chemotherapy dosing (mg/m²) and pediatric BSA dose scaling (Adult ref BSA = 1.73 m²).',
    formulaLatex: 'BSA\\text{ (m}^2\\text{)} = \\sqrt{\\frac{\\text{Height (cm)} \\times \\text{Weight (kg)}}{3600}}',
    formulaPlain: 'BSA = sqrt((Height_cm × Weight_kg) / 3600); BSA Child Dose = (BSA / 1.73) × Adult Dose',
    variables: [
      { key: 'heightCm', symbol: 'Ht', label: 'Patient height', description: 'Height in cm', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 120, exclusiveMin: 0 },
      { key: 'weightKg', symbol: 'Wt', label: 'Patient weight', description: 'Weight in kg', unitFamily: 'mass', defaultUnit: 'kg', exampleValue: 25, exclusiveMin: 0 },
      { key: 'adultDoseMg', symbol: 'D_adult', label: 'Reference adult dose (optional)', description: 'Adult dose for (BSA/1.73) scaling', unitFamily: 'mass', defaultUnit: 'mg', exampleValue: 500, min: 0 },
    ],
    outputUnit: 'm² (BSA)',
    assumptions: ['Mosteller (1987) equation; standard adult reference BSA = 1.73 m².'],
    limitations: ['Some chemotherapy protocols cap BSA at 2.0 m² or use actual vs adjusted weight per protocol.'],
    commonMistakes: ['Entering height in metres instead of cm inside /3600.'],
    referenceIds: ['REF-ANSEL', 'REF-REMINGTON'],
    relatedIds: ['CALC-O01', 'CALC-O02', 'CALC-P02'],
    keywords: ['BSA', 'body surface area', 'Mosteller', 'pediatric dose', 'oncology'],
    synonyms: ['surface area dosing'],
    abbreviations: ['BSA'],
    example: { scenario: 'Height 120 cm, Weight 25 kg, Adult dose 500 mg.', inputs: { heightCm: 120, weightKg: 25, adultDoseMg: 500 }, expectedValue: 0.9129, expectedUnit: 'm² (BSA)', tolerance: 0.01 },
    computeResult: (v) => {
      const bsa = Math.sqrt((v.heightCm * v.weightKg) / 3600);
      const childDose = (bsa / 1.73) * v.adultDoseMg;
      return {
        value: bsa,
        secondary: [{ label: 'Estimated BSA-scaled dose (BSA/1.73 × Adult)', value: fmt(childDose, 1), unit: 'mg' }],
        substitution: `BSA = √((${fmt(v.heightCm)} × ${fmt(v.weightKg)}) / 3600)`,
        operations: `BSA = √${fmt((v.heightCm * v.weightKg) / 3600, 4)} = ${fmt(bsa, 4)} m²; Scaled Dose = ${fmt(childDose, 1)} mg`,
        interpretation: `Mosteller BSA = ${fmt(bsa, 3)} m² (proportional BSA-scaled dose = ${fmt(childDose, 1)} mg).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-O05',
    name: 'IV Drip Rate (Drops/min & mL/h)',
    category: 'O',
    subcategory: 'IV Administration',
    subject: 'Pharmacy Practice',
    semester: 'Sem 7',
    track: ['Practice', 'Clinical'],
    difficulty: 'Beginner',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Calculates gravity IV drip rate (gtt/min) and infusion pump rate (mL/h) from volume, duration, and drop factor.',
    application: 'Ward compounding and gravity IV infusion rate checks (macrodrip 10/15/20 gtt/mL; microdrip 60 gtt/mL).',
    formulaLatex: '\\text{Drip Rate (gtt/min)} = \\frac{V\\text{ (mL)} \\times \\text{Drop Factor (gtt/mL)}}{t\\text{ (min)}}',
    formulaPlain: 'Drops/min = (Volume mL × Drop Factor gtt/mL) / Time (min); Pump Rate = Volume mL / Time (h)',
    variables: [
      { key: 'volMl', symbol: 'V', label: 'Total infusion volume', description: 'IV bag/bottle volume', unitFamily: 'volume', defaultUnit: 'mL', exampleValue: 500, min: 0 },
      { key: 'timeH', symbol: 't', label: 'Infusion duration', description: 'Duration in hours', unitFamily: 'time', defaultUnit: 'h', exampleValue: 4, exclusiveMin: 0 },
      { key: 'dropFactor', symbol: 'DF', label: 'Tubing drop factor', description: 'Drops per mL (15 or 20 macrodrip, 60 microdrip)', unitFamily: 'none', defaultUnit: 'gtt/mL', exampleValue: 20, exclusiveMin: 0 },
    ],
    outputUnit: 'gtt/min (drops/min)',
    assumptions: ['Constant head pressure for gravity infusion sets.'],
    limitations: ['Round drops/min to nearest whole drop when regulating manual roller clamp.'],
    commonMistakes: ['Leaving time in hours instead of converting to minutes (× 60) for gtt/min.'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-F08', 'CALC-P07'],
    keywords: ['IV drip rate', 'drops per minute', 'gtt/min', 'infusion pump', 'drop factor'],
    synonyms: ['flow rate IV'],
    abbreviations: ['gtt/min', 'IV'],
    example: { scenario: '500 mL over 4 h using 20 gtt/mL set.', inputs: { volMl: 500, timeH: 4, dropFactor: 20 }, expectedValue: 41.6667, expectedUnit: 'gtt/min (drops/min)', tolerance: 0.1 },
    computeResult: (v) => {
      const mlPerHr = v.volMl / v.timeH;
      const gttMin = (v.volMl * v.dropFactor) / (v.timeH * 60);
      return {
        value: gttMin,
        secondary: [
          { label: 'Rounded manual drip rate', value: Math.round(gttMin), unit: 'drops/min' },
          { label: 'Volumetric pump rate', value: fmt(mlPerHr, 1), unit: 'mL/h' },
        ],
        substitution: `gtt/min = (${fmt(v.volMl)} × ${fmt(v.dropFactor)}) / (${fmt(v.timeH)} × 60)`,
        operations: `${fmt(v.volMl * v.dropFactor)} / ${fmt(v.timeH * 60)} = ${fmt(gttMin, 2)} gtt/min (${fmt(mlPerHr, 1)} mL/h)`,
        interpretation: `Set pump to ${fmt(mlPerHr, 1)} mL/h, or gravity clamp to ~${Math.round(gttMin)} drops/min (${fmt(gttMin, 1)} exact).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-O06',
    name: "Day's Supply & Dispensing Quantity",
    category: 'O',
    subcategory: 'Community Dispensing',
    subject: 'Pharmacy Practice',
    semester: 'Sem 7',
    track: ['Practice'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates total units to dispense for a prescribed regimen and days supply remaining in a dispensed pack.',
    application: 'Community/hospital pharmacy prescription verification and insulin/inhaler/tablet days-supply billing.',
    formulaLatex: 'Q_{\\text{dispense}} = \\text{Units/Dose} \\times \\text{Doses/Day} \\times \\text{Days}',
    formulaPlain: 'Total Units = Units/Dose × Doses/Day × Duration_Days',
    variables: [
      { key: 'unitsPerDose', symbol: 'u', label: 'Units per dose (tabs/mL)', description: 'Quantity taken each administration', unitFamily: 'none', defaultUnit: 'units', exampleValue: 2, exclusiveMin: 0 },
      { key: 'dosesPerDay', symbol: 'f', label: 'Doses per day (BID=2, TID=3, QID=4)', description: 'Daily frequency', unitFamily: 'none', defaultUnit: '/day', exampleValue: 3, exclusiveMin: 0 },
      { key: 'days', symbol: 'D', label: 'Treatment duration (days)', description: 'Prescribed days', unitFamily: 'time', defaultUnit: 'd', exampleValue: 10, exclusiveMin: 0 },
    ],
    outputUnit: 'total units',
    assumptions: ['Fixed scheduled frequency without PRN variability.'],
    limitations: ['For PRN prescriptions, calculate based on maximum prescribed daily frequency.'],
    commonMistakes: ['Confusing Q6H (4 doses/day) with Q4H (6 doses/day).'],
    referenceIds: ['REF-ANSEL'],
    relatedIds: ['CALC-O07'],
    keywords: ['days supply', 'dispensing quantity', 'prescription', 'SIG'],
    synonyms: ['prescription quantity'],
    abbreviations: ['BID', 'TID', 'QID'],
    example: { scenario: '2 tablets TID for 10 days.', inputs: { unitsPerDose: 2, dosesPerDay: 3, days: 10 }, expectedValue: 60, expectedUnit: 'total units' },
    computeResult: (v) => {
      const daily = v.unitsPerDose * v.dosesPerDay;
      const total = daily * v.days;
      return {
        value: total,
        secondary: [{ label: 'Daily consumption', value: fmt(daily, 2), unit: 'units/day' }],
        substitution: `Total = ${fmt(v.unitsPerDose)} × ${fmt(v.dosesPerDay)} × ${fmt(v.days)}`,
        operations: `Daily = ${fmt(daily)}; Total = ${fmt(total)} units`,
        interpretation: `Dispense ${fmt(total, 1)} units (${fmt(daily, 1)} units/day for ${fmt(v.days, 0)} days).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-O07',
    name: 'Inventory — Economic Order Quantity (EOQ) & Reorder Level',
    category: 'O',
    subcategory: 'Pharmacy Inventory Management',
    subject: 'Pharmacy Practice',
    semester: 'Sem 7',
    track: ['Practice'],
    difficulty: 'Intermediate',
    shortDescription: 'Calculates optimal purchase order size EOQ minimizing total ordering + holding cost, plus Reorder Point.',
    application: 'Hospital and retail pharmacy drug store inventory optimization.',
    formulaLatex: 'EOQ = \\sqrt{\\frac{2 \\cdot D \\cdot S}{H}}, \\quad ROL = (d_{\\text{daily}} \\times L_{\\text{lead}}) + SS',
    formulaPlain: 'EOQ = sqrt((2 × Annual_Demand × Order_Cost) / Annual_Holding_Cost_per_unit)',
    variables: [
      { key: 'annualDemand', symbol: 'D', label: 'Annual demand (units/year)', description: 'Yearly consumption', unitFamily: 'none', defaultUnit: 'units/yr', exampleValue: 2400, exclusiveMin: 0 },
      { key: 'orderCost', symbol: 'S', label: 'Ordering cost per PO', description: 'Administrative/shipping cost per order', unitFamily: 'none', defaultUnit: 'cost/order', exampleValue: 150, exclusiveMin: 0 },
      { key: 'holdingCost', symbol: 'H', label: 'Annual holding cost per unit', description: 'Storage + capital cost per unit/year', unitFamily: 'none', defaultUnit: 'cost/unit/yr', exampleValue: 8, exclusiveMin: 0 },
      { key: 'leadDays', symbol: 'L', label: 'Supplier lead time (days)', description: 'Delivery lead time', unitFamily: 'time', defaultUnit: 'd', exampleValue: 7, min: 0 },
      { key: 'safetyStock', symbol: 'SS', label: 'Safety stock buffer', description: 'Reserve stock units', unitFamily: 'none', defaultUnit: 'units', exampleValue: 50, min: 0 },
    ],
    outputUnit: 'units/order (EOQ)',
    assumptions: ['Constant annual demand and lead time; no quantity-break price discontinuities.'],
    limitations: ['Adjust for shelf-life / expiry constraints on short-dated biologics or vaccines.'],
    commonMistakes: ['Mixing monthly demand with annual holding cost H.'],
    referenceIds: ['REF-REMINGTON'],
    relatedIds: ['CALC-O08', 'CALC-O06'],
    keywords: ['EOQ', 'economic order quantity', 'reorder level', 'inventory'],
    synonyms: ['Wilson EOQ'],
    abbreviations: ['EOQ', 'ROL'],
    example: { scenario: 'D=2400, S=150, H=8, Lead=7 days, SS=50.', inputs: { annualDemand: 2400, orderCost: 150, holdingCost: 8, leadDays: 7, safetyStock: 50 }, expectedValue: 300, expectedUnit: 'units/order (EOQ)' },
    computeResult: (v) => {
      const eoq = Math.sqrt((2 * v.annualDemand * v.orderCost) / v.holdingCost);
      const dailyUse = v.annualDemand / 365;
      const rol = dailyUse * v.leadDays + v.safetyStock;
      const ordersPerYr = v.annualDemand / eoq;
      return {
        value: eoq,
        secondary: [
          { label: 'Reorder Level (ROL)', value: Math.ceil(rol), unit: 'units' },
          { label: 'Optimal orders per year', value: fmt(ordersPerYr, 1), unit: 'orders/yr' },
        ],
        substitution: `EOQ = √((2 × ${v.annualDemand} × ${v.orderCost}) / ${v.holdingCost})`,
        operations: `EOQ = √${fmt((2 * v.annualDemand * v.orderCost) / v.holdingCost, 1)} = ${fmt(eoq, 1)}; ROL = ${fmt(rol, 1)}`,
        interpretation: `Order ${Math.round(eoq)} units whenever inventory drops to ${Math.ceil(rol)} units (~${fmt(ordersPerYr, 1)} orders/year).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-O08',
    name: 'ABC / VED Inventory Expenditure Share',
    category: 'O',
    subcategory: 'Pharmacy Inventory Management',
    subject: 'Pharmacy Practice',
    semester: 'Sem 7',
    track: ['Practice'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates an item’s Annual Usage Value (Qty × Unit Cost) and % share of total pharmacy budget for ABC classification.',
    application: 'Prioritizing hospital drug formulary procurement (Class A ≈ top 70% budget, B ≈ 20%, C ≈ 10%).',
    formulaLatex: '\\%\\text{ Budget Share} = \\frac{Q_{\\text{annual}} \\times C_{\\text{unit}}}{\\text{Total Annual Budget}} \\times 100',
    formulaPlain: 'Annual Value = Annual Qty × Unit Cost; % Share = (Annual Value / Total Spend) × 100',
    variables: [
      { key: 'annualQty', symbol: 'Q', label: 'Annual units consumed', description: 'Yearly item quantity', unitFamily: 'none', defaultUnit: 'units', exampleValue: 1200, min: 0 },
      { key: 'unitCost', symbol: 'C', label: 'Unit cost', description: 'Purchase cost per unit', unitFamily: 'none', defaultUnit: 'currency', exampleValue: 45, min: 0 },
      { key: 'totalBudget', symbol: 'B_tot', label: 'Total pharmacy annual spend', description: 'Sum of all inventory annual values', unitFamily: 'none', defaultUnit: 'currency', exampleValue: 200000, exclusiveMin: 0 },
    ],
    outputUnit: '% of annual spend',
    assumptions: ['ABC focuses on cost value; combine with VED (Vital, Essential, Desirable) criticality matrix.'],
    limitations: ['Low-cost Vital (CV) items still require strict stock-out prevention despite Class C cost.'],
    commonMistakes: ['Ranking solely by unit price instead of (Annual Quantity × Unit Price).'],
    referenceIds: ['REF-REMINGTON'],
    relatedIds: ['CALC-O07'],
    keywords: ['ABC analysis', 'VED matrix', 'hospital pharmacy', 'inventory'],
    synonyms: ['Pareto inventory'],
    abbreviations: ['ABC', 'VED'],
    example: { scenario: '1200 units @ 45 = 54,000 out of 200,000 total budget.', inputs: { annualQty: 1200, unitCost: 45, totalBudget: 200000 }, expectedValue: 27, expectedUnit: '% of annual spend' },
    computeResult: (v) => {
      const val = v.annualQty * v.unitCost;
      const share = (val / v.totalBudget) * 100;
      return {
        value: share,
        secondary: [{ label: 'Annual item value', value: fmt(val, 2) }],
        substitution: `Value = ${v.annualQty} × ${fmt(v.unitCost)} = ${fmt(val, 2)}; % Share = (${fmt(val, 2)} / ${fmt(v.totalBudget)}) × 100`,
        operations: `% Share = ${fmt(share, 2)}%`,
        interpretation: `Annual item spend is ${fmt(val, 2)} (${fmt(share, 2)}% of total budget; rank cumulatively descending to assign Class A/B/C).`,
      };
    },
  }),

  // Category P: Clinical Pharmacy (8)
  defineCalculation({
    id: 'CALC-P01',
    name: 'Ideal Body Weight (IBW — Devine) & Adjusted Body Weight',
    category: 'P',
    subcategory: 'Clinical Anthropometrics',
    subject: 'Clinical Pharmacy',
    semester: 'Sem 7',
    track: ['Clinical', 'Practice'],
    difficulty: 'Beginner',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Calculates adult Ideal Body Weight (Devine) and Adjusted Body Weight (AdjBW) for obese patient drug dosing.',
    application: 'Selecting dosing weight for hydrophilic drugs (aminoglycosides, acyclovir, vancomycin) and Cockcroft-Gault CrCl.',
    formulaLatex: 'IBW_{\\text{male}} = 50 + 2.3(H_{\\text{in}} - 60), \\quad AdjBW = IBW + 0.4(ABW - IBW)',
    formulaPlain: 'IBW (kg) = Base (50 M / 45.5 F) + 2.3 × (Height_inches - 60); AdjBW = IBW + 0.4 × (Actual_BW - IBW)',
    variables: [
      { key: 'heightCm', symbol: 'Ht', label: 'Height (cm)', description: 'Adult height (>= 152.4 cm / 60 inches)', unitFamily: 'length', defaultUnit: 'cm', exampleValue: 175, min: 120, max: 240 },
      { key: 'actualKg', symbol: 'ABW', label: 'Actual body weight (kg)', description: 'Measured patient weight', unitFamily: 'mass', defaultUnit: 'kg', exampleValue: 95, exclusiveMin: 0 },
      { key: 'sexBase', symbol: 'Base', label: 'Sex constant (50 Male / 45.5 Female)', description: 'Enter 50 for Male, 45.5 for Female', unitFamily: 'none', defaultUnit: 'kg', exampleValue: 50, min: 45.5, max: 50 },
    ],
    outputUnit: 'kg (IBW)',
    assumptions: ['Adult Devine (1974) formula; 1 inch = 2.54 cm.'],
    limitations: ['Not validated for children or very short adults (< 152.4 cm / 5 ft).'],
    commonMistakes: ['Using Actual Body Weight in obese patients (> 120–130% IBW) for hydrophilic aminoglycosides.'],
    referenceIds: ['REF-ANSEL', 'REF-REMINGTON'],
    relatedIds: ['CALC-F24', 'CALC-P02', 'CALC-P08'],
    keywords: ['IBW', 'ideal body weight', 'adjusted body weight', 'Devine', 'obesity dosing'],
    synonyms: ['AdjBW', 'Devine formula'],
    abbreviations: ['IBW', 'AdjBW'],
    example: { scenario: 'Male (base 50), 175 cm (68.9 in), ABW = 95 kg.', inputs: { heightCm: 175, actualKg: 95, sexBase: 50 }, expectedValue: 70.465, expectedUnit: 'kg (IBW)', tolerance: 0.2 },
    computeResult: (v) => {
      const inches = v.heightCm / 2.54;
      const ibw = v.sexBase + 2.3 * (inches - 60);
      const adjBw = ibw + 0.4 * (v.actualKg - ibw);
      const pctIbw = (v.actualKg / ibw) * 100;
      return {
        value: ibw,
        secondary: [
          { label: 'Adjusted Body Weight (0.4 factor)', value: fmt(adjBw, 2), unit: 'kg' },
          { label: 'Actual / IBW ratio', value: fmt(pctIbw, 1), unit: '%' },
        ],
        substitution: `Ht = ${fmt(inches, 2)} in; IBW = ${fmt(v.sexBase)} + 2.3 × (${fmt(inches, 2)} - 60) = ${fmt(ibw, 2)} kg`,
        operations: `IBW = ${fmt(ibw, 2)} kg; AdjBW = ${fmt(adjBw, 2)} kg`,
        interpretation: `IBW = ${fmt(ibw, 1)} kg; Actual weight is ${fmt(pctIbw, 0)}% of IBW${pctIbw >= 120 ? ` -> consider AdjBW = ${fmt(adjBw, 1)} kg per drug protocol` : ''}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-P02',
    name: 'Body Mass Index (BMI)',
    category: 'P',
    subcategory: 'Clinical Anthropometrics',
    subject: 'Clinical Pharmacy',
    semester: 'Sem 7',
    track: ['Clinical', 'Practice'],
    difficulty: 'Beginner',
    shortDescription: 'Calculates Body Mass Index (kg/m²) and standard WHO classification.',
    application: 'Patient clinical assessment and nutrition/obesity risk stratification.',
    formulaLatex: 'BMI = \\frac{\\text{Weight (kg)}}{(\\text{Height (m)})^2}',
    formulaPlain: 'BMI = Weight (kg) / (Height (m))²',
    variables: [
      { key: 'weightKg', symbol: 'Wt', label: 'Body weight', description: 'Weight in kg', unitFamily: 'mass', defaultUnit: 'kg', exampleValue: 72, exclusiveMin: 0 },
      { key: 'heightM', symbol: 'Ht', label: 'Height', description: 'Height (enter in m or cm)', unitFamily: 'length', defaultUnit: 'm', exampleValue: 1.75, exclusiveMin: 0 },
    ],
    outputUnit: 'kg/m²',
    assumptions: ['Standard adult WHO BMI cutoffs (< 18.5 underweight, 18.5–24.9 normal, 25–29.9 overweight, >= 30 obese).'],
    limitations: ['Asian-Pacific clinical cutoffs often flag overweight at >= 23 kg/m².'],
    commonMistakes: ['Entering height in cm without converting to metres (sq m).'],
    referenceIds: ['REF-REMINGTON'],
    relatedIds: ['CALC-P01', 'CALC-O04'],
    keywords: ['BMI', 'body mass index', 'obesity'],
    synonyms: ['Quetelet index'],
    abbreviations: ['BMI'],
    example: { scenario: '72 kg, 1.75 m.', inputs: { weightKg: 72, heightM: 1.75 }, expectedValue: 23.5102, expectedUnit: 'kg/m²', tolerance: 0.05 },
    computeResult: (v) => {
      const bmi = v.weightKg / (v.heightM * v.heightM);
      let cat = 'Obese (>= 30)';
      if (bmi < 18.5) cat = 'Underweight (< 18.5)';
      else if (bmi < 25) cat = 'Normal weight (18.5–24.9)';
      else if (bmi < 30) cat = 'Overweight (25.0–29.9)';
      return {
        value: bmi,
        secondary: [{ label: 'WHO Classification', value: cat }],
        substitution: `BMI = ${fmt(v.weightKg)} / (${fmt(v.heightM, 3)})²`,
        operations: `BMI = ${fmt(bmi, 2)} kg/m²`,
        interpretation: `BMI = ${fmt(bmi, 1)} kg/m² (${cat}).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-P03',
    name: 'Corrected Serum Calcium (Albumin-Adjusted)',
    category: 'P',
    subcategory: 'Clinical Lab Interpretation',
    subject: 'Clinical Pharmacy',
    semester: 'Sem 7',
    track: ['Clinical'],
    difficulty: 'Beginner',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Adjusts total serum calcium for hypoalbuminemia using the Payne formula.',
    application: 'Distinguishing true hypocalcemia from low albumin artifact in hospitalized/malnourished patients.',
    formulaLatex: 'Ca_{\\text{corr}} = Ca_{\\text{measured}} + 0.8 \\times (4.0 - \\text{Albumin})',
    formulaPlain: 'Corrected Ca (mg/dL) = Measured Ca (mg/dL) + 0.8 × (4.0 - Serum Albumin g/dL)',
    variables: [
      { key: 'measuredCa', symbol: 'Ca', label: 'Measured total calcium', description: 'Total serum Ca (mg/dL)', unitFamily: 'none', defaultUnit: 'mg/dL', exampleValue: 7.6, min: 0 },
      { key: 'albumin', symbol: 'Alb', label: 'Serum albumin', description: 'Albumin (g/dL; normal ≈ 4.0 g/dL)', unitFamily: 'none', defaultUnit: 'g/dL', exampleValue: 2.5, min: 0, max: 8 },
    ],
    outputUnit: 'mg/dL',
    assumptions: ['Normal reference serum albumin = 4.0 g/dL.'],
    limitations: ['Directly measured ionized calcium (iCa) is preferred in acid-base disturbances or critical care.'],
    commonMistakes: ['Applying correction formula when ionized calcium is already reported.'],
    referenceIds: ['REF-REMINGTON'],
    relatedIds: ['CALC-P04', 'CALC-P05'],
    keywords: ['corrected calcium', 'albumin', 'hypocalcemia', 'Payne'],
    synonyms: ['albumin adjusted calcium'],
    abbreviations: ['Ca'],
    example: { scenario: 'Measured Ca = 7.6 mg/dL, Albumin = 2.5 g/dL.', inputs: { measuredCa: 7.6, albumin: 2.5 }, expectedValue: 8.8, expectedUnit: 'mg/dL' },
    computeResult: (v) => {
      const corr = v.measuredCa + 0.8 * (4.0 - v.albumin);
      return {
        value: corr,
        substitution: `Ca_corr = ${fmt(v.measuredCa)} + 0.8 × (4.0 - ${fmt(v.albumin)})`,
        operations: `Ca_corr = ${fmt(v.measuredCa)} + ${fmt(0.8 * (4.0 - v.albumin), 2)} = ${fmt(corr, 2)} mg/dL`,
        interpretation: `Albumin-corrected total calcium is ${fmt(corr, 2)} mg/dL (normal range ~8.5–10.5 mg/dL).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-P04',
    name: 'Corrected Phenytoin Concentration (Sheiner-Tozer)',
    category: 'P',
    subcategory: 'Therapeutic Drug Monitoring',
    subject: 'Clinical Pharmacy',
    semester: 'Sem 7',
    track: ['Clinical'],
    difficulty: 'Intermediate',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Corrects total serum phenytoin level for hypoalbuminemia and renal failure (CrCl < 10 mL/min) using Sheiner-Tozer.',
    application: 'Avoiding toxic dose escalation in hypoalbuminemic or dialysis patients (normal phenytoin ~90% bound).',
    formulaLatex: 'C_{\\text{corr}} = \\frac{C_{\\text{measured}}}{(k_{\\text{renal}} \\cdot \\text{Albumin}) + 0.1}',
    formulaPlain: 'Corrected Phenytoin = Measured / ((0.2 × Albumin [or 0.1 if CrCl < 10]) + 0.1)',
    variables: [
      { key: 'measuredMcgMl', symbol: 'C_meas', label: 'Measured total phenytoin', description: 'Lab total phenytoin (mg/L or µg/mL)', unitFamily: 'concentration', defaultUnit: 'mcg/mL', exampleValue: 8.0, min: 0 },
      { key: 'albuminGdl', symbol: 'Alb', label: 'Serum albumin', description: 'Albumin (g/dL)', unitFamily: 'none', defaultUnit: 'g/dL', exampleValue: 2.2, min: 0.5, max: 6 },
      { key: 'renalCoeff', symbol: 'k_ren', label: 'Renal status factor (0.2 Normal / 0.1 ESRD CrCl < 10)', description: '0.2 if CrCl >= 10 mL/min, 0.1 if CrCl < 10 or dialysis', unitFamily: 'none', defaultUnit: '', exampleValue: 0.2, min: 0.1, max: 0.2 },
    ],
    outputUnit: 'µg/mL (mg/L)',
    assumptions: ['Sheiner-Tozer Winter adjustment for normal vs end-stage renal disease binding displacement.'],
    limitations: ['Directly measuring free phenytoin (therapeutic 1–2 µg/mL) is gold standard when valproate or uremia co-exists.'],
    commonMistakes: ['Using 0.2 instead of 0.1 in uremic/dialysis patients, underestimating free phenytoin activity.'],
    referenceIds: ['REF-SHARGEL', 'REF-REMINGTON'],
    relatedIds: ['CALC-F20', 'CALC-F22', 'CALC-P03'],
    keywords: ['phenytoin correction', 'Sheiner-Tozer', 'TDM', 'hypoalbuminemia'],
    synonyms: ['Winter-Tozer phenytoin'],
    abbreviations: ['TDM'],
    example: { scenario: 'Measured 8.0 mcg/mL, Albumin 2.2 g/dL, non-ESRD (0.2).', inputs: { measuredMcgMl: 8, albuminGdl: 2.2, renalCoeff: 0.2 }, expectedValue: 14.8148, expectedUnit: 'µg/mL (mg/L)', tolerance: 0.1 },
    computeResult: (v) => {
      const denom = v.renalCoeff * v.albuminGdl + 0.1;
      const corr = v.measuredMcgMl / denom;
      return {
        value: corr,
        secondary: [{ label: 'Estimated free phenytoin (~10% of corr)', value: fmt(corr * 0.1, 2), unit: 'µg/mL' }],
        substitution: `C_corr = ${fmt(v.measuredMcgMl)} / (${fmt(v.renalCoeff, 1)} × ${fmt(v.albuminGdl)} + 0.1) = ${fmt(v.measuredMcgMl)} / ${fmt(denom, 3)}`,
        operations: `C_corr = ${fmt(corr, 2)} µg/mL`,
        interpretation: `Albumin-corrected total phenytoin equivalent = ${fmt(corr, 2)} µg/mL (usual total therapeutic range 10–20 µg/mL).`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-P05',
    name: 'Serum Anion Gap & Corrected Sodium (Hyperglycemia)',
    category: 'P',
    subcategory: 'Electrolytes & Acid-Base',
    subject: 'Clinical Pharmacy',
    semester: 'Sem 7',
    track: ['Clinical'],
    difficulty: 'Beginner',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Calculates Serum Anion Gap (Na - (Cl + HCO3)) and Katz hyperglycemia-corrected serum Sodium.',
    application: 'Evaluating metabolic acidosis (MUDPILES/GOLDMARK) and diabetic ketoacidosis fluid management.',
    formulaLatex: 'AG = \\text{Na}^+ - (\\text{Cl}^- + \\text{HCO}_3^-), \\quad \\text{Na}_{\\text{corr}} = \\text{Na} + 0.016(\\text{Glucose} - 100)',
    formulaPlain: 'Anion Gap = Na - (Cl + HCO3); Corrected Na = Measured Na + 1.6 × ((Glucose - 100) / 100)',
    variables: [
      { key: 'na', symbol: 'Na⁺', label: 'Serum Sodium (mEq/L)', description: 'Measured Na+', unitFamily: 'none', defaultUnit: 'mEq/L', exampleValue: 132, min: 80, max: 190 },
      { key: 'cl', symbol: 'Cl⁻', label: 'Serum Chloride (mEq/L)', description: 'Measured Cl-', unitFamily: 'none', defaultUnit: 'mEq/L', exampleValue: 96, min: 50, max: 150 },
      { key: 'hco3', symbol: 'HCO₃⁻', label: 'Serum Bicarbonate (mEq/L)', description: 'Measured HCO3-', unitFamily: 'none', defaultUnit: 'mEq/L', exampleValue: 14, min: 1, max: 60 },
      { key: 'glucoseMgDl', symbol: 'Glu', label: 'Serum Glucose (mg/dL)', description: 'Blood glucose for Na correction', unitFamily: 'none', defaultUnit: 'mg/dL', exampleValue: 400, min: 20, max: 2000 },
    ],
    outputUnit: 'mEq/L (Anion Gap)',
    assumptions: ['Normal unadjusted serum anion gap ≈ 8–12 mEq/L (without K+).'],
    limitations: ['Hypoalbuminemia lowers normal baseline AG by ~2.5 mEq/L per 1 g/dL albumin drop below 4.0.'],
    commonMistakes: ['Subtracting potassium or forgetting Katz 1.6 mEq/L per 100 mg/dL glucose shift.'],
    referenceIds: ['REF-REMINGTON'],
    relatedIds: ['CALC-P06', 'CALC-P03'],
    keywords: ['anion gap', 'corrected sodium', 'DKA', 'metabolic acidosis'],
    synonyms: ['Katz corrected sodium'],
    abbreviations: ['AG'],
    example: { scenario: 'Na=132, Cl=96, HCO3=14, Glucose=400 mg/dL.', inputs: { na: 132, cl: 96, hco3: 14, glucoseMgDl: 400 }, expectedValue: 22, expectedUnit: 'mEq/L (Anion Gap)' },
    computeResult: (v) => {
      const ag = v.na - (v.cl + v.hco3);
      const corrNa = v.na + 0.016 * Math.max(0, v.glucoseMgDl - 100);
      return {
        value: ag,
        secondary: [
          { label: 'Katz Corrected Sodium', value: fmt(corrNa, 1), unit: 'mEq/L' },
          { label: 'Acid-base note', value: ag > 12 ? 'Elevated Anion Gap (> 12)' : 'Normal Anion Gap (<= 12)' },
        ],
        substitution: `AG = ${fmt(v.na)} - (${fmt(v.cl)} + ${fmt(v.hco3)}); Na_corr = ${fmt(v.na)} + 0.016 × (${fmt(v.glucoseMgDl)} - 100)`,
        operations: `AG = ${fmt(ag, 1)} mEq/L; Na_corr = ${fmt(corrNa, 1)} mEq/L`,
        interpretation: `Serum Anion Gap = ${fmt(ag, 1)} mEq/L (${ag > 12 ? 'elevated' : 'normal'}); glucose-corrected Na+ = ${fmt(corrNa, 1)} mEq/L.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-P06',
    name: 'Estimated Plasma Osmolality & Osmolar Gap',
    category: 'P',
    subcategory: 'Clinical Lab Interpretation',
    subject: 'Clinical Pharmacy',
    semester: 'Sem 7',
    track: ['Clinical'],
    difficulty: 'Beginner',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Estimates serum osmolality (2·Na + Glucose/18 + BUN/2.8) and compares with measured osmolality for Osmolar Gap.',
    application: 'Screening for toxic alcohol ingestion (methanol, ethylene glycol) and hyperosmolar states.',
    formulaLatex: 'Osm_{\\text{calc}} = 2\\,\\text{Na}^+ + \\frac{\\text{Glucose}}{18} + \\frac{\\text{BUN}}{2.8}',
    formulaPlain: 'Calculated Osmolality (mOsm/kg) = 2×Na + Glucose(mg/dL)/18 + BUN(mg/dL)/2.8',
    variables: [
      { key: 'na', symbol: 'Na⁺', label: 'Serum Sodium (mEq/L)', description: 'Measured Na+', unitFamily: 'none', defaultUnit: 'mEq/L', exampleValue: 140, min: 80, max: 190 },
      { key: 'glucoseMgDl', symbol: 'Glu', label: 'Serum Glucose (mg/dL)', description: 'Glucose (mg/dL)', unitFamily: 'none', defaultUnit: 'mg/dL', exampleValue: 90, min: 0 },
      { key: 'bunMgDl', symbol: 'BUN', label: 'Blood Urea Nitrogen (mg/dL)', description: 'BUN (mg/dL; Urea / 2.14)', unitFamily: 'none', defaultUnit: 'mg/dL', exampleValue: 14, min: 0 },
      { key: 'measuredOsm', symbol: 'Osm_m', label: 'Measured osmolality (optional, mOsm/kg)', description: 'Lab freezing-point osmolality', unitFamily: 'none', defaultUnit: 'mOsm/kg', exampleValue: 292, min: 0 },
    ],
    outputUnit: 'mOsm/kg',
    assumptions: ['Normal calculated serum osmolality ≈ 275–295 mOsm/kg; normal Osmolar Gap < 10 mOsm/kg.'],
    limitations: ['If serum urea (instead of BUN) is given in mg/dL, convert BUN = Urea / 2.1428 first.'],
    commonMistakes: ['Entering urea in mg/dL instead of BUN, or mmol/L without unit conversion.'],
    referenceIds: ['REF-REMINGTON'],
    relatedIds: ['CALC-B08', 'CALC-P05'],
    keywords: ['plasma osmolality', 'osmolar gap', 'BUN', 'toxicology'],
    synonyms: ['serum osmolality'],
    abbreviations: ['Osm', 'BUN'],
    example: { scenario: 'Na=140, Glu=90, BUN=14 -> 290 mOsm/kg.', inputs: { na: 140, glucoseMgDl: 90, bunMgDl: 14, measuredOsm: 292 }, expectedValue: 290, expectedUnit: 'mOsm/kg' },
    computeResult: (v) => {
      const calcOsm = 2 * v.na + v.glucoseMgDl / 18 + v.bunMgDl / 2.8;
      const gap = v.measuredOsm > 0 ? v.measuredOsm - calcOsm : 0;
      return {
        value: calcOsm,
        secondary: v.measuredOsm > 0 ? [{ label: 'Osmolar Gap (Measured - Calc)', value: fmt(gap, 1), unit: 'mOsm/kg' }] : undefined,
        substitution: `Osm = 2(${fmt(v.na)}) + (${fmt(v.glucoseMgDl)}/18) + (${fmt(v.bunMgDl)}/2.8)`,
        operations: `Osm_calc = ${fmt(2 * v.na)} + ${fmt(v.glucoseMgDl / 18, 2)} + ${fmt(v.bunMgDl / 2.8, 2)} = ${fmt(calcOsm, 1)} mOsm/kg`,
        interpretation: `Calculated serum osmolality = ${fmt(calcOsm, 1)} mOsm/kg${v.measuredOsm > 0 ? ` (Osmolar gap = ${fmt(gap, 1)} mOsm/kg)` : ''}.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-P07',
    name: 'Total Parenteral Nutrition (TPN) — Calories & Osmolarity',
    category: 'P',
    subcategory: 'Parenteral Nutrition',
    subject: 'Clinical Pharmacy',
    semester: 'Sem 7',
    track: ['Clinical', 'Practice'],
    difficulty: 'Intermediate',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Calculates total non-protein + protein kilocalories and approximate final TPN osmolarity (peripheral <= 900 mOsm/L vs central).',
    application: 'Compounding Total Parenteral Nutrition (TPN) bags (Dextrose 3.4 kcal/g, Amino acids 4 kcal/g, 20% Lipid 2 kcal/mL).',
    formulaLatex: '\\text{kcal} = 3.4\\, D + 4.0\\, AA + 10\\, L_{\\text{fat}}',
    formulaPlain: 'Total kcal = (3.4×Dextrose_g) + (4.0×AminoAcid_g) + (10×Lipid_g); Osmolarity ≈ (5×Dextrose_g + 10×AA_g + 2×Electrolytes_mEq)/Vol_L',
    variables: [
      { key: 'dextroseG', symbol: 'D', label: 'Dextrose monohydrate mass', description: 'Grams dextrose in bag (3.4 kcal/g, ~5 mOsm/g)', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 250, min: 0 },
      { key: 'aminoAcidG', symbol: 'AA', label: 'Amino acids mass', description: 'Grams amino acids (4 kcal/g, ~10 mOsm/g)', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 80, min: 0 },
      { key: 'lipidG', symbol: 'Lip', label: 'IV lipid mass', description: 'Grams fat emulsion (~10 kcal/g, ~1.5 mOsm/g)', unitFamily: 'mass', defaultUnit: 'g', exampleValue: 50, min: 0 },
      { key: 'elecMeq', symbol: 'Elec', label: 'Total electrolytes (cations + anions)', description: 'Approx. total mEq of Na/K/Ca/Mg salts (2 mOsm per mEq cation)', unitFamily: 'none', defaultUnit: 'mEq', exampleValue: 150, min: 0 },
      { key: 'totalVolL', symbol: 'V', label: 'Final TPN volume', description: 'Total bag volume in litres', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 2.0, exclusiveMin: 0 },
    ],
    outputUnit: 'kcal (Total Calories)',
    assumptions: ['Hydrous dextrose = 3.4 kcal/g; 20% lipid emulsion provides ~2 kcal/mL (10 kcal/g lipid incl. glycerol/egg phospholipids).'],
    limitations: ['Peripheral parenteral nutrition (PPN) should generally remain <= 900 mOsm/L to prevent phlebitis; > 900 mOsm/L requires central venous access.'],
    commonMistakes: ['Using 4 kcal/g instead of 3.4 kcal/g for parenteral dextrose monohydrate.'],
    referenceIds: ['REF-ANSEL', 'REF-REMINGTON'],
    relatedIds: ['CALC-B08', 'CALC-A16'],
    keywords: ['TPN', 'parenteral nutrition', 'calories', 'osmolarity', 'dextrose'],
    synonyms: ['TPN compounding'],
    abbreviations: ['TPN', 'PPN'],
    example: { scenario: '250 g Dex, 80 g AA, 50 g Lipid, 150 mEq in 2 L.', inputs: { dextroseG: 250, aminoAcidG: 80, lipidG: 50, elecMeq: 150, totalVolL: 2 }, expectedValue: 1670, expectedUnit: 'kcal (Total Calories)' },
    computeResult: (v) => {
      const dexKcal = 3.4 * v.dextroseG;
      const aaKcal = 4.0 * v.aminoAcidG;
      const lipKcal = 10.0 * v.lipidG;
      const totalKcal = dexKcal + aaKcal + lipKcal;
      const nonProtKcal = dexKcal + lipKcal;
      const nitrogenG = v.aminoAcidG / 6.25;
      const npcN = nitrogenG > 0 ? nonProtKcal / nitrogenG : 0;
      const approxOsm = (5 * v.dextroseG + 10 * v.aminoAcidG + 1.5 * v.lipidG + 2 * v.elecMeq) / v.totalVolL;
      return {
        value: totalKcal,
        secondary: [
          { label: 'Estimated TPN osmolarity', value: fmt(approxOsm, 0), unit: 'mOsm/L' },
          { label: 'Access route note', value: approxOsm > 900 ? 'Central line required (> 900 mOsm/L)' : 'Suitable for peripheral/central (<= 900 mOsm/L)' },
          { label: 'Non-protein kcal : g Nitrogen', value: `${fmt(npcN, 0)} : 1` },
        ],
        substitution: `kcal = (3.4×${v.dextroseG}) + (4×${v.aminoAcidG}) + (10×${v.lipidG}) = ${fmt(dexKcal)} + ${fmt(aaKcal)} + ${fmt(lipKcal)}`,
        operations: `Total = ${fmt(totalKcal, 0)} kcal; Est. Osmolarity = ${fmt(approxOsm, 0)} mOsm/L`,
        interpretation: `Provides ${fmt(totalKcal, 0)} total kcal (${fmt(nonProtKcal, 0)} non-protein kcal); est. osmolarity ${fmt(approxOsm, 0)} mOsm/L.`,
      };
    },
  }),
  defineCalculation({
    id: 'CALC-P08',
    name: 'Empirical 1-Compartment PK Individualization (ke & Dose Interval)',
    category: 'P',
    subcategory: 'Clinical Pharmacokinetics',
    subject: 'Clinical Pharmacy',
    semester: 'Sem 7',
    track: ['Clinical'],
    difficulty: 'Advanced',
    clinicalWarning: CLINICAL_DISCLAIMER,
    shortDescription: 'Estimates individualized elimination rate constant ke, half-life, and dosing interval τ for intermittent IV infusions (e.g. aminoglycosides).',
    application: 'Educational 1-compartment intermittent IV PK modeling (Sawchuk-Zaske / Dettli concepts).',
    formulaLatex: '\\tau = \\frac{\\ln(C_{\\max,\\text{target}} / C_{\\min,\\text{target}})}{k_e} + t_{\\text{inf}}',
    formulaPlain: 'ke = 0.00293 × CrCl + 0.014 (Dettli aminoglycoside example); τ = ln(Cmax / Cmin)/ke + t_inf',
    variables: [
      { key: 'crclMlMin', symbol: 'CrCl', label: 'Estimated CrCl (mL/min)', description: 'Patient creatinine clearance', unitFamily: 'none', defaultUnit: 'mL/min', exampleValue: 75, min: 5, max: 200 },
      { key: 'vdL', symbol: 'V_d', label: 'Estimated Vd (e.g. 0.25 L/kg × wt)', description: 'Patient volume of distribution (L)', unitFamily: 'volume', defaultUnit: 'L', exampleValue: 18, exclusiveMin: 0 },
      { key: 'cmaxTarget', symbol: 'C_max', label: 'Target peak conc. (mg/L)', description: 'Desired peak post-infusion (e.g. 7 mg/L gentamicin)', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 7, exclusiveMin: 0 },
      { key: 'cminTarget', symbol: 'C_min', label: 'Target trough conc. (mg/L)', description: 'Desired pre-dose trough (e.g. 1 mg/L)', unitFamily: 'none', defaultUnit: 'mg/L', exampleValue: 1, exclusiveMin: 0 },
      { key: 'tInfH', symbol: 't_inf', label: 'Infusion duration (h)', description: 'IV infusion time (e.g. 0.5 or 1 h)', unitFamily: 'time', defaultUnit: 'h', exampleValue: 0.5, min: 0 },
    ],
    outputUnit: 'h (Suggested τ)',
    assumptions: ['Uses classic Dettli linear renal-elimination slope for conventional aminoglycosides (ke = 0.00293·CrCl + 0.014 h⁻¹) as an educational example.'],
    limitations: ['Educational illustration ONLY; modern clinical practice frequently uses extended-interval dosing and AUC/MIC Bayesian TDM.'],
    commonMistakes: ['Applying conventional intermittent peak/trough equations to extended-interval (once-daily) nomograms.'],
    referenceIds: ['REF-SHARGEL'],
    relatedIds: ['CALC-F24', 'CALC-F10', 'CALC-P01'],
    keywords: ['clinical pharmacokinetics', 'aminoglycoside', 'gentamicin', 'dosing interval', 'TDM'],
    synonyms: ['Sawchuk Zaske educational'],
    abbreviations: ['TDM', 'τ'],
    example: { scenario: 'CrCl=75 mL/min, Vd=18 L, Cmax=7, Cmin=1, t_inf=0.5 h.', inputs: { crclMlMin: 75, vdL: 18, cmaxTarget: 7, cminTarget: 1, tInfH: 0.5 }, expectedValue: 8.8317, expectedUnit: 'h (Suggested τ)', tolerance: 0.1 },
    computeResult: (v) => {
      if (v.cmaxTarget <= v.cminTarget) throw new Error('Target peak Cmax must exceed target trough Cmin.');
      const ke = 0.00293 * v.crclMlMin + 0.014;
      const tHalf = Math.LN2 / ke;
      const tau = Math.log(v.cmaxTarget / v.cminTarget) / ke + v.tInfH;
      const md = v.cmaxTarget * v.vdL * (1 - Math.exp(-ke * tau));
      return {
        value: tau,
        secondary: [
          { label: 'Estimated ke (Dettli)', value: fmt(ke, 4), unit: 'h⁻¹' },
          { label: 'Estimated half-life (t1/2)', value: fmt(tHalf, 2), unit: 'h' },
          { label: 'Estimated maintenance dose', value: fmt(md, 0), unit: 'mg' },
        ],
        substitution: `ke = 0.00293(${fmt(v.crclMlMin)}) + 0.014 = ${fmt(ke, 4)} h⁻¹; τ = ln(${fmt(v.cmaxTarget)}/${fmt(v.cminTarget)})/${fmt(ke, 4)} + ${fmt(v.tInfH)}`,
        operations: `τ = ${fmt(tau, 2)} h; MD ≈ ${fmt(md, 0)} mg`,
        interpretation: `Educational 1-compartment estimate: ke = ${fmt(ke, 4)} h⁻¹ (t1/2 ≈ ${fmt(tHalf, 1)} h), suggested τ ≈ ${fmt(tau, 1)} h (round clinically e.g. q8h/q12h/q24h per institutional TDM).`,
      };
    },
  }),
];
