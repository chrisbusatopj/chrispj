import { useEffect, useMemo, useState } from 'react'
import './natal.css'
import feedbac1 from './images/feedbac1.jpeg'
import feedbac2 from './images/feedbac2.jpeg'
import feedbac3 from './images/feedbac3.jpeg'
import feedbac4 from './images/feedbac4.jpeg'
import carol1 from './images/carol1.jpeg'
import mark1 from './images/mark1.jpg'
import chris1 from './images/chris1.jpg'
import eve1 from './images/eve1.png'
import mire1 from './images/mire1.png'
import online1 from './images/online (1).mp4'
import online2 from './images/online (2).mp4'
import online3 from './images/online (3).mp4'
import online4 from './images/online (4).mp4'
import chrisSorrindo from './images/chris-sorrindo.jpg'

// PROTÓTIPO de Natal. A oferta ainda é provisória: usa a gravação do Brincando na Música
// até a oferta de Natal ser definida. Troque OFERTA quando ela existir.
const OFERTA = {
  titulo: 'Vivência Brincando na Música',
  subtitulo: 'Gravação completa · 6 meses de acesso',
  preco: 67,
  checkout: 'https://pay.cakto.com.br/wp92bu4',
  provisoria: true,
}

const CORES_LUZ = ['#f4c45e', '#c43c3c', '#f7efe4', '#3f7a52']

export function Pisca({ quantidade = 28, className = '' }) {
  const luzes = useMemo(() => Array.from({ length: quantidade }, (_, i) => ({
    cor: CORES_LUZ[i % CORES_LUZ.length],
    atraso: `${((i * 37) % 23) / 10}s`,
    queda: 10 + Math.round(Math.sin(i * 0.9) * 6 + 6),
  })), [quantidade])
  return (
    <div className={`nt-pisca ${className}`} aria-hidden="true">
      <svg className="nt-pisca-fio" viewBox="0 0 1000 40" preserveAspectRatio="none">
        <path d={Array.from({ length: 8 }, (_, i) => `${i === 0 ? 'M0,6' : ''} Q${i * 125 + 62.5},34 ${(i + 1) * 125},6`).join(' ')} />
      </svg>
      <div className="nt-pisca-luzes">
        {luzes.map((l, i) => (
          <span key={i} className="nt-luz" style={{ '--cor': l.cor, '--atraso': l.atraso, marginTop: l.queda }} />
        ))}
      </div>
    </div>
  )
}

export function Neve() {
  const flocos = useMemo(() => Array.from({ length: 36 }, (_, i) => ({
    left: `${(i * 53) % 100}%`,
    tam: 3 + (i % 4) * 2,
    dur: `${9 + (i % 7) * 2}s`,
    atraso: `-${(i * 1.7) % 14}s`,
    op: 0.35 + (i % 5) * 0.12,
  })), [])
  return (
    <div className="nt-neve" aria-hidden="true">
      {flocos.map((f, i) => (
        <span key={i} style={{ left: f.left, width: f.tam, height: f.tam, animationDuration: f.dur, animationDelay: f.atraso, opacity: f.op }} />
      ))}
    </div>
  )
}

function Contagem() {
  const [agora, setAgora] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setAgora(Date.now()), 1000); return () => clearInterval(t) }, [])
  const ano = new Date(agora).getFullYear()
  let alvo = new Date(`${ano}-12-25T00:00:00-03:00`).getTime()
  if (agora >= alvo) return <p className="nt-contagem-feliz">Feliz Natal! 🎄</p>
  const s = Math.floor((alvo - agora) / 1000)
  const partes = [[Math.floor(s / 86400), 'dias'], [Math.floor(s / 3600) % 24, 'horas'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'seg']]
  return (
    <div className="nt-contagem" aria-label="Contagem regressiva para o Natal">
      {partes.map(([n, r]) => <div key={r}><strong>{String(n).padStart(2, '0')}</strong><span>{r}</span></div>)}
    </div>
  )
}

const Botao = ({ children, href = '#presente', claro = false }) => (
  <a className={`nt-botao${claro ? ' nt-botao--claro' : ''}`} href={href}>{children}</a>
)

const dores = [
  ['01', 'Aprende na aula, trava na pista', 'Os passos fazem sentido no treino. No baile, a cabeça grita "e agora?" e o corpo congela.'],
  ['02', 'Sente a música, mas não consegue usar', 'Você percebe que a música mudou. Sabe que deveria fazer algo diferente. Mas não sabe o quê.'],
  ['03', 'Dança no piloto automático', 'A mesma sequência toda vez. Não porque quer, mas porque não sabe sair dela sem perder o ritmo.'],
]

