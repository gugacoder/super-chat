import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { ProcessStep } from '@/components/ProcessStep'
import { StatsCard } from '@/components/StatsCard'
import {
  MessageSquare,
  CheckCircle,
  Brain,
  Calendar,
  Bell,
  UserCheck,
  RotateCcw,
  Settings
} from 'lucide-react'

export function RecrutamentoAutomatizado() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <Hero
        subtitle="FASE 1 - QUICK WIN"
        title="Recrutamento Automatizado"
        description="Bot no WhatsApp com IA que automatiza toda a jornada do candidato, reduzindo no-show de 40% para 12-15%"
        gradient
      />

      {/* Problem/Solution */}
      <Section background="white">
        <ProblemSolutionBlock
          problem="35 candidatos se cadastram por dia. Nenhum recebe resposta imediata. A equipe gasta 8-10 horas por semana fazendo triagem manual e enviando mensagens. A taxa de falta (no-show) em entrevistas é alta. A meta crítica de ter um cuidador alocado em 48 horas frequentemente não é cumprida."
          solution="Bot no WhatsApp integrado com IA que automatiza toda a jornada do candidato. Resposta em menos de 5 minutos, triagem inteligente com score de confiança, agendamento automático e 4 lembretes para reduzir faltas."
        />
      </Section>

      {/* Como Funciona */}
      <Section
        title="Como Funciona"
        subtitle="JORNADA DO CANDIDATO"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <ProcessStep
            number={1}
            icon={MessageSquare}
            title="Cadastro e Confirmação Imediata"
            description="Candidato preenche formulário → Sistema envia mensagem no WhatsApp em menos de 5 minutos confirmando recebimento"
          >
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <p className="text-gray-700 italic">
                "Olá, Maria! Recebemos seu cadastro no Cia Cuidadores. Obrigada! Vou analisar seu perfil e te retorno em até 48h. Qualquer dúvida, responde aqui!"
              </p>
            </div>
          </ProcessStep>

          <ProcessStep
            number={2}
            icon={CheckCircle}
            title="Validação de Dados"
            description="IA verifica se há problemas no currículo (telefone, CEP, campos obrigatórios) → Se houver erro, solicita correção"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 border border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-2">Email inválido:</p>
                <p className="text-gray-600 text-sm italic">"Vi que o email ficou estranho. Pode confirmar: é maria@gmial.com?"</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-2">Endereço incompleto:</p>
                <p className="text-gray-600 text-sm italic">"Faltou o número da sua casa. Qual é?"</p>
              </div>
            </div>
          </ProcessStep>

          <ProcessStep
            number={3}
            icon={Brain}
            title="Análise de Confiança por IA"
            description="IA analisa o currículo e calcula score de confiança (0-100%)"
          >
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-gray-900 mb-4">Score de Confiança:</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Experiência em cuidados</span>
                  <span className="font-bold text-purple-700">30%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Completude do currículo</span>
                  <span className="font-bold text-purple-700">25%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Habilidades técnicas</span>
                  <span className="font-bold text-purple-700">20%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Localização viável</span>
                  <span className="font-bold text-purple-700">15%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Coerência de dados</span>
                  <span className="font-bold text-purple-700">10%</span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-purple-200">
                <p className="text-sm text-gray-700">
                  <strong>Score ≥80%:</strong> Convoca automaticamente<br/>
                  <strong>Score &lt;80%:</strong> Time revisa manualmente
                </p>
              </div>
            </div>
          </ProcessStep>

          <ProcessStep
            number={4}
            icon={Calendar}
            title="Agendamento de Entrevista"
            description="IA negocia horário de entrevista com o candidato oferecendo 3 opções disponíveis"
          >
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <p className="text-gray-700 italic mb-4">
                "Oi Maria! Você foi convocada para entrevista! Escolha um horário:"
              </p>
              <div className="space-y-2 pl-4">
                <p className="text-gray-700">A) Segunda, 15/10 às 14h</p>
                <p className="text-gray-700">B) Terça, 16/10 às 10h</p>
                <p className="text-gray-700">C) Terça, 16/10 às 16h</p>
              </div>
            </div>
          </ProcessStep>

          <ProcessStep
            number={5}
            icon={Bell}
            title="Lembretes Automáticos"
            description="Sistema envia 4 lembretes: 24h antes (com confirmação obrigatória), 1h antes, 15min antes, hora exata"
          >
            <div className="grid md:grid-cols-2 gap-3">
              {[
                { time: '24h antes', text: 'Confirmação obrigatória' },
                { time: '1h antes', text: 'Nos vemos já!' },
                { time: '15min antes', text: 'Estamos te esperando!' },
                { time: 'Hora exata', text: 'É AGORA!' },
              ].map((reminder, i) => (
                <div key={i} className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <p className="font-semibold text-blue-900">{reminder.time}</p>
                  <p className="text-sm text-blue-700">{reminder.text}</p>
                </div>
              ))}
            </div>
          </ProcessStep>

          <ProcessStep
            number={6}
            icon={UserCheck}
            title="Entrevista e Resultado"
            description="Equipe conduz a entrevista e registra o resultado → Sistema notifica o candidato automaticamente"
          />

          <ProcessStep
            number={7}
            icon={RotateCcw}
            title="Reagendamento Automático (Se não compareceu)"
            description="IA inicia reagendamento automático com 3 tentativas empáticas: 1h, 24h e 72h depois"
            isLast
          >
            <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
              <p className="text-yellow-900">
                <strong>1h depois:</strong> "Oi Maria, vi que você não veio hoje. Aconteceu algo?"<br/>
                <strong>24h depois:</strong> "Temos novos horários disponíveis amanhã. Quer tentar novamente?"<br/>
                <strong>72h depois:</strong> "Última chance! Responde SIM para voltar ao processo."
              </p>
            </div>
          </ProcessStep>
        </div>
      </Section>

      {/* Resultados */}
      <Section
        title="Resultados"
        subtitle="IMPACTO MENSURÁVEL"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            value="<5 min"
            label="Tempo de resposta"
            trend="Antes: horas/dias"
          />
          <StatsCard
            value="12-15%"
            label="Taxa de no-show"
            trend="Antes: ~40%"
          />
          <StatsCard
            value="1-2h"
            label="Tempo em triagem/semana"
            trend="Antes: 8-10h/semana"
          />
          <StatsCard
            value="35%+"
            label="Conversão currículo→entrevista"
            trend="Antes: 23%"
          />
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
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <Settings className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-gray-900">Agenda de Entrevistas</h3>
              </div>
              <p className="text-gray-600">
                Define quais horários ficam disponíveis. Sistema só oferece horários que foram configurados.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-gray-900">Revisão de Score Baixo</h3>
              </div>
              <p className="text-gray-600">
                Revisa manualmente currículos com score abaixo de 80%. Decide se convoca ou rejeita.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-gray-900">Resultado das Entrevistas</h3>
              </div>
              <p className="text-gray-600">
                Conduz a entrevista e registra resultado. Sistema age automaticamente após o registro.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-gray-900">Mensagens Personalizadas</h3>
              </div>
              <p className="text-gray-600">
                Pode personalizar os textos enviados aos candidatos. Ajusta tom e conteúdo.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Dependências */}
      <Section background="white" className="text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Depende de:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              API PrimeCare: /api/curriculos, /api/entrevistas
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              WhatsApp Business API
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              OpenAI GPT-4
            </span>
          </div>
        </div>
      </Section>
    </div>
  )
}
