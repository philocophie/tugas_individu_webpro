import { useMemo, useState } from 'react'
import ProfilHeader from '../components/ProfilHeader'
import TabProfil from '../components/TabProfil'
import DaftarPostingan from '../components/DaftarPostingan'
import { ambilPostinganRepost, ambilPostinganSaya } from '../utils/postingan'

function HalamanProfil({ postingan, profil, onRepost }) {
  const [tabAktif, setTabAktif] = useState('postingan')

  const postinganSaya = useMemo(
  () => ambilPostinganSaya(postingan, profil.nama),
  [postingan, profil.nama]
)
const daftarRepost = useMemo(() => ambilPostinganRepost(postingan), [postingan])
const daftarTampil = tabAktif === 'repost' ? daftarRepost : postinganSaya

  return (
    <div>
      <ProfilHeader
        nama={profil.nama}
        jurusan={profil.jurusan}
        bio={profil.bio}
        foto={profil.foto}
        jumlahPostingan={postinganSaya.length}
        jumlahRepost={daftarRepost.length}
      />
      <TabProfil tabAktif={tabAktif} onGanti={setTabAktif} />
      <DaftarPostingan
        postingan={daftarTampil}
        namaSaya={profil.nama}
        fotoSaya={profil.foto}
        onRepost={onRepost}
      />
    </div>
  )
}

export default HalamanProfil