import React, { useEffect, useRef, useState } from 'react'
import portrait from './images/chris-natal-retrato.webp'
import bandaBaseMusical from './images/banda-base-musical.webp'
import encontrosAoVivo from './images/encontros-ao-vivo.webp'
import mastermoveNotebook from './images/mastermove-notebook.webp'
import estado1 from './images/estado-1-racional.webp'
import estado2 from './images/estado-2-dependente.webp'
import estado3 from './images/estado-3-independente.webp'
import estado4 from './images/estado-4-sensivel.webp'
import estado5 from './images/estado-5-musical.webp'
import fase1 from './images/trilha-final-fase-1.jpg'
import fase2 from './images/trilha-final-fase-2.jpg'
import fase3 from './images/trilha-final-fase-3.jpg'
import fase4 from './images/trilha-final-fase-4.jpg'
import fase5 from './images/trilha-final-fase-5.jpg'
import fase6 from './images/trilha-final-fase-6.jpg'
import { BLACK_MUSICAL_GROUP } from './black-musical-config.js'
import { FasesMini, AulasTematicas, GrupoWhatsAppMini } from './BlackMusicalOfertaLP.jsx'
import { Flocos, Guirlanda, LogoNatal, Progresso } from './NatalMusicalLP.jsx'
import { Pisca } from './NatalLP.jsx'
import './black-musical-oferta.css'
import './natal-musical.css'
import './natal-grupo.css'

// /natal2 — página do grupo do WhatsApp do Natal Musical.
// Copy: Google Doc "Natal Musical", aba "LP Natal Musical — Versão Final" (correções da Chris, 27/12/2026).
const GRUPO = BLACK_MUSICAL_GROUP

const habilidades = [
  ['Improvisar com mais liberdade', 'sem precisar pensar tanto no próximo passo.'],
  ['Compreender a música', 'reconhecendo diferentes possibilidades de movimento.'],
  ['Criar seus próprios movimentos', 'com mais autonomia e expressão.'],
  ['Se soltar com mais segurança', 'sem tanto medo de errar.'],
  ['Dançar com mais conexão', 'percebendo a música, seu corpo e o outro.'],
]

const estados = [
  ['Corpo Racional', 'Pensa tanto no que precisa fazer que tem dificuldade de se soltar e sentir a música.', estado1],
  ['Corpo Dependente', 'Tem dificuldade de encontrar sua própria base e depende das referências do outro para dançar.', estado2],
  ['Corpo Independente', 'Tem recursos para dançar, mas encontra dificuldades em compartilhar suas possibilidades com o outro.', estado3],
  ['Corpo Sensível Desorganizado', 'Sente a música e tem vontade de se expressar, mas encontra dificuldades para organizar e sustentar seus movimentos.', estado4],
  ['Corpo Musical', 'Sente a música, expressa suas possibilidades e consegue compartilhá-las com o outro, com liberdade e conexão.', estado5],
]

const fases = [
  ['Desenvolvimento Musical', 'Compreenda a estrutura musical e descubra novas possibilidades de movimento.', fase1],
  ['O Corpo', 'Desenvolva percepção corporal, naturalidade e segurança nos movimentos.', fase2],
  ['Expressão e Movimento', 'Explore sua criatividade e amplie suas possibilidades de dançar.', fase3],
  ['O Diálogo', 'Desenvolva escuta, comunicação e conexão na dança a dois.', fase4],
  ['Integração', 'Integre música, movimento e relação com o outro.', fase5],
  ['Vida Musical', 'Leve essa maneira de dançar para suas experiências na dança.', fase6],
]

const comunidade = [
  ['Trilha de aprendizagem', 'evolua no seu ritmo, seguindo o Mapa da Dança.', 'fases'],
  ['Encontros ao vivo semanais com a Chris', 'pratique, tire dúvidas e receba orientações.', encontrosAoVivo],
  ['MasterMove mensal', 'aprofunde seus aprendizados em encontros por transmissão, com acesso às gravações.', mastermoveNotebook],
  ['Aulas temáticas', 'desenvolva habilidades específicas da sua dança.', 'temas'],
  ['Comunidade exclusiva no WhatsApp', 'compartilhe experiências, aprendizados e conquistas.', 'whatsapp'],
  ['Curso Brincando na Música', 'descubra como explorar a estrutura musical na prática.', 'curso'],
]

