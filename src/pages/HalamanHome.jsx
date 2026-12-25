import { useMemo, useState } from 'react'
import FormPostingan from '../components/FormPostingan'
import DaftarPostingan from '../components/DaftarPostingan'
import useDebounce from '../hooks/useDebounce'
import { filterPostingan } from '../utils/postingan'

function HalamanHome({ postingan, profil, onTambah, onRepost }) {
  const [cari, setCari] = useState('')
  const kata = useDebounce(cari, 300)

  const hasil = useMemo(
    () => filterPostingan(postingan, kata),
    [postingan, kata]
  )

  return (
    <div>
      <FormPostingan
        penulis={profil.nama}
        foto={profil.foto}
        onTambah={onTambah}
      />
      <input
        className="cari"
        type="text"
        placeholder="Cari judul atau kategori"
        value={cari}
        onChange={(e) => setCari(e.target.value)}
      />
      <DaftarPostingan
        postingan={hasil}
        namaSaya={profil.nama}
        fotoSaya={profil.foto}
        onRepost={onRepost}
      />
    </div>
  )
}

export default HalamanHome