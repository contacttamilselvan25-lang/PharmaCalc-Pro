import type { UnitFamily } from '../types/pharma';

export interface UnitSpec {
  id: string;
  label: string;
  symbol: string;
  family: UnitFamily;
  /** Multiply by factor to convert TO the family's canonical base unit (for linear units) */
  toBaseFactor: number;
  isAffine?: boolean;
}

export const UNIT_SPECS: UnitSpec[] = [
  // Mass (base: mg)
  { id: 'kg', label: 'Kilogram', symbol: 'kg', family: 'mass', toBaseFactor: 1_000_000 },
  { id: 'g', label: 'Gram', symbol: 'g', family: 'mass', toBaseFactor: 1_000 },
  { id: 'mg', label: 'Milligram', symbol: 'mg', family: 'mass', toBaseFactor: 1 },
  { id: 'mcg', label: 'Microgram', symbol: 'µg', family: 'mass', toBaseFactor: 0.001 },
  { id: 'ng', label: 'Nanogram', symbol: 'ng', family: 'mass', toBaseFactor: 0.000001 },

  // Volume (base: mL)
  { id: 'L', label: 'Litre', symbol: 'L', family: 'volume', toBaseFactor: 1_000 },
  { id: 'mL', label: 'Millilitre', symbol: 'mL', family: 'volume', toBaseFactor: 1 },
  { id: 'mcL', label: 'Microlitre', symbol: 'µL', family: 'volume', toBaseFactor: 0.001 },

  // Concentration (base: mg/mL; note 1 % w/v = 10 mg/mL; 1 ppm aq ≈ 0.001 mg/mL; 1 mg/L = 1 mcg/mL)
  { id: 'mg/mL', label: 'Milligram per mL', symbol: 'mg/mL', family: 'concentration', toBaseFactor: 1 },
  { id: 'mcg/mL', label: 'Microgram per mL', symbol: 'µg/mL', family: 'concentration', toBaseFactor: 0.001 },
  { id: 'mg/L', label: 'Milligram per Litre', symbol: 'mg/L', family: 'concentration', toBaseFactor: 0.001 },
  { id: 'g/L', label: 'Gram per Litre', symbol: 'g/L', family: 'concentration', toBaseFactor: 1 },
  { id: 'g/mL', label: 'Gram per mL', symbol: 'g/mL', family: 'concentration', toBaseFactor: 1_000 },
  { id: '%w/v', label: 'Percentage (% w/v)', symbol: '% w/v', family: 'concentration', toBaseFactor: 10 },
  { id: 'ppm', label: 'Parts per million (aqueous)', symbol: 'ppm', family: 'concentration', toBaseFactor: 0.001 },

  // Molarity (base: mol/L)
  { id: 'mol/L', label: 'Molar (mol/L)', symbol: 'mol/L', family: 'molarity', toBaseFactor: 1 },
  { id: 'mmol/L', label: 'Millimolar (mmol/L)', symbol: 'mmol/L', family: 'molarity', toBaseFactor: 0.001 },
  { id: 'mcmol/L', label: 'Micromolar (µmol/L)', symbol: 'µmol/L', family: 'molarity', toBaseFactor: 0.000001 },

  // Length (base: cm)
  { id: 'm', label: 'Metre', symbol: 'm', family: 'length', toBaseFactor: 100 },
  { id: 'cm', label: 'Centimetre', symbol: 'cm', family: 'length', toBaseFactor: 1 },
  { id: 'mm', label: 'Millimetre', symbol: 'mm', family: 'length', toBaseFactor: 0.1 },
  { id: 'mcm', label: 'Micrometre', symbol: 'µm', family: 'length', toBaseFactor: 0.0001 },
  { id: 'nm', label: 'Nanometre', symbol: 'nm', family: 'length', toBaseFactor: 0.0000001 },

  // Area (base: cm^2)
  { id: 'm2', label: 'Square metre', symbol: 'm²', family: 'area', toBaseFactor: 10_000 },
  { id: 'cm2', label: 'Square centimetre', symbol: 'cm²', family: 'area', toBaseFactor: 1 },
  { id: 'mm2', label: 'Square millimetre', symbol: 'mm²', family: 'area', toBaseFactor: 0.01 },

  // Time (base: h)
  { id: 'd', label: 'Day', symbol: 'd', family: 'time', toBaseFactor: 24 },
  { id: 'h', label: 'Hour', symbol: 'h', family: 'time', toBaseFactor: 1 },
  { id: 'min', label: 'Minute', symbol: 'min', family: 'time', toBaseFactor: 1 / 60 },
  { id: 's', label: 'Second', symbol: 's', family: 'time', toBaseFactor: 1 / 3600 },

  // Temperature (base: C, affine handled explicitly)
  { id: 'C', label: 'Celsius', symbol: '°C', family: 'temperature', toBaseFactor: 1, isAffine: true },
  { id: 'F', label: 'Fahrenheit', symbol: '°F', family: 'temperature', toBaseFactor: 1, isAffine: true },
  { id: 'K', label: 'Kelvin', symbol: 'K', family: 'temperature', toBaseFactor: 1, isAffine: true },

  // Pressure (base: Pa)
  { id: 'Pa', label: 'Pascal', symbol: 'Pa', family: 'pressure', toBaseFactor: 1 },
  { id: 'kPa', label: 'Kilopascal', symbol: 'kPa', family: 'pressure', toBaseFactor: 1_000 },
  { id: 'bar', label: 'Bar', symbol: 'bar', family: 'pressure', toBaseFactor: 100_000 },
  { id: 'atm', label: 'Standard Atmosphere', symbol: 'atm', family: 'pressure', toBaseFactor: 101_325 },
  { id: 'mmHg', label: 'Millimetre of mercury', symbol: 'mmHg', family: 'pressure', toBaseFactor: 133.322387415 },

  // Density (base: g/mL)
  { id: 'g/mL', label: 'Gram per mL (g/cm³)', symbol: 'g/mL', family: 'density', toBaseFactor: 1 },
  { id: 'kg/m3', label: 'Kilogram per m³', symbol: 'kg/m³', family: 'density', toBaseFactor: 0.001 },
  { id: 'mg/cm3', label: 'Milligram per cm³', symbol: 'mg/cm³', family: 'density', toBaseFactor: 0.001 },

  // Viscosity (base: mPa*s = cP)
  { id: 'cP', label: 'Centipoise (mPa·s)', symbol: 'cP (mPa·s)', family: 'viscosity', toBaseFactor: 1 },
  { id: 'Pa*s', label: 'Pascal-second', symbol: 'Pa·s', family: 'viscosity', toBaseFactor: 1_000 },
  { id: 'P', label: 'Poise', symbol: 'P', family: 'viscosity', toBaseFactor: 100 },

  // Surface Tension (base: mN/m = dyn/cm)
  { id: 'mN/m', label: 'Millinewton per metre (dyn/cm)', symbol: 'mN/m', family: 'surfaceTension', toBaseFactor: 1 },
  { id: 'N/m', label: 'Newton per metre', symbol: 'N/m', family: 'surfaceTension', toBaseFactor: 1_000 },

  // Flow Rate (base: mL/h)
  { id: 'mL/h', label: 'Millilitre per hour', symbol: 'mL/h', family: 'flowRate', toBaseFactor: 1 },
  { id: 'mL/min', label: 'Millilitre per minute', symbol: 'mL/min', family: 'flowRate', toBaseFactor: 60 },
  { id: 'L/h', label: 'Litre per hour', symbol: 'L/h', family: 'flowRate', toBaseFactor: 1_000 },
  { id: 'mcL/min', label: 'Microlitre per minute', symbol: 'µL/min', family: 'flowRate', toBaseFactor: 0.06 },

  // Percentage (base: %)
  { id: '%', label: 'Percent', symbol: '%', family: 'percentage', toBaseFactor: 1 },
  { id: 'fraction', label: 'Decimal fraction', symbol: 'fraction', family: 'percentage', toBaseFactor: 100 },

  // Energy (base: J/mol)
  { id: 'J/mol', label: 'Joule per mole', symbol: 'J/mol', family: 'energy', toBaseFactor: 1 },
  { id: 'kJ/mol', label: 'Kilojoule per mole', symbol: 'kJ/mol', family: 'energy', toBaseFactor: 1_000 },
  { id: 'cal/mol', label: 'Calorie per mole', symbol: 'cal/mol', family: 'energy', toBaseFactor: 4.184 },
  { id: 'kcal/mol', label: 'Kilocalorie per mole', symbol: 'kcal/mol', family: 'energy', toBaseFactor: 4_184 },

  // Force (base: N)
  { id: 'N', label: 'Newton', symbol: 'N', family: 'force', toBaseFactor: 1 },
  { id: 'kN', label: 'Kilonewton', symbol: 'kN', family: 'force', toBaseFactor: 1_000 },
  { id: 'kgf', label: 'Kilogram-force', symbol: 'kgf', family: 'force', toBaseFactor: 9.80665 },

  // Angle (base: deg)
  { id: 'deg', label: 'Degrees', symbol: '°', family: 'angle', toBaseFactor: 1 },
  { id: 'rad', label: 'Radians', symbol: 'rad', family: 'angle', toBaseFactor: 180 / Math.PI },
];

