import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import BrincandoNaMusicaLP from '../BrincandoNaMusicaLP.jsx'
import CorpoMusicalPresencialLP from '../CorpoMusicalPresencialLP.jsx'
import ErroAPossibilidadeLP from '../ErroAPossibilidadeLP.jsx'
import AgradecimentoPresencialLP from '../AgradecimentoPresencialLP.jsx'
import AgradecimentoOnlineLP from '../AgradecimentoOnlineLP.jsx'
import BrincandoNaMusicaGlobalLP from '../BrincandoNaMusicaGlobalLP.jsx'
import DateForaDoComumLP from '../DateForaDoComumLP.jsx'
import VergonhaNaDancaLP from '../VergonhaNaDancaLP.jsx'
import AssinaturaLP from '../AssinaturaLP.jsx'
import ClubeMusicalLP from '../ClubeMusicalLP.jsx'
import TesteAssinaturaLP from '../TesteAssinaturaLP.jsx'
import AoVivoLP from '../AoVivoLP.jsx'
import QuizLP from '../QuizLP.jsx'
import AdminLP from '../AdminLP.jsx'
import PropostaLP from '../PropostaLP.jsx'
import BotaoWhatsApp from '../BotaoWhatsApp.jsx'
import OfertaRodape from '../OfertaRodape.jsx'
import CaixaSecretaLP from '../CaixaSecretaLP.jsx'
import BlackMusicalLP from '../BlackMusicalLP.jsx'
import BlackMusicalOfertaLP from '../BlackMusicalOfertaLP.jsx'
import NatalMusicalLP from '../NatalMusicalLP.jsx'
import NatalGrupoLP from '../NatalGrupoLP.jsx'

function PixelPageViews() {
  const { pathname } = useLocation()
  const ultimaPagina = React.useRef(null)
  React.useEffect(() => {
    if (ultimaPagina.current === pathname || typeof window.fbq !== 'function') return
    window.fbq('track', 'PageView')
    ultimaPagina.current = pathname
  }, [pathname])
  return null
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <PixelPageViews />
      <Routes>
        <Route path="/natal" element={<BlackMusicalLP natal />} />
        <Route path="/natal2" element={<NatalMusicalLP />} />
        <Route path="/natal-oferta" element={<NatalMusicalLP />} />
        <Route path="/natal3" element={<NatalGrupoLP />} />
        <Route path="/blackmusical" element={<BlackMusicalOfertaLP />} />
        <Route path="/black2" element={<BlackMusicalOfertaLP />} />
        <Route path="/mastermove" element={<NatalMusicalLP modo="mastermove" />} />
        <Route path="/mastermove-black" element={<BlackMusicalOfertaLP modo="mastermove" />} />
        <Route path="/black" element={<BlackMusicalLP />} />
        <Route path="/blackmusical-espera" element={<BlackMusicalLP />} />
        <Route path="/" element={<BrincandoNaMusicaLP semLotes gravacao />} />
        <Route path="/2" element={<><BrincandoNaMusicaLP mostrarTimer={false} /><OfertaRodape /></>} />
        <Route path="/3" element={<BrincandoNaMusicaLP mostrarTimer={false} />} />
        <Route path="/up" element={<CaixaSecretaLP />} />
        <Route path="/presencial" element={<CorpoMusicalPresencialLP />} />
        <Route path="/possibilidades" element={<ErroAPossibilidadeLP />} />
        <Route path="/ad1" element={<AgradecimentoPresencialLP />} />
        <Route path="/ad2" element={<AgradecimentoOnlineLP />} />
        <Route path="/global" element={<BrincandoNaMusicaGlobalLP />} />
        <Route path="/casais" element={<DateForaDoComumLP />} />
        <Route path="/vergonha" element={<VergonhaNaDancaLP />} />
        <Route path="/vergonha37" element={<VergonhaNaDancaLP preco="R$37" checkoutUrl="https://pay.cakto.com.br/oviafav" />} />
        <Route path="/online" element={<ClubeMusicalLP />} />
        <Route path="/assinatura" element={<AssinaturaLP />} />
        <Route path="/teste" element={<TesteAssinaturaLP />} />
        <Route path="/aovivo" element={<AoVivoLP />} />
        <Route path="/quiz" element={<QuizLP />} />
        <Route path="/admin" element={<AdminLP />} />
        <Route path="/corpomusical" element={<PropostaLP escolherModalidade />} />
        <Route path="/corpomusical3" element={<PropostaLP somenteParcelas />} />
        <Route path="/corpomusical1" element={<PropostaLP semPrecos />} />
        <Route path="/corpomusical2" element={<PropostaLP />} />
      </Routes>
      <BotaoWhatsApp />
    </BrowserRouter>
  </React.StrictMode>
)
