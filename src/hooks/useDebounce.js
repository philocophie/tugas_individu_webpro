import { useEffect, useState } from 'react'

function useDebounce(nilai, jeda = 300) {
  const [nilaiTertunda, setNilaiTertunda] = useState(nilai)

  useEffect(() => {
    const timer = setTimeout(() => setNilaiTertunda(nilai), jeda)
    return () => clearTimeout(timer)
  }, [nilai, jeda])

  return nilaiTertunda
}

export default useDebounce