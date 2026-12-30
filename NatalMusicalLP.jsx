import React, { useEffect, useMemo, useState } from 'react'
import guirlanda from './images/guirlanda-natal.webp'
import encontrosAoVivo from './images/encontros-ao-vivo.webp'
import mastermoveNotebook from './images/mastermove-notebook.webp'
import bandaBaseMusical from './images/banda-base-musical.webp'
import estado1 from './images/estado-1-racional.webp'
import estado2 from './images/estado-2-dependente.webp'
import estado3 from './images/estado-3-independente.webp'
import estado4 from './images/estado-4-sensivel.webp'
import {
  TrilhaFases, Depoimentos, Secao5, EstadosCorpo, ParaQuem, FasesMini, AulasTematicas, GrupoWhatsAppMini,
  Compra, videosDepoimento, vturbScript,
} from './BlackMusicalOfertaLP.jsx'
import { Pisca } from './NatalLP.jsx'
import './black-musical-oferta.css'
import './natal-musical.css'

// Página de vendas do Natal Musical (/natal2). Copy: LANDING_PAGE_NATAL (dez/2026).
// Os checkouts são os mesmos da Black (server/blackmusical.js): mesmos preços.
// Mídias que ainda não existem: quando tiver, importe e coloque aqui no lugar do null.
const MIDIAS = {
  capaBrincando: null, // capa do curso Brincando na Música
  capaAulaNatal: null, // capa da aula "Como ter um 2027 mais Musical"
  fotosMasterMove: [], // fotos dos encontros presenciais do MasterMove
}

const VSL = '6af4d1a9aafdc81a284bc770'
const VSL_MM = '6b1d4b2b173190be2cac8b7c' // VSL própria do MasterMove
// Links entre as duas páginas levando as UTMs junto
const comUtm = rota => rota + (typeof window !== 'undefined' ? window.location.search : '')

const estadosNatal = [
  { n: 1, titulo: 'Corpo Racional', sub: 'Organiza sem sentir.', foto: estado1, itens: [['cerebro', 'Pensa demais e controla.'], ['lista', 'Foca em acertar e seguir regras.'], ['escudo', 'Tende à rigidez e à cobrança.']] },
  { n: 2, titulo: 'Corpo Dependente', sub: 'Sem base própria.', foto: estado2, itens: [['pessoas', 'Precisa do outro para se orientar.'], ['duvida', 'Sente dúvidas constantes e insegurança.'], ['correr', 'Espera, cede e se perde facilmente.']] },
  { n: 3, titulo: 'Corpo Independente', sub: 'Tem recursos, mas dificuldade de compartilhar.', foto: estado3, itens: [['andar', 'Está mais focado em si e percebe pouco o outro.'], ['raio', 'Sabe se mover e tem recursos.'], ['elo', 'Desconecta-se do par, da música e do todo.']] },
  { n: 4, titulo: 'Corpo Sensível Desorganizado', sub: 'Sente, mas não sustenta o que sente.', foto: estado4, itens: [['coracao', 'Sente intensamente e se entrega.'], ['cadeado', 'Sente-se reprimido quando está com o outro.'], ['bussola', 'Perde-se, desorienta-se e não encontra direção.']] },
]

const entregaveis = [
  { n: '01', rotulo: 'Fundamentos do método', titulo: 'Trilha de Aprendizagem', texto: 'Aulas gravadas organizadas nas seis fases do Corpo Musical para você desenvolver sua dança com profundidade e no seu ritmo.', itens: ['Compreenda a música e sua estrutura.', 'Desenvolva recursos corporais e expressivos.', 'Aprenda a compartilhar sua musicalidade na dança a dois.', 'Estude quando e quantas vezes quiser.'], visual: 'fases' },
  { n: '02', rotulo: 'Prática + acompanhamento', titulo: 'Aulas Online ao Vivo', texto: 'Encontros semanais pelo Zoom para praticar, aprofundar e tirar dúvidas com a Chris, acompanhando sua evolução.', itens: ['Um encontro ao vivo por semana.', 'Prática guiada em turma.', 'Espaço para dúvidas e orientações.', 'Gravações disponíveis para rever.'], foto: encontrosAoVivo },
  { n: '03', rotulo: 'Encontros de aprofundamento', titulo: 'MasterMove Online', texto: 'Mesmo à distância, você poderá acompanhar os encontros presenciais de aprofundamento do MasterMove, realizados em São Paulo, através das transmissões ao vivo e das gravações.', itens: ['Um encontro especial por mês.', 'Acesso online por transmissão ao vivo.', 'Conteúdos de aprofundamento do método.', 'Gravações incluídas no plano.'], foto: mastermoveNotebook },
  { n: '04', rotulo: 'Novos olhares sobre a dança', titulo: 'Aulas Temáticas', texto: 'Aprofunde assuntos específicos que ampliam sua compreensão sobre o corpo, a expressão, as relações e a vida.', itens: ['Temas especiais e aprofundamentos.', 'Corpo, expressão, relação e vida.', 'Novas perspectivas para sua dança.', 'Reflexões que vão além dos movimentos.'], visual: 'temas' },
  { n: '05', rotulo: 'Troca + conexão', titulo: 'Comunidade no WhatsApp', texto: 'Um espaço de troca com quem está no mesmo caminho, para compartilhar descobertas, tirar dúvidas e seguir evoluindo junto.', itens: ['Troca de experiências.', 'Perguntas e sugestões.', 'Compartilhamento de descobertas.', 'Apoio ao longo da jornada.'], visual: 'whatsapp' },
]

const aprendizados = [
  ['Deixar a música conduzir', 'Desenvolver uma nova maneira de escutar e sentir a música, permitindo que ela desperte novas possibilidades de movimento no seu corpo.'],
  ['Compreender a estrutura da música', 'Descobrir uma estrutura musical que pode ser utilizada em diferentes estilos de dança, trazendo mais segurança para saber onde você está e o que pode fazer.'],
  ['Fazer mais com o que você já sabe', 'Descobrir diferentes maneiras de dançar um mesmo passo, sem precisar executá-lo sempre da mesma maneira e no mesmo ritmo.'],
  ['Criar suas próprias possibilidades', 'Aprender a improvisar, inventar movimentos e enfeites a partir daquilo que você escuta e sente.'],
  ['Brincar na música com mais segurança', 'Construir uma referência própria para experimentar e se movimentar sem ficar o tempo todo preocupado com o que é certo ou errado.'],
]

