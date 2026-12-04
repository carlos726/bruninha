'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Heart, Music2, Pause, Play, Sparkles } from 'lucide-react'

const photos = [
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-03%20at%2023.26.47%20%281%29-ZEAGAZgTB5VnPgNELkJWopxGehM9sa.jpeg', alt: 'Nós dois abraçados em uma foto no espelho', caption: 'Meu lugar favorito é com você.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-03%20at%2023.26.47-bNSP0kUYFPwUm9564Eu1XRMFcuQIlH.jpeg', alt: 'Nossa selfie em preto e branco', caption: 'Até os dias mais simples são especiais.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-03%20at%2023.26.48%20%282%29-qSNLjFK644465FGqKaIdOodffMz0h9.jpeg', alt: 'Nós dois de chapéu em um passeio no campo', caption: 'Cada aventura fica melhor ao seu lado.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-03%20at%2023.26.48%20%281%29-OA2mEcZVmKPGcJpOBTzY5OJldndAdJ.jpeg', alt: 'Nós dois juntinhos em uma selfie em preto e branco', caption: 'Nossos momentos, minhas lembranças favoritas.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-03%20at%2023.26.48%20%284%29-RzMO8FQyYde78Cg9gunOhI6ctjJOBV.jpeg', alt: 'Nós dois em uma foto divertida com corações', caption: 'Com você, sempre tem um motivo para sorrir.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-03%20at%2023.26.48-7b5Nq7FXHFrlHPBXUi8vUlvHkadepu.jpeg', alt: 'Uma montagem divertida de nós dois e um gatinho', caption: 'Amor, risadas e nossas maluquices.' },
]

export function PhotoAlbum() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const musicInitialized = useRef(false)

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % photos.length), 5000)
    return () => window.clearInterval(timer)
  }, [playing])

  const goTo = (next: number) => { setIndex((next + photos.length) % photos.length); setPlaying(false) }
  const photo = photos[index]

  return <section className="moments section" id="momentos">
    <div className="album-frame">
      <div className="album-photo"><img src={photo.src} alt={photo.alt} /></div>
      <div className="album-caption"><span>{photo.caption}</span><Heart size={17} /></div>
      <div className="album-controls" aria-label="Controles das fotos">
        <button onClick={() => goTo(index - 1)} aria-label="Foto anterior"><ArrowLeft size={18} /></button>
        <span>{String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>
        <button onClick={() => goTo(index + 1)} aria-label="Próxima foto"><ArrowRight size={18} /></button>
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pausar apresentação de fotos' : 'Reproduzir apresentação de fotos'}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
      </div>
    </div>
    <div className="moments-copy"><span className="eyebrow"><Sparkles size={14} /> NOSSOS MOMENTOS</span><h2>O melhor lugar do mundo é <em>ao seu lado.</em></h2><p>Entre risadas, abraços e todos os pequenos momentos, você transformou a vida em uma história que eu amo viver.</p><p className="moments-note">Nossas fotos, nossos sorrisos, a nossa história.</p>
      <div className="music-card"><div className="music-icon"><Music2 size={20} /></div><div className="music-content"><strong>Uma música para nós</strong><span>Tempo da Escola — MC Hariel</span><audio controls preload="metadata" aria-label="Reproduzir Tempo da Escola, de MC Hariel" onLoadedMetadata={(event) => { event.currentTarget.currentTime = 30; musicInitialized.current = true }} onPlay={(event) => { if (!musicInitialized.current) { event.currentTarget.currentTime = 30; musicInitialized.current = true } }}><source src="/our-song.mp3?v=full" type="audio/mpeg" />Seu navegador não suporta áudio.</audio></div></div>
    </div>
  </section>
}
