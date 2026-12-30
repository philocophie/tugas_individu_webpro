export const KATEGORI = [
  'Basis Data',
  'SE',
  'Pemrograman Web',
  'Algoritma',
  'Skripsi',
  'Lainnya',
];

export function normalize(mentah: unknown, catatan: string) {
  const data =
    typeof mentah === 'object' && mentah !== null && !Array.isArray(mentah)
      ? (mentah as Record<string, unknown>)
      : {};
  const diperbaiki: string[] = [];

  let judul =
    typeof data.judul === 'string'
      ? data.judul.replace(/\s+/g, ' ').trim().slice(0, 100)
      : '';
  if (!judul) {
    judul = catatan.replace(/\s+/g, ' ').trim().slice(0, 60);
    diperbaiki.push('judul');
  }

  const kategoriMentah =
    typeof data.kategori === 'string' ? data.kategori.trim().toLowerCase() : '';
  let kategori = KATEGORI.find((k) => k.toLowerCase() === kategoriMentah);
  if (!kategori) {
    kategori = 'Lainnya';
    diperbaiki.push('kategori');
  }

  let isi = typeof data.isi === 'string' ? data.isi.trim().slice(0, 1500) : '';
  if (!isi) {
    isi = catatan;
    diperbaiki.push('isi');
  }

  return { judul, kategori, isi, diperbaiki };
}