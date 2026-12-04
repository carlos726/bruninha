import { Heart, ArrowDown } from 'lucide-react'
import { LoveBook } from '@/components/love-book'
import { LoveGames } from '@/components/love-games'
import { PhotoAlbum } from '@/components/photo-album'

export default function Page() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Para Bruninha, início"><Heart size={17} fill="currentColor" /> <span>para bruninha</span></a>
        <nav aria-label="Navegação principal"><a href="#livro">Nossa história</a><a href="#momentos">Momentos</a><a href="#joguinhos">Joguinhos</a></nav>
        <a className="header-note" href="#livro">feito com amor <Heart size={14} fill="currentColor" /></a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><Heart size={13} fill="currentColor" /> UM PRESENTINHO PARA VOCÊ</div>
            <h1>Para o amor<br />da minha <em>vida.</em></h1>
            <p>Um cantinho feito só para nós dois, para guardar em palavras todo o amor que sinto por você.</p>
            <div className="hero-actions"><a className="button button-primary" href="#livro">Abrir nosso livro <span>↗</span></a><a className="text-link" href="#joguinhos">Uma surpresa te espera <ArrowDown size={16} /></a></div>
            <div className="hero-signature"><Heart size={21} /> Com todo meu amor, <strong>caduzinho</strong></div>
          </div>
          <div className="hero-art" aria-label="Um livro dedicado à Bruninha">
            <div className="art-caption top-caption">UMA HISTÓRIA DE AMOR</div>
            <div className="cover-book"><div className="cover-border"><span className="cover-small">UM LIVRO SOBRE NÓS</span><div className="cover-heart"><Heart size={42} strokeWidth={1} /></div><span className="cover-title">Nossa<br /><i>história</i></span><span className="cover-bottom">ESCRITA COM AMOR, PARA SEMPRE</span></div></div>
            <span className="art-scribble">para você,<br />meu amor</span>
            <div className="art-caption bottom-caption">A NOSSA HISTÓRIA FAVORITA</div>
          </div>
        </div>
        <div className="hero-bottom"><span>UMA PEQUENA HOMENAGEM, UM AMOR ENORME</span><a href="#livro">ROLE PARA DESCOBRIR <ArrowDown size={14} /></a></div>
      </section>

      <section className="intro-strip"><span>PARA LER COM O CORAÇÃO</span><Heart size={17} fill="currentColor" /><span>FEITO ESPECIALMENTE PARA VOCÊ</span><Heart size={17} fill="currentColor" /><span>UMA HISTÓRIA SEM FIM</span></section>

      <section className="book-section section" id="livro"><div className="section-heading"><span className="eyebrow">UM CAPÍTULO DE CADA VEZ</span><h2>Um livro chamado <em>nós.</em></h2><p>Algumas histórias merecem ser guardadas para sempre. Essa é a nossa.</p></div><LoveBook /></section>

      <PhotoAlbum />

      <section className="games-section section" id="joguinhos"><div className="section-heading"><span className="eyebrow">UM POUQUINHO DE DIVERSÃO</span><h2>Vamos <em>brincar?</em></h2><p>Porque amar também é colecionar sorrisos juntinhos.</p></div><LoveGames /></section>
      <footer><Heart size={20} fill="currentColor" /><p>Feito com amor, para a minha Bruninha.</p><span>HOJE, AMANHÃ E SEMPRE ♡</span></footer>
    </main>
  )
}
