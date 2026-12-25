import { describe, it, expect } from 'vitest'
import {
  ambilPostinganRepost,
  ambilPostinganSaya,
  filterPostingan,
} from './postingan'

const data = [
  {
    id: 1,
    judul: 'Rangkuman Normalisasi',
    kategori: 'Basis Data',
    penulis: 'Dimas',
    direpost: true,
  },
  {
    id: 2,
    judul: 'Tips Praktikum KPL',
    kategori: 'SE',
    penulis: 'Dio',
    direpost: false,
  },
  {
    id: 3,
    judul: 'Dasar HTML dan CSS',
    kategori: 'Pemrograman Web',
    penulis: 'Dimas',
    direpost: true,
  },
]

describe('filterPostingan', () => {
  it('mencari berdasarkan judul', () => {
    const hasil = filterPostingan(data, 'normalisasi')

    expect(hasil).toHaveLength(1)
    expect(hasil[0].id).toBe(1)
  })

  it('mencari berdasarkan kategori tanpa peduli huruf besar kecil', () => {
    const hasil = filterPostingan(data, 'PEMROGRAMAN')

    expect(hasil.map((p) => p.id)).toEqual([3])
  })

  it('mengembalikan semua data jika kata kosong atau hanya spasi', () => {
    expect(filterPostingan(data, '')).toHaveLength(3)
    expect(filterPostingan(data, '   ')).toHaveLength(3)
  })

  it('mengembalikan array kosong jika tidak ada yang cocok', () => {
    const hasil = filterPostingan(data, 'kuantum')

    expect(hasil).toEqual([])
  })

  it('mengembalikan array kosong jika postingan bukan array', () => {
    expect(filterPostingan(null, 'a')).toEqual([])
    expect(filterPostingan(undefined, 'a')).toEqual([])
  })
})

describe('ambilPostinganSaya', () => {
  it('mengambil postingan milik penulis yang sama', () => {
    const hasil = ambilPostinganSaya(data, 'Dimas')

    expect(hasil.map((p) => p.id)).toEqual([1, 3])
  })

  it('mengembalikan array kosong jika penulis tidak punya postingan', () => {
    const hasil = ambilPostinganSaya(data, 'Budi')

    expect(hasil).toEqual([])
  })

  it('mengembalikan array kosong jika nama kosong atau postingan bukan array', () => {
    expect(ambilPostinganSaya(data, '')).toEqual([])
    expect(ambilPostinganSaya(data, undefined)).toEqual([])
    expect(ambilPostinganSaya('bukan array', 'Dimas')).toEqual([])
  })
})

describe('ambilPostinganRepost', () => {
  it('mengambil postingan yang direpost', () => {
    const hasil = ambilPostinganRepost(data)

    expect(hasil.map((p) => p.id)).toEqual([1, 3])
  })

  it('mengembalikan array kosong jika tidak ada yang direpost', () => {
    const hasil = ambilPostinganRepost([{ id: 5, direpost: false }])

    expect(hasil).toEqual([])
  })

  it('tidak menganggap nilai selain true sebagai repost', () => {
    const hasil = ambilPostinganRepost([{ id: 9, direpost: 'true' }])

    expect(hasil).toEqual([])
  })

  it('mengembalikan array kosong jika input bukan array', () => {
    expect(ambilPostinganRepost(null)).toEqual([])
  })
})