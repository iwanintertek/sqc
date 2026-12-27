import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { QCDataPoint, QCStats, WestgardRuleViolation, PDFSignOffConfig } from '../types/sqc';

/**
 * Creates a laboratory badge logo on a hidden canvas and returns base64 PNG data URL
 */
function createLabLogoDataUrl(): string {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 240;
    canvas.height = 120;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    // Clean white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Modern Lab Badge Symbol (Navy + Yellow/Gold)
    ctx.fillStyle = '#133458';
    ctx.beginPath();
    ctx.roundRect(14, 18, 54, 84, 8);
    ctx.fill();

    // Gold accent curve inside badge
    ctx.fillStyle = '#FFCC4D';
    ctx.beginPath();
    ctx.arc(41, 46, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SQC', 41, 78);

    // Text logo
    ctx.fillStyle = '#133458';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('VECTOR', 82, 50);

    ctx.fillStyle = '#FFCC4D';
    ctx.fillRect(82, 56, 130, 4);

    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('LABORATORIES', 82, 78);

    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('QUALITY ASSURANCE SYSTEM', 82, 94);

    return canvas.toDataURL('image/png');
  } catch (e) {
    return '';
  }
}

export function generateQCReportPDF(
  department: string,
  sample: string,
  parameter: string,
  frequency: string,
  stats: QCStats,
  dataPoints: QCDataPoint[],
  pointViolations: Map<number, WestgardRuleViolation[]>,
  config: PDFSignOffConfig
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 10;
  const contentWidth = pageWidth - margin * 2; // 190mm

  // Colors
  const navyColor: [number, number, number] = [19, 52, 88];      // #133458
  const goldColor: [number, number, number] = [255, 204, 77];    // #FFCC4D
  const darkTextColor: [number, number, number] = [30, 41, 59];  // #1e293b
  const slateBorder: [number, number, number] = [203, 213, 225]; // #cbd5e1

  // ==========================================
  // 1. HEADER (3 Kolom: Logo, Judul, Dok Metadata)
  // ==========================================
  const headerTop = 10;
  const headerHeight = 22;

  // Box border keliling header
  doc.setDrawColor(...slateBorder);
  doc.setLineWidth(0.4);
  doc.rect(margin, headerTop, contentWidth, headerHeight);

  // Kolom 1: Logo Box (Kiri: 38mm)
  const logoWidth = 38;
  doc.line(margin + logoWidth, headerTop, margin + logoWidth, headerTop + headerHeight);

  const logoDataUrl = createLabLogoDataUrl();
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'PNG', margin + 2, headerTop + 2, logoWidth - 4, headerHeight - 4);
    } catch (e) {
      // Fallback text jika addImage gagal
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...navyColor);
      doc.text('LAB SQC', margin + logoWidth / 2, headerTop + headerHeight / 2, { align: 'center' });
    }
  }

  // Kolom 3: Metadata Dokumen (Kanan: 50mm)
  const metaWidth = 50;
  const metaLeft = margin + contentWidth - metaWidth;
  doc.line(metaLeft, headerTop, metaLeft, headerTop + headerHeight);

  // Garis horizontal pembagi kolom metadata
  const metaRowH = headerHeight / 4;
  for (let r = 1; r < 4; r++) {
    doc.line(metaLeft, headerTop + metaRowH * r, margin + contentWidth, headerTop + metaRowH * r);
  }
  // Garis vertikal pemisah label & nilai
  doc.line(metaLeft + 20, headerTop, metaLeft + 20, headerTop + headerHeight);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...navyColor);

  const metaItems = [
    { label: 'No. Dok', val: config.docNo || 'FRM/PET/CHE-202' },
    { label: 'Revisi', val: config.revision || '00' },
    { label: 'Tgl Terbit', val: config.effectiveDate || new Date().toISOString().split('T')[0] },
    { label: 'Halaman', val: config.pageNumber || '1 dari 1' }
  ];

  metaItems.forEach((m, idx) => {
    const yPos = headerTop + metaRowH * idx + metaRowH / 2 + 1;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...navyColor);
    doc.text(m.label, metaLeft + 2, yPos);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...darkTextColor);
    doc.text(m.val, metaLeft + 22, yPos);
  });

  // Kolom 2: Judul Formulir (Tengah)
  const centerLeft = margin + logoWidth;
  const centerWidth = metaLeft - centerLeft;
  const centerX = centerLeft + centerWidth / 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...navyColor);
  doc.text('PETA KENDALI KUALITAS MUTU (SQC)', centerX, headerTop + 6.5, { align: 'center' });

  doc.setFontSize(8);
  doc.setTextColor(217, 119, 6); // Amber/Gold tone
  doc.text('LEVEY-JENNINGS CHART & EVALUASI MULTI-ATURAN WESTGARD', centerX, headerTop + 12, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('DIVISI KUALITAS MUTU & JAMINAN LABORATORIUM PENGUJIAN', centerX, headerTop + 17, { align: 'center' });

  // ==========================================
  // 2. TABEL SPESIFIKASI PARAMETER & BATAS KONTROL
  // ==========================================
  let currentY = headerTop + headerHeight + 3;

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      fontSize: 7.5,
      cellPadding: 1.5,
      textColor: darkTextColor,
      lineColor: slateBorder,
      lineWidth: 0.25
    },
    headStyles: {
      fillColor: navyColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center'
    },
    body: [
      [
        { content: 'Departemen:', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: department },
        { content: 'Frekuensi Uji:', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: frequency },
        { content: 'Mean (Target):', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: `${stats.mean.toFixed(2)}`, styles: { fontStyle: 'bold' } }
      ],
      [
        { content: 'Sampel / Kontrol:', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: sample },
        { content: 'Jumlah Data (N):', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: `${dataPoints.length} run` },
        { content: 'Std Deviasi (SD):', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: `${stats.sd.toFixed(2)}` }
      ],
      [
        { content: 'Parameter Analisis:', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: parameter, styles: { fontStyle: 'bold', textColor: navyColor } },
        { content: 'Tgl Cetak / Export:', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: new Date().toLocaleString('id-ID') },
        { content: 'Koef. Variasi (%CV):', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: `${stats.cv.toFixed(2)} %` }
      ],
      [
        { content: 'Batas Peringatan (±2SD):', styles: { fontStyle: 'bold', fillColor: [254, 243, 199] } },
        { content: `${stats.lwl.toFixed(2)}  s/d  ${stats.uwl.toFixed(2)}`, styles: { textColor: [180, 83, 9] } },
        { content: 'Batas Kontrol (±3SD):', styles: { fontStyle: 'bold', fillColor: [254, 226, 226] } },
        { content: `${stats.lcl.toFixed(2)}  s/d  ${stats.ucl.toFixed(2)}`, styles: { textColor: [185, 28, 28], fontStyle: 'bold' } },
        { content: 'Rentang Min - Max:', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
        { content: `${stats.min.toFixed(2)}  -  ${stats.max.toFixed(2)}` }
      ]
    ]
  });

  currentY = (doc as any).lastAutoTable.finalY + 3;

  // ==========================================
  // 3. GRAFIK VEKTOR LEVEY-JENNINGS
  // ==========================================
  const chartHeight = 50;
  const chartWidth = contentWidth;
  const chartX = margin;
  const chartY = currentY;

  // Chart outer frame
  doc.setFillColor(255, 255, 255);
  doc.rect(chartX, chartY, chartWidth, chartHeight, 'F');
  doc.setDrawColor(...slateBorder);
  doc.setLineWidth(0.3);
  doc.rect(chartX, chartY, chartWidth, chartHeight, 'D');

  // Chart Title bar
  doc.setFillColor(241, 245, 249);
  doc.rect(chartX, chartY, chartWidth, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...navyColor);
  doc.text(`KURVA KENDALI LEVEY-JENNINGS: ${parameter.toUpperCase()}`, chartX + 3, chartY + 3.8);

  const plotMarginLeft = 28; // space for Y-axis labels
  const plotMarginRight = 6;
  const plotMarginTop = 7;
  const plotMarginBottom = 7;

  const plotX = chartX + plotMarginLeft;
  const plotY = chartY + plotMarginTop;
  const plotW = chartWidth - plotMarginLeft - plotMarginRight;
  const plotH = chartHeight - plotMarginTop - plotMarginBottom;

  // Dynamic Y range: ±3.5 SD
  const effectiveSD = stats.sd > 0 ? stats.sd : 1;
  const yMin = stats.mean - 3.5 * effectiveSD;
  const yMax = stats.mean + 3.5 * effectiveSD;
  const yRange = yMax - yMin;

  const valToY = (val: number): number => {
    const ratio = (val - yMin) / yRange;
    return plotY + plotH - ratio * plotH;
  };

  // Garis referensi Levey-Jennings
  const refLines = [
    { label: '+3SD (UCL)', sd: '+3s', val: stats.ucl, color: [220, 38, 38], style: 'dashed', lw: 0.35 },
    { label: '+2SD (UWL)', sd: '+2s', val: stats.uwl, color: [249, 115, 22], style: 'dashed', lw: 0.3 },
    { label: '+1SD', sd: '+1s', val: stats.ucl1sd, color: [148, 163, 184], style: 'dotted', lw: 0.2 },
    { label: 'Mean (CL)', sd: 'CL', val: stats.cl, color: [16, 185, 129], style: 'solid', lw: 0.5 },
    { label: '-1SD', sd: '-1s', val: stats.lcl1sd, color: [148, 163, 184], style: 'dotted', lw: 0.2 },
    { label: '-2SD (LWL)', sd: '-2s', val: stats.lwl, color: [249, 115, 22], style: 'dashed', lw: 0.3 },
    { label: '-3SD (LCL)', sd: '-3s', val: stats.lcl, color: [220, 38, 38], style: 'dashed', lw: 0.35 }
  ];

  refLines.forEach((rl) => {
    const lineY = valToY(rl.val);

    // Label di sebelah kiri garis
    doc.setFont('helvetica', rl.sd === 'CL' ? 'bold' : 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(rl.color[0], rl.color[1], rl.color[2]);
    doc.text(`${rl.sd} (${rl.val.toFixed(2)})`, plotX - 2, lineY + 0.8, { align: 'right' });

    // Gambar garis
    doc.setDrawColor(rl.color[0], rl.color[1], rl.color[2]);
    doc.setLineWidth(rl.lw);

    if (rl.style === 'dashed') {
      doc.setLineDashPattern([2, 1.5], 0);
    } else if (rl.style === 'dotted') {
      doc.setLineDashPattern([0.8, 1], 0);
    } else {
      doc.setLineDashPattern([], 0);
    }

    doc.line(plotX, lineY, plotX + plotW, lineY);
  });

  // Reset garis solid
  doc.setLineDashPattern([], 0);

  // Gambar Sumbu X dan Y
  doc.setDrawColor(...slateBorder);
  doc.setLineWidth(0.3);
  doc.line(plotX, plotY, plotX, plotY + plotH);
  doc.line(plotX, plotY + plotH, plotX + plotW, plotY + plotH);

  // Plotting data berdasarkan Mode
  const isBlankMode = config.mode === 'blank';

  if (isBlankMode) {
    // Mode Kosong: Buat 20 kolom run penanda untuk diplot manual
    const totalSlots = 20;
    const slotStep = plotW / (totalSlots + 1);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(148, 163, 184);

    for (let r = 1; r <= totalSlots; r++) {
      const rx = plotX + r * slotStep;
      // Garis vertikal samar
      doc.setDrawColor(241, 245, 249);
      doc.setLineWidth(0.2);
      doc.line(rx, plotY, rx, plotY + plotH);

      // Tick mark bawah
      doc.setDrawColor(...slateBorder);
      doc.setLineWidth(0.3);
      doc.line(rx, plotY + plotH, rx, plotY + plotH + 1.2);

      // Label nomor run
      doc.text(String(r), rx, plotY + plotH + 3.8, { align: 'center' });
    }

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text('Area Plot Manual Teknisi Lab (Tandai titik hasil pengujian dengan pulpen/pensil pada grid)', plotX + plotW / 2, plotY + plotH / 2, { align: 'center' });
  } else {
    // Mode Terisi: Gambar garis penghubung dan titik riwayat nyata
    const nPoints = dataPoints.length;
    if (nPoints > 0) {
      const step = nPoints > 1 ? plotW / (nPoints - 1) : plotW / 2;
      const coords: { x: number; y: number; point: QCDataPoint; violations: WestgardRuleViolation[] }[] = [];

      for (let i = 0; i < nPoints; i++) {
        const pt = dataPoints[i];
        const cx = nPoints > 1 ? plotX + i * step : plotX + plotW / 2;
        const cy = Math.max(plotY, Math.min(plotY + plotH, valToY(pt.value)));
        const vList = pointViolations.get(i) || [];
        coords.push({ x: cx, y: cy, point: pt, violations: vList });
      }

      // 1. Gambar Garis Penghubung antar titik
      doc.setDrawColor(59, 130, 246); // Blue curve
      doc.setLineWidth(0.4);
      for (let i = 0; i < coords.length - 1; i++) {
        doc.line(coords[i].x, coords[i].y, coords[i + 1].x, coords[i + 1].y);
      }

      // 2. Gambar Titik-titik Data
      coords.forEach((c) => {
        const hasRejection = c.violations.some((v) => v.severity === 'REJECTION');
        const hasWarning = c.violations.some((v) => v.severity === 'WARNING');

        if (hasRejection) {
          // Lingkaran luar merah
          doc.setDrawColor(220, 38, 38);
          doc.setLineWidth(0.4);
          doc.circle(c.x, c.y, 1.8, 'D');

          // Titik merah
          doc.setFillColor(220, 38, 38);
          doc.circle(c.x, c.y, 1.1, 'F');
        } else if (hasWarning) {
          // Lingkaran luar oranye
          doc.setDrawColor(249, 115, 22);
          doc.setLineWidth(0.4);
          doc.circle(c.x, c.y, 1.6, 'D');

          // Titik oranye
          doc.setFillColor(249, 115, 22);
          doc.circle(c.x, c.y, 1.0, 'F');
        } else {
          // Normal: Titik biru navy
          doc.setFillColor(37, 99, 235);
          doc.circle(c.x, c.y, 0.9, 'F');
        }

        // Penanda Run # di bawah sumbu X
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(5.5);
        doc.setTextColor(100, 116, 139);
        doc.text(String(c.point.runNumber), c.x, plotY + plotH + 3.2, { align: 'center' });
      });
    }
  }

  currentY = chartY + chartHeight + 3;

  // ==========================================
  // 4. TABEL DATA HASIL QC (Terisi vs Kosong)
  // ==========================================
  if (isBlankMode) {
    // Mode Kosong: Buat baris kosong untuk tulis tangan
    const rowCount = Math.max(8, Math.min(25, config.blankRowCount || 16));
    const emptyRows: any[] = [];

    for (let i = 1; i <= rowCount; i++) {
      emptyRows.push([
        { content: String(i), styles: { halign: 'center', fontStyle: 'bold' } },
        { content: '' },
        { content: '' },
        { content: '' },
        { content: '[  ] PASSED    [  ] REJECT', styles: { fontSize: 6.5, textColor: [148, 163, 184] } },
        { content: '' },
        { content: '' }
      ]);
    }

    autoTable(doc, {
      startY: currentY,
      margin: { left: margin, right: margin },
      theme: 'grid',
      head: [['Run #', 'Tanggal Pengujian', 'Hasil Pengukuran', 'Z-Score (SD)', 'Verifikasi Status QC', 'Nama Analis', 'Paraf / Ttd']],
      body: emptyRows,
      styles: {
        fontSize: 7,
        cellPadding: 2.2,
        lineColor: slateBorder,
        lineWidth: 0.25,
        textColor: darkTextColor
      },
      headStyles: {
        fillColor: navyColor,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        0: { cellWidth: 14 },
        1: { cellWidth: 32 },
        2: { cellWidth: 30 },
        3: { cellWidth: 26 },
        4: { cellWidth: 40 },
        5: { cellWidth: 28 },
        6: { cellWidth: 20 }
      }
    });
  } else {
    // Mode Terisi: Tampilkan riwayat pengujian riil
    const filledRows = dataPoints.map((pt, idx) => {
      const z = stats.sd > 0 ? (pt.value - stats.mean) / stats.sd : 0;
      const violations = pointViolations.get(idx) || [];
      const hasRejection = violations.some((v) => v.severity === 'REJECTION');
      const hasWarning = violations.some((v) => v.severity === 'WARNING');

      let statusBadge = 'PASSED';
      let statusColor: [number, number, number] = [16, 185, 129];
      if (hasRejection) {
        statusBadge = 'REJECTED';
        statusColor = [220, 38, 38];
      } else if (hasWarning) {
        statusBadge = 'WARNING';
        statusColor = [249, 115, 22];
      }

      const ruleText = violations.length > 0 ? violations.map((v) => `[${v.rule}]`).join(' ') : 'In Control';

      return [
        { content: String(pt.runNumber), styles: { halign: 'center', fontStyle: 'bold' } },
        { content: pt.date, styles: { halign: 'center' } },
        { content: pt.value.toFixed(2), styles: { halign: 'right', fontStyle: 'bold' } },
        { content: `${z > 0 ? '+' : ''}${z.toFixed(2)} SD`, styles: { halign: 'center' } },
        { content: statusBadge, styles: { halign: 'center', textColor: statusColor, fontStyle: 'bold' } },
        { content: pt.analyst || '-' },
        { content: ruleText, styles: { fontSize: 6.5, textColor: hasRejection ? [220, 38, 38] : darkTextColor } }
      ];
    });

    autoTable(doc, {
      startY: currentY,
      margin: { left: margin, right: margin },
      theme: 'grid',
      head: [['Run #', 'Tanggal', 'Hasil Analisis', 'Z-Score (SD)', 'Status Mutu', 'Analis (Tested By)', 'Evaluasi Westgard']],
      body: filledRows as any,
      styles: {
        fontSize: 7,
        cellPadding: 1.5,
        lineColor: slateBorder,
        lineWidth: 0.25,
        textColor: darkTextColor
      },
      headStyles: {
        fillColor: navyColor,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        0: { cellWidth: 14 },
        1: { cellWidth: 22 },
        2: { cellWidth: 26 },
        3: { cellWidth: 24 },
        4: { cellWidth: 24 },
        5: { cellWidth: 36 },
        6: { cellWidth: 44 }
      }
    });
  }

  currentY = (doc as any).lastAutoTable.finalY + 3;

  // Cek jika posisi Y melebihi batas bawah halaman, tambah halaman baru untuk pengesahan jika perlu
  if (currentY + 45 > pageHeight - margin) {
    doc.addPage();
    currentY = margin;
  }

  // ==========================================
  // 5. KOTAK PANDUAN SINGKAT ATURAN WESTGARD
  // ==========================================
  const guideBoxH = 10;
  doc.setFillColor(248, 250, 252);
  doc.rect(margin, currentY, contentWidth, guideBoxH, 'F');
  doc.setDrawColor(...slateBorder);
  doc.setLineWidth(0.25);
  doc.rect(margin, currentY, contentWidth, guideBoxH, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.setTextColor(...navyColor);
  doc.text('PEDOMAN ATURAN WESTGARD:', margin + 2.5, currentY + 3.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(5.8);
  doc.setTextColor(71, 85, 105);
  doc.text(
    '• 1-3s (Reject): 1 titik di luar ±3SD (Random Error).    • 2-2s (Reject): 2 titik berurutan di luar ±2SD pada sisi sama (Systematic Error).',
    margin + 2.5,
    currentY + 6.2
  );
  doc.text(
    '• R-4s (Reject): Selisih 2 titik > 4SD (+2SD & -2SD).   • 4-1s (Warning): 4 titik di luar ±1SD satu sisi.   • 10-x (Warning): 10 titik pada satu sisi Mean.',
    margin + 2.5,
    currentY + 8.8
  );

  currentY += guideBoxH + 3;

  // ==========================================
  // 6. TABEL PENGESAHAN 3 KOLOM
  // ==========================================
  const signHeight = 31;
  const colWidth = contentWidth / 3;

  doc.setDrawColor(...slateBorder);
  doc.setLineWidth(0.3);
  doc.rect(margin, currentY, contentWidth, signHeight);
  doc.line(margin + colWidth, currentY, margin + colWidth, currentY + signHeight);
  doc.line(margin + colWidth * 2, currentY, margin + colWidth * 2, currentY + signHeight);

  // Header Bar masing-masing kolom pengesahan
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, currentY, contentWidth, 5, 'F');
  doc.line(margin, currentY + 5, margin + contentWidth, currentY + 5);

  const signCols = [
    {
      title: 'Dibuat / Diuji Oleh:',
      name: config.preparerName || '(..................................................)',
      role: config.preparerRole || '-',
      signature: config.preparerSignature
    },
    {
      title: 'Diperiksa / Diverifikasi Oleh:',
      name: config.verifierName || '(..................................................)',
      role: config.verifierRole || '-',
      signature: config.verifierSignature
    },
    {
      title: 'Disetujui Oleh:',
      name: config.approverName || '(..................................................)',
      role: config.approverRole || '-',
      signature: config.approverSignature
    }
  ];

  signCols.forEach((col, idx) => {
    const colX = margin + idx * colWidth;

    // Judul Kolom
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...navyColor);
    doc.text(col.title, colX + colWidth / 2, currentY + 3.6, { align: 'center' });

    // Tanda tangan dari referensi pengesahan (proporsional, maks. 44 x 13 mm)
    if (col.signature) {
      const img = doc.getImageProperties(col.signature);
      const scale = Math.min(44 / img.width, 13 / img.height);
      const [w, h] = [img.width * scale, img.height * scale];
      doc.addImage(col.signature, 'PNG', colX + (colWidth - w) / 2, currentY + 6 + (13 - h) / 2, w, h);
    }

    // Baris Nama Personel
    doc.setFont('helvetica', col.name.startsWith('(') ? 'normal' : 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...darkTextColor);
    doc.text(col.name, colX + colWidth / 2, currentY + 22.5, { align: 'center' });

    // Baris Jabatan
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(100, 116, 139);
    doc.text(`Jabatan: ${col.role}`, colX + colWidth / 2, currentY + 26, { align: 'center' });

    // Tanggal
    doc.setFontSize(5.8);
    doc.text('Tgl: ...................................', colX + colWidth / 2, currentY + 29.5, { align: 'center' });
  });

  // Download PDF file
  const sanitizedParam = parameter.replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `SQC_Form_${config.mode === 'blank' ? 'Blank' : 'Filled'}_${sanitizedParam}_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(filename);
}
