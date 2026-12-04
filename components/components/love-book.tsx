'use client'

import { useState } from 'react'
import { Heart, RotateCcw, Sparkles, Sun, Flower } from 'lucide-react'

const cards = ['coração', 'estrela', 'sol', 'flor', 'estrela', 'coração', 'flor', 'sol']
const icons = { coração: Heart, estrela: Sparkles, sol: Sun, flor: Flower }
const notes = ['Seu sorriso deixa o meu mundo mais bonito.', 'Eu escolheria você em todas as histórias.', 'Com você, até os dias comuns viram especiais.', 'Meu lugar favorito é pertinho de você.']

export function LoveGames() {
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [locked, setLocked] = useState(false)
  const [note, setNote] = useState(-1)
  function flip(index: number) {
    if (locked || open.includes(index) || matched.includes(index)) return
    const next = [...open, index]
    setOpen(next)
    if (next.length === 2) {
      if (cards[next[0]] === cards[next[1]]) { setMatched((current) => [...current, ...next]); setOpen([]) }
      else { setLocked(true); window.setTimeout(() => { setOpen([]); setLocked(false) }, 700) }
    }
  }
  function reset() { if (locked) return; setOpen([]); setMatched([]) }
  return <div className="games-grid"><article className="game-card"><div className="game-heading"><div className="game-icon"><Heart size={20} /></div><span>JOGUINHO DO AMOR</span></div><h3>Encontre os pares</h3><p>Vire as cartinhas e encontre os pares. Assim como nós, elas foram feitas uma para a outra.</p><div className="memory-grid">{cards.map((card, index) => { const Icon = icons[card as keyof typeof icons]; return <button key={index} className={open.includes(index) || matched.includes(index) ? 'memory-card revealed' : 'memory-card'} onClick={() => flip(index)} aria-label={`Carta ${index + 1}${open.includes(index) || matched.includes(index) ? `: ${card}` : ', virada para baixo'}`} aria-pressed={open.includes(index) || matched.includes(index)}>{open.includes(index) || matched.includes(index) ? <Icon size={26} /> : <Heart size={24} />}</button> })}</div><div className="game-bottom"><span aria-live="polite">{matched.length === cards.length ? 'Você encontrou todos os pares! ♡' : `${matched.length / 2} de 4 pares encontrados`}</span><button onClick={reset}><RotateCcw size={14} /> Recomeçar</button></div></article><article className="game-card note-card"><div className="game-heading"><div className="game-icon"><Sparkles size={20} /></div><span>UMA SURPRESA PARA VOCÊ</span></div><h3>Um carinho em palavras</h3><p>Clique no coração para descobrir uma das muitas coisas que eu adoro em você.</p><button className="heart-button" onClick={() => setNote((note + 1) % notes.length)} aria-label="Descobrir uma mensagem de amor"><Heart size={46} fill="currentColor" /></button><div className="love-note" aria-live="polite">{note < 0 ? 'Um recadinho só para você...' : `“${notes[note]}”`}</div><span className="note-hint">CLIQUE NO CORAÇÃO ♡</span></article></div>
}