const temasAula = [
  'O que pode estar impedindo sua dança de evoluir.',
  'Como desenvolver sua dança sem depender de aprender cada vez mais passos.',
  'Quais habilidades favorecem uma dança mais livre e musical.',
  'Como direcionar seus estudos e suas práticas em 2027.',
  'Como aproveitar melhor suas experiências nas aulas e nos bailes.',
]

const etapas = [
  ['Acesse a plataforma', 'Conheça a trilha de aprendizagem e comece pelos fundamentos do método Corpo Musical.'],
  ['Estude no seu ritmo', 'Acompanhe as aulas gravadas conforme a sua disponibilidade e volte aos conteúdos sempre que precisar.'],
  ['Participe dos encontros', 'Experimente na prática, tire dúvidas e aprofunde seus aprendizados nas aulas ao vivo com a Chris.'],
  ['Leve isso para sua dança', 'Experimente o que está desenvolvendo nas suas aulas, nos bailes e nas suas experiências individuais e a dois.'],
]

const numerosMM = [['12', 'Encontros presenciais', 'Ao longo de 2027'], ['36h', 'Experiências presenciais', 'Conteúdo e prática'], ['24h', 'Conteúdo', 'Fundamentos e aprofundamento'], ['12h', 'Prática guiada', 'Exploração e integração']]
const encontroMM = [
  ['2 horas de conteúdo', 'Fundamentos essenciais para desenvolver o corpo, a musicalidade e uma dança mais integral.'],
  ['1 hora de prática entre os colegas', 'Exploração, integração e prática com acompanhamento presencial, para experimentar e desenvolver no corpo aquilo que você está aprendendo.'],
  ['Acompanhamento presencial da Chris', 'Orientações, ajustes, esclarecimento de dúvidas e acompanhamento das suas experiências durante os encontros.'],
  ['1 encontro por mês', 'Presencial em São Paulo, aos domingos, das 9h às 12h.'],
]

const comparativo = [
  ['Trilha completa do Mapa da Dança', true], ['Aulas gravadas', true], ['Encontros online semanais', true], ['Gravações dos encontros', true],
  ['MasterMove por transmissão', true], ['Gravações do MasterMove', true], ['Aulas temáticas', true], ['Comunidade no WhatsApp', true],
  ['Curso Brincando na Música', true], ['Aula Como ter um 2027 mais Musical', true],
  ['12 encontros presenciais em São Paulo', false], ['24 horas de conteúdo presencial', false], ['12 horas de prática presencial guiada', false], ['Acompanhamento presencial da Chris', false],
]

const inclusoOnline = ['Trilha completa do Mapa da Dança', 'Aulas gravadas organizadas em seis fases', 'Encontros ao vivo 1x por semana', 'Gravações dos encontros', 'MasterMove por transmissão e gravação', 'Aulas temáticas', 'Comunidade no WhatsApp', 'Novo curso Brincando na Música', 'Aula especial Como ter um 2027 mais Musical']
const inclusoMM = ['Trilha completa do Mapa da Dança', 'Encontros ao vivo 1x por semana', 'Gravações dos encontros', 'MasterMove por transmissão e gravação', 'Aulas temáticas', 'Comunidade no WhatsApp', 'Novo curso Brincando na Música', 'Aula especial Como ter um 2027 mais Musical']
const noMM = ['12 encontros presenciais em São Paulo', '1 encontro por mês ao longo de 2027', '2h de conteúdo + 1h de prática guiada por encontro', '24 horas de conteúdo presencial', '12 horas de prática guiada presencial', 'Exploração e prática junto com os colegas', 'Acompanhamento no corpo, ao vivo']
const noMMCasal = ['12 encontros presenciais em São Paulo', '1 encontro por mês ao longo de 2027', '2h de conteúdo + 1h de prática guiada por encontro', '36 horas de experiências presenciais', 'Exploração e prática junto com os colegas', 'Acompanhamento no corpo, ao vivo']

