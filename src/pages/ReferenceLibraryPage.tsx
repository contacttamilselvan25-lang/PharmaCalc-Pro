import { useMemo, useState } from 'react';
import { BookMarked, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { ALL_CALCULATIONS } from '../data/calculations';
import { REFERENCES } from '../data/references';

interface ReferenceLibraryPageProps {
  onOpenCalculation: (calcId: string) => void;
}

export function ReferenceLibraryPage({ onOpenCalculation }: ReferenceLibraryPageProps) {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'Official Standard' | 'Curriculum / Regulatory' | 'Educational Textbook'>('ALL');

  const filteredRefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCES.filter((ref) => {
      if (typeFilter !== 'ALL' && ref.sourceType !== typeFilter) return false;
      if (!q) return true;
      const linkedCalcs = ALL_CALCULATIONS.filter((c) => c.referenceIds.includes(ref.id));
      const calcHit = linkedCalcs.some((c) => c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
      return (
        calcHit ||
        ref.title.toLowerCase().includes(q) ||
        ref.authorOrOrg.toLowerCase().includes(q) ||
        ref.identifier.toLowerCase().includes(q) ||
        ref.subject.toLowerCase().includes(q) ||
        ref.relevantChapter.toLowerCase().includes(q)
      );
    });
  }, [query, typeFilter]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Pharmaceutical Reference Library</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Traceable registry separating official pharmacopoeial/regulatory standards (PCI, IP, USP, BP, WHO, ICH) from verified educational textbooks.
        </p>
      </div>

      <div className="pharma-card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by book title, author, guideline (ICH Q2), ISBN, subject, or calculation name..."
            className="pharma-input w-full pl-9 pr-3 py-2 text-sm"
          />
        </div>
        <select
          aria-label="Filter reference source type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
          className="pharma-input px-3 py-2 text-xs"
        >
          <option value="ALL">All Source Types ({REFERENCES.length})</option>
          <option value="Official Standard">Official Pharmacopoeias & ICH/WHO</option>
          <option value="Curriculum / Regulatory">Official Curricula (PCI / Univ.)</option>
          <option value="Educational Textbook">Educational Textbooks</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredRefs.map((ref) => {
          const linkedCalcs = ALL_CALCULATIONS.filter((c) => c.referenceIds.includes(ref.id));
          return (
            <article key={ref.id} className="pharma-card p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono text-teal-400">{ref.id}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-medium ${
                        ref.sourceType === 'Official Standard'
                          ? 'bg-sky-500/15 text-sky-300'
                          : ref.sourceType === 'Curriculum / Regulatory'
                            ? 'bg-purple-500/15 text-purple-300'
                            : 'bg-amber-500/15 text-amber-300'
                      }`}
                    >
                      {ref.sourceType}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-400">
                      <ShieldCheck className="h-3 w-3" />
                      {ref.verificationStatus}
                    </span>
                  </div>
                  <h2 className="text-base font-semibold text-[var(--text-primary)] flex items-center gap-2">
                    <BookMarked className="h-4 w-4 shrink-0 text-teal-400" />
                    <span>{ref.title}</span>
                  </h2>
                </div>

                {ref.officialUrl && (
                  <a
                    href={ref.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-teal-400 hover:bg-[var(--accent-soft)]"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs text-[var(--text-secondary)]">
                <div>
                  <span className="text-[var(--text-muted)]">Author / Org: </span>
                  {ref.authorOrOrg}
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Edition: </span>
                  {ref.editionOrVersion} ({ref.year})
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Publisher: </span>
                  {ref.publisher}
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">ID / ISBN: </span>
                  <span className="font-mono">{ref.identifier}</span>
                </div>
              </div>

              <div className="text-xs text-[var(--text-muted)]">
                <strong className="text-[var(--text-secondary)]">Scope & Chapters:</strong> {ref.relevantChapter} •{' '}
                <strong className="text-[var(--text-secondary)]">Access:</strong> {ref.accessInfo} (Verified {ref.verificationDate})
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)]">
                <div className="text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  Supported Calculations ({linkedCalcs.length}):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {linkedCalcs.slice(0, 10).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onOpenCalculation(c.id)}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[11px] text-teal-400 hover:border-teal-500/60"
                    >
                      {c.id}: {c.name}
                    </button>
                  ))}
                  {linkedCalcs.length > 10 && (
                    <span className="text-[11px] text-[var(--text-muted)] self-center">
                      +{linkedCalcs.length - 10} more
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
