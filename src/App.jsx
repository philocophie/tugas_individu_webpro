import { useEffect, useState } from "react";
import Header from "./components/Header";
import HalamanHome from "./pages/HalamanHome";
import HalamanProfil from "./pages/HalamanProfil";
import HalamanAuth from "./pages/HalamanAuth";
import {
  ambilToken,
  createPost,
  getPosts,
  getProfil,
  hapusToken,
  toggleRepost as apiToggleRepost,
} from "./api";

function App() {
  const [user, setUser] = useState(null);
  const [siap, setSiap] = useState(() => !ambilToken());
  const [halaman, setHalaman] = useState("home");
  const [postingan, setPostingan] = useState([]);

  useEffect(() => {
    if (!ambilToken()) return;
    getProfil()
      .then(setUser)
      .catch(() => hapusToken())
      .finally(() => setSiap(true));
  }, []);

  useEffect(() => {
    if (!user) return;
    getPosts()
      .then(setPostingan)
      .catch((err) => {
        if (err.status === 401) keluar();
        else console.error("Gagal memuat postingan", err);
      });
  }, [user]);

  function keluar() {
    hapusToken();
    setUser(null);
    setPostingan([]);
    setHalaman("home");
  }

  async function tambahPostingan(postinganBaru) {
    try {
      const tersimpan = await createPost({
        judul: postinganBaru.judul,
        isi: postinganBaru.isi,
        kategori: postinganBaru.kategori,
        penulis: postinganBaru.penulis,
      });
      setPostingan((lama) => [tersimpan, ...lama]);
    } catch (err) {
      console.error("Gagal menambah postingan", err);
    }
  }

  async function toggleRepost(id) {
    try {
      const diperbarui = await apiToggleRepost(id);
      setPostingan((lama) =>
        lama.map((item) => (item.id === id ? diperbarui : item)),
      );
    } catch (err) {
      console.error("Gagal mengubah repost", err);
    }
  }

  if (!siap) return null;
  if (!user) return <HalamanAuth onBerhasil={setUser} />;

  const profil = {
    nama: user.nama,
    jurusan: user.jurusan,
    bio: "Belum ada bio",
    foto: "",
  };

  return (
    <div>
      <Header
        halaman={halaman}
        onGanti={setHalaman}
        nama={profil.nama}
        foto={profil.foto}
      />
      <main className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            margin: "12px 0",
          }}
        >
          <button
            type="button"
            onClick={keluar}
            style={{
              background: "transparent",
              color: "#dc2626",
              border: "1px solid #dc2626",
              borderRadius: 999,
              padding: "6px 16px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Keluar
          </button>
        </div>
        {halaman === "home" ? (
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
  );
}

export default App;