const perguntas = [
  ['É possível aprender dança online de verdade?', 'Sim. No Corpo Musical, você desenvolve habilidades que não dependem exclusivamente de aprender passos com outra pessoa. Trabalhamos sua escuta musical, percepção corporal, expressão e recursos de movimento através de experiências práticas e orientações que você pode levar para sua dança.'],
  ['Preciso ter um par para participar?', 'Não. Grande parte do desenvolvimento acontece individualmente. Você aprende a construir suas próprias referências musicais e corporais para depois compartilhar esses recursos na dança a dois.'],
  ['Já faço aulas presenciais. O Corpo Musical vai acrescentar alguma coisa?', 'Sim. A proposta do Corpo Musical é complementar sua formação, desenvolvendo habilidades que permitem aproveitar melhor os movimentos que você aprende nas aulas e criar novas possibilidades a partir deles.'],
  ['O Corpo Musical é para qual nível de dança?', 'Para diferentes níveis de experiência. Independentemente da quantidade de passos que você conhece, existe espaço para desenvolver sua musicalidade, percepção corporal e capacidade de expressão.'],
  ['Nunca fiz aulas de dança. Posso participar?', 'Sim. O caminho começa pelos fundamentos musicais e corporais, permitindo que você desenvolva suas habilidades a partir do corpo e do conhecimento que possui hoje.'],
  ['E se eu não tiver ritmo ou musicalidade?', 'A musicalidade é uma capacidade que pode ser desenvolvida. Você não precisa chegar sabendo reconhecer os tempos musicais ou compreender a estrutura da música. É justamente isso que vamos trabalhar.'],
  ['Não tenho muito tempo. Vou conseguir acompanhar?', 'As aulas ficam gravadas e organizadas em uma trilha de aprendizagem. Você pode estudar de acordo com sua disponibilidade e retomar os conteúdos sempre que precisar.'],
  ['Já comprei cursos e acabei deixando de lado. Por que agora seria diferente?', 'Além das aulas gravadas, você terá encontros semanais, acompanhamento, espaços para tirar dúvidas e uma comunidade de pessoas que estão vivendo o mesmo processo de desenvolvimento.'],
  ['Em quanto tempo vou começar a perceber resultados?', 'Cada pessoa possui seu próprio ritmo de desenvolvimento. Você pode começar a perceber novas possibilidades desde as primeiras experiências, mas a evolução depende também da sua prática e da integração do aprendizado à sua dança.'],
  ['E se eu entrar e perceber que o Corpo Musical não é para mim?', 'As condições de cancelamento e garantia aplicáveis à sua inscrição estarão disponíveis no momento da contratação.'],
  ['E se eu não conseguir participar dos encontros ao vivo?', 'Os encontros online ficam gravados para que você possa acompanhar posteriormente e estudar de acordo com sua disponibilidade.'],
  ['Sou professor de dança. O Corpo Musical também é para mim?', 'Sim. Compreender a estrutura musical e desenvolver novos recursos corporais e relacionais pode ampliar tanto suas possibilidades de dançar quanto sua maneira de compreender e ensinar dança.'],
  ['O curso Brincando na Música está incluso em todos os planos?', 'Sim. O novo curso Brincando na Música está incluso nos planos semestral, anual e MasterMove presencial.'],
  ['Como funciona o presente de Natal?', 'Ao ingressar no plano anual online durante o Natal Musical, você recebe um mês adicional de acesso como presente. São 13 meses de acesso à Comunidade Corpo Musical.'],
  ['Preciso pagar separadamente pela aula Como ter um 2027 mais Musical?', 'Não. A aula especial está inclusa nos planos da Comunidade Corpo Musical.'],
  ['Onde acontecem os encontros presenciais do MasterMove?', 'Os encontros acontecem em São Paulo, uma vez por mês, aos domingos, das 9h às 12h.'],
  ['Quantos encontros presenciais estão inclusos no MasterMove?', 'São 12 encontros ao longo de 2027, totalizando 36 horas de experiências presenciais, sendo 24 horas de conteúdo e 12 horas de prática guiada.'],
  ['Por que este é o Último MasterMove?', 'Em 2027, realizaremos o último ciclo presencial do MasterMove. Esta é a última abertura para ingressar nessa experiência presencial.'],
  ['Se eu entrar no online, também poderei acompanhar o MasterMove?', 'Sim. Os encontros de aprofundamento do MasterMove poderão ser acompanhados online por transmissão e gravação, mesmo que você não esteja em São Paulo.'],
]

const rotulosCompra = {
  semestral: 'Plano Semestral · 6 meses de acesso',
  anual: 'Plano Anual · Natal Musical · 13 meses',
  mastermove: 'MasterMove presencial · Última turma',
  mastermove_casal: 'MasterMove casal · Última turma',
}

// Flocos de neve (❄) caindo, no lugar dos pontinhos
export function Flocos({ quantidade = 26 }) {
  const flocos = useMemo(() => Array.from({ length: quantidade }, (_, i) => ({
    left: `${(i * 37 + 7) % 100}%`, tam: 10 + (i % 5) * 4, dur: `${10 + (i % 6) * 2.5}s`,
    atraso: `-${(i * 2.3) % 16}s`, op: 0.35 + (i % 4) * 0.15, glifo: ['❄', '❅', '❆', '✻'][i % 4], gira: i % 2 ? 1 : -1,
  })), [quantidade])
  return <div className="nm-flocos" aria-hidden="true">{flocos.map((f, i) => <span key={i} style={{ left: f.left, fontSize: f.tam, animationDuration: f.dur, animationDelay: f.atraso, opacity: f.op, '--gira': f.gira }}>{f.glifo}</span>)}</div>
}

// Guirlanda de pinheiro com bolas (desenho próprio: images/guirlanda-natal.webp)
export const Guirlanda = ({ className = '' }) => <div className={`nm-guirlanda ${className}`} style={{ backgroundImage: `url(${guirlanda})` }} aria-hidden="true" />

// Logo "Natal Musical" com a bola de Natal pendurada
export const LogoNatal = ({ className = '' }) => <div className={`nm-logo ${className}`} aria-label="Natal Musical"><span className="nm-logo-bola" aria-hidden="true" /><strong>Natal</strong><em>Musical</em></div>

// Barra de progresso de leitura no topo
export function Progresso() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => { const h = document.documentElement.scrollHeight - innerHeight; setP(h > 0 ? scrollY / h : 0) }
    on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [])
  return <div className="nm-progresso" aria-hidden="true"><span style={{ transform: `scaleX(${p})` }} /></div>
}

const Check = () => <span aria-hidden="true">✓</span>
const Estrela = () => <span className="nm-divisor" aria-hidden="true">✦ ❄ ✦</span>

function BotoesHero({ nota, modo = 'online', destinoMM = '#ofertas-presencial' }) {
  if (modo === 'mastermove') return <div className="nm-botoes">
    <a className="bf-button nm-botao nm-botao--ouro" href={destinoMM}>Quero fazer parte da última turma →</a>
    <a className="nm-link-troca" href={comUtm('/natal2')}>Quero fazer parte do online →</a>
    <small>{nota}</small>
  </div>
  return <div className="nm-botoes">
    <a className="bf-button nm-botao" href="#ofertas-online">Quero fazer parte do online →</a>
    <a className="bf-button nm-botao nm-botao--ouro" href={comUtm('/mastermove')}>Quero fazer parte do presencial — SP →</a>
    <small>{nota}</small>
  </div>
}

function ChamadaSP() {
  return <section className="nm-sp" aria-labelledby="nm-sp-title"><div className="nm-sp-card">
    <Flocos quantidade={14} />
    <div className="nm-sp-inner">
      <span className="bf-ofertas-eyebrow">São Paulo · Última turma presencial</span>
      <h2 id="nm-sp-title">O Último <em>MasterMove.</em></h2>
      <p className="nm-sp-sub">12 encontros. Um ano de experiências. A última turma presencial.</p>
      <p>Se você mora em São Paulo ou consegue vir aos encontros, esta é a última oportunidade de fazer parte dessa experiência.</p>
      <a className="bf-button nm-botao nm-botao--ouro" href={comUtm('/mastermove')}>Quero fazer parte do presencial — SP →</a>
    </div>
  </div></section>
}

