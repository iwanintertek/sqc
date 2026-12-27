import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { SheetData } from 'write-excel-file/browser';
import { monthLabel, monthWeeks, SCHEDULE_LABELS, ScheduleEntry, ScheduleStatus, WEEKDAYS } from './schedule';
import { localToday } from './parse';
import { fitText } from './pdfText';

export interface ScheduleExportInput {
  year: number;
  month: number;
  entries: ScheduleEntry[];
  /** Keterangan filter aktif, mis. "Semua departemen". */
  filterLabel: string;
}

const NAVY: [number, number, number] = [19, 52, 88];
const COLOR: Record<ScheduleStatus, [number, number, number]> = {
  OVERDUE: [185, 28, 28],
  PLANNED: [146, 94, 10],
  DONE: [4, 120, 87]
};
const HEX: Record<ScheduleStatus, string> = { OVERDUE: '#B91C1C', PLANNED: '#925E0A', DONE: '#047857' };
const HEAD = ['Tanggal', 'Status', 'ID QC', 'Departemen', 'Sampel / Kontrol', 'Parameter', 'Frekuensi', 'Uji Terakhir', 'Jatuh Tempo'];

const fileName = (i: ScheduleExportInput, ext: string) => `Kalender_SQC_${i.year}-${String(i.month + 1).padStart(2, '0')}.${ext}`;
const byDate = (entries: ScheduleEntry[]) => {
  const map = new Map<string, ScheduleEntry[]>();
  entries.forEach((e) => map.set(e.date, [...(map.get(e.date) || []), e]));
  return map;
};
const dueText = (e: ScheduleEntry) => e.dueDate || (e.status === 'OVERDUE' ? 'Belum pernah diuji' : '-');

/** Halaman 1: kalender bulanan. Halaman berikutnya: daftar lengkap. */
export function exportSchedulePDF(input: ScheduleExportInput): void {
  const { year, month, entries, filterLabel } = input;
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const W = 297;
  const M = 10;
  const days = byDate(entries);

  const title = (sub: string) => {
    doc.setFont('helvetica', 'bold').setFontSize(13).setTextColor(...NAVY);
    doc.text(`KALENDER PENGUJIAN SQC - ${monthLabel(year, month).toUpperCase()}`, M, 14);
    doc.setFont('helvetica', 'normal').setFontSize(8).setTextColor(100, 116, 139);
    doc.text(`${sub}  |  ${filterLabel}  |  Dicetak ${new Date().toLocaleString('id-ID')}`, M, 19);
  };

  title('Ringkasan bulanan');
  const weeks = monthWeeks(year, month);
  const top = 23;
  const headH = 6;
  const colW = (W - 2 * M) / 7;
  const rowH = (200 - top - headH) / weeks.length;
  const lineH = 3.1;
  const maxLines = Math.floor((rowH - 6) / lineH);

  WEEKDAYS.forEach((d, i) => {
    doc.setFillColor(...NAVY).rect(M + i * colW, top, colW, headH, 'F');
    doc.setFont('helvetica', 'bold').setFontSize(8).setTextColor(255, 255, 255);
    doc.text(d, M + (i + 0.5) * colW, top + 4.1, { align: 'center' });
  });
  weeks.forEach((week, w) =>
    week.forEach((date, i) => {
      const x = M + i * colW;
      const y = top + headH + w * rowH;
      doc.setDrawColor(203, 213, 225).setLineWidth(0.25);
      if (!date) doc.setFillColor(245, 247, 250);
      else if (date === localToday()) doc.setFillColor(255, 248, 225);
      else doc.setFillColor(255, 255, 255);
      doc.rect(x, y, colW, rowH, 'FD');
      if (!date) return;
      doc.setFont('helvetica', 'bold').setFontSize(8).setTextColor(...NAVY);
      doc.text(String(Number(date.slice(8))), x + 1.5, y + 3.6);
      const list = days.get(date) || [];
      const shown = list.length > maxLines ? list.slice(0, maxLines - 1) : list;
      doc.setFont('helvetica', 'normal').setFontSize(5.8);
      shown.forEach((e, k) => {
        doc.setTextColor(...COLOR[e.status]);
        const text = fitText(doc, `${e.sample}: ${e.parameter}`, colW - 4.5);
        doc.setFillColor(...COLOR[e.status]).circle(x + 2, y + 6.3 + k * lineH, 0.6, 'F');
        doc.text(text, x + 3.4, y + 7 + k * lineH);
      });
      if (list.length > shown.length) {
        doc.setFont('helvetica', 'italic').setTextColor(71, 85, 105);
        doc.text(`+${list.length - shown.length} lainnya (lihat daftar)`, x + 1.5, y + 7 + shown.length * lineH);
      }
    })
  );
  let lx = M;
  (['OVERDUE', 'PLANNED', 'DONE'] as ScheduleStatus[]).forEach((s) => {
    const label = `${SCHEDULE_LABELS[s]} (${entries.filter((e) => e.status === s).length})`;
    doc.setFillColor(...COLOR[s]).circle(lx + 1, 203.2, 0.9, 'F');
    doc.setFont('helvetica', 'normal').setFontSize(7).setTextColor(51, 65, 85).text(label, lx + 3, 204);
    lx += doc.getTextWidth(label) + 9;
  });

  if (entries.length) {
    doc.addPage();
    autoTable(doc, {
      startY: 23,
      margin: { left: M, right: M, top: 23, bottom: 12 },
      theme: 'grid',
      head: [HEAD],
      body: entries.map((e) => [
        e.date, SCHEDULE_LABELS[e.status], e.code, e.department, e.sample, e.parameter, e.frequency, e.lastTestDate || '-', dueText(e)
      ]),
      styles: { fontSize: 7, cellPadding: 1.4, lineColor: [203, 213, 225], lineWidth: 0.2, textColor: [30, 41, 59] },
      headStyles: { fillColor: NAVY, textColor: [255, 255, 255], fontStyle: 'bold' },
      didParseCell: (d) => {
        if (d.section === 'body' && d.column.index === 1) {
          d.cell.styles.textColor = COLOR[entries[d.row.index].status];
          d.cell.styles.fontStyle = 'bold';
        }
      },
      didDrawPage: () => title('Daftar pengujian')
    });
  }
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal').setFontSize(7).setTextColor(100, 116, 139);
    doc.text(`Halaman ${p} dari ${pages}`, W - M, 204, { align: 'right' });
  }
  doc.save(fileName(input, 'pdf'));
}

