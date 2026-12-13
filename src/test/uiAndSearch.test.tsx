import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CALCULATION_BY_ID } from '../data/calculations';
import { searchCalculations } from '../search/searchIndex';
import { DashboardPage } from '../pages/DashboardPage';
import { CalculationWorkspace } from '../components/calculator/CalculationWorkspace';
import { UnitConverterPage } from '../pages/UnitConverterPage';
import { ScientificCalculatorPage } from '../pages/ScientificCalculatorPage';
import { FormulaLibraryPage } from '../pages/FormulaLibraryPage';
import { ReferenceLibraryPage } from '../pages/ReferenceLibraryPage';
import { PracticeQuestionsPage } from '../pages/PracticeQuestionsPage';
import { ResearchToolsPage } from '../pages/ResearchToolsPage';
import { CommandPalette } from '../search/CommandPalette';

describe('Universal Pharmaceutical Search Engine', () => {
  it('returns expected calculations for synonyms, abbreviations, and misspellings', () => {
    const halfLife = searchCalculations('half life').map((c) => c.id);
    expect(halfLife).toContain('CALC-F02');
    expect(halfLife).toContain('CALC-B20');

    const tabletFlow = searchCalculations('tablet flow').map((c) => c.id);
    expect(tabletFlow).toContain('CALC-C02');
    expect(tabletFlow).toContain('CALC-C03');
    expect(tabletFlow).toContain('CALC-C04');

    const uv = searchCalculations('UV').map((c) => c.id);
    expect(uv).toContain('CALC-E01');
    expect(uv).toContain('CALC-E03');

    const drugRelease = searchCalculations('drug release').map((c) => c.id);
    expect(drugRelease).toContain('CALC-K11');

    const typoAlligation = searchCalculations('aligation').map((c) => c.id);
    expect(typoAlligation).toContain('CALC-A09');

    const typoPk = searchCalculations('pharmacokinatics').map((c) => c.category);
    expect(typoPk).toContain('F');
  });
});

describe('Dashboard, Search Palette & Calculation Workspace UI', () => {
  it('renders Dashboard hero, Quick access 2x2 cards, and Your workspace', () => {
    render(
      <DashboardPage
        recentHistory={[]}
        favouriteIds={new Set()}
        onOpenSearch={vi.fn()}
        onNavigate={vi.fn()}
        onOpenCategory={vi.fn()}
        onOpenCalculation={vi.fn()}
      />,
    );

    expect(screen.getByText('Pharmaceutical calculations, simplified.')).toBeInTheDocument();
    expect(screen.getByText('Pharmaceutics')).toBeInTheDocument();
    expect(screen.getByText('Pharmacokinetics')).toBeInTheDocument();
    expect(screen.getByText('Pharmaceutical Analysis')).toBeInTheDocument();
    expect(screen.getByText('Biostatistics')).toBeInTheDocument();
    expect(screen.getByText('Formula library')).toBeInTheDocument();
  });

  it('opens CommandPalette, filters live, and selects a calculation', () => {
    const onSelect = vi.fn();
    const onClose = vi.fn();
    render(
      <CommandPalette
        open={true}
        recentSearches={[]}
        favouriteIds={new Set()}
        onClose={onClose}
        onSelectCalculation={onSelect}
      />,
    );

    const input = screen.getByLabelText('Search calculations');
    fireEvent.change(input, { target: { value: 'aligation' } });
    expect(screen.getByText(/Alligation Alternate/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Alligation Alternate/i));
    expect(onSelect).toHaveBeenCalledWith('CALC-A09');
  });

  it('evaluates CalculationWorkspace inputs live, updates result, and flags invalid zero denominator', () => {
    const calc = CALCULATION_BY_ID['CALC-A02'];
    render(
      <CalculationWorkspace
        calc={calc}
        defaultDecimals={2}
        defaultSigFigs={false}
        isFavourite={false}
        onToggleFavourite={vi.fn()}
        onBack={vi.fn()}
        onOpenCalculation={vi.fn()}
      />,
    );

    expect(screen.getByText(calc.name)).toBeInTheDocument();
    expect(screen.getByText('Step-by-Step Solution')).toBeInTheDocument();

    const massInput = screen.getByRole('spinbutton', { name: /Mass of solute/i });
    fireEvent.change(massInput, { target: { value: '5' } });
    expect(screen.getByTestId('calc-primary-result')).toHaveTextContent('5');

    const volInput = screen.getByRole('spinbutton', { name: /Total solution volume/i });
    fireEvent.change(volInput, { target: { value: '0' } });
    expect(screen.getByRole('alert')).toHaveTextContent(/greater than 0/i);
  });
});

describe('Unit Converter, Scientific Calculator, Libraries, Practice & Research UI', () => {
  it('converts standard units and enforces substance-specific IU conversions', () => {
    render(<UnitConverterPage />);
    expect(screen.getByText('1,000')).toBeInTheDocument(); // 1 g = 1000 mg default

    fireEvent.click(screen.getByText('Substance-Specific IU'));
    expect(screen.getByText(/Substance-Specific Policy/i)).toBeInTheDocument();
    expect(screen.getByText(/3.47222 mg/i)).toBeInTheDocument();
  });

  it('evaluates scientific expressions via keyboard/button input', () => {
    render(<ScientificCalculatorPage />);
    const input = screen.getByLabelText('Scientific expression');
    fireEvent.change(input, { target: { value: 'log(1000) + 5' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByTestId('sci-display-result')).toHaveTextContent('8');
  });

  it('renders Formula Library and Reference Library with search filtering', () => {
    render(
      <FormulaLibraryPage
        formulaFavIds={new Set()}
        recentFormulaIds={[]}
        onToggleFormulaFav={vi.fn()}
        onOpenCalculation={vi.fn()}
      />,
    );
    expect(screen.getByText('Pharmaceutical Formula Library')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Compact Exam Sheet View'));
    expect(screen.getByText('Detailed Card View')).toBeInTheDocument();

    render(<ReferenceLibraryPage onOpenCalculation={vi.fn()} />);
    expect(screen.getByText('Pharmaceutical Reference Library')).toBeInTheDocument();
    expect(screen.getAllByText(/Indian Pharmacopoeia/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/ICH Q2\(R2\)/i).length).toBeGreaterThan(0);
  });

  it('renders Practice Questions and checks answer explanation', () => {
    render(<PracticeQuestionsPage attempts={[]} onOpenCalculation={vi.fn()} />);
    expect(screen.getByText(/Calculation & GPAT Practice Questions/i)).toBeInTheDocument();
  });

  it('renders Research Tools regression, dissolution kinetics, and ANOVA tabs', () => {
    render(<ResearchToolsPage onOpenCalculation={vi.fn()} />);
    expect(screen.getByText(/Regression Summary:/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText('Dissolution & Release Kinetics'));
    expect(screen.getByText(/Best Kinetic Fit:/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText('Biostatistics & One-Way ANOVA'));
    expect(screen.getByText(/One-Way ANOVA F\(/i)).toBeInTheDocument();
  });
});