function Entregaveis() {
  return <section className="bf-comunidade nm-entregaveis" aria-labelledby="nm-entregaveis-title"><div className="bf-comunidade-inner">
    <span className="nm-selo-chegou"><span aria-hidden="true">🎁</span> A experiência Corpo Musical</span>
    <h2 id="nm-entregaveis-title">Muito mais do que <em>um curso de dança.</em></h2>
    <div className="nm-entregaveis-intro"><p><strong>Uma jornada de desenvolvimento que combina conhecimento, prática, acompanhamento e troca de experiências.</strong></p><p>Você terá acesso a diferentes recursos para compreender, experimentar e integrar tudo o que aprende à sua maneira de dançar.</p></div>
    <div className="bf-comunidade-grid">{entregaveis.map(card => <article key={card.titulo} className="bf-comunidade-card nm-presente">
      <span className="nm-presente-n" aria-hidden="true">{card.n}</span>
      <div className={`bf-comunidade-visual${card.foto ? ' bf-comunidade-visual--contida' : ''}`}>{card.foto && <img src={card.foto} alt="" loading="lazy" decoding="async" />}{card.visual === 'fases' && <FasesMini />}{card.visual === 'temas' && <AulasTematicas />}{card.visual === 'whatsapp' && <GrupoWhatsAppMini />}</div>
      <div className="bf-comunidade-corpo"><small>{card.n} · {card.rotulo}</small><h3>{card.titulo}</h3><p>{card.texto}</p><ul>{card.itens.map(item => <li key={item}><Check />{item}</li>)}</ul></div>
    </article>)}</div>
  </div></section>
}

function CapaBrincando() {
  if (MIDIAS.capaBrincando) return <img className="nm-curso-capa" src={MIDIAS.capaBrincando} alt="Capa do curso Brincando na Música" loading="lazy" decoding="async" />
  return <div className="nm-curso-capa nm-curso-capa--desenho" aria-hidden="true">
    <span className="nm-curso-capa-selo">Novo curso</span>
    <span className="nm-curso-capa-notas">♪ ♫ ♪</span>
    <strong>Brincando<br /><em>na Música</em></strong>
    <small>Corpo Musical · Chris Busato</small>
  </div>
}

function CursoBrincando() {
  return <section className="nm-curso" aria-labelledby="nm-curso-title"><div className="nm-curso-inner">
    <span className="bf-ofertas-eyebrow">Novidade · Incluso na comunidade</span>
    <div className="nm-curso-topo">
      <CapaBrincando />
      <div className="nm-curso-texto">
        <h2 id="nm-curso-title">Você não precisa aprender mais passos pra conseguir <em>brincar na música.</em></h2>
        <p>Existe uma única estrutura musical que, quando você aprende a usar, te permite improvisar, criar seus próprios movimentos e se sentir muito mais seguro dançando.</p>
        <p>Isso tudo sem precisar aprender milhões de passos ou depender tanto de quem está dançando com você.</p>
        <p>E o mais interessante é que você pode começar a descobrir tudo isso sabendo poucos ou muitos passos.</p>
        <p className="nm-curso-chamada"><strong>Conheça o novo curso Brincando na Música.</strong> Um curso dedicado exclusivamente ao desenvolvimento da sua musicalidade, para que você descubra como transformar aquilo que escuta e sente em novas possibilidades de movimento.</p>
      </div>
    </div>
    <h3 className="nm-curso-sub">O que você vai aprender</h3>
    <ol className="nm-curso-cards">{aprendizados.map(([titulo, texto], i) => <li key={titulo}><span>{String(i + 1).padStart(2, '0')}</span><strong>{titulo}</strong><p>{texto}</p></li>)}</ol>
    <p className="nm-curso-frase">Uma única estrutura musical. <em>Inúmeras possibilidades de movimento.</em></p>
    <p className="nm-curso-nivel">Não importa se você conhece pouquíssimos movimentos ou se já dança há muitos anos. Você pode começar a desenvolver sua musicalidade a partir do repertório que já possui.</p>
    <p className="nm-destaque">🎁 O novo curso Brincando na Música está <strong>incluso em todos os planos</strong> da Comunidade Corpo Musical.</p>
  </div></section>
}

function AulaNatal() {
  return <section className="nm-aula" aria-labelledby="nm-aula-title">
    <Flocos />
    <div className="nm-aula-inner">
      <span className="bf-ofertas-eyebrow">Encontro especial · Incluso</span>
      <div className="nm-aula-grid">
        {MIDIAS.capaAulaNatal ? <img className="nm-aula-capa" src={MIDIAS.capaAulaNatal} alt="Capa da aula Como ter um 2027 mais Musical" loading="lazy" decoding="async" /> : <div className="nm-aula-capa nm-aula-capa--desenho" aria-hidden="true">
          <span className="nm-aula-bola" />
          <small>Aula especial de Natal</small>
          <strong>Como ter um<br /><em>2027</em><br />mais Musical</strong>
          <span className="nm-aula-data">14 dez · 20h</span>
        </div>}
        <div className="nm-aula-texto">
          <h2 id="nm-aula-title">Como ter um 2027 <em>mais Musical</em></h2>
          <p className="nm-aula-quando"><span>📅 14 de dezembro</span><span>Segunda-feira</span><span>20h</span><span>Online</span></p>
          <p>Imagine chegar ao final de 2027 sentindo que sua dança realmente mudou. Conseguindo aproveitar mais a música, improvisar com mais segurança, experimentar novas possibilidades e viver experiências que antes não conseguia.</p>
          <p><strong>O que precisa mudar na maneira como você aprende e pratica dança para que isso aconteça?</strong></p>
          <p>Neste encontro especial, a Chris vai te ajudar a compreender quais habilidades você precisa desenvolver e como direcionar seu aprendizado para construir uma dança mais musical em 2027.</p>
          <h3>Neste encontro, vamos conversar sobre:</h3>
          <ul>{temasAula.map(t => <li key={t}><Check />{t}</li>)}</ul>
          <p className="nm-aula-fim">Comece o próximo ano com mais clareza sobre o caminho que deseja construir na sua dança.</p>
        </div>
      </div>
      <p className="nm-destaque nm-destaque--escuro">Aula especial <strong>inclusa</strong> para os integrantes da Comunidade Corpo Musical.</p>
    </div>
  </section>
}

