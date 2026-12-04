'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Heart } from 'lucide-react'

const chapters = [
  { label: 'CAPÍTULO UM', title: 'Oi, meu amor.', subtitle: 'Esse livro é para você.', text: 'Bruninha, se eu pudesse escolher um lugar para estar, escolheria sempre aquele onde você está. Você faz os meus dias mais leves, mais bonitos e cheios de sentido.', end: 'E essa é só a primeira página da nossa história.' },
  { label: 'CAPÍTULO DOIS', title: 'As pequenas coisas.', subtitle: 'São elas que fazem tudo ser tão especial.', text: 'Eu amo os nossos sorrisos, as nossas conversas e até os momentos mais simples. Com você, qualquer dia comum pode virar uma lembrança que eu quero guardar para sempre.', end: 'Obrigado por ser meu lugar favorito no mundo.' },
  { label: 'CAPÍTULO TRÊS', title: 'Para sempre nós.', subtitle: 'Ainda temos tantas páginas pela frente.', text: 'Que a gente continue escolhendo um ao outro, celebrando as pequenas alegrias e sonhando juntinho. Não importa o que venha: quero viver cada capítulo com você.', end: 'Eu te amo, hoje e em todos os amanhãs. ♡' },
]

export function LoveBook() {
  const [page, setPage] = useState(0)
  const chapter = chapters[page]
  return <div className="book-wrap"><div className="open-book" aria-live="polite"><div className="book-left"><div className="page-top">PARA A MINHA PESSOA FAVORITA <Heart size={14} /></div><div className="left-page-content"><span className="chapter-number">0{page + 1}</span><span className="book-line" /><p>Uma história<br /><em>feita de amor.</em></p><span className="small-heart">♡</span></div><div className="page-bottom">BRUNINHA, MEU AMOR <span>♡</span></div></div><div className="book-right"><span className="chapter-label">{chapter.label}</span><h3>{chapter.title}</h3><p className="book-subtitle">{chapter.subtitle}</p><div className="book-rule" /><p className="book-text">{chapter.text}</p><p className="book-end">{chapter.end}</p><div className="book-sign">com amor, caduzinho ♡</div><span className="page-number">{page + 1} / {chapters.length}</span></div></div><div className="book-controls"><button aria-label="Capítulo anterior" onClick={() => setPage((page + chapters.length - 1) % chapters.length)}><ArrowLeft size={18} /></button><span>VIRE A PÁGINA</span><button aria-label="Próximo capítulo" onClick={() => setPage((page + 1) % chapters.length)}><ArrowRight size={18} /></button></div></div>
}