const janelas = [
  ['Entender a música que você dança', 'Reconhecer tempos, frases e mudanças para saber onde está e como se mover com liberdade.'],
  ['Brincar mais dentro da música', 'Perceber pausas, acentos e caminhos que a música oferece, sem decorar mil passos.'],
  ['Dançar com mais sentido', 'Unir escuta, corpo e estrutura para que sua dança fique mais viva e mais sentida.'],
  ['Ganhar autonomia e segurança', 'Usar a música como guia para criar, brincar com possibilidades e dançar com fluidez.'],
]

const prints = [
  { src: feedbac1, legenda: 'Alunos do Programa' },
  { src: carol1, legenda: 'Carolina' },
  { src: mark1, legenda: 'Mark' },
  { src: chris1, legenda: 'Cristiane' },
  { src: feedbac2, legenda: 'Aluna' },
  { src: feedbac3, legenda: 'Aluna' },
  { src: feedbac4, legenda: 'Aluna' },
]

const inclusos = [
  'Gravação da vivência de 4 horas em música e movimento',
  'Mapa Musical aplicado diretamente à dança',
  'Estrutura da música traduzida para quem dança',
  'Exercícios para ouvir além dos passos',
  'Práticas para transformar percepção musical em movimento',
  '6 meses de acesso para rever e praticar',
]

const faqs = [
  ['Posso dar de presente para outra pessoa?', 'Pode. Na hora da compra, use os dados de quem vai receber o presente. O acesso chega direto no e-mail dela.'],
  ['Preciso ter experiência em dança?', 'Não. A vivência acolhe pessoas em diferentes momentos da jornada com a dança, de quem está começando a quem já dança há anos.'],
  ['Funciona para qualquer estilo?', 'Sim. Os princípios de estrutura musical e musicalização valem para qualquer dança social: forró, zouk, samba de gafieira, salsa, bachata.'],
  ['E se eu não gostar?', 'Você tem 7 dias de garantia incondicional. Se não for para você, devolvemos 100% do valor, sem burocracia.'],
]

