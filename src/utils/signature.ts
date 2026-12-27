// Merapikan gambar tanda tangan sebelum disimpan: latar putih jadi transparan, tepi kosong dipotong, ukuran dikecilkan.
const MAX_W = 480;
const MAX_H = 180;

export function trimSignature(source: HTMLCanvasElement): string {
  const { width, height } = source;
  const src = source.getContext('2d')!;
  const img = src.getImageData(0, 0, width, height);
  const px = img.data;
  let [x0, y0, x1, y1] = [width, height, -1, -1];
  for (let i = 0; i < px.length; i += 4) {
    const light = Math.min(px[i], px[i + 1], px[i + 2]);
    if (light > 200) px[i + 3] = Math.min(px[i + 3], Math.max(0, (255 - light - 15) * 6)); // kertas → transparan, tepi tinta tetap halus
    if (px[i + 3] > 40) {
      const x = (i / 4) % width;
      const y = Math.floor(i / 4 / width);
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) throw new Error('Gambar kosong. Gunakan foto atau scan tanda tangan di kertas putih.');
  const clean = document.createElement('canvas');
  clean.width = width;
  clean.height = height;
  clean.getContext('2d')!.putImageData(img, 0, 0);

  const w = x1 - x0 + 1;
  const h = y1 - y0 + 1;
  const scale = Math.min(1, MAX_W / w, MAX_H / h);
  const out = document.createElement('canvas');
  out.width = Math.max(1, Math.round(w * scale));
  out.height = Math.max(1, Math.round(h * scale));
  out.getContext('2d')!.drawImage(clean, x0, y0, w, h, 0, 0, out.width, out.height);
  return out.toDataURL('image/png');
}

export async function fileToSignature(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('File bukan gambar yang dapat dibaca (gunakan PNG atau JPG).');
  });
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return trimSignature(canvas);
}