export const UNIT_MAP: Record<string, UnitSpec> = Object.fromEntries(
  UNIT_SPECS.map((u) => [u.id, u]),
);

export function getUnitsForFamily(family: UnitFamily): UnitSpec[] {
  return UNIT_SPECS.filter((u) => u.family === family);
}

export interface SubstanceIuStandard {
  id: string;
  name: string;
  iuPerMg: number;
  standardSource: string;
  note: string;
}

export const SUBSTANCE_IU_STANDARDS: SubstanceIuStandard[] = [
  {
    id: 'insulin-human',
    name: 'Human Insulin (Crystalline)',
    iuPerMg: 28.8,
    standardSource: 'WHO International Standard / USP',
    note: '1 IU ≈ 0.0347 mg (34.7 µg) crystalline human insulin.',
  },
  {
    id: 'vit-d3',
    name: 'Vitamin D3 (Cholecalciferol) / D2',
    iuPerMg: 40_000,
    standardSource: 'USP / WHO Reference Standard',
    note: '1 IU = 0.025 µg (25 ng); 40 IU = 1 µg.',
  },
  {
    id: 'vit-a-retinol',
    name: 'Vitamin A (All-trans Retinol)',
    iuPerMg: 3_333.3333,
    standardSource: 'WHO / USP Retinol Standard',
    note: '1 IU = 0.3 µg all-trans retinol.',
  },
  {
    id: 'vit-e-natural',
    name: 'Vitamin E (d-alpha-Tocopherol)',
    iuPerMg: 1.4925,
    standardSource: 'USP Natural Vitamin E Standard',
    note: '1 IU ≈ 0.67 mg d-alpha-tocopherol.',
  },
  {
    id: 'penicillin-g-na',
    name: 'Benzylpenicillin Sodium (Penicillin G Na)',
    iuPerMg: 1_670,
    standardSource: 'WHO / Pharmacopoeial Potency Reference',
    note: 'Approx. 1670 IU per mg pure benzylpenicillin sodium.',
  },
];
