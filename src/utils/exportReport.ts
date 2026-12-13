import { jsPDF } from 'jspdf';
import type { CalculationDef, CalculationOutput } from '../types/pharma';
import { formatNumber } from '../engine/unitConverter';

export function downloadTextFile(filename: string, content: string, mimeType = 'text/csv;charset=utf-8;'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportCalculationCsv(
  calc: CalculationDef,
  inputs: Record<string, string | number>,
  units: Record<string, string>,
  output: CalculationOutput,
  decimals: number,
  useSigFigs: boolean,
): void {
  const rows: string[][] = [
    ['PharmaCalc Pro Calculation Report'],
    ['Calculation ID', calc.id],
    ['Calculation Name', calc.name],
    ['Subject', calc.subject],
    ['Formula', calc.formulaPlain],
    [],
    ['Input Parameter', 'Symbol', 'Value', 'Unit'],
    ...calc.variables.map((v) => [v.label, v.symbol, String(inputs[v.key] ?? ''), units[v.key] || v.defaultUnit]),
    [],
    ['Result', `${formatNumber(output.value, decimals, useSigFigs)} ${output.unit}`],
    ...(output.secondary?.map((s) => [s.label, `${s.value} ${s.unit ?? ''}`.trim()]) ?? []),
    [],
    ['Step', 'Title', 'Detail'],
    ...output.steps.map((st) => [String(st.stepNumber), st.title, st.content]),
  ];

  const csv = rows
    .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\r\n');
  downloadTextFile(`${calc.id.toLowerCase()}-report.csv`, csv);
}

export function exportCalculationPdf(
  calc: CalculationDef,
  inputs: Record<string, string | number>,
  units: Record<string, string>,
  output: CalculationOutput,
  decimals: number,
  useSigFigs: boolean,
): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 44;
  const maxWidth = 505;
  let y = 50;

  const addWrapped = (text: string, size = 10, bold = false, gap = 14) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    for (const line of lines) {
      if (y > 780) {
        doc.addPage();
        y = 50;
      }
      doc.text(line, margin, y);
      y += size + 3;
    }
    y += gap - size;
  };

  addWrapped(`PharmaCalc Pro — ${calc.id}: ${calc.name}`, 14, true, 20);
  addWrapped(`Subject: ${calc.subject} (${calc.semester}) | Difficulty: ${calc.difficulty}`, 9, false, 16);
  if (calc.clinicalWarning) {
    addWrapped(`NOTICE: ${calc.clinicalWarning}`, 9, true, 16);
  }
  addWrapped(`Formula: ${calc.formulaPlain}`, 10, true, 18);

  addWrapped('Inputs:', 11, true, 14);
  for (const v of calc.variables) {
    addWrapped(`• ${v.label} (${v.symbol}): ${inputs[v.key] ?? ''} ${units[v.key] || v.defaultUnit}`, 10, false, 12);
  }
  y += 6;

  addWrapped(
    `Final Result: ${formatNumber(output.value, decimals, useSigFigs)} ${output.unit}`,
    12,
    true,
    16,
  );
  if (output.secondary?.length) {
    for (const s of output.secondary) {
      addWrapped(`• ${s.label}: ${s.value} ${s.unit ?? ''}`.trim(), 10, false, 12);
    }
  }
  y += 6;

  addWrapped('Step-by-Step Solution:', 11, true, 14);
  for (const st of output.steps) {
    addWrapped(`${st.stepNumber}. ${st.title}: ${st.content}`, 9.5, false, 13);
  }

  y += 8;
  addWrapped(`Generated locally by PharmaCalc Pro on ${new Date().toLocaleString()}`, 8, false, 10);
  doc.save(`${calc.id.toLowerCase()}-report.pdf`);
}
