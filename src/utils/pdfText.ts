import type jsPDF from 'jspdf';

/** Potong teks satu baris dengan "..." agar muat selebar maxWidth (mengikuti font yang sedang aktif). */
export function fitText(doc: jsPDF, text: string, maxWidth: number): string {
  if (doc.getTextWidth(text) <= maxWidth) return text;
  let n = text.length;
  while (n > 1 && doc.getTextWidth(`${text.slice(0, n)}...`) > maxWidth) n--;
  return `${text.slice(0, n).trimEnd()}...`;
}