function NaPratica() {
  return <section className="bf-passos nm-passos" aria-labelledby="nm-passos-title"><div className="bf-passos-inner">
    <span className="bf-ofertas-eyebrow">Na prática</span><h2 id="nm-passos-title">E como você começa?</h2><p>Um caminho simples, flexível e no seu ritmo.</p>
    <ol>{etapas.map(([titulo, texto], i) => <li key={titulo}><span className="bf-passos-numero">{i + 1}</span><strong>{titulo}</strong><p>{texto}</p></li>)}</ol>
    <p className="nm-passos-fim">Você não precisa esperar terminar todo o conteúdo para começar a transformar sua maneira de dançar.</p>
  </div></section>
}

// Local e data dos encontros presenciais do MasterMove (passado pelo Rafael em 30/12/2026)
const LOCAL_MM = {
  dia: 'Domingo', horario: 'Das 9h às 12h', lugar: 'Território da Dança',
  endereco: 'Av. Vereador José Diniz, 285 – Santo Amaro, São Paulo – SP', proxima: '17 de janeiro',
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Território da Dança, Av. Vereador José Diniz, 285, Santo Amaro, São Paulo - SP'),
}

function LocalMM({ escuro = false }) {
  return <div className={`nm-local${escuro ? ' nm-local--escuro' : ''}`}>
    <p className="nm-local-proxima"><span aria-hidden="true">🎄</span> Próxima data: <strong>{LOCAL_MM.proxima}</strong></p>
    <ul>
      <li><span aria-hidden="true">📆</span><strong>{LOCAL_MM.dia}</strong></li>
      <li><span aria-hidden="true">⏰</span><strong>{LOCAL_MM.horario}</strong></li>
    </ul>
    <a className="nm-local-endereco" href={LOCAL_MM.mapa} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true">📍</span>
      <span><strong>{LOCAL_MM.lugar}</strong>{LOCAL_MM.endereco}<em>Ver no mapa →</em></span>
    </a>
  </div>
}

