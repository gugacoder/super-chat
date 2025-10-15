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
    <div className="min-h-screen bg-white dark:bg-slate-900">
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
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
              <p className="text-gray-700 dark:text-slate-300 italic">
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
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800 text-center">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-2">Remoto</p>
                <p className="text-sm text-green-700 dark:text-green-400">Google Meet com gravação</p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800 text-center">
                <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Presencial</p>
                <p className="text-sm text-blue-700 dark:text-blue-400">Gravador de áudio</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800 text-center">
                <p className="font-semibold text-purple-900 dark:text-purple-300 mb-2">100% Focado</p>
                <p className="text-sm text-purple-700 dark:text-purple-400">Sem anotações</p>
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
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-4">Processo Automático:</h4>
              <ol className="space-y-2 text-gray-700 dark:text-slate-300">
                <li>1. Transcrição automática do áudio</li>
                <li>2. IA analisa e extrai dados estruturados</li>
                <li>3. Sistema salva no perfil do candidato no PrimeCare</li>
                <li>4. Equipe recebe notificação: "Resumo pronto!"</li>
              </ol>
            </div>
          </ProcessStep>
        </div>
      </Section>

      {/* 8 Categorias Detalhadas */}
      <Section
        title="8 Categorias de Informações Capturadas"
        subtitle="DADOS ESTRUTURADOS AUTOMATICAMENTE"
        background="white"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Categoria 1 */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 dark:bg-blue-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Experiência e Qualificação</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-4 text-gray-700 dark:text-slate-300">
              <div>
                <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Tempo de carreira:</p>
                <ul className="text-sm space-y-1">
                  <li>• Há quanto tempo trabalha como cuidador</li>
                  <li>• Anos de experiência comprovada</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Tipos de casos atendidos:</p>
                <ul className="text-sm space-y-1">
                  <li>• Idosos independentes ou acamados</li>
                  <li>• Alzheimer, demência, Parkinson</li>
                  <li>• Pós-operatório, cuidados paliativos</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Habilidades técnicas:</p>
                <ul className="text-sm space-y-1">
                  <li>• Medicamentos oral e injetável</li>
                  <li>• Curativos e procedimentos básicos</li>
                  <li>• Manejo de sondas</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Categoria 2 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-600 dark:bg-purple-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Características Comportamentais (Soft Skills)</h3>
            </div>
            <div className="space-y-4 text-gray-700 dark:text-slate-300">
              <p className="text-sm text-purple-900 dark:text-purple-300 italic">
                A IA analisa o conteúdo da transcrição para identificar características com base no que o candidato relata e nos exemplos que fornece.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Empatia e paciência:</p>
                  <p className="text-sm bg-white/50 dark:bg-slate-800/50 rounded-lg p-3 border border-purple-200 dark:border-purple-800">
                    Exemplo: <i>"Ela me chama a noite toda, mas eu sei que é da doença. Fico tranquila."</i>
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Proatividade:</p>
                  <p className="text-sm bg-white/50 dark:bg-slate-800/50 rounded-lg p-3 border border-purple-200 dark:border-purple-800">
                    Exemplo: <i>"Percebi que o remédio estava acabando e já avisei a família antes."</i>
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-3 border border-purple-200 dark:border-purple-800">
                  <strong>Comunicação:</strong> Se expressa com clareza, escuta bem
                </div>
                <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-3 border border-purple-200 dark:border-purple-800">
                  <strong>Resiliência:</strong> Como lida com situações difíceis
                </div>
                <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-3 border border-purple-200 dark:border-purple-800">
                  <strong>Trabalho em equipe:</strong> Relacionamento com familiares
                </div>
              </div>
            </div>
          </div>

          {/* Categoria 3 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-600 dark:bg-green-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Disponibilidade Real</h3>
            </div>
            <p className="text-sm text-green-900 dark:text-green-300 mb-4 italic">
              O candidato pode marcar disponível no formulário, mas na conversa aparecem restrições importantes que o sistema captura:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-slate-300 text-sm">
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-2">Horários:</p>
                <ul className="space-y-1">
                  <li>• Plantões de 12h ou 24h</li>
                  <li>• Finais de semana e feriados</li>
                  <li>• Restrições (filhos, outro emprego)</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-2">Flexibilidade:</p>
                <ul className="space-y-1">
                  <li>• Mudanças de escala com pouco aviso</li>
                  <li>• Cobrir emergências</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-2">Localização:</p>
                <ul className="space-y-1">
                  <li>• Bairros ou cidades que aceita</li>
                  <li>• Tem carro próprio</li>
                  <li>• Tempo de deslocamento</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-2">Disponibilidade imediata:</p>
                <ul className="space-y-1">
                  <li>• Pode começar hoje/semana/mês</li>
                  <li>• Aviso prévio em outro emprego</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Categoria 4 */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-2xl p-8 border-2 border-orange-200 dark:border-orange-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-orange-600 dark:bg-orange-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Motivação e Expectativas</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-slate-300 text-sm">
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
                <p className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Motivação:</p>
                <p>Exemplo: <i>"Minha avó teve Alzheimer e eu cuidava dela. Foi aí que descobri minha vocação."</i></p>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
                <p className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Interesse na empresa:</p>
                <ul className="space-y-1">
                  <li>• Por que quer trabalhar aqui</li>
                  <li>• O que espera da empresa</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
                <p className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Expectativa salarial:</p>
                <ul className="space-y-1">
                  <li>• Quanto espera ganhar</li>
                  <li>• Alinhado com mercado</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
                <p className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Planos de carreira:</p>
                <ul className="space-y-1">
                  <li>• Quer crescer na área</li>
                  <li>• Pretende fazer cursos técnicos</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Categoria 5 */}
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-2xl p-8 border-2 border-indigo-200 dark:border-indigo-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-indigo-600 dark:bg-indigo-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">5</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Formação e Certificados</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-4 text-gray-700 dark:text-slate-300 text-sm">
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-indigo-200 dark:border-indigo-800">
                <p className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">Cursos técnicos:</p>
                <ul className="space-y-1">
                  <li>• Técnico de Enfermagem</li>
                  <li>• Cuidador de Idosos certificado</li>
                  <li>• Auxiliar de Enfermagem</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-indigo-200 dark:border-indigo-800">
                <p className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">Certificados:</p>
                <ul className="space-y-1">
                  <li>• Primeiros socorros, RCP</li>
                  <li>• Cuidados com demência</li>
                  <li>• Manejo de sondas</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-indigo-200 dark:border-indigo-800">
                <p className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">Escolaridade:</p>
                <ul className="space-y-1">
                  <li>• Fundamental, médio, superior</li>
                  <li>• Estudando atualmente</li>
                  <li>• Consegue conciliar trabalho</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Categoria 6 */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-2xl p-8 border-2 border-teal-200 dark:border-teal-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-teal-600 dark:bg-teal-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">6</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Histórico Profissional</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-4 text-gray-700 dark:text-slate-300 text-sm">
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-teal-200 dark:border-teal-800">
                <p className="font-semibold text-teal-900 dark:text-teal-300 mb-2">Trabalhos anteriores:</p>
                <ul className="space-y-1">
                  <li>• Empresas, hospitais ou casas</li>
                  <li>• Tempo em cada lugar</li>
                  <li>• Tipos de casos cuidados</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-teal-200 dark:border-teal-800">
                <p className="font-semibold text-teal-900 dark:text-teal-300 mb-2">Referências:</p>
                <ul className="space-y-1">
                  <li>• Contatos para verificar</li>
                  <li>• Ex-empregadores</li>
                  <li>• Famílias de pacientes</li>
                </ul>
              </div>
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-teal-200 dark:border-teal-800">
                <p className="font-semibold text-teal-900 dark:text-teal-300 mb-2">Motivos de saída:</p>
                <ul className="space-y-1">
                  <li>• Por que saiu</li>
                  <li>• Demitido ou pediu demissão</li>
                  <li>• Alerta: muitas trocas rápidas</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Categoria 7 */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8 border-2 border-red-200 dark:border-red-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-600 dark:bg-red-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">7</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Sinais de Alerta (Red Flags)</h3>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-red-200 dark:border-red-800">
              <p className="text-sm text-red-900 dark:text-red-300 font-semibold mb-3">A IA identifica automaticamente pontos de atenção:</p>
              <ul className="grid md:grid-cols-2 gap-2 text-gray-700 dark:text-slate-300 text-sm">
                <li>• Conflitos frequentes com ex-empregadores</li>
                <li>• Dificuldade de receber ordens</li>
                <li>• Limitações físicas graves</li>
                <li>• Comunicação difícil</li>
                <li>• Expectativas salariais muito acima</li>
                <li>• Nunca cuidou de ninguém</li>
                <li>• Não sabe procedimentos básicos</li>
                <li>• Alergias graves</li>
              </ul>
            </div>
          </div>

          {/* Categoria 8 */}
          <div className="bg-gradient-to-br from-green-50 to-lime-50 dark:from-green-900/20 dark:to-lime-900/20 rounded-2xl p-8 border-2 border-green-300 dark:border-green-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-600 dark:bg-green-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">8</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Destaques Positivos (Green Flags)</h3>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-green-300 dark:border-green-800">
              <p className="text-sm text-green-900 dark:text-green-300 font-semibold mb-3">A IA identifica pontos muito positivos:</p>
              <ul className="space-y-2 text-gray-700 dark:text-slate-300 text-sm">
                <li>• Histórias reais e emocionantes sobre o trabalho</li>
                <li>• Exemplo: <i>"Cuidei dela por 3 anos até o final. A família me considera parte da família até hoje."</i></li>
                <li>• Fala dos pacientes com carinho genuíno</li>
                <li>• Entende que comportamentos difíceis são sintomas da doença</li>
                <li>• Cursos e certificações recentes</li>
                <li>• Contatos de ex-empregadores dispostos a recomendar</li>
                <li>• Histórico longo com as mesmas famílias (estabilidade)</li>
              </ul>
            </div>
          </div>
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
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-green-600 dark:text-green-400" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Consentimento Explícito</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-400">
                Candidato autoriza claramente a gravação antes da entrevista. Pode recusar sem prejuízo.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Armazenamento Seguro</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-400">
                Gravações em servidor criptografado. Acesso restrito apenas à equipe autorizada.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Retenção Limitada</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-400">
                Gravações mantidas por 30 dias após contratação/rejeição. Depois são apagadas automaticamente.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Direito de Exclusão</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-400">
                Candidato pode solicitar exclusão da gravação a qualquer momento. Atendido em até 48h.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Integração com Recrutamento */}
      <Section
        title="Integração com Recrutamento Automatizado"
        subtitle="FLUXO INTEGRADO"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">
              Sistema se integra automaticamente ao fluxo de recrutamento
            </h3>

            <div className="space-y-6">
              {/* Quando convocado */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
                <p className="font-semibold text-blue-900 dark:text-blue-300 mb-3">Quando o candidato é convocado para entrevista remota:</p>
                <p className="text-gray-700 dark:text-slate-300 mb-3">O bot envia o pedido de autorização junto com o link do Google Meet:</p>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-blue-300 dark:border-blue-700">
                  <p className="text-gray-800 dark:text-slate-200 italic text-sm">
                    "Oi Maria! Segue o link da sua entrevista: [link]<br/><br/>
                    Para registrarmos suas informações corretamente, vamos gravar a conversa. Tudo bem? Responde SIM ou NÃO."
                  </p>
                </div>
              </div>

              {/* Se autoriza */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-2">Se o candidato autoriza:</p>
                <p className="text-gray-700 dark:text-slate-300 text-sm">
                  O link do Google Meet já vem configurado para gravar automaticamente.
                  O sistema atualiza o status do candidato indicando que autorizou a gravação.
                </p>
              </div>

              {/* Assim que termina */}
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 border border-purple-200 dark:border-purple-800">
                <p className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Assim que a entrevista termina:</p>
                <p className="text-gray-700 dark:text-slate-300 text-sm">
                  A gravação é processada automaticamente. O sistema gera a transcrição completa
                  e a IA analisa para extrair todas as informações relevantes.
                </p>
              </div>

              {/* Em 15-30 min */}
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6 border border-orange-200 dark:border-orange-800">
                <p className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Em 15 a 30 minutos:</p>
                <p className="text-gray-700 dark:text-slate-300 text-sm">
                  Os dados são salvos no perfil do candidato. A equipe recebe notificação:
                  "Resumo da entrevista de Maria está pronto!" com link direto para visualizar.
                </p>
              </div>

              {/* Na hora do matching */}
              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-6 border border-indigo-200 dark:border-indigo-800">
                <p className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">Na hora do matching:</p>
                <p className="text-gray-700 dark:text-slate-300 text-sm">
                  Os dados da entrevista são usados para encontrar o caso ideal para aquele candidato.
                  Se o sistema identifica que a candidata tem experiência com Alzheimer,
                  ela é priorizada para casos com demência.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Quando Não Usar */}
      <Section
        title="Quando Não Usar"
        subtitle="3 CENÁRIOS"
        background="white"
      >
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border-2 border-red-200 dark:border-red-800">
            <h3 className="text-xl font-bold text-red-900 dark:text-red-300 mb-3">Candidato não autoriza</h3>
            <p className="text-gray-700 dark:text-slate-300 text-sm">
              A entrevista acontece normalmente. O entrevistador anota manualmente como sempre foi feito.
              Não há prejuízo para o candidato.
            </p>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 border-2 border-yellow-200 dark:border-yellow-800">
            <h3 className="text-xl font-bold text-yellow-900 dark:text-yellow-300 mb-3">Entrevista expressa</h3>
            <p className="text-gray-700 dark:text-slate-300 text-sm">
              Se for caso urgente e precisar contratar no mesmo dia, o foco é agilidade.
              A documentação detalhada não é prioridade nesse momento.
            </p>
          </div>

          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-6 border-2 border-orange-200 dark:border-orange-800">
            <h3 className="text-xl font-bold text-orange-900 dark:text-orange-300 mb-3">Conexão instável</h3>
            <p className="text-gray-700 dark:text-slate-300 text-sm">
              Se a internet está com problemas, é melhor não forçar a gravação.
              Gravação com áudio picado não serve para transcrição.
            </p>
          </div>
        </div>
      </Section>

      {/* Resumo do Fluxo */}
      <Section
        title="Resumo do Fluxo"
        subtitle="10 PASSOS"
        background="gradient"
      >
        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl border-2 border-primary/30 dark:border-primary-light/30">
            <ol className="space-y-3 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">1</span>
                <p className="pt-1">Bot solicita autorização para gravar via WhatsApp</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">2</span>
                <p className="pt-1">Candidato responde SIM ou NÃO</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">3</span>
                <p className="pt-1">Se SIM: sistema ativa gravação automaticamente</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">4</span>
                <p className="pt-1">Entrevista acontece normalmente</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">5</span>
                <p className="pt-1">Entrevistador foca na conversa sem anotar</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">6</span>
                <p className="pt-1">Gravação é convertida em texto automaticamente</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">7</span>
                <p className="pt-1">IA analisa a transcrição e extrai dados estruturados</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">8</span>
                <p className="pt-1">Sistema salva 8 categorias de informações no perfil</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">9</span>
                <p className="pt-1">Equipe recebe notificação em 15-30 minutos</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">10</span>
                <p className="pt-1">Dados são usados para matching candidato-assistido</p>
              </li>
            </ol>
          </div>
        </div>
      </Section>
    </div>
  )
}
