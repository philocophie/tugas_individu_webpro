import { useEffect, useState } from 'react'
import Header from './components/Header'
import HalamanHome from './pages/HalamanHome'
import HalamanProfil from './pages/HalamanProfil'
import { createPost, getPosts, toggleRepost as apiToggleRepost } from './api'

const profil = {
  nama: 'Sofia Mehira Simanihuruk',
  jurusan: 'S1 Rekayasa Perangkat Lunak',
  bio: 'Ingin jadi programmer handal, tapi enggan ngoding',
  foto: '/foto-profil.jpeg',
}

function App() {
  const [halaman, setHalaman] = useState('home')
  const [postingan, setPostingan] = useState([])

  useEffect(() => {
    getPosts()
      .then(setPostingan)
      .catch((err) => console.error('Gagal memuat postingan', err))
  }, [])

  async function tambahPostingan(postinganBaru) {
    try {
      const tersimpan = await createPost({
        judul: postinganBaru.judul,
        isi: postinganBaru.isi,
        kategori: postinganBaru.kategori,
        penulis: postinganBaru.penulis,
      })
      setPostingan((lama) => [tersimpan, ...lama])
    } catch (err) {
      console.error('Gagal menambah postingan', err)
    }
  }

  async function toggleRepost(id) {
    try {
      const diperbarui = await apiToggleRepost(id)
      setPostingan((lama) =>
        lama.map((item) => (item.id === id ? diperbarui : item))
      )
    } catch (err) {
      console.error('Gagal mengubah repost', err)
    }
  }

  return (
    <div>
      <Header
        halaman={halaman}
        onGanti={setHalaman}
        nama={profil.nama}
        foto={profil.foto}
      />
      <main className="container">
        {halaman === 'home' ? (
          <HalamanHome
            postingan={postingan}
            profil={profil}
            onTambah={tambahPostingan}
            onRepost={toggleRepost}
          />
        ) : (
          <HalamanProfil
            postingan={postingan}
            profil={profil}
            onRepost={toggleRepost}
          />
        )}
      </main>
    </div>
  )
}

export default App