function UltimoMasterMove({ semIntro = false }) {
  return <section className="nm-mm" id="ultimo-mastermove" aria-labelledby="nm-mm-title">
    <Pisca quantidade={30} />
    <div className="nm-mm-inner">
      {semIntro ? <h2 id="nm-mm-title" className="nm-mm-h2-menor">O online traz o conhecimento. <em>O MasterMove traz a aplicação presencial.</em></h2> : <>
      <span className="bf-ofertas-eyebrow">São Paulo · Última turma presencial</span>
      <h2 id="nm-mm-title">O Último <em>MasterMove.</em></h2>
      <p className="nm-mm-sub">12 encontros. Um ano de experiências. A última turma presencial.</p>
      <p>Em 2027, realizaremos o último ciclo presencial do MasterMove. Uma oportunidade de viver, ao longo de um ano inteiro, experiências de desenvolvimento musical, corporal e relacional com acompanhamento presencial da Chris.</p>
      <p><strong>Se você mora em São Paulo ou consegue vir aos encontros, esta é a última oportunidade de fazer parte dessa experiência.</strong></p>
      </>}
      {MIDIAS.fotosMasterMove.length > 0 && <div className="nm-mm-fotos">{MIDIAS.fotosMasterMove.map(src => <img key={src} src={src} alt="Encontro presencial do MasterMove" loading="lazy" decoding="async" />)}</div>}
      {!semIntro && <h3>O online traz o conhecimento. <em>O MasterMove traz a aplicação presencial.</em></h3>}
      <p>Uma vez por mês, você vive na prática tudo o que desenvolve na trilha: conteúdo, prática guiada e acompanhamento no corpo, ao vivo com a Chris e com os colegas.</p>
      <ul className="nm-mm-numeros">{numerosMM.map(([n, t, s]) => <li key={t}><b>{n}</b><strong>{t}</strong><small>{s}</small></li>)}</ul>
      <h3>Como será cada encontro?</h3>
      <h3>Onde acontecem os encontros?</h3>
      <LocalMM escuro />
      <ol className="nm-mm-encontro">{encontroMM.map(([t, x], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><strong>{t}</strong><p>{x}</p></li>)}</ol>
      <p><strong>E seu desenvolvimento não termina quando o encontro acaba.</strong> Ao ingressar no MasterMove, você também terá acesso a toda a experiência online da Comunidade Corpo Musical para continuar se desenvolvendo entre um encontro e outro.</p>
      <p className="nm-destaque nm-destaque--escuro">Uma experiência presencial acompanhada de uma jornada completa de desenvolvimento online.</p>
      <a className="bf-button nm-botao nm-botao--ouro" href="#ofertas-presencial">Quero fazer parte da última turma →</a>
    </div>
  </section>
}

function Comparativo() {
  return <section className="nm-tabela" aria-labelledby="nm-tabela-title"><div className="nm-tabela-inner">
    <span className="bf-ofertas-eyebrow">Escolha como viver essa transformação</span>
    <h2 id="nm-tabela-title">De onde estiver ou <em>presencialmente com a Chris.</em></h2>
    <p>As duas modalidades compartilham o mesmo propósito: desenvolver recursos para que você construa uma dança mais livre, expressiva e musical. Escolha a experiência que melhor se encaixa na sua realidade.</p>
    <table>
      <thead><tr><th scope="col">Entregáveis</th><th scope="col">Online</th><th scope="col">MasterMove presencial</th></tr></thead>
      <tbody>{comparativo.map(([item, online]) => <tr key={item} className={online ? '' : 'nm-tabela-presencial'}><th scope="row">{item}</th><td>{online ? <span className="nm-sim" aria-label="Incluso">✓</span> : <span className="nm-nao" aria-label="Não incluso">—</span>}</td><td><span className="nm-sim" aria-label="Incluso">✓</span></td></tr>)}</tbody>
    </table>
  </div></section>
}

function Lista({ itens, titulo }) {
  return <>{titulo && <p className="bf-oferta-lista-titulo">{titulo}</p>}<ul>{itens.map(item => <li key={item}><Check />{item}</li>)}</ul></>
}

function Ofertas({ escolher, modo = 'online' }) {
  const mm = modo === 'mastermove'
  return <section className="bf-ofertas nm-ofertas" id="ofertas" aria-labelledby="nm-ofertas-title">
    <Flocos />
    <div className="bf-ofertas-head">
      <span className="bf-ofertas-eyebrow">Natal Musical</span>
      <h2 id="nm-ofertas-title">Neste Natal, presenteie-se com <em>a dança que você deseja viver.</em></h2>
      <p>Um novo ano está chegando. E com ele, a oportunidade de construir uma nova relação com a sua dança.</p>
      <p>Durante o Natal Musical, quem ingressar no plano anual da Comunidade Corpo Musical receberá <strong>um mês adicional de acesso como presente de Natal</strong>.</p>
      <p>E para quem deseja viver essa experiência presencialmente, estão abertas as inscrições para a última turma do MasterMove em São Paulo.</p>
    </div>
    {!mm && <>

    <div className="nm-modalidade" id="ofertas-online">
      <h3>Comunidade Corpo Musical <em>Online</em></h3>
      <p>Desenvolva sua dança de onde estiver, com uma jornada estruturada, acompanhamento e liberdade para aprender no seu ritmo.</p>
    </div>
    <div className="bf-ofertas-grid">{['anual', 'semestral'].map(plano => <div key={plano} className="bf-ofertas-coluna">
      {plano === 'anual' ? <article className="bf-oferta bf-oferta--anual nm-oferta-presente">
        <span className="nt-laco nt-laco--grande" aria-hidden="true" />
        <span className="bf-oferta-badge">Natal Musical · Condição especial</span>
        <span className="bf-oferta-selo" aria-hidden="true"><b>+1</b>mês de<br />presente</span>
        <h3>Plano Anual</h3>
        <div className="bf-oferta-preco bf-oferta-preco--mm"><small className="bf-oferta-x">12x</small><span>R$</span>97</div>
        <div className="bf-oferta-duracao bf-oferta-duracao--anual"><span className="nm-presente-tag">🎁 1 mês de presente de Natal</span><strong>13 meses de acesso</strong><small>12 meses + 1 mês de presente</small></div>
        <p className="bf-oferta-resumo">Um ano inteiro de desenvolvimento, acompanhamento e experiências para transformar sua maneira de dançar.</p>
        <Lista titulo="Tudo o que está incluso" itens={[...inclusoOnline, '1 mês adicional de acesso como presente de Natal']} />
        <button className="bf-oferta-botao" onClick={() => escolher('anual')}>Quero garantir meu presente de Natal</button>
        <p className="bf-oferta-nota">13 meses de acesso · Aprenda de onde estiver.</p>
      </article> : <article className="bf-oferta">
        <span className="bf-oferta-badge nm-badge-claro">Comunidade Corpo Musical · Online</span>
        <h3>Plano Semestral</h3>
        <div className="bf-oferta-preco bf-oferta-preco--mm"><small className="bf-oferta-x">6x</small><span>R$</span>97</div>
        <div className="bf-oferta-duracao"><strong>6 meses de acesso</strong></div>
        <p className="bf-oferta-resumo">Seis meses para desenvolver sua musicalidade e descobrir novas possibilidades na sua dança.</p>
        <Lista titulo="Tudo o que está incluso" itens={inclusoOnline} />
        <button className="bf-oferta-botao" onClick={() => escolher('semestral')}>Quero fazer parte</button>
        <p className="bf-oferta-nota">Acesso online · Aprenda de onde estiver.</p>
      </article>}
    </div>)}</div>
    <p className="nm-ofertas-troca">E para quem deseja viver essa experiência presencialmente, estão abertas as inscrições para a última turma do MasterMove em São Paulo. <a href={comUtm('/mastermove')}>Quero fazer parte do presencial — SP →</a></p>
    </>}
    {mm && <>
    <div className="nm-modalidade" id="ofertas-presencial">
      <span>Última turma · São Paulo · 2027</span>
      <h3>O Último MasterMove <em>Presencial</em></h3>
      <p>Viva um ano inteiro de experiências presenciais com a Chris e tenha todo o acompanhamento online da Comunidade Corpo Musical incluso.</p>
      <LocalMM escuro />
    </div>
    <div className="bf-ofertas-grid bf-ofertas-grid--mm">
      <div className="bf-ofertas-coluna"><article className="bf-oferta bf-oferta--mm bf-oferta--mm-claro">
        <span className="bf-oferta-badge">Última turma presencial</span>
        <h3>MasterMove Presencial</h3>
        <div className="bf-oferta-preco bf-oferta-preco--mm"><small className="bf-oferta-x">12x</small><span>R$</span>167</div>
        <p className="bf-oferta-avista">ou R$ 1.717,73 à vista</p>
        <div className="bf-oferta-duracao bf-oferta-duracao--anual"><strong>12 encontros presenciais + todo o online incluso</strong><small>36 horas de experiências presenciais em 2027</small></div>
        <p className="bf-oferta-resumo">A prática presencial com a Chris e todo o caminho online para continuar evoluindo entre os encontros.</p>
        <Lista titulo="No MasterMove" itens={noMM} />
        <Lista titulo="Incluso: todo o online" itens={inclusoMM} />
        <button className="bf-oferta-botao" onClick={() => escolher('mastermove')}>Quero fazer parte da última turma</button>
        <p className="bf-oferta-nota">Encontros presenciais em São Paulo · Domingos, das 9h às 12h.</p>
      </article></div>
      <div className="bf-ofertas-coluna"><article className="bf-oferta bf-oferta--anual bf-oferta--mm bf-oferta--casal">
        <span className="bf-oferta-badge">Última turma presencial · 2 pessoas</span>
        <span className="bf-oferta-selo" aria-hidden="true"><b>2</b>pessoas</span>
        <h3>MasterMove Casal</h3>
        <div className="bf-oferta-preco bf-oferta-preco--mm"><small className="bf-oferta-x">12x</small><span>R$</span>330</div>
        <p className="bf-oferta-avista">ou R$ 3.397 à vista</p>
        <p className="bf-oferta-avista nm-por-pessoa">Equivalente a 12x R$ 165 por pessoa.</p>
        <div className="bf-oferta-duracao bf-oferta-duracao--anual"><strong>12 encontros presenciais para os dois</strong><small>+ todo o online incluso para ambos</small></div>
        <p className="bf-oferta-resumo">Para quem deseja viver essa experiência junto: os dois na última turma do MasterMove presencial, com uma condição especial para o casal.</p>
        <Lista titulo="No MasterMove, para os dois" itens={noMMCasal} />
        <Lista titulo="Incluso: todo o online para os dois" itens={inclusoMM} />
        <button className="bf-oferta-botao" onClick={() => escolher('mastermove_casal')}>Quero entrar em casal</button>
        <p className="bf-oferta-nota">Inscrição para 2 pessoas · Encontros em São Paulo · Domingos, das 9h às 12h.</p>
      </article></div>
    </div>
    <p className="nm-ofertas-troca">Desenvolva sua dança de onde estiver, com uma jornada estruturada, acompanhamento e liberdade para aprender no seu ritmo. <a href={comUtm('/natal2')}>Quero fazer parte do online →</a></p>
    <p className="bf-ofertas-rodape">O MasterMove é o encontro presencial mensal do Corpo Musical, realizado em São Paulo. Em 2027, acontecerá o último ciclo presencial, com 12 encontros ao longo do ano. Todos os participantes terão também acesso à experiência online da Comunidade Corpo Musical.</p>
    </>}
  </section>
}

function Faq({ modo = 'online' }) {
  const lista = perguntas // o PDF tem as 19 perguntas; ficam nas duas páginas
  return <section className="bf-faq" aria-labelledby="nm-faq-title"><div className="bf-faq-inner"><span className="bf-eyebrow">Perguntas frequentes</span><h2 id="nm-faq-title">Ficou com <em>alguma dúvida?</em></h2>
    <div className="bf-faq-lista">{lista.map(([pergunta, resposta], i) => <details key={pergunta}><summary><span>{String(i + 1).padStart(2, '0')}</span>{pergunta}</summary><div><p>{resposta}</p></div></details>)}</div>
  </div></section>
}

export default function NatalMusicalLP({ modo = 'online' } = {}) {
  const mm = modo === 'mastermove'
  const vsl = mm ? VSL_MM : VSL
  const [escolha, setEscolha] = useState(null)
  useEffect(() => {
    const old = document.title
    document.title = mm ? 'O Último MasterMove · Natal Musical | Chris Busato' : 'Natal Musical | Chris Busato'
    for (const playerId of [vsl, ...videosDepoimento.map(video => video.id)]) {
      const src = vturbScript(playerId)
      if (!document.querySelector(`script[src="${src}"]`)) { const script = document.createElement('script'); script.src = src; script.async = true; document.head.appendChild(script) }
    }
    return () => { document.title = old }
  }, [mm])
  const escolher = plano => setEscolha({ plano, aluno: false })

  return <main className={`bf-page nm-page${mm ? ' nm-page--mm' : ''}`}>
    <Progresso />
    <section className="nm-hero" id="inicio">
      <Pisca quantidade={30} className="nt-pisca--topo" />
      <Flocos />
      <div className="nm-hero-inner">
        <LogoNatal />
        {mm ? <>
        <span className="bf-eyebrow nm-hero-eyebrow">São Paulo · Última turma presencial</span>
        <h1>O Último <em>MasterMove.</em> <span className="nm-hero-parenteses">12 encontros. Um ano de experiências. A última turma presencial.</span></h1>
        <p>Em 2027, realizaremos o último ciclo presencial do MasterMove. Uma oportunidade de viver, ao longo de um ano inteiro, experiências de desenvolvimento musical, corporal e relacional com acompanhamento presencial da Chris.</p>
        <p className="nm-hero-forte">Se você mora em São Paulo ou consegue vir aos encontros, esta é a última oportunidade de fazer parte dessa experiência.</p>
        </> : <>
        <h1>Faça de 2027 o ano em que você realmente vai conseguir <em>Brincar na Música</em> <span className="nm-hero-parenteses">(sem precisar copiar passos)</span></h1>
        <p>Aprenda a improvisar, brincar com a música, criar seus próprios movimentos e desenvolver uma dança mais livre, expressiva e musical, sem depender de aprender cada vez mais passos.</p>
        <p className="nm-hero-forte">Viva essa transformação de onde estiver ou faça parte da última turma presencial do MasterMove, em São Paulo.</p>
        </>}
        <div className="bf-vsl nm-vsl"><vturb-smartplayer key={vsl} id={`vid-${vsl}`} style={{ display: 'block', margin: '0 auto', width: '100%', maxWidth: '400px' }}><div className="vturb-player-placeholder" style={{ position: 'relative', width: '100%', padding: '177.77777777777777% 0 0', zIndex: 0, backgroundColor: 'black' }}></div></vturb-smartplayer></div>
        {mm ? <><LocalMM escuro /><BotoesHero modo="mastermove" destinoMM="#ofertas-presencial" nota="Encontros presenciais em São Paulo · Domingos, das 9h às 12h." /></> : <BotoesHero nota="Condições especiais de Natal e última oportunidade de ingressar no MasterMove presencial." />}
      </div>
    </section>
    <Guirlanda className="nm-guirlanda--hero" />
    {mm && <UltimoMasterMove semIntro />}

    <section className="bf-story bf-story-intro"><div className="bf-story-inner"><span className="bf-eyebrow">Corpo Musical</span><h2>A dança é muito mais do que aprender passos.<br /><em className="bf-em-forte">Ela é sobre sentir e saber expressar.</em></h2><div className="bf-story-copy"><h3 className="bf-story-lead">Uma nova relação com a dança começa pela música e pela compreensão da sua estrutura.</h3><p><strong>Você não precisa acumular mais passos e sequências para conseguir improvisar, brincar com a música e desenvolver uma dança mais fluida.</strong></p><p>No Corpo Musical, você aprende a compreender a música e a desenvolver recursos próprios para construir uma dança mais livre, expressiva e musical.</p><p className="bf-story-emphasis"><strong>Um caminho que parte da música, e não dos passos.</strong></p></div></div></section>
    <EstadosCorpo estados={estadosNatal} />
    <section className="bf-story bf-story-question"><div className="bf-story-inner"><h2>Aprender mais passos não necessariamente vai te levar a uma <em>dança mais musical.</em></h2><div className="bf-story-copy"><h3>Você já sentiu que...</h3><ul><li>Conhece vários passos, mas acaba repetindo sempre as mesmas sequências?</li><li>Tem dificuldade para acompanhar a música e perceber o momento certo de se movimentar?</li><li>Gostaria de improvisar e brincar com a música, mas não sabe por onde começar?</li><li>Fica tão preocupado em acertar que acaba deixando de aproveitar a dança?</li><li>Sente que depende dos passos ou da outra pessoa para conseguir continuar dançando?</li><li>Consegue fazer os movimentos na aula, mas, quando chega ao baile, não consegue se soltar?</li></ul><p><strong>Existe uma diferença entre saber reproduzir movimentos e compreender a música para encontrar suas próprias possibilidades de movimento.</strong></p><p>Você pode saber muitos passos e ainda não ter desenvolvido os recursos necessários para criar os seus próprios movimentos.</p></div></div></section>
    <section className="bf-story bf-story-for"><div className="bf-story-inner"><h2>O Corpo Musical não é para quem deseja apenas copiar e executar passos.<em>É para quem quer compreender a linguagem da dança e desenvolver recursos próprios para se movimentar com mais liberdade.</em></h2><div className="bf-story-copy"><h3>É para você que deseja:</h3><ParaQuem /></div></div></section>
    <section className="bf-base" aria-labelledby="nm-base-title"><div className="bf-base-inner">
      <p className="bf-base-pergunta">Mas como desenvolver tudo isso sem depender de aprender cada vez mais passos?</p>
      <h2 id="nm-base-title">O caminho começa pelo desenvolvimento da sua <em>Base Musical.</em></h2>
      <div className="bf-base-card">
        <span className="bf-eyebrow">O que está faltando na sua dança?</span>
        <h3>Não é sobre aprender mais passos. É sobre construir uma Base Musical.</h3>
        <img className="bf-base-foto" src={bandaBaseMusical} alt="Músicos tocando juntos" loading="lazy" decoding="async" />
        <blockquote><span aria-hidden="true">“</span><strong>Imagine uma banda.</strong><p>A bateria, o baixo, o piano e a guitarra não precisam tocar a mesma coisa.</p><p>Cada instrumento tem sua própria voz.</p><p>Mas todos compartilham uma linguagem que permite criar, improvisar e tocar juntos.</p></blockquote>
        <p className="bf-base-virada">E por que na dança seria diferente?</p>
        <div className="bf-base-destaque"><strong>É aqui que entra a Base Musical.</strong><p>Aprender a reconhecer a estrutura da música para saber onde você está e descobrir o que pode fazer com ela.</p></div>
      </div>
    </div></section>
    <Secao5 />
    <section className="bf-content-section bf-mapa" id="dentro"><span className="bf-eyebrow">O Mapa da Dança</span><h2>E como você desenvolve <em>essas habilidades?</em></h2><p>Através do <strong>Mapa da Dança</strong>, uma jornada de aprendizagem estruturada em seis fases que começa pela música e amplia progressivamente suas possibilidades de movimento, expressão e conexão.</p><TrilhaFases /><p className="nm-mapa-fim"><strong>Você não precisa ficar tentando descobrir sozinho o que falta na sua dança.</strong> Existe um caminho estruturado para desenvolver cada uma dessas habilidades e integrá-las progressivamente à maneira como você dança.</p></section>
    <Entregaveis />
    <CursoBrincando />
    <AulaNatal />
    <NaPratica />
    <Depoimentos eyebrow="Experiências reais" />
    {mm ? <Comparativo /> : <ChamadaSP />}
    <Guirlanda className="nm-guirlanda--ofertas" />
    <Ofertas escolher={escolher} modo={modo} />
    <Faq modo={modo} />
    <section className="nm-final">
      <div className="nm-final-card">
      <Flocos quantidade={22} />
      <div className="nm-final-inner">
        <LogoNatal className="nm-logo--pequeno" />
        <span className="bf-eyebrow nm-final-eyebrow">Natal Musical · Corpo Musical</span>
        <h2>Como você quer estar dançando <em>no final de 2027?</em></h2>
        <p>Mais um ano acumulando passos ou descobrindo novas possibilidades com tudo aquilo que você já sabe?</p>
        <p>Você pode construir uma dança mais verdadeira, fluida e musical. Uma dança em que você se sente mais seguro para improvisar, criar, experimentar, brincar com a música e compartilhar suas próprias possibilidades com o outro.</p>
        <p>Você não precisa esperar saber mais passos para começar a viver essa transformação.</p>
        <p className="nm-final-forte">Neste Natal, presenteie-se com a oportunidade de viver a dança que você sempre quis viver.</p>
        <Estrela />
        {mm ? <BotoesHero modo="mastermove" nota="Encontros presenciais em São Paulo · Domingos, das 9h às 12h." /> : <BotoesHero nota="Um mês de presente no plano anual online e última oportunidade de ingressar no MasterMove presencial." />}
      </div>
      </div>
    </section>
    <Guirlanda className="nm-guirlanda--rodape" />
    <footer className="bf-footer">Comunidade Corpo Musical · Chris Busato</footer>
    {escolha && <Compra escolha={escolha} onClose={() => setEscolha(null)} campanha="Natal Musical" rotulos={rotulosCompra} />}
  </main>
}
