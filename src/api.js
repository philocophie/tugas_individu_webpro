const API_URL = import.meta.env.VITE_API_URL

export function ambilToken() {
  return localStorage.getItem('token')
}

export function simpanToken(token) {
  localStorage.setItem('token', token)
}

export function hapusToken() {
  localStorage.removeItem('token')
}

async function request(path, options = {}) {
  const token = ambilToken()
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const pesan = Array.isArray(data.message)
      ? data.message.join(', ')
      : data.message
    const error = new Error(pesan || 'Terjadi kesalahan')
    error.status = res.status
    throw error
  }
  return data
}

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

export const register = (data) =>
  request('/auth/register', { method: 'POST', body: JSON.stringify(data) })

export const login = (data) =>
  request('/auth/login', { method: 'POST', body: JSON.stringify(data) })

export const getProfil = () => request('/auth/me')

export async function getPosts() {
  const data = await request('/posts')
  return data.map(ubahBentuk)
}

export async function createPost(data) {
  return ubahBentuk(
    await request('/posts', { method: 'POST', body: JSON.stringify(data) })
  )
}

export async function toggleRepost(id) {
  return ubahBentuk(await request(`/posts/${id}/repost`, { method: 'PATCH' }))
}

export const buatDraf = (catatan) =>
  request('/ai/draft-post', {
    method: 'POST',
    body: JSON.stringify({ catatan }),
  })