export default function NatalLP() {
  useEffect(() => {
    document.title = 'Natal Musical | Chris Busato'
    if (document.querySelector('script[src*="6a120f7fc9941c35508e9807"]')) return
    const s = document.createElement('script')
    s.src = 'https://scripts.converteai.net/1c6e6f27-d6f0-4013-b98a-0067464a2b63/players/6a120f7fc9941c35508e9807/v4/player.js'
    s.async = true
    document.head.appendChild(s)
  }, [])
  const [aberta, setAberta] = useState(null)

  return (
    <main className="nt-page">
      <header className="nt-hero">
        <Pisca quantidade={30} className="nt-pisca--topo" />
        <Neve />
        <div className="nt-hero-inner">
          <span className="nt-eyebrow">✦ Natal Musical · com Chris Busato ✦</span>
          <h1>Neste Natal, dê um presente <em>que fica no corpo.</em></h1>
          <p className="nt-hero-sub">Para brincar mais na dança, você não precisa aprender mais passos. Precisa entender a música que já te move.</p>
          <div className="nt-vsl">
            <vturb-smartplayer id="vid-6a120f7fc9941c35508e9807" style={{ display: 'block', margin: '0 auto', width: '100%' }}><div className="vturb-player-placeholder" style={{ position: 'relative', width: '100%', padding: '177.78% 0 0', backgroundColor: '#1a0a0e' }} /></vturb-smartplayer>
          </div>
          <Botao>Quero meu presente de Natal 🎁</Botao>
          <Contagem />
          <small className="nt-hero-nota">Faltam poucos dias para o Natal. Presenteie você ou alguém que ama dançar.</small>
        </div>
      </header>

      <section className="nt-secao nt-dores">
        <span className="nt-eyebrow nt-eyebrow--escuro">Talvez você se reconheça</span>
        <h2>O ano termina, mas <em>a trava na pista continua?</em></h2>
        <div className="nt-cartoes">
          {dores.map(([n, t, x]) => (
            <article className="nt-cartao" key={n}>
              <span className="nt-cartao-selo">{n}</span>
              <h3>{t}</h3>
              <p>{x}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nt-secao nt-calendario">
        <Pisca quantidade={24} />
        <span className="nt-eyebrow">O que você vai viver</span>
        <h2>Abra as janelinhas <em>do seu presente.</em></h2>
        <p className="nt-secao-sub">Toque em cada janela para descobrir.</p>
        <div className="nt-janelas">
          {janelas.map(([t, x], i) => (
            <button key={t} type="button" className={`nt-janela${aberta === i ? ' is-aberta' : ''}`} onClick={() => setAberta(aberta === i ? null : i)} aria-expanded={aberta === i}>
              <span className="nt-janela-porta"><b>{i + 1}</b><small>dez</small></span>
              <span className="nt-janela-dentro"><strong>{t}</strong><span>{x}</span></span>
            </button>
          ))}
        </div>
      </section>

      <section className="nt-secao nt-varal">
        <span className="nt-eyebrow nt-eyebrow--escuro">Quem já viveu</span>
        <h2>O que os alunos <em>estão dizendo.</em></h2>
        <div className="nt-varal-area">
          <Pisca quantidade={26} className="nt-pisca--varal" />
          <div className="nt-fotos">
            {prints.map((p, i) => (
              <figure className="nt-foto" key={i} style={{ '--giro': `${(i % 2 ? 1 : -1) * (2 + (i % 3))}deg` }}>
                <span className="nt-prendedor" aria-hidden="true" />
                <img src={p.src} alt={`Depoimento de ${p.legenda}`} loading="eager" />
                <figcaption>{p.legenda}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="nt-citacoes">
          <blockquote className="nt-citacao"><img src={eve1} alt="Depoimento da Evelyni" loading="lazy" /></blockquote>
          <blockquote className="nt-citacao"><img src={mire1} alt="Depoimento da Mirella" loading="lazy" /></blockquote>
        </div>
      </section>

      <section className="nt-secao nt-videos">
        <span className="nt-eyebrow">Já aconteceu</span>
        <h2>Veja como é <em>na prática.</em></h2>
        <div className="nt-videos-grid">
          {[online1, online2, online3, online4].map((src, i) => (
            <div className="nt-video" key={i}>
              <span className="nt-laco" aria-hidden="true" />
              <video src={src} controls playsInline preload="metadata" />
            </div>
          ))}
        </div>
      </section>

      <section className="nt-secao nt-presente" id="presente">
        <Neve />
        <span className="nt-eyebrow">Seu presente de Natal</span>
        <h2>Desembrulhe <em>uma nova forma de dançar.</em></h2>
        <article className="nt-caixa">
          <span className="nt-fita-v" aria-hidden="true" />
          <span className="nt-laco nt-laco--grande" aria-hidden="true" />
          <span className="nt-tag">Presente</span>
          <h3>{OFERTA.titulo}</h3>
          <p className="nt-caixa-sub">{OFERTA.subtitulo}</p>
          <div className="nt-preco"><span>R$</span>{OFERTA.preco}</div>
          <p className="nt-preco-nota">pagamento único{OFERTA.provisoria ? ' · valor provisório do protótipo' : ''}</p>
          <ul>{inclusos.map(item => <li key={item}><span aria-hidden="true">✦</span>{item}</li>)}</ul>
          <a className="nt-botao nt-botao--claro nt-botao--cheio" href={OFERTA.checkout} target="_blank" rel="noopener noreferrer">Quero desembrulhar meu presente 🎁</a>
          <p className="nt-caixa-garantia">7 dias de garantia incondicional</p>
        </article>
      </section>

      <section className="nt-secao nt-chris">
        <img src={chrisSorrindo} alt="Chris Busato" loading="lazy" />
        <div>
          <span className="nt-eyebrow nt-eyebrow--escuro">Quem conduz</span>
          <h2>Com <em>Chris Busato</em></h2>
          <p>Chris une escuta musical, consciência corporal e prática de dança. O método aproxima o sentir e o sustentar: perceber o que a música oferece e encontrar no corpo a estrutura para responder.</p>
        </div>
      </section>

      <section className="nt-secao nt-faq">
        <h2>Perguntas <em>frequentes</em></h2>
        {faqs.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </section>

      <footer className="nt-final">
        <Pisca quantidade={30} />
        <h2>Que o seu próximo ano <em>tenha mais música no corpo.</em></h2>
        <Botao claro>Quero meu presente de Natal 🎁</Botao>
        <p>© Chris Busato · Corpo Musical</p>
      </footer>
    </main>
  )
}
