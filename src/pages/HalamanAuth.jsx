import { useState } from 'react'
import { login, register, simpanToken } from '../api'

function HalamanAuth({ onBerhasil }) {
  const [mode, setMode] = useState('login')
  const [nama, setNama] = useState('')
  const [jurusan, setJurusan] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const hasil =
        mode === 'login'
          ? await login({ email, password })
          : await register({ nama, jurusan, email, password })
      simpanToken(hasil.token)
      onBerhasil(hasil.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function gantiMode() {
    setMode(mode === 'login' ? 'register' : 'login')
    setError('')
  }

  return (
    <main className="container">
      <form className="card form" onSubmit={handleSubmit}>
        <h3>{mode === 'login' ? 'Masuk ke Tel-U Knowledge' : 'Daftar akun baru'}</h3>
        {mode === 'register' && (
          <>
            <input
              type="text"
              placeholder="Nama lengkap"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
            <input
              type="text"
              placeholder="Jurusan (contoh: S1 Rekayasa Perangkat Lunak)"
              value={jurusan}
              onChange={(e) => setJurusan(e.target.value)}
            />
          </>
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p style={{ color: '#dc2626' }}>{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar'}
        </button>
        <p style={{ textAlign: 'center' }}>
          {mode === 'login' ? 'Belum punya akun? ' : 'Sudah punya akun? '}
          <span
            style={{ color: '#dc2626', cursor: 'pointer' }}
            onClick={gantiMode}
          >
            {mode === 'login' ? 'Daftar' : 'Masuk'}
          </span>
        </p>
      </form>
    </main>
  )
}

export default HalamanAuth