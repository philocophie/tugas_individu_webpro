import { useState } from 'react'
import Avatar from './Avatar'
import { buatDraf } from '../api'

function FormPostingan({ penulis, foto, onTambah }) {
  const [judul, setJudul] = useState('')
  const [isi, setIsi] = useState('')
  const [kategori, setKategori] = useState('')
  const [loadingAi, setLoadingAi] = useState(false)
  const [errorAi, setErrorAi] = useState('')
  const [infoAi, setInfoAi] = useState('')
  const [sebelumDraf, setSebelumDraf] = useState(null)

  async function handleDraftAi() {
    setErrorAi('')
    setInfoAi('')
    setLoadingAi(true)
    try {
      const draf = await buatDraf(isi)
      setSebelumDraf({ judul, isi, kategori })
      setJudul(draf.judul)
      setIsi(draf.isi)
      setKategori(draf.kategori)
      setInfoAi(
        draf.diperbaiki.length > 0
          ? `Draf dari AI. Field ${draf.diperbaiki.join(', ')} diisi dari catatanmu karena balasan AI kurang sesuai. Periksa dulu sebelum menekan Tambah.`
          : 'Draf dari AI. Periksa dan edit dulu sebelum menekan Tambah.'
      )
    } catch (err) {
      setErrorAi(err.message)
    } finally {
      setLoadingAi(false)
    }
  }

  function kembalikanCatatan() {
    setJudul(sebelumDraf.judul)
    setIsi(sebelumDraf.isi)
    setKategori(sebelumDraf.kategori)
    setSebelumDraf(null)
    setInfoAi('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!judul.trim() || !isi.trim() || !kategori.trim()) return

    onTambah({
      id: Date.now(),
      judul,
      isi,
      penulis,
      kategori,
      waktu: 'Baru saja',
      direpost: false,
    })

    setJudul('')
    setIsi('')
    setKategori('')
    setInfoAi('')
    setErrorAi('')
    setSebelumDraf(null)
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="form-atas">
        <Avatar nama={penulis} foto={foto} ukuran={40} />
        <h3>Bagikan ilmu kamu hari ini</h3>
      </div>
      <input
        type="text"
        placeholder="Judul postingan"
        value={judul}
        onChange={(e) => setJudul(e.target.value)}
      />
      <textarea
        rows="3"
        maxLength={2000}
        placeholder="Tulis ilmu atau catatan yang ingin kamu bagikan"
        value={isi}
        onChange={(e) => setIsi(e.target.value)}
      />
      <input
        type="text"
        placeholder="Kategori (contoh: Basis Data)"
        value={kategori}
        onChange={(e) => setKategori(e.target.value)}
      />
      {infoAi && (
        <p style={{ color: '#6b7280', fontSize: 14, margin: 0 }}>
          {infoAi}{' '}
          {sebelumDraf && (
            <span
              style={{ color: '#dc2626', cursor: 'pointer' }}
              onClick={kembalikanCatatan}
            >
              Kembalikan catatan asli
            </span>
          )}
        </p>
      )}
      {errorAi && (
        <p style={{ color: '#dc2626', fontSize: 14, margin: 0 }}>{errorAi}</p>
      )}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <button
          type="button"
          onClick={handleDraftAi}
          disabled={loadingAi || isi.trim().length < 20}
          style={{
            background: 'transparent',
            color: '#dc2626',
            border: '1px solid #dc2626',
            borderRadius: 999,
            padding: '10px 18px',
            fontWeight: 600,
            cursor: loadingAi ? 'wait' : 'pointer',
            opacity: loadingAi || isi.trim().length < 20 ? 0.5 : 1,
          }}
        >
          {loadingAi ? 'AI sedang menyusun...' : 'Bantu susun dengan AI'}
        </button>
        <button type="submit">Tambah</button>
      </div>
    </form>
  )
}

export default FormPostingan