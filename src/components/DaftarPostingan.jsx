import { useState } from 'react'
import KartuPostingan from './KartuPostingan'

const JUMLAH_AWAL = 5

function DaftarPostingan({ postingan, namaSaya, fotoSaya, onRepost }) {
  const [jumlahTampil, setJumlahTampil] = useState(JUMLAH_AWAL)

  if (postingan.length === 0) {
    return <p className="kosong">Belum ada data postingan</p>
  }

  const tampil = postingan.slice(0, jumlahTampil)

  return (
    <div>
      {tampil.map((item) => (
        <KartuPostingan
          key={item.id}
          judul={item.judul}
          isi={item.isi}
          penulis={item.penulis}
          fotoPenulis={item.penulis === namaSaya ? fotoSaya : ''}
          kategori={item.kategori}
          waktu={item.waktu}
          direpost={item.direpost}
          onRepost={() => onRepost(item.id)}
        />
      ))}
      {postingan.length > jumlahTampil && (
        <div style={{ textAlign: 'center', margin: '16px 0' }}>
          <button
            type="button"
            onClick={() => setJumlahTampil(jumlahTampil + JUMLAH_AWAL)}
          >
            Muat lebih banyak
          </button>
        </div>
      )}
    </div>
  )
}

export default DaftarPostingan