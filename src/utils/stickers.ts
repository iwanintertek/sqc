import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import type { ItemCode } from '../types/sqc';
import { fitText } from './pdfText';

/** Isi QR hanya ID-nya, supaya scanner USB, kamera, dan barcode buatan sendiri menghasilkan teks yang sama. */
export const itemQrDataUrl = (code: string) => QRCode.toDataURL(code, { margin: 1, width: 320, errorCorrectionLevel: 'M' });

const LABEL_W = 60;
const LABEL_H = 30;

/** QR sebagai kotak vektor: tajam di printer label dan ukuran file tetap kecil. */
function drawQr(doc: jsPDF, code: string, x: number, y: number, size: number) {
  const { modules } = QRCode.create(code, { errorCorrectionLevel: 'M' });
  const cell = size / modules.size;
  doc.setFillColor(0, 0, 0);
  for (let r = 0; r < modules.size; r++) {
    for (let c = 0; c < modules.size; c++) {
      if (!modules.get(r, c)) continue;
      // Gabungkan modul gelap berurutan supaya tidak ada celah tipis di antaranya.
      let end = c + 1;
      while (end < modules.size && modules.get(r, end)) end++;
      doc.rect(x + c * cell, y + r * cell, (end - c) * cell, cell + 0.02, 'F');
      c = end;
    }
  }
}

function drawLabel(doc: jsPDF, item: ItemCode, x: number, y: number) {
  const qr = 22;
  drawQr(doc, item.code, x + 3, y + (LABEL_H - qr) / 2, qr);
  const tx = x + qr + 6;
  const tw = LABEL_W - qr - 8;
  doc.setTextColor(0, 0, 0).setFont('helvetica', 'bold').setFontSize(11).text(item.code, tx, y + 7.5);
  let ty = y + 11.5;
  const write = (text: string, size: number, style: 'bold' | 'normal', max: number) => {
    doc.setFont('helvetica', style).setFontSize(size);
    const all = doc.splitTextToSize(text, tw) as string[];
    const lines = all.slice(0, max);
    if (all.length > max) lines[max - 1] = fitText(doc, all.slice(max - 1).join(' '), tw);
    lines.forEach((l) => {
      doc.text(l, tx, ty);
      ty += size * 0.42;
    });
    ty += 0.8;
  };
  write(item.parameter, 7, 'bold', 2);
  write(item.sample, 6.5, 'normal', 2);
  write(item.department, 6, 'normal', 1);
}

/** Satu stiker 60 x 30 mm (printer label). */
export function downloadSticker(item: ItemCode): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: [LABEL_W, LABEL_H] });
  drawLabel(doc, item, 0, 0);
  doc.save(`Stiker_${item.code}.pdf`);
}

/** Banyak stiker di kertas A4 (3 x 9 per halaman) dengan garis potong. */
export function downloadStickerSheet(items: ItemCode[]): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  const cols = 3;
  const rows = 9;
  for (const [i, item] of items.entries()) {
    const n = i % (cols * rows);
    if (i > 0 && n === 0) doc.addPage();
    const x = 15 + (n % cols) * LABEL_W;
    const y = 13.5 + Math.floor(n / cols) * LABEL_H;
    doc.setDrawColor(200, 200, 200).setLineWidth(0.1).rect(x, y, LABEL_W, LABEL_H);
    drawLabel(doc, item, x, y);
  }
  doc.save(`Stiker_SQC_${items.length}_label.pdf`);
}
