import { useEffect, useRef, useState } from 'react'

// Toca o grito do Pokémon. Só um som por vez.
export function useGrito() {
  const audioRef = useRef(null)
  const [tocando, setTocando] = useState(false)

  function tocar(url) {
    if (!url) return
    audioRef.current?.pause()
    const audio = new Audio(url)
    audio.volume = 0.5
    audio.onplay = () => setTocando(true)
    audio.onended = () => setTocando(false)
    audio.onpause = () => setTocando(false)
    audioRef.current = audio
    // o navegador pode bloquear som antes do primeiro clique: aí só não toca
    audio.play().catch(() => setTocando(false))
  }

  // cleanup: para o som se o componente sair da tela
  useEffect(() => {
    return () => audioRef.current?.pause()
  }, [])

  return { tocar, tocando }
}
