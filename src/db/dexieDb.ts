import Dexie, { type Table } from 'dexie';

export interface HistoryEntry {
  id?: number;
  calcId: string;
  calcName: string;
  subject: string;
  inputs: Record<string, number>;
  inputUnits: Record<string, string>;
  resultValue: number;
  resultUnit: string;
  timestamp: number;
}

export interface FavouriteEntry {
  calcId: string;
  addedAt: number;
}

export interface FormulaFavouriteEntry {
  formulaId: string;
  addedAt: number;
}

export interface RecentFormulaEntry {
  formulaId: string;
  viewedAt: number;
}

export interface QuizAttemptEntry {
  id?: number;
  questionId: string;
  linkedCalcId: string;
  subject: string;
  selectedIndex: number;
  isCorrect: boolean;
  timestamp: number;
}

export interface SavedResearchDataset {
  id?: number;
  name: string;
  kind: 'calibration' | 'dissolution' | 'anova';
  payloadJson: string;
  updatedAt: number;
}

export interface UserPreferences {
  id: string; // 'default'
  theme: 'dark' | 'light';
  decimals: number;
  useSigFigs: boolean;
  sidebarCollapsed: boolean;
  recentSearches: string[];
}

class PharmaCalcDatabase extends Dexie {
  history!: Table<HistoryEntry, number>;
  favourites!: Table<FavouriteEntry, string>;
  formulaFavourites!: Table<FormulaFavouriteEntry, string>;
  recentFormulas!: Table<RecentFormulaEntry, string>;
  quizAttempts!: Table<QuizAttemptEntry, number>;
  researchDatasets!: Table<SavedResearchDataset, number>;
  preferences!: Table<UserPreferences, string>;

  constructor() {
    super('PharmaCalcProDB');
    this.version(1).stores({
      history: '++id, calcId, subject, timestamp',
      favourites: 'calcId, addedAt',
      formulaFavourites: 'formulaId, addedAt',
      recentFormulas: 'formulaId, viewedAt',
      quizAttempts: '++id, questionId, linkedCalcId, subject, timestamp',
      researchDatasets: '++id, kind, updatedAt',
      preferences: 'id',
    });
  }
}

export const db = new PharmaCalcDatabase();

export const DEFAULT_PREFS: UserPreferences = {
  id: 'default',
  theme: 'dark',
  decimals: 4,
  useSigFigs: false,
  sidebarCollapsed: false,
  recentSearches: [],
};

export async function getPreferences(): Promise<UserPreferences> {
  const existing = await db.preferences.get('default');
  return existing ? { ...DEFAULT_PREFS, ...existing } : DEFAULT_PREFS;
}

export async function updatePreferences(patch: Partial<Omit<UserPreferences, 'id'>>): Promise<UserPreferences> {
  const current = await getPreferences();
  const next = { ...current, ...patch, id: 'default' };
  await db.preferences.put(next);
  return next;
}

export async function recordCalculationHistory(entry: Omit<HistoryEntry, 'id' | 'timestamp'>): Promise<void> {
  await db.history.add({ ...entry, timestamp: Date.now() });
  const count = await db.history.count();
  if (count > 250) {
    const oldest = await db.history.orderBy('timestamp').limit(count - 250).toArray();
    const ids = oldest.map((o) => o.id).filter((id): id is number => id !== undefined);
    await db.history.bulkDelete(ids);
  }
}

export async function toggleCalculationFavourite(calcId: string): Promise<boolean> {
  const existing = await db.favourites.get(calcId);
  if (existing) {
    await db.favourites.delete(calcId);
    return false;
  }
  await db.favourites.put({ calcId, addedAt: Date.now() });
  return true;
}

export async function toggleFormulaFavourite(formulaId: string): Promise<boolean> {
  const existing = await db.formulaFavourites.get(formulaId);
  if (existing) {
    await db.formulaFavourites.delete(formulaId);
    return false;
  }
  await db.formulaFavourites.put({ formulaId, addedAt: Date.now() });
  return true;
}

export async function recordFormulaViewed(formulaId: string): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  await db.recentFormulas.put({ formulaId, viewedAt: Date.now() });
}

export async function addRecentSearch(query: string): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  const q = query.trim();
  if (!q) return;
  const prefs = await getPreferences();
  const next = [q, ...prefs.recentSearches.filter((s) => s.toLowerCase() !== q.toLowerCase())].slice(0, 10);
  await updatePreferences({ recentSearches: next });
}
