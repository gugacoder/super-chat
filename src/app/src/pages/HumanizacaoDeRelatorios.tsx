import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { PDFPreview } from '@/components/PDFPreview'
import { StatsCard } from '@/components/StatsCard'
import { FileText, CheckCircle, XCircle, Send } from 'lucide-react'

export function HumanizacaoDeRelatorios() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="FASE 1 - QUICK WIN"
        title="Humanização de Relatórios"
        description="2 agentes IA reescrevem 300 relatórios/dia com qualidade profissional. Zero erros de português, 70% menos reclamações."
        gradient
      />

      <Section background="white">
        <ProblemSolutionBlock
          problem="300 relatórios por dia enviados às famílias (150 cuidadores × 2 turnos). 70% têm erros de português e texto mecânico. 15% das famílias reclamam da comunicação. Responsável gasta 5h por semana respondendo dúvidas sobre relatórios. Impossível revisar 300 relatórios manualmente."
          solution="Sistema com 2 agentes IA que intercepta relatórios do PrimeCare, reescreve com qualidade profissional e envia em dois formatos: mensagem humanizada + PDF técnico."
        />
      </Section>

      <Section
        title="Arquitetura: Dois Agentes de IA"
        subtitle="DUPLA VERIFICAÇÃO AUTOMÁTICA"
        background="gradient"
      >
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Agente 1: Gerador */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-10 h-10 text-green-600 dark:text-green-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Agente 1: Gerador</h3>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-slate-300 mb-6">
              <p className="font-semibold text-gray-900 dark:text-slate-100">O que faz:</p>
              <ol className="space-y-2 text-sm">
                <li>1. Recebe o relatório original do cuidador</li>
                <li>2. Busca contexto adicional do assistido: histórico recente, preferências, relatórios anteriores</li>
                <li>3. Gera dois formatos diferentes:
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• Mensagem humanizada para WhatsApp ou Email</li>
                    <li>• PDF técnico estruturado para arquivo</li>
                  </ul>
                </li>
              </ol>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
              <p className="text-sm font-semibold text-green-700 dark:text-green-400 mb-2">Template flexível:</p>
              <ul className="space-y-1 text-sm text-gray-700 dark:text-slate-300">
                <li>• Estrutura base consistente mas com liberdade criativa</li>
                <li>• IA varia vocabulário para evitar repetição</li>
                <li>• Adapta tom ao contexto do dia</li>
                <li>• Pode reordenar seções quando fizer mais sentido</li>
                <li>• Personaliza conforme perfil da família</li>
              </ul>
            </div>
          </div>

          {/* Agente 2: Validador */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Agente 2: Validador</h3>
            </div>

            <p className="text-gray-700 dark:text-slate-300 mb-4">
              Verifica qualidade antes do envio. Garante que o relatório reescrito está correto.
            </p>

            <div className="space-y-4">
              <div>
                <p className="font-semibold text-gray-900 dark:text-slate-100 mb-2 text-sm">Critérios de aprovação:</p>
                <div className="space-y-1.5 text-sm text-gray-700 dark:text-slate-300">
                  <p>✅ Todas as informações do original presentes</p>
                  <p>✅ Nenhuma informação inventada</p>
                  <p>✅ Tom adequado: profissional mas caloroso</p>
                  <p>✅ Zero erros de português</p>
                  <p>✅ Narrativa coerente temporal e logicamente</p>
                  <p>✅ Não expõe dados sensíveis inadequadamente</p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-2">Se reprovar:</p>
                <p className="text-sm text-gray-700 dark:text-slate-300 mb-2">Fornece feedback estruturado ao Agente 1:</p>
                <div className="bg-white dark:bg-slate-800 rounded p-2 font-mono text-sm text-gray-700 dark:text-slate-300">
                  <p>Motivo: Omitiu administração de medicação às 14h</p>
                  <p>Sugestão: Incluir parágrafo sobre medicação</p>
                  <p>Severidade: Alta</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Transformação do Relatório"
        subtitle="ANTES → DEPOIS"
        background="white"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Antes */}
          <div>
            <h3 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
              <XCircle className="w-6 h-6" />
              ANTES: Texto mecânico do cuidador
            </h3>
            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border-2 border-red-200 dark:border-red-800">
              <p className="text-gray-700 dark:text-slate-300 font-mono">
                "paciente almoçou bem tomou remedio assistiu tv"
              </p>
            </div>
          </div>

          {/* Depois: Mensagem Humanizada */}
          <div>
            <h3 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6" />
              DEPOIS: Mensagem humanizada (WhatsApp/Email)
            </h3>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-8 border-2 border-green-200 dark:border-green-800 shadow-lg">
              <p className="text-gray-800 dark:text-slate-200 leading-relaxed">
                Boa tarde, família! 🌤️
                <br/><br/>
                A Dona Maria teve uma tarde muito agradável. Pela manhã, ela
                acordou bem disposta e colaborou bastante durante o banho.
                No almoço, saboreou o frango com legumes que tanto gosta e
                comeu praticamente tudo - sinal de que está se alimentando
                muito bem!
                <br/><br/>
                Às 14h administrei os medicamentos conforme a prescrição,
                sem nenhuma dificuldade. Durante a tarde, ela aproveitou
                para assistir sua novela favorita, bem tranquila e confortável.
                <br/><br/>
                Ela está descansando agora. Foi um dia muito positivo! ❤️
                <br/><br/>
                <strong>Com carinho,</strong><br/>
                João Oliveira
              </p>
            </div>
          </div>

          {/* Depois: PDF Técnico */}
          <div>
            <h3 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6" />
              DEPOIS: PDF técnico estruturado
            </h3>
            <PDFPreview title="Registro Técnico de Cuidados - Maria da Silva Santos.pdf">
              <h1>REGISTRO TÉCNICO DE CUIDADOS</h1>

              <p><strong>Data:</strong> 12 de outubro de 2025</p>
              <p><strong>Paciente:</strong> Maria da Silva Santos</p>
              <p><strong>Cuidador:</strong> João Oliveira</p>
              <p><strong>Turno:</strong> Diurno (07h - 19h)</p>

              <h2>ATIVIDADES REALIZADAS</h2>
              <ul>
                <li>✓ Higiene completa às 08h30</li>
                <li>✓ Administração de medicamentos às 14h
                  <ul>
                    <li>• Losartana 50mg</li>
                    <li>• Metformina 850mg</li>
                  </ul>
                </li>
                <li>✓ Mobilização e exercícios passivos</li>
                <li>✓ Acompanhamento de atividades de lazer</li>
              </ul>

              <h2>AVALIAÇÃO CLÍNICA</h2>
              <table>
                <tr>
                  <th>Parâmetro</th>
                  <th>Status</th>
                </tr>
                <tr>
                  <td>Alimentação</td>
                  <td>Adequada (90%)</td>
                </tr>
                <tr>
                  <td>Hidratação</td>
                  <td>Normal (1,5L)</td>
                </tr>
                <tr>
                  <td>Humor</td>
                  <td>Estável, colaborativo</td>
                </tr>
                <tr>
                  <td>Mobilidade</td>
                  <td>Deambulando com auxílio</td>
                </tr>
                <tr>
                  <td>Dor</td>
                  <td>Não referida</td>
                </tr>
              </table>

              <p><strong>⚠️ ALERTAS:</strong> Nenhum</p>
            </PDFPreview>
          </div>
        </div>
      </Section>

      <Section
        title="Estratégia Híbrida em 3 Fases"
        subtitle="GARANTIA DE ENTREGA"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
              Família NUNCA fica sem relatório
            </h3>
          </div>

          {/* Fase 1: Retry Automático */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex-shrink-0 w-10 h-10 bg-green-600 dark:bg-green-700 text-white rounded-full flex items-center justify-center font-bold">1</span>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100">Fase 1: Retry Automático</h4>
            </div>
            <p className="text-gray-700 dark:text-slate-300 mb-4">Se o Agente 2 reprovar o relatório:</p>
            <div className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
              <p><strong>Tentativa 1:</strong> Agente 1 recebe o feedback e regenera o relatório</p>
              <p><strong>Tentativa 2:</strong> Se ainda for reprovado, tenta novamente</p>
            </div>
            <div className="mt-4 bg-green-50 dark:bg-green-900/20 rounded-lg p-3 border border-green-200 dark:border-green-800">
              <p className="text-sm text-green-700 dark:text-green-400 font-semibold">
                ✅ Resolve cerca de 94% dos casos automaticamente
              </p>
            </div>
          </div>

          {/* Fase 2: Intervenção Humana */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-yellow-200 dark:border-yellow-800">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex-shrink-0 w-10 h-10 bg-yellow-600 dark:bg-yellow-700 text-white rounded-full flex items-center justify-center font-bold">2</span>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100">Fase 2: Intervenção Humana</h4>
            </div>
            <p className="text-gray-700 dark:text-slate-300 mb-4">
              Se ainda for reprovado após 2 tentativas:
            </p>
            <p className="text-gray-700 dark:text-slate-300 mb-4 text-sm">
              Sistema notifica o responsável imediatamente via WhatsApp:
            </p>
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800 font-mono text-sm">
              <p className="text-gray-800 dark:text-slate-200">⚠️ Relatório de Dona Maria Silva precisa de atenção urgente</p>
              <p className="text-gray-700 dark:text-slate-300 mt-2">Motivo: Omitiu administração de medicação</p>
              <p className="text-blue-600 dark:text-blue-400 mt-1">[Link para dashboard de revisão]</p>
              <p className="text-gray-600 dark:text-slate-400 mt-2 text-xs">Tempo para fallback: 28 minutos</p>
            </div>
            <p className="text-sm text-gray-700 dark:text-slate-300 mt-4">
              O responsável tem <strong>30 minutos</strong> para revisar e aprovar ou editar o relatório.
            </p>
          </div>

          {/* Fase 3: Fallback */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex-shrink-0 w-10 h-10 bg-blue-600 dark:bg-blue-700 text-white rounded-full flex items-center justify-center font-bold">3</span>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100">Fase 3: Fallback</h4>
            </div>
            <p className="text-gray-700 dark:text-slate-300 mb-4">
              Se não for revisado em 30 minutos:
            </p>
            <p className="text-gray-700 dark:text-slate-300 mb-4 text-sm">
              Sistema envia o PDF técnico acompanhado de mensagem padrão:
            </p>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800 text-sm">
              <p className="font-semibold text-gray-900 dark:text-slate-100 mb-3">Mensagem padrão:</p>
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 mb-3">
                <p className="text-gray-700 dark:text-slate-300 mb-3">
                  Boa tarde, família!
                </p>
                <p className="text-gray-700 dark:text-slate-300 mb-3">
                  Segue o relatório técnico de cuidados da Dona Maria Silva referente ao dia de hoje.
                </p>
                <p className="text-gray-700 dark:text-slate-300">
                  Qualquer dúvida, estamos à disposição.
                </p>
                <p className="text-gray-700 dark:text-slate-300 mt-3">
                  <strong>Com carinho,</strong><br/>
                  Cia Cuidadores
                </p>
              </div>
              <div className="bg-blue-100 dark:bg-blue-900/40 rounded p-3 border-l-4 border-blue-500">
                <p className="text-xs text-gray-700 dark:text-slate-300">
                  <strong>📎 Anexo:</strong> PDF técnico estruturado gerado pelo Agente 1
                </p>
              </div>
            </div>
            <div className="mt-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-700 dark:text-blue-400 font-semibold">
                💡 Princípio: Família nunca fica sem relatório
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Variação Contextual"
        subtitle="IA ADAPTA TOM AO CONTEXTO"
        background="white"
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-gray-700 dark:text-slate-300 mb-8">
            A IA adapta o tom conforme o contexto do dia:
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Dia normal */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800 shadow-lg">
              <h4 className="font-bold text-green-700 dark:text-green-400 mb-3">😊 Dia normal</h4>
              <p className="text-sm text-gray-700 dark:text-slate-300 italic">
                "Dona Maria teve um dia tranquilo e agradável..."
              </p>
            </div>

            {/* Dia especial */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-800 shadow-lg">
              <h4 className="font-bold text-purple-700 dark:text-purple-400 mb-3">🎉 Dia especial</h4>
              <p className="text-sm text-gray-700 dark:text-slate-300 italic">
                "Hoje foi um dia especial para a Dona Maria! Ela recebeu a visita da neta e ficou radiante..."
              </p>
            </div>

            {/* Dia com observação */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-6 border-2 border-yellow-200 dark:border-yellow-800 shadow-lg">
              <h4 className="font-bold text-yellow-700 dark:text-yellow-400 mb-3">⚠️ Dia com observação</h4>
              <p className="text-sm text-gray-700 dark:text-slate-300 italic">
                "A Dona Maria está bem, mas quero compartilhar uma observação: ela demonstrou menos apetite no almoço..."
              </p>
            </div>

            {/* Dia com intercorrência */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-6 border-2 border-red-200 dark:border-red-800 shadow-lg">
              <h4 className="font-bold text-red-700 dark:text-red-400 mb-3">🚨 Dia com intercorrência</h4>
              <p className="text-sm text-gray-700 dark:text-slate-300 italic">
                "Família, preciso relatar algo importante: a Dona Maria relatou dor no joelho durante a mobilização. Aplicamos compressa e ela melhorou..."
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Envio Multi-Canal"
        subtitle="FLEXIBILIDADE PARA FAMÍLIAS"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-gray-700 dark:text-slate-300 mb-8">
            Cada família escolhe seu canal preferido:
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Opção 1: WhatsApp */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-4">
                <Send className="w-6 h-6 text-green-600 dark:text-green-400" />
                <h4 className="font-bold text-gray-900 dark:text-slate-100">Opção 1: WhatsApp</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>• Mensagem humanizada no texto</li>
                <li>• PDF técnico como anexo</li>
                <li>• Confirmação de leitura</li>
              </ul>
            </div>

            {/* Opção 2: Email */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <h4 className="font-bold text-gray-900 dark:text-slate-100">Opção 2: Email</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>• Mensagem humanizada no corpo</li>
                <li>• PDF técnico anexado</li>
                <li>• Formatação HTML elegante</li>
              </ul>
            </div>

            {/* Opção 3: Ambos */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                <h4 className="font-bold text-gray-900 dark:text-slate-100">Opção 3: Ambos</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>• WhatsApp para leitura rápida</li>
                <li>• Email para arquivo</li>
                <li>• Máxima flexibilidade</li>
              </ul>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
            <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-4">Horários padrão de envio:</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700 dark:text-slate-300">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3 border border-blue-200 dark:border-blue-800">
                <p className="font-semibold text-blue-700 dark:text-blue-400">Turno manhã:</p>
                <p>12h-13h</p>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded p-3 border border-orange-200 dark:border-orange-800">
                <p className="font-semibold text-orange-700 dark:text-orange-400">Turno tarde/noite:</p>
                <p>18h-19h</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded p-3 border border-purple-200 dark:border-purple-800">
                <p className="font-semibold text-purple-700 dark:text-purple-400">Plantão 24h:</p>
                <p>12h e 20h (dois relatórios)</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Alertas Inteligentes"
        subtitle="DETECÇÃO AUTOMÁTICA DE PADRÕES"
        background="white"
      >
        <div className="max-w-5xl mx-auto space-y-6">
          <p className="text-center text-gray-700 dark:text-slate-300">
            O sistema identifica automaticamente padrões críticos:
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Mudanças de comportamento */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-yellow-200 dark:border-yellow-800">
              <h4 className="font-bold text-yellow-700 dark:text-yellow-400 mb-4 flex items-center gap-2">
                <span className="text-2xl">📊</span> Mudanças de comportamento:
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>• Assistido que sempre come bem recusa 2 refeições consecutivas</li>
                <li>• Alteração no padrão de sono</li>
                <li>• Mudança comportamental significativa</li>
              </ul>
            </div>

            {/* Eventos importantes */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-red-200 dark:border-red-800">
              <h4 className="font-bold text-red-700 dark:text-red-400 mb-4 flex items-center gap-2">
                <span className="text-2xl">🚨</span> Eventos importantes:
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>• Menções a dor ou desconforto</li>
                <li>• Problemas com medicação: recusa ou esquecimento</li>
                <li>• Quedas ou acidentes</li>
                <li>• Sinais vitais fora do normal</li>
              </ul>
            </div>
          </div>

          {/* Exemplo de notificação */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-6 border-2 border-red-200 dark:border-red-800 shadow-xl">
            <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-4">Exemplo de notificação imediata:</h4>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-4 font-mono text-sm">
              <p className="text-red-700 dark:text-red-400 font-bold mb-2">⚠️ ALERTA MÉDIO - Dona Maria Silva</p>
              <p className="text-gray-800 dark:text-slate-200 mb-2">Padrão identificado: Recusou 2 refeições consecutivas</p>
              <div className="space-y-1 text-gray-700 dark:text-slate-300 text-xs mb-3">
                <p>Contexto: Nos últimos 7 dias, alimentação estava normal</p>
                <p>Última ocorrência similar: Há 3 meses</p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-2 border-l-4 border-blue-500">
                <p className="text-blue-700 dark:text-blue-400 text-xs">
                  Ação sugerida: Contatar família e monitorar temperatura
                </p>
                <p className="text-gray-600 dark:text-slate-400 text-xs mt-1">Cuidador: João Silva</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Fluxo Completo"
        subtitle="DO PRIMECARE ATÉ A FAMÍLIA"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-slate-700">
            <ol className="space-y-4">
              {[
                "PrimeCare gera relatório original com texto do cuidador",
                "Agente 1 reescreve: mensagem humanizada + PDF técnico",
                "Agente 2 valida qualidade",
                "Se aprovado: envia imediatamente",
                "Se reprovado: Tentativa 1 - Agente 1 regenera com feedback → Tentativa 2 - Tenta novamente se necessário → Se ainda reprovado: notifica responsável → Responsável tem 30 minutos para revisar → Se não revisar: envia PDF técnico com mensagem padrão",
                "Sistema detecta alertas automaticamente",
                "Notifica responsável se houver padrão crítico"
              ].map((step, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="flex-shrink-0 w-8 h-8 bg-primary dark:bg-primary-light text-white dark:text-slate-900 rounded-full flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </span>
                  <span className="text-gray-700 dark:text-slate-300 pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section
        title="Resultados"
        subtitle="IMPACTO MENSURÁVEL"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            value="0%"
            label="Relatórios com erros"
            trend="Antes: 70%"
          />
          <StatsCard
            value="4-5%"
            label="Reclamações de famílias"
            trend="Antes: 15%"
          />
          <StatsCard
            value="30min"
            label="Tempo em follow-up/semana"
            trend="Antes: 5h/semana"
          />
          <StatsCard
            value="94%+"
            label="Taxa aprovação automática"
            trend="Sem intervenção manual"
          />
        </div>
      </Section>

      <Section background="gray" className="text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Depende de:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              API PrimeCare (endpoint de relatórios)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              OpenAI GPT-4 (2 agentes: Gerador + Validador)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              WhatsApp Business API ou Email
            </span>
          </div>
        </div>
      </Section>
    </div>
  )
}
