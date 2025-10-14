import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { ProcessStep } from '@/components/ProcessStep'
import { StatsCard } from '@/components/StatsCard'
import {
  Mic,
  FileText,
  Brain,
  Shield,
  Award,
  Clock,
  Users,
  TrendingUp
} from 'lucide-react'

export function MemoriaDeEntrevista() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <Hero
        subtitle="FASE 2 - OTIMIZAÇÃO"
        title="Memória de Entrevista"
        description="Sistema que grava, transcreve e analisa automaticamente entrevistas. 100% das informações registradas com zero esforço manual."
        gradient
      />

      {/* Problem/Solution */}
      <Section background="white">
        <ProblemSolutionBlock
          problem="Informações valiosas ditas durante a entrevista se perdem. O entrevistador confia na própria memória para registrar o que foi conversado. Depois de 10 entrevistas no mesmo dia, é difícil lembrar detalhes específicos de cada candidato. Meses depois, quando surge uma vaga adequada, não é possível recuperar essas informações para reavaliação."
          solution="Sistema que grava e analisa automaticamente as entrevistas usando IA. Transforma toda a conversa em dados estruturados que ficam registrados no perfil do candidato. Entrevistador foca 100% na conversa, sem anotar nada."
        />
      </Section>

      {/* Como Funciona */}
      <Section
        title="Como Funciona"
        subtitle="3 ETAPAS AUTOMÁTICAS"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <ProcessStep
            number={1}
            icon={Mic}
            title="Antes da Entrevista"
            description="Bot solicita autorização para gravar via WhatsApp. Candidato responde SIM ou NÃO. Se autorizar, sistema ativa gravação."
          >
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <p className="text-gray-700 italic">
                "Oi Maria! Para sua entrevista de amanhã, gostaríamos de gravar a conversa para registrar suas informações corretamente no nosso sistema. Isso ajuda a gente a não perder nenhum detalhe importante sobre sua experiência. Tudo bem pra você? Responde SIM ou NÃO."
              </p>
            </div>
          </ProcessStep>

          <ProcessStep
            number={2}
            icon={Users}
            title="Durante a Entrevista"
            description="Google Meet grava automaticamente. Entrevistador foca 100% na conversa, sem precisar anotar nada."
          >
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-green-50 rounded-lg p-4 border border-green-200 text-center">
                <p className="font-semibold text-green-900 mb-2">Remoto</p>
                <p className="text-sm text-green-700">Google Meet com gravação</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 text-center">
                <p className="font-semibold text-blue-900 mb-2">Presencial</p>
                <p className="text-sm text-blue-700">Gravador de áudio</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200 text-center">
                <p className="font-semibold text-purple-900 mb-2">100% Focado</p>
                <p className="text-sm text-purple-700">Sem anotações</p>
              </div>
            </div>
          </ProcessStep>

          <ProcessStep
            number={3}
            icon={Brain}
            title="Depois da Entrevista (15-30 minutos)"
            description="IA processa automaticamente: transcreve áudio → analisa e extrai dados estruturados → salva no perfil do candidato → notifica equipe"
            isLast
          >
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-gray-900 mb-4">Processo Automático:</h4>
              <ol className="space-y-2 text-gray-700">
                <li>1. Transcrição automática do áudio</li>
                <li>2. IA analisa e extrai dados estruturados</li>
                <li>3. Sistema salva no perfil do candidato no PrimeCare</li>
                <li>4. Equipe recebe notificação: "Resumo pronto!"</li>
              </ol>
            </div>
          </ProcessStep>
        </div>
      </Section>

      {/* 8 Categorias */}
      <Section
        title="8 Categorias Capturadas"
        subtitle="DADOS ESTRUTURADOS AUTOMATICAMENTE"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: 'Experiência',
              description: 'Anos de carreira, tipos de casos atendidos, habilidades técnicas'
            },
            {
              title: 'Soft Skills',
              description: 'Empatia, paciência, comunicação, proatividade, resiliência'
            },
            {
              title: 'Disponibilidade Real',
              description: 'Horários, restrições, flexibilidade, localização viável'
            },
            {
              title: 'Motivação',
              description: 'Por que escolheu ser cuidador, expectativas, planos de carreira'
            },
            {
              title: 'Formação',
              description: 'Cursos técnicos, certificados, escolaridade'
            },
            {
              title: 'Histórico Profissional',
              description: 'Empregos anteriores, referências, motivos de saída'
            },
            {
              title: 'Red Flags',
              description: 'Conflitos frequentes, limitações físicas, sinais de despreparo'
            },
            {
              title: 'Green Flags',
              description: 'Casos de sucesso, empatia genuína, certificações atualizadas'
            }
          ].map((cat, i) => (
            <div key={i} className="bg-gradient-to-br from-primary/5 to-purple-50 rounded-xl p-6 border border-primary/20 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                  <p className="text-gray-700">{cat.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Privacidade LGPD */}
      <Section
        title="Privacidade e LGPD"
        subtitle="COMPLIANCE TOTAL"
        background="gray"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-green-600" />
                <h3 className="text-xl font-bold text-gray-900">Consentimento Explícito</h3>
              </div>
              <p className="text-gray-600">
                Candidato autoriza claramente a gravação antes da entrevista. Pode recusar sem prejuízo.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Armazenamento Seguro</h3>
              </div>
              <p className="text-gray-600">
                Gravações em servidor criptografado. Acesso restrito apenas à equipe autorizada.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-8 h-8 text-orange-600" />
                <h3 className="text-xl font-bold text-gray-900">Retenção Limitada</h3>
              </div>
              <p className="text-gray-600">
                Gravações mantidas por 30 dias após contratação/rejeição. Depois são apagadas automaticamente.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-8 h-8 text-purple-600" />
                <h3 className="text-xl font-bold text-gray-900">Direito de Exclusão</h3>
              </div>
              <p className="text-gray-600">
                Candidato pode solicitar exclusão da gravação a qualquer momento. Atendido em até 48h.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Resultados */}
      <Section
        title="Resultados"
        subtitle="IMPACTO MENSURÁVEL"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatsCard
            value="100%"
            label="Informações registradas"
            trend="Antes: 30-40%"
          />
          <StatsCard
            value="0%"
            label="Tempo anotando"
            trend="Antes: 40% da entrevista"
          />
          <StatsCard
            value="0-2/mês"
            label="Reentrevistas por falta de info"
            trend="Antes: 15-20/mês"
          />
        </div>
      </Section>

      {/* Integração */}
      <Section
        title="Integração com Matching"
        subtitle="USO INTELIGENTE DOS DADOS"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
            <div className="flex items-start gap-4 mb-6">
              <TrendingUp className="w-10 h-10 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Dados da entrevista alimentam o Matching Inteligente
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Os dados capturados são usados para encontrar o caso ideal para cada candidato.
                  Se o sistema identifica que a candidata tem experiência com Alzheimer,
                  ela é priorizada para casos com demência. Soft skills identificadas na entrevista
                  influenciam o score de compatibilidade.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-purple-50 rounded-lg p-6 border border-primary/20">
              <p className="text-gray-800 font-medium">
                💡 <strong>Exemplo:</strong> "Cuidei da minha avó com Alzheimer por 3 anos"
                → Sistema detecta experiência específica → Candidata recebe score +30% para casos de demência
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
              Integração Google Meet
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              OpenAI Whisper (transcrição)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Qdrant (busca vetorial)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Storage seguro com LGPD
            </span>
          </div>
        </div>
      </Section>
    </div>
  )
}
