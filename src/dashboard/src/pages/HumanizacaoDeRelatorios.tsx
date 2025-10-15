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
        title="2 Agentes de IA"
        subtitle="DUPLA VERIFICAÇÃO AUTOMÁTICA"
        background="gradient"
      >
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-10 h-10 text-green-600 dark:text-green-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Agente 1: Gerador</h3>
            </div>
            <p className="text-gray-700 dark:text-slate-300 mb-6">
              Pega o texto mecânico do cuidador e gera dois formatos:
            </p>
            <div className="space-y-3">
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-1">Formato 1:</p>
                <p className="text-sm text-green-700 dark:text-green-400">Mensagem humanizada (WhatsApp/Email)</p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-1">Formato 2:</p>
                <p className="text-sm text-green-700 dark:text-green-400">PDF técnico estruturado</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Agente 2: Validador</h3>
            </div>
            <p className="text-gray-700 dark:text-slate-300 mb-6">
              Verifica se está tudo correto antes de enviar:
            </p>
            <div className="space-y-2 text-gray-700 dark:text-slate-300">
              <p>✅ Todas informações do original presentes</p>
              <p>✅ Nenhuma informação inventada</p>
              <p>✅ Tom adequado (profissional + caloroso)</p>
              <p>✅ Zero erros de português</p>
              <p>✅ Coerência temporal/lógica</p>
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
        title="Estratégia Híbrida"
        subtitle="GARANTIA DE ENTREGA"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-gray-200 dark:border-slate-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6">
              Família NUNCA fica sem relatório
            </h3>

            <div className="space-y-4 text-gray-700 dark:text-slate-300">
              <p><strong>Se validador aprovar (94% dos casos):</strong> Envia automático</p>
              <p><strong>Se reprovar:</strong> Sistema tenta novamente (até 2x)</p>
              <p><strong>Se ainda reprovar:</strong> Notifica responsável para revisão manual</p>
              <p><strong>Se não revisado em 30min:</strong> Envia relatório original com disclaimer</p>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-700">
              <p className="text-center text-gray-600 dark:text-slate-400 italic">
                Taxa de aprovação automática: <strong className="text-green-600 dark:text-green-400">94%+</strong>
              </p>
            </div>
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
