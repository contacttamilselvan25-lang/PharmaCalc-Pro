import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Eye, EyeOff, GraduationCap, RefreshCw } from 'lucide-react';
import { ALL_CALCULATIONS } from '../data/calculations';
import { FORMULA_LIBRARY } from '../data/formulas';
import { MathFormula } from '../components/ui/MathFormula';
import type { AppPage } from '../types/pharma';

interface LearningCentrePageProps {
  onOpenCalculation: (calcId: string) => void;
  onNavigate: (page: AppPage) => void;
}

const SUBJECT_TRACKS = Array.from(new Set(ALL_CALCULATIONS.map((c) => c.subject))).sort();

export function LearningCentrePage({ onOpenCalculation, onNavigate }: LearningCentrePageProps) {
  const [selectedSubject, setSelectedSubject] = useState(SUBJECT_TRACKS[0] ?? 'Pharmaceutics I');
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const subjectCalcs = useMemo(
    () => ALL_CALCULATIONS.filter((c) => c.subject === selectedSubject),
    [selectedSubject],
  );
  const subjectFormulas = useMemo(
    () => FORMULA_LIBRARY.filter((f) => f.subject === selectedSubject),
    [selectedSubject],
  );

  const currentFlashcard = subjectFormulas[cardIndex % Math.max(1, subjectFormulas.length)];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">B.Pharm Learning Centre</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Subject-wise calculation walkthroughs, active-recall formula flashcards, and GPAT preparation links.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('practice-questions')}
          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 px-4 py-2 text-xs font-semibold text-white"
        >
          <GraduationCap className="h-4 w-4" />
          <span>Go to Practice Questions</span>
        </button>
      </div>

      {/* Subject selector */}
      <div className="pharma-card p-4">
        <label className="block text-xs font-medium text-[var(--text-muted)] mb-2">Choose B.Pharm Subject</label>
        <div className="flex flex-wrap gap-1.5">
          {SUBJECT_TRACKS.map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => {
                setSelectedSubject(subj);
                setCardIndex(0);
                setRevealed(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                selectedSubject === subj
                  ? 'border-teal-500 bg-[var(--accent-soft)] text-teal-400'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {/* Formula Revision Flashcard */}
      {currentFlashcard && (
        <section className="pharma-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-400">
              <BookOpen className="h-4 w-4" />
              <span>Formula Revision Flashcard ({(cardIndex % subjectFormulas.length) + 1} / {subjectFormulas.length})</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRevealed((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
              >
                {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{revealed ? 'Hide Formula' : 'Reveal Formula'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCardIndex((i) => i + 1);
                  setRevealed(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-teal-400"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Next Card</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5 space-y-3">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">{currentFlashcard.name}</h2>
            <p className="text-xs text-[var(--text-secondary)]">{currentFlashcard.explanation}</p>
            {revealed ? (
              <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                <div className="overflow-x-auto py-1">
                  <MathFormula latex={currentFlashcard.formulaLatex} displayMode />
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  <strong>Example:</strong> {currentFlashcard.exampleSummary}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenCalculation(currentFlashcard.linkedCalcId)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-400 hover:underline"
                >
                  <span>Practise in Workspace</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <p className="text-xs italic text-[var(--text-muted)]">
                Recall the mathematical equation, symbol units, and conditions before revealing.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Subject Calculations Breakdown by Difficulty */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          {selectedSubject} — Step-by-Step Modules ({subjectCalcs.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {subjectCalcs.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onOpenCalculation(c.id)}
              className="pharma-card p-4 text-left hover:border-teal-500/50 transition-colors"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-teal-400">{c.id}</span>
                <span className="rounded bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[var(--text-muted)]">
                  {c.difficulty}
                </span>
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{c.name}</div>
              <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">{c.shortDescription}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
