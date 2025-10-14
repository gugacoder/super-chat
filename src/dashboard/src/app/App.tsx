import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { RecrutamentoAutomatizado } from '@/pages/RecrutamentoAutomatizado'
import { MemoriaDeEntrevista } from '@/pages/MemoriaDeEntrevista'
import { DashboardAnalitico } from '@/pages/DashboardAnalitico'
import { ChatAnaliticoComIA } from '@/pages/ChatAnaliticoComIA'
import { HumanizacaoDeRelatorios } from '@/pages/HumanizacaoDeRelatorios'
import { AssistenteDeExpectativasInteligente } from '@/pages/AssistenteDeExpectativasInteligente'
import { MatchingInteligenteCandidatoAssistido } from '@/pages/MatchingInteligenteCandidatoAssistido'
import { PlataformaDeGestaoParaOCiaPrime } from '@/pages/PlataformaDeGestaoParaOCiaPrime'

/**
 * Componente principal da aplicação com definição de todas as rotas
 */
export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recrutamento-automatizado" element={<RecrutamentoAutomatizado />} />
        <Route path="/memoria-de-entrevista" element={<MemoriaDeEntrevista />} />
        <Route path="/dashboard-analitico" element={<DashboardAnalitico />} />
        <Route path="/chat-analitico-com-ia" element={<ChatAnaliticoComIA />} />
        <Route path="/humanizacao-de-relatorios" element={<HumanizacaoDeRelatorios />} />
        <Route path="/assistente-de-expectativas-inteligente" element={<AssistenteDeExpectativasInteligente />} />
        <Route path="/matching-inteligente-candidato-assistido" element={<MatchingInteligenteCandidatoAssistido />} />
        <Route path="/plataforma-de-gestao-para-o-ciaprime" element={<PlataformaDeGestaoParaOCiaPrime />} />
      </Routes>
    </Layout>
  )
}
