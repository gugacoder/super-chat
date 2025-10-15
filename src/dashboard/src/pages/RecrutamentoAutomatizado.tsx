import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { ProcessStep } from '@/components/ProcessStep'
import {
  MessageSquare,
  CheckCircle,
  Brain,
  Calendar,
  Bell,
  UserCheck,
  Send,
  RotateCcw,
  Settings,
  FileText,
  Search,
  Clock,
  MousePointerClick,
  FileCheck,
  Users,
  Mail
} from 'lucide-react'

export function RecrutamentoAutomatizado() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <Hero
        subtitle="FASE 1 - QUICK WIN"
        title="Recrutamento Automatizado"
        description="Sistema automatiza toda a jornada do candidato desde o cadastro até o resultado da entrevista. Usa WhatsApp para comunicação e inteligência artificial para triagem e agendamento."
        gradient
      />

      {/* Problem/Solution */}
      <Section background="white">
        <ProblemSolutionBlock
          problem="35 candidatos se cadastram por dia no sistema. Nenhum recebe resposta imediata. A equipe precisa revisar manualmente cada currículo e enviar mensagens individuais. A taxa de falta em entrevistas agendadas é alta. A meta de ter um cuidador alocado em 48 horas frequentemente não é cumprida."
          solution="Sistema automatiza toda a jornada do candidato desde o cadastro até o resultado da entrevista. Usa WhatsApp para comunicação e inteligência artificial para triagem e agendamento."
        />
      </Section>

      {/* Visão Geral do Fluxo */}
      <Section
        title="Visão Geral do Fluxo"
        subtitle="COMO A SOLUÇÃO FUNCIONA"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Linha conectora vertical */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-purple-400 to-green-400 transform -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-6">
              {/* GRUPO 1 - DIREITA: 1 → 2 */}
              {/* Passo 1 */}
              <div className="relative flex items-center">
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  1
                </div>
                <div className="flex-1 pl-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-blue-200 dark:border-blue-800 hover:shadow-xl transition-shadow max-w-md">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">Candidato preenche formulário</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Passo 2 (conectado ao 1, mesmo lado DIREITA) */}
              <div className="relative flex items-center">
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  2
                </div>
                <div className="flex-1 pl-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-blue-200 dark:border-blue-800 hover:shadow-xl transition-shadow max-w-md">
                    <div className="flex items-center gap-3 mb-3">
                      <Send className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">Sistema envia confirmação (menos de 5 minutos)</p>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                      <p className="text-gray-700 dark:text-slate-300 text-sm italic">
                        "Olá, Maria! Recebemos seu cadastro no Cia Cuidadores. Obrigada! Vou analisar seu perfil e te retorno em até 48h."
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* GRUPO 2 - ESQUERDA: 3 */}
              <div className="relative flex items-center">
                <div className="flex-1 flex justify-end pr-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-purple-200 dark:border-purple-800 hover:shadow-xl transition-shadow max-w-md w-full">
                    <div className="flex items-center gap-3 mb-3">
                      <Search className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">IA valida e solicita correções se necessário</p>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-3 border border-purple-200 dark:border-purple-800">
                      <p className="text-gray-700 dark:text-slate-300 text-xs italic">
                        "Vi que o email ficou estranho. Pode confirmar?"<br/>
                        "Faltou o número da sua casa. Qual é?"
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  3
                </div>
                <div className="flex-1"></div>
              </div>

              {/* GRUPO 3 - DIREITA: 4 */}
              <div className="relative flex items-center">
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  4
                </div>
                <div className="flex-1 pl-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-purple-200 dark:border-purple-800 hover:shadow-xl transition-shadow max-w-md">
                    <div className="flex items-center gap-3">
                      <Brain className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">IA analisa currículo e calcula score de confiança</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* DECISÃO 1 - CENTRO */}
              <div className="relative flex items-center justify-center">
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 rounded-2xl p-8 shadow-2xl border-4 border-yellow-300 dark:border-yellow-700 max-w-2xl">
                  <p className="text-center text-yellow-900 dark:text-yellow-100 font-bold text-lg mb-4">⚡ DECISÃO AUTOMÁTICA</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-green-100 dark:bg-green-900/30 rounded-lg p-4 border-2 border-green-400 dark:border-green-700">
                      <p className="font-bold text-green-800 dark:text-green-300">Score ≥ 80%</p>
                      <p className="text-sm text-green-700 dark:text-green-400">Convoca automaticamente</p>
                    </div>
                    <div className="bg-orange-100 dark:bg-orange-900/30 rounded-lg p-4 border-2 border-orange-400 dark:border-orange-700">
                      <p className="font-bold text-orange-800 dark:text-orange-300">Score &lt; 80%</p>
                      <p className="text-sm text-orange-700 dark:text-orange-400">Equipe revisa manualmente</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* GRUPO 4 - ESQUERDA: 5 → 6 */}
              {/* Passo 5 */}
              <div className="relative flex items-center">
                <div className="flex-1 flex justify-end pr-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-indigo-200 dark:border-indigo-800 hover:shadow-xl transition-shadow max-w-md w-full">
                    <div className="flex items-center gap-3 mb-3">
                      <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">IA oferece 3 horários disponíveis</p>
                    </div>
                    <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-3 border border-indigo-200 dark:border-indigo-800">
                      <p className="text-gray-700 dark:text-slate-300 text-sm italic mb-2">
                        "Oi Maria! Você foi convocada para entrevista! Escolha um horário:"
                      </p>
                      <p className="text-gray-700 dark:text-slate-300 text-xs">
                        A) Segunda, 15/10 às 14h<br/>
                        B) Terça, 16/10 às 10h<br/>
                        C) Terça, 16/10 às 16h
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  5
                </div>
                <div className="flex-1"></div>
              </div>

              {/* Passo 6 (conectado ao 5, mesmo lado ESQUERDA) */}
              <div className="relative flex items-center">
                <div className="flex-1 flex justify-end pr-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-indigo-200 dark:border-indigo-800 hover:shadow-xl transition-shadow max-w-md w-full">
                    <div className="flex items-center gap-3">
                      <MousePointerClick className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">Candidato escolhe</p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  6
                </div>
                <div className="flex-1"></div>
              </div>

              {/* DECISÃO 2 - CENTRO */}
              <div className="relative flex items-center justify-center">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 rounded-2xl p-6 shadow-2xl border-4 border-indigo-300 dark:border-indigo-700 max-w-lg">
                  <p className="text-center text-indigo-900 dark:text-indigo-100 font-bold text-base mb-3">⚡ NEGOCIAÇÃO</p>
                  <p className="text-center text-gray-700 dark:text-slate-300 text-sm">
                    Se não aceita as opções: IA negocia novos horários
                  </p>
                </div>
              </div>

              {/* GRUPO 5 - DIREITA: 7 → 8 */}
              {/* Passo 7 */}
              <div className="relative flex items-center">
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  7
                </div>
                <div className="flex-1 pl-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-green-200 dark:border-green-800 hover:shadow-xl transition-shadow max-w-md">
                    <div className="flex items-center gap-3 mb-3">
                      <FileCheck className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">Confirmação com instruções detalhadas</p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 border border-green-200 dark:border-green-800">
                      <p className="text-gray-700 dark:text-slate-300 text-sm italic">
                        "Oi Maria! Confirmada sua entrevista:<br/>
                        Data: Segunda, 15/10 às 14h<br/>
                        Local: Rua Dr. Constantino Paleta, 229<br/>
                        Trazer: RG, CPF<br/>
                        Duração: 10 minutos"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Passo 8 (conectado ao 7, mesmo lado DIREITA) */}
              <div className="relative flex items-center">
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  8
                </div>
                <div className="flex-1 pl-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-green-200 dark:border-green-800 hover:shadow-xl transition-shadow max-w-md">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">4 lembretes automáticos</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* GRUPO 6 - ESQUERDA: 9 */}
              <div className="relative flex items-center">
                <div className="flex-1 flex justify-end pr-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-teal-200 dark:border-teal-800 hover:shadow-xl transition-shadow max-w-md w-full">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">Equipe conduz entrevista e registra resultado</p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  9
                </div>
                <div className="flex-1"></div>
              </div>

              {/* GRUPO 7 - DIREITA: 10 */}
              <div className="relative flex items-center">
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 hidden md:flex">
                  10
                </div>
                <div className="flex-1 pl-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-teal-200 dark:border-teal-800 hover:shadow-xl transition-shadow max-w-md">
                    <div className="flex items-center gap-3 mb-3">
                      <Mail className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                      <p className="text-gray-900 dark:text-slate-100 font-medium">Sistema notifica candidato do resultado</p>
                    </div>
                    <div className="bg-teal-50 dark:bg-teal-900/20 rounded-lg p-3 border border-teal-200 dark:border-teal-800">
                      <p className="text-gray-700 dark:text-slate-300 text-sm italic">
                        "Parabéns Maria! Você foi aprovada! Próximos passos: [instruções sobre documentação e admissão]"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Etapas Detalhadas */}
      <Section
        title="Etapas Detalhadas"
        subtitle="JORNADA COMPLETA DO CANDIDATO"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          {/* Etapa 1 */}
          <ProcessStep
            number={1}
            icon={MessageSquare}
            title="Cadastro e Confirmação Imediata"
            description="O candidato preenche o formulário de cadastro com cerca de 30 campos. Assim que o cadastro é concluído, o sistema detecta o novo currículo e envia uma mensagem automática no WhatsApp em menos de 5 minutos."
          >
            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800 shadow-sm">
              <p className="text-gray-800 dark:text-slate-300 italic">
                "Olá, Maria! Recebemos seu cadastro no Cia Cuidadores. Obrigada!<br/>
                Vou analisar seu perfil e te retorno em até 48h.<br/>
                Qualquer dúvida, responde aqui!"
              </p>
            </div>
          </ProcessStep>

          {/* Etapa 2 */}
          <ProcessStep
            number={2}
            icon={CheckCircle}
            title="Validação de Dados"
            description="A IA verifica se há problemas no currículo cadastrado. Se encontrar erros ou campos incompletos, envia mensagens solicitando correção. O candidato responde pelo próprio WhatsApp e o sistema atualiza o currículo automaticamente."
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border-2 border-blue-200 dark:border-blue-800 shadow-sm">
                <p className="text-sm font-bold text-blue-900 dark:text-blue-300 mb-2">📧 Email inválido:</p>
                <p className="text-gray-700 dark:text-slate-300 text-sm italic">"Vi que o email ficou estranho. Pode confirmar: é maria@gmial.com?"</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border-2 border-blue-200 dark:border-blue-800 shadow-sm">
                <p className="text-sm font-bold text-blue-900 dark:text-blue-300 mb-2">🏠 Endereço incompleto:</p>
                <p className="text-gray-700 dark:text-slate-300 text-sm italic">"Faltou o número da sua casa. Qual é?"</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border-2 border-blue-200 dark:border-blue-800 shadow-sm">
                <p className="text-sm font-bold text-blue-900 dark:text-blue-300 mb-2">📍 Localização fora da área:</p>
                <p className="text-gray-700 dark:text-slate-300 text-sm italic">"Vi que você mora em Barbacena. Consegue trabalhar em Juiz de Fora?"</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border-2 border-blue-200 dark:border-blue-800 shadow-sm">
                <p className="text-sm font-bold text-blue-900 dark:text-blue-300 mb-2">⚙️ Habilidades não preenchidas:</p>
                <p className="text-gray-700 dark:text-slate-300 text-sm italic">"Não vi nenhuma habilidade marcada. Quais você tem?"</p>
              </div>
            </div>
          </ProcessStep>

          {/* Etapa 3 */}
          <ProcessStep
            number={3}
            icon={Brain}
            title="Análise de Confiança por IA"
            description="A IA analisa o currículo e calcula um score de confiança de 0 a 100% baseado em cinco critérios. Decisão automática baseada no score."
          >
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-8 border-2 border-purple-200 dark:border-purple-800 shadow-lg">
              <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-6 text-lg">Score de Confiança (0-100%):</h4>

              <table className="w-full mb-6">
                <thead>
                  <tr className="border-b-2 border-purple-200 dark:border-purple-800">
                    <th className="text-left py-2 text-purple-900 dark:text-purple-300">Critério</th>
                    <th className="text-center py-2 text-purple-900 dark:text-purple-300">Peso</th>
                    <th className="text-left py-2 text-purple-900 dark:text-purple-300">O que avalia</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 dark:text-slate-300">
                  <tr className="border-b border-purple-100 dark:border-purple-800">
                    <td className="py-2">Experiência em cuidados</td>
                    <td className="text-center font-bold text-purple-700 dark:text-purple-400">30%</td>
                    <td className="text-sm">Anos de trabalho na área, cursos, certificações</td>
                  </tr>
                  <tr className="border-b border-purple-100 dark:border-purple-800">
                    <td className="py-2">Completude do currículo</td>
                    <td className="text-center font-bold text-purple-700 dark:text-purple-400">25%</td>
                    <td className="text-sm">Quantidade de campos preenchidos corretamente</td>
                  </tr>
                  <tr className="border-b border-purple-100 dark:border-purple-800">
                    <td className="py-2">Habilidades técnicas</td>
                    <td className="text-center font-bold text-purple-700 dark:text-purple-400">20%</td>
                    <td className="text-sm">Habilidades marcadas relevantes para o cargo</td>
                  </tr>
                  <tr className="border-b border-purple-100 dark:border-purple-800">
                    <td className="py-2">Localização viável</td>
                    <td className="text-center font-bold text-purple-700 dark:text-purple-400">15%</td>
                    <td className="text-sm">Residência em Juiz de Fora ou região de atuação</td>
                  </tr>
                  <tr>
                    <td className="py-2">Coerência de dados</td>
                    <td className="text-center font-bold text-purple-700 dark:text-purple-400">10%</td>
                    <td className="text-sm">Consistência entre informações fornecidas</td>
                  </tr>
                </tbody>
              </table>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-2 border-purple-300 dark:border-purple-700">
                <p className="font-bold text-purple-900 dark:text-purple-300 mb-3">Decisão automática baseada no score:</p>
                <div className="space-y-2">
                  <p className="text-gray-800 dark:text-slate-300"><strong className="text-green-700 dark:text-green-400">Score ≥ 80%:</strong> Sistema convoca o candidato automaticamente.</p>
                  <p className="text-gray-800 dark:text-slate-300"><strong className="text-orange-700 dark:text-orange-400">Score &lt; 80%:</strong> Sistema aciona a equipe para revisão manual.</p>
                  <p className="text-sm text-gray-600 dark:text-slate-400 ml-4">→ Se a equipe aprovar: candidato é convocado</p>
                  <p className="text-sm text-gray-600 dark:text-slate-400 ml-4">→ Se a equipe rejeitar: sistema envia mensagem de agradecimento</p>
                </div>
              </div>
            </div>
          </ProcessStep>

          {/* Etapa 4 */}
          <ProcessStep
            number={4}
            icon={Calendar}
            title="Agendamento de Entrevista"
            description="Quando o candidato é convocado, a IA consulta os horários disponíveis na agenda e oferece três opções. O candidato responde com a letra escolhida. O sistema confirma e registra no calendário. A equipe mantém controle total sobre os horários disponíveis."
          >
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-800 shadow-sm">
              <p className="text-gray-800 dark:text-slate-300 mb-4">
                "Oi Maria! Você foi convocada para entrevista! Escolha um horário:"
              </p>
              <div className="space-y-2 bg-white dark:bg-slate-800 rounded-lg p-4 border border-blue-200 dark:border-blue-700">
                <p className="text-gray-800 dark:text-slate-300"><strong>A)</strong> Segunda, 15/10 às 14h</p>
                <p className="text-gray-800 dark:text-slate-300"><strong>B)</strong> Terça, 16/10 às 10h</p>
                <p className="text-gray-800 dark:text-slate-300"><strong>C)</strong> Terça, 16/10 às 16h</p>
              </div>
            </div>
          </ProcessStep>

          {/* Etapa 5 */}
          <ProcessStep
            number={5}
            icon={Send}
            title="Confirmação com Instruções Detalhadas"
            description="Após o agendamento, o sistema envia uma mensagem com todas as informações necessárias. Quando o candidato confirma, o status é atualizado no sistema."
          >
            <div className="grid md:grid-cols-2 gap-6">
              {/* Entrevista Presencial */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border-2 border-green-300 dark:border-green-800 shadow-lg">
                <h4 className="font-bold text-green-900 dark:text-green-300 mb-4">📍 Entrevista Presencial</h4>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-green-200 dark:border-green-700">
                  <p className="text-gray-800 dark:text-slate-300 text-sm">
                    "Oi Maria! Confirmada sua entrevista:<br/><br/>
                    <strong>Data:</strong> Segunda, 15/10 às 14h<br/>
                    <strong>Local:</strong> Rua Dr. Constantino Paleta, 229 - Centro<br/>
                    <strong>Trazer:</strong> RG, CPF e comprovante de residência<br/>
                    <strong>Duração:</strong> 10 minutos<br/><br/>
                    Você vem? Responde CONFIRMAR para garantir sua vaga."
                  </p>
                </div>
              </div>

              {/* Entrevista Remota */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border-2 border-blue-300 dark:border-blue-800 shadow-lg">
                <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-4">💻 Entrevista Remota</h4>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-blue-200 dark:border-blue-700">
                  <p className="text-gray-800 dark:text-slate-300 text-sm">
                    "Oi Maria! Confirmada sua entrevista:<br/><br/>
                    <strong>Data:</strong> Segunda, 15/10 às 14h<br/>
                    <strong>Link:</strong> [Google Meet]<br/>
                    <strong>Duração:</strong> 10 minutos<br/>
                    <strong>Dica:</strong> Entre 5min antes para testar câmera/microfone<br/><br/>
                    Você vem? Responde CONFIRMAR para garantir sua vaga."
                  </p>
                </div>
              </div>
            </div>
          </ProcessStep>

          {/* Etapa 6 */}
          <ProcessStep
            number={6}
            icon={Bell}
            title="Lembretes Automáticos"
            description="O sistema envia quatro lembretes antes da entrevista. O lembrete de 24 horas exige confirmação obrigatória do candidato. Se o candidato responde que não pode comparecer, o sistema oferece reagendamento imediato."
          >
            <div className="space-y-4">
              {/* 24h antes */}
              <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-5 border-2 border-red-300 dark:border-red-800 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">24 HORAS ANTES</span>
                  <span className="text-red-700 dark:text-red-400 font-semibold text-sm">⚠️ CONFIRMAÇÃO OBRIGATÓRIA</span>
                </div>
                <p className="text-gray-800 dark:text-slate-300">
                  "Oi Maria! Sua entrevista é AMANHÃ às 14h.<br/>
                  Local: Rua Dr. Constantino Paleta, 229<br/>
                  Você vem? Responde SIM ou NÃO"
                </p>
              </div>

              {/* 1h antes */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-5 border-2 border-blue-300 dark:border-blue-800 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">1 HORA ANTES</span>
                </div>
                <p className="text-gray-800 dark:text-slate-300">
                  "Oi Maria! Entrevista daqui 1h (14h).<br/>
                  Local: Rua Dr. Constantino Paleta, 229<br/>
                  Nos vemos já!"
                </p>
              </div>

              {/* 15min antes */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-5 border-2 border-green-300 dark:border-green-800 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">15 MINUTOS ANTES</span>
                </div>
                <p className="text-gray-800 dark:text-slate-300">
                  "Oi Maria! Sua entrevista é daqui 15 minutos (14h).<br/>
                  Local: Rua Dr. Constantino Paleta, 229<br/>
                  Estamos te esperando!"
                </p>
              </div>

              {/* Hora exata */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-5 border-2 border-purple-300 dark:border-purple-800 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold">HORA EXATA</span>
                </div>
                <p className="text-gray-800 dark:text-slate-300">
                  "Oi Maria! Sua entrevista é AGORA (14h).<br/>
                  Local: Rua Dr. Constantino Paleta, 229"
                </p>
              </div>
            </div>
          </ProcessStep>

          {/* Etapa 7 */}
          <ProcessStep
            number={7}
            icon={UserCheck}
            title="Entrevista e Registro do Resultado"
            description="A entrevista é conduzida normalmente pela equipe. Ao final, a equipe registra no sistema um dos três resultados possíveis."
          >
            <div className="bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 rounded-xl p-6 border-2 border-gray-300 dark:border-gray-700 shadow-lg">
              <h4 className="font-bold text-gray-900 dark:text-slate-300 mb-4">Resultados possíveis:</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-green-100 dark:bg-green-900/30 rounded-lg p-4 border-2 border-green-300 dark:border-green-700">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-bold text-green-900 dark:text-green-300">Aprovado</p>
                    <p className="text-sm text-green-700 dark:text-green-400">Currículo vai para a lista de admitidos</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-red-100 dark:bg-red-900/30 rounded-lg p-4 border-2 border-red-300 dark:border-red-700">
                  <span className="text-2xl">❌</span>
                  <div>
                    <p className="font-bold text-red-900 dark:text-red-300">Reprovado</p>
                    <p className="text-sm text-red-700 dark:text-red-400">Candidato é arquivado</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg p-4 border-2 border-yellow-300 dark:border-yellow-700">
                  <span className="text-2xl">🚫</span>
                  <div>
                    <p className="font-bold text-yellow-900 dark:text-yellow-300">Não compareceu</p>
                    <p className="text-sm text-yellow-700 dark:text-yellow-400">Ativa sequência de follow-up automático</p>
                  </div>
                </div>
              </div>
            </div>
          </ProcessStep>

          {/* Etapa 8 */}
          <ProcessStep
            number={8}
            icon={Send}
            title="Notificações Pós-Entrevista"
            description="Sistema notifica automaticamente o candidato sobre o resultado da entrevista."
          >
            <div className="grid md:grid-cols-2 gap-6">
              {/* Se aprovado */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border-2 border-green-300 dark:border-green-800 shadow-lg">
                <h4 className="font-bold text-green-900 dark:text-green-300 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🎉</span>
                  Se aprovado:
                </h4>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-green-200 dark:border-green-700">
                  <p className="text-gray-800 dark:text-slate-300 text-sm">
                    "Parabéns Maria! Você foi aprovada!<br/>
                    Próximos passos: [instruções sobre documentação e admissão]"
                  </p>
                </div>
              </div>

              {/* Se reprovado */}
              <div className="bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 rounded-xl p-6 border-2 border-gray-300 dark:border-gray-700 shadow-lg">
                <h4 className="font-bold text-gray-900 dark:text-slate-300 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📋</span>
                  Se reprovado:
                </h4>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-300 dark:border-gray-700">
                  <p className="text-gray-800 dark:text-slate-300 text-sm">
                    "Olá Maria, agradecemos sua participação no processo seletivo.<br/>
                    Infelizmente, no momento não seguiremos com sua candidatura.<br/>
                    Desejamos sucesso em sua jornada profissional!"
                  </p>
                </div>
              </div>
            </div>
          </ProcessStep>

          {/* Etapa 9 */}
          <ProcessStep
            number={9}
            icon={RotateCcw}
            title="Reagendamento Automático para No-show"
            description="Quando o candidato não comparece à entrevista, o sistema inicia uma sequência empática de três tentativas de reagendamento. Se não houver resposta após as três tentativas, o sistema arquiva automaticamente o cadastro."
            isLast
          >
            <div className="space-y-4">
              {/* 1h depois */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-5 border-2 border-yellow-300 dark:border-yellow-800 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">1 HORA DEPOIS</span>
                </div>
                <p className="text-gray-800 dark:text-slate-300">
                  "Oi Maria, vi que você não veio hoje. Aconteceu algo?<br/>
                  Ainda tem interesse? Posso te ajudar a reagendar."
                </p>
              </div>

              {/* 24h depois */}
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-5 border-2 border-orange-300 dark:border-orange-800 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">24 HORAS DEPOIS</span>
                </div>
                <p className="text-gray-800 dark:text-slate-300">
                  "Oi Maria! Temos novos horários disponíveis amanhã.<br/>
                  Quer tentar novamente? Responde SIM e te mando as opções."
                </p>
              </div>

              {/* 72h depois */}
              <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-5 border-2 border-red-300 dark:border-red-800 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">72 HORAS DEPOIS</span>
                  <span className="text-red-700 dark:text-red-400 font-semibold text-sm">⚠️ ÚLTIMA TENTATIVA</span>
                </div>
                <p className="text-gray-800 dark:text-slate-300">
                  "Oi Maria! Caso ainda tenha interesse, basta responder SIM<br/>
                  para voltar ao processo. Caso contrário, vamos arquivar seu<br/>
                  cadastro. Você pode se inscrever de novo quando quiser."
                </p>
              </div>
            </div>
          </ProcessStep>
        </div>
      </Section>

      {/* Fluxo Completo Resumido */}
      <Section
        title="Fluxo Completo Resumido"
        subtitle="OS 12 PASSOS"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl border-2 border-primary/30 dark:border-primary-light/30">
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">1</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Candidato preenche formulário no site</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">2</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Sistema confirma recebimento via WhatsApp (menos de 5min)</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">3</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">IA valida dados e solicita correções se necessário</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">4</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">IA calcula score de confiança (0-100%)</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">5</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Score ≥80%: convoca automaticamente<br/>Score &lt;80%: equipe revisa e decide</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">6</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">IA oferece 3 horários disponíveis</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">7</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Candidato escolhe horário</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">8</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Sistema envia confirmação com instruções</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">9</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Sistema envia 4 lembretes automáticos</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">10</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Equipe conduz entrevista e registra resultado</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">11</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Sistema notifica candidato do resultado</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">12</span>
                <p className="text-gray-700 dark:text-slate-300 pt-1">Se não compareceu: 3 tentativas de reagendamento</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Controle da Equipe */}
      <Section
        title="Controle da Equipe"
        subtitle="AUTONOMIA E SUPERVISÃO"
        background="gray"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <Settings className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Agenda de Entrevistas</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-400">
                Define quais horários ficam disponíveis. Sistema só oferece horários que foram configurados.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Revisão de Score Baixo</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-400">
                Revisa manualmente currículos com score abaixo de 80%. Decide se convoca ou rejeita.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Resultado das Entrevistas</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-400">
                Conduz a entrevista e registra resultado. Sistema age automaticamente após o registro.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Mensagens Personalizadas</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-400">
                Pode personalizar os textos enviados aos candidatos. Ajusta tom e conteúdo.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}