/** Lembar "Daftar" (satu baris per uji) dan "Kalender" (tampilan bulanan). */
export async function exportScheduleExcel(input: ScheduleExportInput): Promise<void> {
  const { year, month, entries, filterLabel } = input;
  const { default: writeXlsxFile } = await import('write-excel-file/browser');
  const head = (value: string) => ({ value, fontWeight: 'bold' as const, textColor: '#FFFFFF', backgroundColor: '#133458' });
  const heading = [{ value: `Kalender Pengujian SQC - ${monthLabel(year, month)} (${filterLabel})`, fontWeight: 'bold' as const, fontSize: 14 }];
  // Tanggal ditulis sebagai tipe tanggal Excel supaya bisa diurutkan dan difilter.
  const dateCell = (iso: string | null) =>
    iso ? { value: new Date(`${iso}T00:00:00Z`), type: Date, format: 'yyyy-mm-dd', align: 'left' as const } : null;

  const list: SheetData = [
    heading,
    HEAD.map(head),
    ...entries.map((e) => [
      dateCell(e.date),
      { value: SCHEDULE_LABELS[e.status], textColor: HEX[e.status], fontWeight: 'bold' as const },
      e.code,
      e.department,
      e.sample,
      e.parameter,
      e.frequency,
      dateCell(e.lastTestDate),
      e.dueDate ? dateCell(e.dueDate) : dueText(e)
    ])
  ];

  const days = byDate(entries);
  const calendar: SheetData = [
    heading,
    WEEKDAYS.map(head),
    ...monthWeeks(year, month).map((week) =>
      week.map((date) => {
        if (!date) return { value: '', backgroundColor: '#F1F5F9' };
        const lines = (days.get(date) || []).map((e) => `[${SCHEDULE_LABELS[e.status]}] ${e.sample}: ${e.parameter}`);
        // Batas satu sel Excel 32.767 karakter dan tinggi baris 409pt; daftar lengkap ada di lembar pertama.
        const shown = lines.length > 15 ? [...lines.slice(0, 14), `+${lines.length - 14} lainnya (lihat lembar Daftar)`] : lines;
        return {
          value: [String(Number(date.slice(8))), ...shown].join('\n'),
          wrap: true,
          alignVertical: 'top' as const,
          borderStyle: 'thin' as const,
          borderColor: '#CBD5E1'
        };
      })
    )
  ];

  await writeXlsxFile([
    { data: list, sheet: 'Daftar', stickyRowsCount: 2, orientation: 'landscape', columns: [12, 12, 12, 16, 28, 38, 12, 14, 18].map((width) => ({ width })) },
    { data: calendar, sheet: 'Kalender', stickyRowsCount: 2, orientation: 'landscape', columns: WEEKDAYS.map(() => ({ width: 34 })) }
  ]).toFile(fileName(input, 'xlsx'));
}

