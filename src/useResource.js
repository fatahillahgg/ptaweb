import { useEffect, useState } from 'react'

/** Memuat data async sekali. `load` harus fungsi yang stabil (dibuat di luar komponen). */
export default function useResource(load) {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    load().then(
      (result) => active && setData(result),
      () => active && setFailed(true),
    )
    return () => {
      active = false
    }
  }, [load])

  return { data, failed, setData }
}