const iconeWhats = <svg className="ng-whats" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" /></svg>

function Botao({ texto, nota, onClick, aberto }) {
  return <div className="ng-acao">
    <a className="bf-button nm-botao nm-botao--ouro ng-botao" href={GRUPO} onClick={onClick}>{aberto ? 'Abrindo o WhatsApp…' : texto}{iconeWhats}</a>
    <small>{aberto ? 'Se o WhatsApp não abrir, toque no botão novamente.' : nota}</small>
  </div>
}

function CapaCurso() {
  return <div className="ng-capa-curso" aria-hidden="true"><span>Novo curso</span><strong>Brincando<br /><em>na Música</em></strong></div>
}

export default function NatalGrupoLP() {
  const [aberto, setAberto] = useState(false)
  const leadEnviado = useRef(false)

  function cliqueGrupo() {
    setAberto(true)
    if (leadEnviado.current || typeof window.fbq !== 'function') return
    try {
      window.fbq('track', 'Lead', { content_name: 'Natal Musical - Grupo WhatsApp (natal2)', content_category: 'natalmusical' })
      leadEnviado.current = true
    } catch { /* falha no pixel não impede a abertura do grupo */ }
  }

  useEffect(() => {
    const old = document.title
    document.title = 'Natal Musical | Chris Busato'
    const reset = () => setAberto(false)
    window.addEventListener('pageshow', reset)
    return () => { document.title = old; window.removeEventListener('pageshow', reset) }
  }, [])

  return <main className="bf-page nm-page ng-page">
    <Progresso />

    {/* SESSÃO 1 */}
    <section className="nm-hero ng-hero" id="inicio">
      <Pisca quantidade={30} className="nt-pisca--topo" />
      <Flocos />
      <div className="nm-hero-inner">
        <LogoNatal />
        <img className="ng-foto" src={portrait} alt="Chris Busato, criadora do Corpo Musical" fetchPriority="high" />
        <h1><em>Imagine entrar em 2027</em> sabendo se soltar, improvisar e brincar na música, independente do estilo musical ou do seu nível de dança.</h1>
        <p className="nm-hero-forte">Para brincar na música, você precisa compreender uma única estrutura musical.</p>
        <p>Neste Natal, preparei uma oportunidade especial pra você desenvolver essa liberdade na sua dança e fazer parte da Comunidade Corpo Musical.</p>
        <Botao texto="Quero viver essa transformação" nota="Conheça as condições especiais do Natal Musical no grupo exclusivo do WhatsApp." onClick={cliqueGrupo} aberto={aberto} />
      </div>
    </section>
    <Guirlanda className="nm-guirlanda--hero" />

    {/* SESSÃO 2 */}
    <section className="ng-secao ng-base" aria-labelledby="ng-base-title"><div className="ng-inner">
      <h2 id="ng-base-title">Para brincar com a música, você precisa de uma <em>Base Musical.</em></h2>
      <p className="ng-sub">Compreender a estrutura musical e aprender a se relacionar melhor com ela.</p>
      <div className="ng-base-grid">
        <img src={bandaBaseMusical} alt="Músicos tocando juntos" loading="lazy" decoding="async" />
        <div>
          <p>É muito comum acreditar que, quanto mais passos você souber, mais possibilidades terá na hora de dançar.</p>
          <p><strong>Mas conhecer muitos passos e saber brincar com a música são habilidades diferentes.</strong></p>
          <p>Quando você compreende a estrutura musical, duas novas possibilidades se abrem na sua dança:</p>
          <ul className="ng-duas">
            <li><span>1</span>Explorar musicalmente os passos que já conhece.</li>
            <li><span>2</span>Criar novos movimentos a partir da música.</li>
          </ul>
        </div>
      </div>
      <h3>No Corpo Musical, você desenvolve habilidades para:</h3>
      <ul className="ng-habilidades">{habilidades.map(([t, x]) => <li key={t}><span aria-hidden="true">✓</span><p><strong>{t},</strong> {x}</p></li>)}</ul>
      <p className="ng-frase">Independentemente de quantos passos você conhece, a música pode se tornar <em>a sua base para dançar.</em></p>
    </div></section>

    {/* SESSÃO 3 */}
    <section className="ng-secao ng-estados" aria-labelledby="ng-estados-title"><div className="ng-inner">
      <h2 id="ng-estados-title">O que ainda impede você de <em>dançar com mais liberdade?</em></h2>
      <p className="ng-intro">Cada um de nós pode encontrar dificuldades diferentes na hora de dançar. Reconhecer como você se relaciona com a música, com o movimento e com o outro é parte do seu desenvolvimento.</p>
      <ol className="ng-estados-grid">{estados.map(([t, x, img], i) => <li key={t} className={i === 4 ? 'ng-estado--musical' : ''}>
        <img src={img} alt="" loading="lazy" decoding="async" />
        <div><strong>{t}</strong><p>{x}</p></div>
      </li>)}</ol>
      <p className="ng-nota">Não são tipos de pessoas. São estados que todos nós acessamos.</p>
      <p className="ng-frase">Desenvolver uma base musical é o ponto de partida para <em>transformar a maneira como você dança.</em></p>
    </div></section>

    {/* SESSÃO 4 */}
    <section className="ng-secao ng-mapa" aria-labelledby="ng-mapa-title"><Flocos quantidade={14} /><div className="ng-inner">
      <h2 id="ng-mapa-title">Como desenvolver uma <em>base musical?</em></h2>
      <p className="ng-intro">A construção da base musical é o ponto de partida do Mapa da Dança: uma trilha de desenvolvimento em seis fases para você evoluir com liberdade, segurança e conexão.</p>
      <ol className="ng-fases">{fases.map(([t, x, img], i) => <li key={t}>
        <div className="ng-fase-img"><img src={img} alt="" loading="lazy" decoding="async" /><span>{i + 1}</span></div>
        <strong>{t}</strong><p>{x}</p>
      </li>)}</ol>
    </div></section>

    {/* SESSÃO 5 */}
    <section className="ng-secao ng-comunidade" aria-labelledby="ng-com-title"><div className="ng-inner">
      <h2 id="ng-com-title">Você não precisa <em>evoluir sozinho.</em></h2>
      <p className="ng-intro">Na Comunidade Corpo Musical, você encontra uma trilha de desenvolvimento e um acompanhamento contínuo para colocar seus aprendizados em prática.</p>
      <ul className="ng-com-grid">{comunidade.map(([t, x, v]) => <li key={t}>
        <div className="ng-com-visual">{v === 'fases' ? <FasesMini /> : v === 'temas' ? <AulasTematicas /> : v === 'whatsapp' ? <GrupoWhatsAppMini /> : v === 'curso' ? <CapaCurso /> : <img src={v} alt="" loading="lazy" decoding="async" />}</div>
        <div className="ng-com-texto"><strong>{t}:</strong> {x}</div>
      </li>)}</ul>
    </div></section>

    {/* SESSÃO 6 */}
    <section className="nm-final">
      <div className="nm-final-card">
        <Flocos quantidade={22} />
        <div className="nm-final-inner">
          <LogoNatal className="nm-logo--pequeno" />
          <h2>Comece a construir uma dança <em>mais livre em 2027.</em></h2>
          <p>Neste Natal, preparei condições especiais para você fazer parte da Comunidade Corpo Musical e transformar a maneira como se movimenta, improvisa e se relaciona com a música.</p>
          <p>Você também poderá conhecer nossa aula especial <strong>Como ter um 2027 mais Musical.</strong></p>
          <p>Para quem está em São Paulo: conheça também as condições para participar do último ciclo presencial do MasterMove.</p>
          <Botao texto="Quero conhecer as condições especiais" nota="Entre no grupo exclusivo do WhatsApp para conhecer todos os detalhes do Natal Musical." onClick={cliqueGrupo} aberto={aberto} />
        </div>
      </div>
    </section>
    <Guirlanda className="nm-guirlanda--rodape" />
    <footer className="bf-footer">Comunidade Corpo Musical · Chris Busato</footer>
  </main>
}
