export function filterPostingan(postingan, kata) {
  if (!Array.isArray(postingan)) return []
  const kunci = String(kata ?? '').trim().toLowerCase()
  if (!kunci) return postingan
  return postingan.filter(
    (item) =>
      String(item.judul ?? '').toLowerCase().includes(kunci) ||
      String(item.kategori ?? '').toLowerCase().includes(kunci)
  )
}

export function ambilPostinganSaya(postingan, nama) {
  if (!Array.isArray(postingan) || !nama) return []
  return postingan.filter((item) => item.penulis === nama)
}

export function ambilPostinganRepost(postingan) {
  if (!Array.isArray(postingan)) return []
  return postingan.filter((item) => item.direpost === true)
}