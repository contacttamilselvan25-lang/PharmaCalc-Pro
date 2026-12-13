import Fuse, { type IFuseOptions } from 'fuse.js';
import { ALL_CALCULATIONS } from '../data/calculations';
import { CATEGORY_MAP } from '../data/categories';
import type { CalculationDef, CategoryCode, DifficultyLevel } from '../types/pharma';

export interface SearchableCalculation {
  calc: CalculationDef;
  id: string;
  name: string;
  subject: string;
  categoryName: string;
  shortDescription: string;
  formulaPlain: string;
  keywords: string;
  synonyms: string;
  abbreviations: string;
  symbols: string;
  units: string;
}

const TYPO_AND_TERMINOLOGY_EXPANSIONS: Record<string, string[]> = {
  aligation: ['alligation', 'mixture'],
  alligaton: ['alligation'],
  pharmacokinatics: ['pharmacokinetics'],
  pharmakokinetics: ['pharmacokinetics'],
  pharmacokientics: ['pharmacokinetics'],
  isosmotisity: ['isotonicity', 'osmolarity'],
  isotonisity: ['isotonicity'],
  'henderson hasselbach': ['henderson-hasselbalch', 'buffer', 'pka'],
  henderson: ['henderson-hasselbalch'],
  hasselbach: ['henderson-hasselbalch'],
  'half life': ['half-life', 'elimination', 'first-order', 'zero-order'],
  halflife: ['half-life', 'elimination'],
  'drug release': ['dissolution', 'cumulative', 'higuchi', 'korsmeyer', 'efficiency'],
  'tablet flow': ['carr', 'hausner', 'angle of repose', 'bulk density', 'tapped density'],
  'powder flow': ['carr', 'hausner', 'angle of repose', 'bulk density'],
  uv: ['beer-lambert', 'absorbance', 'transmittance', 'calibration', 'vierordt', 'specific absorbance'],
  centrifugaton: ['centrifugation', 'rcf'],
  biostastics: ['biostatistics', 'anova', 't-test', 'standard deviation'],
  microbiolgy: ['microbiology', 'cfu', 'd-value', 'sterilization'],
  pharmacognosy: ['ash', 'stomatal', 'extractive', 'swelling', 'foaming'],
  assay: ['titration', 'hplc', 'specific absorbance', 'tablet'],
  bioavalability: ['bioavailability'],
  bioequivalance: ['bioequivalence'],
  dissolusion: ['dissolution'],
  friabilty: ['friability'],
  viscocity: ['viscosity'],
  osmolality: ['osmolarity', 'osmolality'],
  pediatrics: ['young', 'clark', 'fried', 'bsa'],
  paediatric: ['young', 'clark', 'fried', 'bsa'],
};

const SEARCH_ITEMS: SearchableCalculation[] = ALL_CALCULATIONS.map((calc) => ({
  calc,
  id: calc.id,
  name: calc.name,
  subject: calc.subject,
  categoryName: CATEGORY_MAP[calc.category]?.name ?? calc.category,
  shortDescription: calc.shortDescription,
  formulaPlain: calc.formulaPlain,
  keywords: calc.keywords.join(' '),
  synonyms: calc.synonyms.join(' '),
  abbreviations: calc.abbreviations.join(' '),
  symbols: calc.variables.map((v) => `${v.symbol} ${v.label}`).join(' '),
  units: [calc.outputUnit, ...calc.variables.map((v) => v.defaultUnit)].join(' '),
}));

const FUSE_OPTIONS: IFuseOptions<SearchableCalculation> = {
  includeScore: true,
  threshold: 0.38,
  ignoreLocation: true,
  minMatchCharLength: 2,
  keys: [
    { name: 'name', weight: 0.3 },
    { name: 'abbreviations', weight: 0.18 },
    { name: 'synonyms', weight: 0.16 },
    { name: 'keywords', weight: 0.14 },
    { name: 'subject', weight: 0.08 },
    { name: 'symbols', weight: 0.05 },
    { name: 'units', weight: 0.04 },
    { name: 'shortDescription', weight: 0.03 },
    { name: 'formulaPlain', weight: 0.02 },
  ],
};

const fuse = new Fuse(SEARCH_ITEMS, FUSE_OPTIONS);

export interface SearchFilters {
  category?: CategoryCode | 'ALL';
  subject?: string | 'ALL';
  difficulty?: DifficultyLevel | 'ALL';
  favouritesOnly?: boolean;
  favouriteIds?: Set<string>;
}

function expandQuery(rawQuery: string): string[] {
  const clean = rawQuery.trim().toLowerCase();
  if (!clean) return [];
  const terms = new Set<string>([clean]);
  for (const [typo, replacements] of Object.entries(TYPO_AND_TERMINOLOGY_EXPANSIONS)) {
    if (clean.includes(typo) || typo.includes(clean)) {
      replacements.forEach((r) => terms.add(r));
    }
  }
  return Array.from(terms);
}

export function searchCalculations(rawQuery: string, filters?: SearchFilters): CalculationDef[] {
  const applyFilters = (list: CalculationDef[]): CalculationDef[] =>
    list.filter((c) => {
      if (filters?.category && filters.category !== 'ALL' && c.category !== filters.category) return false;
      if (filters?.subject && filters.subject !== 'ALL' && c.subject !== filters.subject) return false;
      if (filters?.difficulty && filters.difficulty !== 'ALL' && c.difficulty !== filters.difficulty) return false;
      if (filters?.favouritesOnly && !filters.favouriteIds?.has(c.id)) return false;
      return true;
    });

  const q = rawQuery.trim();
  if (!q) {
    return applyFilters(ALL_CALCULATIONS);
  }

  const lower = q.toLowerCase();
  const scoreMap = new Map<string, { calc: CalculationDef; rank: number }>();

  // Exact / prefix / substring priority
  for (const item of SEARCH_ITEMS) {
    const c = item.calc;
    const nameLower = c.name.toLowerCase();
    const abbrMatch = c.abbreviations.some((a) => a.toLowerCase() === lower);
    if (nameLower === lower || abbrMatch || c.id.toLowerCase() === lower) {
      scoreMap.set(c.id, { calc: c, rank: 0 });
    } else if (nameLower.startsWith(lower)) {
      scoreMap.set(c.id, { calc: c, rank: 0.05 });
    } else if (
      nameLower.includes(lower) ||
      item.keywords.toLowerCase().includes(lower) ||
      item.synonyms.toLowerCase().includes(lower) ||
      item.abbreviations.toLowerCase().includes(lower)
    ) {
      scoreMap.set(c.id, { calc: c, rank: 0.12 });
    }
  }

  const queries = expandQuery(q);
  for (const term of queries) {
    const fuseHits = fuse.search(term, { limit: 45 });
    for (const hit of fuseHits) {
      const existing = scoreMap.get(hit.item.id);
      const hitScore = hit.score ?? 0.5;
      if (!existing || hitScore < existing.rank) {
        scoreMap.set(hit.item.id, { calc: hit.item.calc, rank: hitScore });
      }
    }
  }

  const ordered = Array.from(scoreMap.values())
    .sort((a, b) => a.rank - b.rank)
    .map((entry) => entry.calc);

  return applyFilters(ordered);
}

export const SEARCH_SUGGESTIONS = [
  'half life',
  'UV',
  'tablet flow',
  'drug release',
  'isotonicity',
  'HLB',
  'AUC',
  'ANOVA',
  'Beer-Lambert',
  'alligation',
  'CrCl',
  'D-value',
];
