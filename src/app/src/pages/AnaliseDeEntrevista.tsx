import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { useState } from 'react'
import { Mic, Brain, FileText, Play, MessageSquare } from 'lucide-react'
import { useGlobalChatMessage } from '@/hooks/useChatWidget'

export function AnaliseDeEntrevista() {
  const [isPlaying, setIsPlaying] = useState(false)
  const { sendGlobalMessage } = useGlobalChatMessage()

  const handleTranscription = () => {
    const audioUrl = `${window.location.origin}/Entrevista.mpeg`
    const prompt = `Transcreva esse áudio e me entregue o seu texto:
${audioUrl}`

    sendGlobalMessage(prompt)
  }

  const handleAnalysis = () => {
    const audioUrl = `${window.location.origin}/Entrevista.mpeg`
    const prompt = `Construa a análise dessa entrevista:
${audioUrl}`

    sendGlobalMessage(prompt)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="PROVA DE CONCEITO"
        title="Análise de Entrevista por Transcrição"
        description="Demonstração prática de como a IA transcreve e analisa entrevistas automaticamente, extraindo informações estruturadas de candidatos"
        gradient
      />

      {/* Contexto */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                Suporte à Solução: Memória de Entrevista
              </h2>
            </div>
            <p className="text-gray-700 dark:text-slate-300 mb-4">
              Esta prova de conceito demonstra a tecnologia por trás da solução <strong>Memória de Entrevista</strong>.
              O sistema é capaz de transformar áudio de entrevistas em dados estruturados automaticamente,
              sem necessidade de anotações manuais.
            </p>
            <p className="text-gray-700 dark:text-slate-300 text-sm">
              A IA processa o áudio em duas etapas: primeiro transcreve a conversa inteira,
              depois analisa o conteúdo para extrair as 8 categorias de informações relevantes sobre o candidato.
            </p>
          </div>
        </div>
      </Section>

      {/* Player de Áudio */}
      <Section
        title="Áudio de Demonstração"
        subtitle="ENTREVISTA DE CANDIDATO"
        background="gradient"
      >
        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-purple-200 dark:border-purple-700">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-purple-500 dark:bg-purple-600 rounded-full flex items-center justify-center">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-1">
                  Entrevista com Candidato
                </h3>
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  Áudio de exemplo para demonstração
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <audio
                controls
                className="w-full"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              >
                <source src="/Entrevista.mpeg" type="audio/mpeg" />
                Seu navegador não suporta o elemento de áudio.
              </audio>

              <div className="mt-4 flex items-center gap-2 text-sm text-purple-800 dark:text-purple-300">
                <Play className="w-4 h-4" />
                <span>
                  {isPlaying ? 'Reproduzindo...' : 'Clique para ouvir a entrevista de demonstração'}
                </span>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-900 dark:text-blue-300">
                💡 <strong>Dica:</strong> Ouça o áudio antes de executar as ações abaixo para
                entender o contexto da entrevista e o tipo de informação que a IA consegue extrair.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Ações */}
      <Section
        title="Ações Disponíveis"
        subtitle="EXPERIMENTE A IA EM AÇÃO"
        background="white"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Ação 1: Transcrever */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-500 dark:bg-blue-600 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                  Transcrever o Áudio
                </h3>
              </div>

              <p className="text-gray-700 dark:text-slate-300 mb-6">
                A IA converte o áudio inteiro em texto, identificando os participantes
                e preservando todos os detalhes da conversa.
              </p>

              <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-400 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Transcrição completa palavra por palavra</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Identificação de entrevistador e candidato</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Formatação clara e organizada</span>
                </li>
              </ul>

              <button
                onClick={handleTranscription}
                className="w-full px-6 py-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                Transcrever no Chat
              </button>

              <p className="mt-4 text-xs text-center text-gray-500 dark:text-slate-500 italic">
                Abre o chat com o prompt de transcrição
              </p>
            </div>

            {/* Ação 2: Analisar */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-500 dark:bg-purple-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                  Analisar Candidato
                </h3>
              </div>

              <p className="text-gray-700 dark:text-slate-300 mb-6">
                A IA analisa a entrevista e extrai automaticamente as 8 categorias de
                informações estruturadas sobre o candidato.
              </p>

              <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-400 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span>Experiência e qualificação técnica</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span>Soft skills e características comportamentais</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span>Disponibilidade, motivação e red/green flags</span>
                </li>
              </ul>

              <button
                onClick={handleAnalysis}
                className="w-full px-6 py-4 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                Analisar no Chat
              </button>

              <p className="mt-4 text-xs text-center text-gray-500 dark:text-slate-500 italic">
                Abre o chat com o prompt de análise completa
              </p>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
            <p className="text-center text-gray-700 dark:text-slate-300">
              💡 <strong>Como funciona:</strong> Ao clicar nos botões acima, o chat flutuante será aberto
              automaticamente com o prompt já configurado. A IA processará o áudio e retornará
              o resultado em tempo real.
            </p>
          </div>
        </div>
      </Section>

      {/* Benefícios */}
      <Section
        title="Benefícios da Solução"
        subtitle="MEMÓRIA DE ENTREVISTA"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
              ✅ Para o Entrevistador
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-slate-400 text-sm">
              <li>• Foco 100% na conversa, sem anotar nada</li>
              <li>• Todas as informações registradas automaticamente</li>
              <li>• Possibilidade de revisar detalhes meses depois</li>
              <li>• Redução de viés por memória seletiva</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
              ✅ Para a Empresa
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-slate-400 text-sm">
              <li>• Base de dados rica e estruturada</li>
              <li>• Matching mais preciso candidato-vaga</li>
              <li>• Compliance com LGPD garantido</li>
              <li>• Processo de recrutamento profissional</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
              ✅ Para o Candidato
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-slate-400 text-sm">
              <li>• Todas as suas qualidades são registradas</li>
              <li>• Histórias e exemplos não se perdem</li>
              <li>• Oportunidades futuras baseadas no perfil real</li>
              <li>• Transparência no processo seletivo</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
              🔐 Privacidade e Segurança
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-slate-400 text-sm">
              <li>• Consentimento explícito obrigatório</li>
              <li>• Armazenamento criptografado</li>
              <li>• Retenção limitada (30 dias)</li>
              <li>• Direito de exclusão garantido</li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  )
}
