import { Suspense, lazy, useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { CALCULATION_BY_ID } from './data/calculations';
import {
  DEFAULT_PREFS,
  db,
  getPreferences,
  toggleCalculationFavourite,
  toggleFormulaFavourite,
  updatePreferences,
} from './db/dexieDb';
import { Sidebar } from './components/layout/Sidebar';
import { TopNav } from './components/layout/TopNav';
import { CommandPalette } from './search/CommandPalette';
import { DashboardPage } from './pages/DashboardPage';
import type { AppPage, CategoryCode } from './types/pharma';

const CalculationsPage = lazy(() =>
  import('./pages/CalculationsPage').then((m) => ({ default: m.CalculationsPage })),
);
const CalculationWorkspace = lazy(() =>
  import('./components/calculator/CalculationWorkspace').then((m) => ({ default: m.CalculationWorkspace })),
);
const SubjectsPage = lazy(() =>
  import('./pages/SubjectsPage').then((m) => ({ default: m.SubjectsPage })),
);
const FormulaLibraryPage = lazy(() =>
  import('./pages/FormulaLibraryPage').then((m) => ({ default: m.FormulaLibraryPage })),
);
const ReferenceLibraryPage = lazy(() =>
  import('./pages/ReferenceLibraryPage').then((m) => ({ default: m.ReferenceLibraryPage })),
);
const UnitConverterPage = lazy(() =>
  import('./pages/UnitConverterPage').then((m) => ({ default: m.UnitConverterPage })),
);
const ScientificCalculatorPage = lazy(() =>
  import('./pages/ScientificCalculatorPage').then((m) => ({ default: m.ScientificCalculatorPage })),
);
const LearningCentrePage = lazy(() =>
  import('./pages/LearningCentrePage').then((m) => ({ default: m.LearningCentrePage })),
);
const PracticeQuestionsPage = lazy(() =>
  import('./pages/PracticeQuestionsPage').then((m) => ({ default: m.PracticeQuestionsPage })),
);
const HistoryPage = lazy(() =>
  import('./pages/HistoryFavouritesPages').then((m) => ({ default: m.HistoryPage })),
);
const FavouritesPage = lazy(() =>
  import('./pages/HistoryFavouritesPages').then((m) => ({ default: m.FavouritesPage })),
);
const ResearchToolsPage = lazy(() =>
  import('./pages/ResearchToolsPage').then((m) => ({ default: m.ResearchToolsPage })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsAboutPages').then((m) => ({ default: m.SettingsPage })),
);
const AboutPage = lazy(() =>
  import('./pages/SettingsAboutPages').then((m) => ({ default: m.AboutPage })),
);

export function App() {
  const [page, setPage] = useState<AppPage>('dashboard');
  const [previousPage, setPreviousPage] = useState<AppPage>('calculations');
  const [activeCalcId, setActiveCalcId] = useState<string>('CALC-A02');
  const [categoryFilter, setCategoryFilter] = useState<CategoryCode | 'ALL'>('ALL');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const prefs = useLiveQuery(() => getPreferences(), [], DEFAULT_PREFS);
  const history = useLiveQuery(() => db.history.orderBy('timestamp').reverse().toArray(), [], []);
  const favRows = useLiveQuery(() => db.favourites.toArray(), [], []);
  const formulaFavRows = useLiveQuery(() => db.formulaFavourites.toArray(), [], []);
  const recentFormulaRows = useLiveQuery(() => db.recentFormulas.orderBy('viewedAt').reverse().toArray(), [], []);
  const quizAttempts = useLiveQuery(() => db.quizAttempts.toArray(), [], []);

  const favouriteIds = new Set(favRows.map((f) => f.calcId));
  const formulaFavIds = new Set(formulaFavRows.map((f) => f.formulaId));
  const recentFormulaIds = recentFormulaRows.map((f) => f.formulaId);

  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [prefs.theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = (nextPage: AppPage) => {
    if (nextPage === 'calculations') setCategoryFilter('ALL');
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCategory = (code: CategoryCode) => {
    setCategoryFilter(code);
    setPage('calculations');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCalculation = (calcId: string) => {
    if (page !== 'calculation-detail') setPreviousPage(page);
    setActiveCalcId(calcId);
    setPage('calculation-detail');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeCalc = CALCULATION_BY_ID[activeCalcId];

  return (
    <div className="flex min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <Sidebar
        currentPage={page}
        collapsed={prefs.sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onNavigate={navigate}
        onToggleCollapse={() => void updatePreferences({ sidebarCollapsed: !prefs.sidebarCollapsed })}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <TopNav
          theme={prefs.theme}
          recentHistory={history}
          favouriteCount={favouriteIds.size}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onNavigate={navigate}
          onOpenCalculation={openCalculation}
          onToggleTheme={() =>
            void updatePreferences({ theme: prefs.theme === 'dark' ? 'light' : 'dark' })
          }
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Suspense
            fallback={
              <div className="mx-auto max-w-4xl py-16 text-center text-sm text-[var(--text-muted)]">
                Loading module...
              </div>
            }
          >
            {page === 'dashboard' && (
              <DashboardPage
                recentHistory={history}
                favouriteIds={favouriteIds}
                onOpenSearch={() => setSearchOpen(true)}
                onNavigate={navigate}
                onOpenCategory={openCategory}
                onOpenCalculation={openCalculation}
              />
            )}

            {page === 'calculations' && (
              <CalculationsPage
                key={categoryFilter}
                initialCategory={categoryFilter}
                favouriteIds={favouriteIds}
                onToggleFavourite={(id) => void toggleCalculationFavourite(id)}
                onOpenCalculation={openCalculation}
              />
            )}

            {page === 'calculation-detail' && activeCalc && (
              <CalculationWorkspace
                calc={activeCalc}
                defaultDecimals={prefs.decimals}
                defaultSigFigs={prefs.useSigFigs}
                isFavourite={favouriteIds.has(activeCalc.id)}
                onToggleFavourite={(id) => void toggleCalculationFavourite(id)}
                onBack={() => navigate(previousPage)}
                onOpenCalculation={openCalculation}
              />
            )}

            {page === 'subjects' && (
              <SubjectsPage onOpenCategory={openCategory} onOpenCalculation={openCalculation} />
            )}

            {page === 'formula-library' && (
              <FormulaLibraryPage
                formulaFavIds={formulaFavIds}
                recentFormulaIds={recentFormulaIds}
                onToggleFormulaFav={(id) => void toggleFormulaFavourite(id)}
                onOpenCalculation={openCalculation}
              />
            )}

            {page === 'reference-library' && (
              <ReferenceLibraryPage onOpenCalculation={openCalculation} />
            )}

            {page === 'unit-converter' && <UnitConverterPage />}

            {page === 'scientific-calculator' && <ScientificCalculatorPage />}

            {page === 'learning-centre' && (
              <LearningCentrePage onOpenCalculation={openCalculation} onNavigate={navigate} />
            )}

            {page === 'practice-questions' && (
              <PracticeQuestionsPage attempts={quizAttempts} onOpenCalculation={openCalculation} />
            )}

            {page === 'history' && (
              <HistoryPage history={history} onOpenCalculation={openCalculation} />
            )}

            {page === 'favourites' && (
              <FavouritesPage
                favouriteIds={favouriteIds}
                onToggleFavourite={(id) => void toggleCalculationFavourite(id)}
                onOpenCalculation={openCalculation}
              />
            )}

            {page === 'research-tools' && (
              <ResearchToolsPage onOpenCalculation={openCalculation} />
            )}

            {page === 'settings' && (
              <SettingsPage
                prefs={prefs}
                onUpdatePrefs={async (patch) => {
                  await updatePreferences(patch);
                }}
              />
            )}

            {page === 'about' && <AboutPage />}
          </Suspense>
        </main>
      </div>

      <CommandPalette
        open={searchOpen}
        recentSearches={prefs.recentSearches}
        favouriteIds={favouriteIds}
        onClose={() => setSearchOpen(false)}
        onSelectCalculation={openCalculation}
      />
    </div>
  );
}

export default App;
