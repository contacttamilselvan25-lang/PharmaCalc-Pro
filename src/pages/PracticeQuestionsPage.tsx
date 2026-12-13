import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Shuffle, XCircle } from 'lucide-react';
import { PRACTICE_QUESTIONS } from '../data/questions';
import { db, type QuizAttemptEntry } from '../db/dexieDb';
import type { DifficultyLevel } from '../types/pharma';

interface PracticeQuestionsPageProps {
  attempts: QuizAttemptEntry[];
  onOpenCalculation: (calcId: string) => void;
}

export function PracticeQuestionsPage({ attempts, onOpenCalculation }: PracticeQuestionsPageProps) {
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'ALL'>('ALL');
  const [gpatOnly, setGpatOnly] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [randomQId, setRandomQId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const base = PRACTICE_QUESTIONS.filter((q) => {
      if (difficulty !== 'ALL' && q.difficulty !== difficulty) return false;
      if (gpatOnly && !q.isGpat) return false;
      return true;
    });
    if (randomQId) {
      const hit = base.find((q) => q.id === randomQId);
      if (hit) return [hit];
    }
    return base;
  }, [difficulty, gpatOnly, randomQId]);

  const stats = useMemo(() => {
    const total = attempts.length;
    const correct = attempts.filter((a) => a.isCorrect).length;
    const incorrect = total - correct;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    const missedByCalc: Record<string, { calcId: string; subject: string; misses: number }> = {};
    for (const a of attempts) {
      if (!a.isCorrect) {
        if (!missedByCalc[a.linkedCalcId]) {
          missedByCalc[a.linkedCalcId] = { calcId: a.linkedCalcId, subject: a.subject, misses: 0 };
        }
        missedByCalc[a.linkedCalcId].misses += 1;
      }
    }
    const weakTopics = Object.values(missedByCalc).sort((a, b) => b.misses - a.misses).slice(0, 4);
    return { total, correct, incorrect, accuracy, weakTopics };
  }, [attempts]);

  const handleSelectOption = async (q: (typeof PRACTICE_QUESTIONS)[number], idx: number) => {
    if (selectedAnswers[q.id] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await db.quizAttempts.add({
      questionId: q.id,
      linkedCalcId: q.linkedCalcId,
      subject: q.subject,
      selectedIndex: idx,
      isCorrect: idx === q.correctIndex,
      timestamp: Date.now(),
    });
  };

  const pickRandom = () => {
    const pool = PRACTICE_QUESTIONS.filter((q) => {
      if (difficulty !== 'ALL' && q.difficulty !== difficulty) return false;
      if (gpatOnly && !q.isGpat) return false;
      return true;
    });
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setRandomQId(pick.id);
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[pick.id];
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Calculation & GPAT Practice Questions</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Verified pharmaceutical calculation questions with step-by-step explanations and local performance tracking.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={pickRandom}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Random Question</span>
          </button>
          {randomQId && (
            <button
              type="button"
              onClick={() => setRandomQId(null)}
              className="rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs text-[var(--text-secondary)]"
            >
              Show All
            </button>
          )}
        </div>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="pharma-card p-3.5">
          <div className="text-xs text-[var(--text-muted)]">Attempted</div>
          <div className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)]">{stats.total}</div>
        </div>
        <div className="pharma-card p-3.5">
          <div className="text-xs text-[var(--text-muted)]">Correct</div>
          <div className="mt-1 font-mono text-2xl font-bold text-emerald-400">{stats.correct}</div>
        </div>
        <div className="pharma-card p-3.5">
          <div className="text-xs text-[var(--text-muted)]">Incorrect</div>
          <div className="mt-1 font-mono text-2xl font-bold text-rose-400">{stats.incorrect}</div>
        </div>
        <div className="pharma-card p-3.5">
          <div className="text-xs text-[var(--text-muted)]">Accuracy</div>
          <div className="mt-1 font-mono text-2xl font-bold text-teal-400">{stats.accuracy}%</div>
        </div>
      </div>

      {stats.weakTopics.length > 0 && (
        <div className="pharma-card p-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-amber-300">Review frequently missed modules:</span>
          {stats.weakTopics.map((w) => (
            <button
              key={w.calcId}
              type="button"
              onClick={() => onOpenCalculation(w.calcId)}
              className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-amber-300 hover:underline"
            >
              {w.calcId} ({w.subject} • {w.misses} missed)
            </button>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="pharma-card p-3.5 flex flex-wrap items-center gap-3 text-xs">
        <select
          aria-label="Filter question difficulty"
          value={difficulty}
          onChange={(e) => {
            setRandomQId(null);
            setDifficulty(e.target.value as DifficultyLevel | 'ALL');
          }}
          className="pharma-input px-3 py-1.5"
        >
          <option value="ALL">All Difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <button
          type="button"
          onClick={() => {
            setRandomQId(null);
            setGpatOnly((g) => !g);
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium ${
            gpatOnly
              ? 'border-teal-500 bg-[var(--accent-soft)] text-teal-400'
              : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          <Award className="h-3.5 w-3.5" />
          <span>GPAT-Tagged Only</span>
        </button>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {filtered.map((q) => {
          const chosen = selectedAnswers[q.id];
          const answered = chosen !== undefined;
          return (
            <article key={q.id} className="pharma-card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-teal-400">{q.id}</span>
                  <span className="rounded bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[var(--text-secondary)]">
                    {q.subject}
                  </span>
                  <span className="text-[var(--text-muted)]">{q.difficulty}</span>
                </div>
                {q.isGpat && (
                  <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 text-[11px] font-medium text-teal-400">
                    GPAT Relevant
                  </span>
                )}
              </div>

              <h2 className="text-sm sm:text-base font-medium text-[var(--text-primary)]">{q.prompt}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {q.options.map((opt, idx) => {
                  let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-teal-500/50';
                  if (answered) {
                    if (idx === q.correctIndex) {
                      cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-300 font-medium';
                    } else if (idx === chosen) {
                      cls = 'border-rose-500 bg-rose-500/15 text-rose-300';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => void handleSelectOption(q, idx)}
                      className={`flex items-center justify-between gap-2 rounded-lg border p-3 text-left transition-colors ${cls}`}
                    >
                      <span>{opt}</span>
                      {answered && idx === q.correctIndex && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                      {answered && idx === chosen && idx !== q.correctIndex && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 text-xs space-y-1.5">
                  <div className="font-semibold text-[var(--text-primary)]">
                    {chosen === q.correctIndex ? 'Correct!' : 'Incorrect'} — Explanation:
                  </div>
                  <p className="text-[var(--text-secondary)]">{q.explanation}</p>
                  <button
                    type="button"
                    onClick={() => onOpenCalculation(q.linkedCalcId)}
                    className="text-teal-400 font-medium hover:underline"
                  >
                    Practise interactively in {q.linkedCalcId} →
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
