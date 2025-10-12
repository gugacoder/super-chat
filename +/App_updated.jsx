import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { 
  Building2, 
  Users, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Target, 
  CheckCircle, 
  AlertCircle,
  BarChart3,
  Zap,
  Shield,
  Smartphone,
  TrendingDown
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('overview')

  const painPoints = [
    {
      category: "Recrutamento e Seleção",
      severity: "Crítico",
      impact: "Alto",
      description: "Processo 100% manual com 35 candidatos/dia",
      solution: "Automação WhatsApp + IA"
    },
    {
      category: "Relatórios Diários",
      severity: "Alto",
      impact: "Alto", 
      description: "Relatórios repetitivos com erros de português",
      solution: "Humanização via IA"
    },
    {
      category: "Gestão de Dados",
      severity: "Médio",
      impact: "Alto",
      description: "Subutilização da base PrimeCare",
      solution: "Dashboard Analytics"
    }
  ]

  const solutions = [
    {
      phase: "Fase 1",
      title: "Quick Wins",
      duration: "2-6 semanas",
      investment: "R$ 1.800 - R$ 2.400",
      monthly: "R$ 350 - R$ 450",
      roi: "6-8 meses",
      confidence: "Alta",
      items: ["Automação WhatsApp", "Humanização Relatórios", "Lembretes Inteligentes"]
    },
    {
      phase: "Fase 2", 
      title: "Otimização",
      duration: "6-12 semanas",
      investment: "R$ 3.500 - R$ 5.000",
      monthly: "R$ 400 - R$ 550",
      roi: "8-12 meses",
      confidence: "Média-Alta",
      items: ["Dashboard Analítico", "Matching Inteligente", "Follow-up Comercial"]
    },
    {
      phase: "Fase 3",
      title: "Expansão", 
      duration: "12+ semanas",
      investment: "R$ 6.000 - R$ 10.000",
      monthly: "R$ 600 - R$ 800",
      roi: "12+ meses",
      confidence: "Média",
      items: ["Plataforma Integrada", "Automação Redes Sociais", "Treinamento IA"]
    }
  ]

  const companyData = {
    name: "Cia Cuidadores Ltda",
    cnpj: "14.983.244/0001-46",
    founded: "2012",
    employees: "150",
    clients: "1.000+",
    revenue: "R$ 100.000 (capital social)"
  }

  const financialAnalysis = {
    estimatedRevenue: "R$ 400k - 500k/mês",
    confidence: "75%",
    paymentModel: "Parcelado em 3x",
    riskLevel: "Baixo-Médio"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Relatório de Inteligência Estratégica
              </h1>
              <p className="text-lg text-gray-600 mt-2">
                Análise de Oportunidades de IA para Cia Cuidadores
              </p>
              <div className="flex items-center gap-4 mt-3">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Confiança: {financialAnalysis.confidence}
                </Badge>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Valores Ajustados
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Preparado por</div>
              <div className="text-lg font-semibold text-indigo-600">CODR Studio</div>
              <div className="text-sm text-gray-500">Guga Coder</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="financial">Análise Financeira</TabsTrigger>
            <TabsTrigger value="company">Empresa</TabsTrigger>
            <TabsTrigger value="analysis">Análise</TabsTrigger>
            <TabsTrigger value="solutions">Soluções</TabsTrigger>
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Funcionários</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">150</div>
                  <p className="text-xs text-muted-foreground">Regime CLT</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Famílias Atendidas</CardTitle>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1.000+</div>
                  <p className="text-xs text-muted-foreground">13 anos de operação</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Candidatos/Dia</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">35</div>
                  <p className="text-xs text-muted-foreground">Processo manual</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Prazo Crítico</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">48h</div>
                  <p className="text-xs text-muted-foreground">Para acionamento</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Resumo Executivo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  A <strong>Cia Cuidadores</strong> apresenta uma oportunidade estratégica com <strong>75% de confiança</strong> 
                  para implementação de soluções de IA. Com 150 funcionários e mais de 1.000 famílias atendidas, a empresa possui 
                  dores operacionais bem definidas e capacidade financeira adequada para investimento gradual.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-semibold text-green-800">Viabilidade</span>
                    </div>
                    <p className="text-sm text-green-700">
                      Empresa consolidada com 13 anos e base sólida de clientes
                    </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="h-4 w-4 text-blue-600" />
                      <span className="font-semibold text-blue-800">Investimento</span>
                    </div>
                    <p className="text-sm text-blue-700">
                      Valores ajustados para realidade financeira da empresa
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-purple-600" />
                      <span className="font-semibold text-purple-800">ROI</span>
                    </div>
                    <p className="text-sm text-purple-700">
                      Retorno esperado em 6-8 meses com implementação por fases
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Financial Analysis Tab */}
          <TabsContent value="financial" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Capacidade Financeira
                  </CardTitle>
                  <CardDescription>Análise baseada em dados corporativos verificados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Faturamento Estimado</span>
                      <span className="font-semibold">{financialAnalysis.estimatedRevenue}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Nível de Confiança</span>
                      <Badge className="bg-green-100 text-green-800">{financialAnalysis.confidence}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Modelo de Pagamento</span>
                      <span className="font-semibold">{financialAnalysis.paymentModel}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Nível de Risco</span>
                      <Badge variant="outline" className="text-yellow-700 border-yellow-300">
                        {financialAnalysis.riskLevel}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-green-600" />
                    Ajustes de Preço
                  </CardTitle>
                  <CardDescription>Valores otimizados para aprovação</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="bg-green-50 p-3 rounded border border-green-200">
                      <div className="text-sm font-medium text-green-800 mb-1">Fase 1 - Redução de 30%</div>
                      <div className="text-xs text-green-600">
                        De R$ 2.600-3.900 para R$ 1.800-2.400
                      </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded border border-blue-200">
                      <div className="text-sm font-medium text-blue-800 mb-1">Mensalidade - Redução de 25%</div>
                      <div className="text-xs text-blue-600">
                        De R$ 480-770 para R$ 350-450
                      </div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded border border-purple-200">
                      <div className="text-sm font-medium text-purple-800 mb-1">ROI Melhorado</div>
                      <div className="text-xs text-purple-600">
                        De 3-6 meses para 6-8 meses (mais conservador)
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Indicadores de Viabilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-green-700">Fatores Positivos</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        13 anos de operação (estabilidade)
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        1.000+ famílias (base sólida)
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        150 funcionários (escala)
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Sem reclamações (reputação)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-orange-700">Limitadores</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                        Capital social baixo (R$ 100k)
                      </li>
                      <li className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                        Setor de margens apertadas
                      </li>
                      <li className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                        Mercado regional
                      </li>
                      <li className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                        Fluxo de caixa dependente
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Economia Esperada (Conservadora)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-green-600">10h/sem</div>
                      <div className="text-sm text-gray-600">Tempo liberado da Raquel</div>
                      <div className="text-xs text-gray-500">R$ 2.000-3.200/mês</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">R$ 1.300</div>
                      <div className="text-sm text-gray-600">Redução custos operacionais</div>
                      <div className="text-xs text-gray-500">Menos reentrevistas + retenção</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">6-8 meses</div>
                      <div className="text-sm text-gray-600">ROI esperado</div>
                      <div className="text-xs text-gray-500">Payback conservador</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Company Tab */}
          <TabsContent value="company" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Dados Corporativos</CardTitle>
                  <CardDescription>Informações legais e estruturais verificadas</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-gray-500">Razão Social</span>
                      <p className="font-semibold">{companyData.name}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">CNPJ</span>
                      <p className="font-mono">{companyData.cnpj}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Fundação</span>
                      <p className="font-semibold">{companyData.founded}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Funcionários</span>
                      <p className="font-semibold">{companyData.employees}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Estrutura Operacional</CardTitle>
                  <CardDescription>Organização e processos atuais</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Gestão de RH</span>
                      <Badge variant="outline">Manual</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Sistema Principal</span>
                      <Badge variant="secondary">PrimeCare</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Comunicação</span>
                      <Badge variant="outline">WhatsApp Manual</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Relatórios</span>
                      <Badge variant="destructive">Repetitivos</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Posicionamento e Diferenciais</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Serviços Oferecidos</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Cuidados domiciliares especializados
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Atendimento pós-cirúrgico
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Serviços de "guardião do lar"
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Prontuário digital 24/7
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Diferencial Competitivo</h4>
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <p className="text-sm text-blue-800 font-medium mb-2">
                        Única empresa local que contrata cuidadores como funcionários CLT
                      </p>
                      <p className="text-xs text-blue-600">
                        Oferece segurança jurídica completa para famílias clientes
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  Mapeamento de Dores Críticas
                </CardTitle>
                <CardDescription>
                  Análise detalhada dos pontos de dor identificados na operação
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {painPoints.map((pain, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">{pain.category}</h4>
                        <div className="flex gap-2">
                          <Badge variant={pain.severity === 'Crítico' ? 'destructive' : 'secondary'}>
                            {pain.severity}
                          </Badge>
                          <Badge variant="outline">Impacto {pain.impact}</Badge>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{pain.description}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <Zap className="h-4 w-4 text-blue-500" />
                        <span className="font-medium text-blue-700">Solução: {pain.solution}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Matriz Impacto vs Esforço</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-green-50 p-3 rounded border border-green-200">
                        <div className="font-semibold text-green-800 mb-1">Alto Impacto / Baixo Esforço</div>
                        <div className="text-green-600 text-xs">Quick Wins - Prioridade 1</div>
                      </div>
                      <div className="bg-blue-50 p-3 rounded border border-blue-200">
                        <div className="font-semibold text-blue-800 mb-1">Alto Impacto / Médio Esforço</div>
                        <div className="text-blue-600 text-xs">Estratégico - Prioridade 2</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Automação WhatsApp</span>
                        <Badge className="bg-green-100 text-green-800">Quick Win</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Humanização Relatórios</span>
                        <Badge className="bg-green-100 text-green-800">Quick Win</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Dashboard Analytics</span>
                        <Badge className="bg-blue-100 text-blue-800">Estratégico</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Benchmarks de Mercado</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm">
                      <div className="font-semibold mb-2">Concorrentes Internacionais</div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>HelloHire (Starter)</span>
                          <span className="font-mono">$299/mês</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Alita Health AI</span>
                          <span className="font-mono">$400-800/mês</span>
                        </div>
                      </div>
                    </div>
                    <div className="border-t pt-4">
                      <div className="font-semibold mb-2 text-sm">Proposta CODR Studio (Ajustada)</div>
                      <div className="bg-green-50 p-3 rounded border border-green-200">
                        <div className="text-green-800 font-semibold">R$ 350-450/mês</div>
                        <div className="text-green-600 text-xs">70-80% menor que concorrentes</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Solutions Tab */}
          <TabsContent value="solutions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {solutions.map((solution, index) => (
                <Card key={index} className="relative">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{solution.title}</CardTitle>
                      <Badge variant="outline">{solution.phase}</Badge>
                    </div>
                    <CardDescription>{solution.duration}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Investimento inicial</span>
                        <span className="font-semibold">{solution.investment}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Mensalidade</span>
                        <span className="font-semibold">{solution.monthly}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">ROI esperado</span>
                        <span className="font-semibold text-green-600">{solution.roi}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Confiança</span>
                        <Badge variant={solution.confidence === 'Alta' ? 'default' : 'secondary'}>
                          {solution.confidence}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Funcionalidades:</div>
                      <ul className="space-y-1">
                        {solution.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  Tecnologias e Integrações
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="font-semibold mb-2">n8n</div>
                    <div className="text-sm text-gray-600">Orquestração de workflows</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="font-semibold mb-2">WhatsApp API</div>
                    <div className="text-sm text-gray-600">Comunicação automatizada</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="font-semibold mb-2">OpenAI GPT-4</div>
                    <div className="text-sm text-gray-600">Processamento de linguagem</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="font-semibold mb-2">PrimeCare</div>
                    <div className="text-sm text-gray-600">Integração de dados</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roadmap Tab */}
          <TabsContent value="roadmap" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Cronograma de Implementação
                </CardTitle>
                <CardDescription>
                  Roadmap sequencial otimizado para capacidade financeira
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {solutions.map((phase, index) => (
                    <div key={index} className="relative">
                      {index < solutions.length - 1 && (
                        <div className="absolute left-4 top-12 w-0.5 h-16 bg-gray-200"></div>
                      )}
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-blue-600">{index + 1}</span>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{phase.phase}: {phase.title}</h4>
                            <Badge variant="outline">{phase.duration}</Badge>
                            <Badge variant={phase.confidence === 'Alta' ? 'default' : 'secondary'}>
                              {phase.confidence}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Investimento: </span>
                              <span className="font-semibold">{phase.investment}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Mensalidade: </span>
                              <span className="font-semibold">{phase.monthly}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">ROI: </span>
                              <span className="font-semibold text-green-600">{phase.roi}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Confiança: </span>
                              <span className="font-semibold">{phase.confidence}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {phase.items.map((item, itemIndex) => (
                              <Badge key={itemIndex} variant="secondary" className="text-xs">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Métricas de Sucesso</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Taxa de Conversão Candidatos</span>
                        <span>60% → 85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Tempo de Triagem</span>
                        <span>20min → 8min</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Tempo de Acionamento</span>
                        <span>48h → 24h</span>
                      </div>
                      <Progress value={50} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Estratégia de Aprovação
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="font-semibold mb-1">Foco na Fase 1</div>
                    <div className="text-gray-600">Investimento inicial baixo (R$ 1.800)</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold mb-1">Pagamento Flexível</div>
                    <div className="text-gray-600">Parcelamento em 3x sem juros</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold mb-1">Garantia de Resultados</div>
                    <div className="text-gray-600">30 dias para demonstrar valor</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold mb-1">ROI Conservador</div>
                    <div className="text-gray-600">6-8 meses com métricas claras</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Próximos Passos Recomendados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {[
                    "Apresentação focada na Fase 1",
                    "Demonstração prática das automações", 
                    "Proposta com pagamento parcelado",
                    "Piloto de 3 meses com desconto",
                    "Contrato com garantia de ROI"
                  ].map((step, index) => (
                    <div key={index} className="text-center p-4 border rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-sm font-semibold text-blue-600">{index + 1}</span>
                      </div>
                      <div className="text-sm font-medium">{step}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              © 2025 CODR Studio - Relatório de Inteligência Estratégica (Valores Ajustados)
            </div>
            <div className="text-sm text-gray-500">
              Preparado em 09 de outubro de 2025 | Confiança: 75%
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
