const BASE_URL = 'http://localhost:3000/posts'

function waktuRelatif(tanggal) {
  const selisih = Math.floor((Date.now() - new Date(tanggal).getTime()) / 1000)
  if (selisih < 60) return 'Baru saja'
  if (selisih < 3600) return `${Math.floor(selisih / 60)} menit lalu`
  if (selisih < 86400) return `${Math.floor(selisih / 3600)} jam lalu`
  return `${Math.floor(selisih / 86400)} hari lalu`
}

function ubahBentuk(post) {
  return {
    ...post,
    direpost: post.reposted,
    waktu: waktuRelatif(post.createdAt),
  }
}

export async function getPosts() {
  const res = await fetch(BASE_URL)
  const data = await res.json()
  return data.map(ubahBentuk)
}

export async function createPost(data) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return ubahBentuk(await res.json())
}

export async function toggleRepost(id) {
  const res = await fetch(`${BASE_URL}/${id}/repost`, { method: 'PATCH' })
  return ubahBentuk(await res.json())
}