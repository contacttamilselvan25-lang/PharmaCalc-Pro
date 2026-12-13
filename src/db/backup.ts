import { z } from 'zod';
import { db, DEFAULT_PREFS } from './dexieDb';

const BackupSchema = z.object({
  version: z.literal(1),
  exportedAt: z.string(),
  history: z.array(
    z.object({
      calcId: z.string(),
      calcName: z.string(),
      subject: z.string(),
      inputs: z.record(z.number()),
      inputUnits: z.record(z.string()),
      resultValue: z.number(),
      resultUnit: z.string(),
      timestamp: z.number(),
    }),
  ),
  favourites: z.array(z.object({ calcId: z.string(), addedAt: z.number() })),
  formulaFavourites: z.array(z.object({ formulaId: z.string(), addedAt: z.number() })),
  quizAttempts: z.array(
    z.object({
      questionId: z.string(),
      linkedCalcId: z.string(),
      subject: z.string(),
      selectedIndex: z.number(),
      isCorrect: z.boolean(),
      timestamp: z.number(),
    }),
  ),
  preferences: z
    .object({
      theme: z.enum(['dark', 'light']),
      decimals: z.number().int().min(0).max(8),
      useSigFigs: z.boolean(),
      sidebarCollapsed: z.boolean(),
      recentSearches: z.array(z.string()),
    })
    .optional(),
});

export async function exportBackupJson(): Promise<string> {
  const [history, favourites, formulaFavourites, quizAttempts, prefs] = await Promise.all([
    db.history.toArray(),
    db.favourites.toArray(),
    db.formulaFavourites.toArray(),
    db.quizAttempts.toArray(),
    db.preferences.get('default'),
  ]);

  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      history: history.map(({ id: _id, ...rest }) => rest),
      favourites,
      formulaFavourites,
      quizAttempts: quizAttempts.map(({ id: _id, ...rest }) => rest),
      preferences: prefs ? { ...DEFAULT_PREFS, ...prefs } : DEFAULT_PREFS,
    },
    null,
    2,
  );
}

export async function importBackupJson(rawJson: string): Promise<{ importedHistory: number; importedFavourites: number }> {
  const parsed = BackupSchema.parse(JSON.parse(rawJson));
  await db.transaction(
    'rw',
    [db.history, db.favourites, db.formulaFavourites, db.quizAttempts, db.preferences],
    async () => {
      await db.history.clear();
      await db.favourites.clear();
      await db.formulaFavourites.clear();
      await db.quizAttempts.clear();

      if (parsed.history.length > 0) await db.history.bulkAdd(parsed.history);
      if (parsed.favourites.length > 0) await db.favourites.bulkPut(parsed.favourites);
      if (parsed.formulaFavourites.length > 0) await db.formulaFavourites.bulkPut(parsed.formulaFavourites);
      if (parsed.quizAttempts.length > 0) await db.quizAttempts.bulkAdd(parsed.quizAttempts);
      if (parsed.preferences) {
        await db.preferences.put({ ...parsed.preferences, id: 'default' });
      }
    },
  );
  return {
    importedHistory: parsed.history.length,
    importedFavourites: parsed.favourites.length,
  };
}
