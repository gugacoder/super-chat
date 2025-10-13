import React, { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import primecareApi from '../services/primecareApi'

const conversionData = [
  { mes: 'Abr', taxa: 28 },
  { mes: 'Mai', taxa: 26 },
  { mes: 'Jun', taxa: 25 },
  { mes: 'Jul', taxa: 23 },
  { mes: 'Ago', taxa: 21 },
  { mes: 'Set', taxa: 23 }
]

const revenueData = [
  { mes: 'Out', receita: 620, custo: 480 },
  { mes: 'Nov', receita: 650, custo: 495 },
  { mes: 'Dez', receita: 680, custo: 505 },
  { mes: 'Jan', receita: 710, custo: 515 },
  { mes: 'Fev', receita: 740, custo: 525 },
  { mes: 'Mar', receita: 770, custo: 535 },
  { mes: 'Abr', receita: 790, custo: 540 },
  { mes: 'Mai', receita: 810, custo: 545 },
  { mes: 'Jun', receita: 825, custo: 550 },
  { mes: 'Jul', receita: 835, custo: 550 },
  { mes: 'Ago', receita: 842, custo: 555 },
  { mes: 'Set', receita: 850, custo: 520 }
]

const funnelData = [
  { name: 'Cadastrados', value: 4487, color: '#7566a0' },
  { name: 'Entrevistas', value: 1047, color: '#ffde01' },
  { name: 'Admitidos', value: 74, color: '#006400' }
]

const npsData = [
  { name: 'Promotores', value: 140, color: '#006400' },
  { name: 'Neutros', value: 35, color: '#ffde01' },
  { name: 'Detratores', value: 11, color: '#f44336' }
]

function DashboardPage() {
  const [activeTab, setActiveTab] = useState('geral')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        setError(null)
        const realData = await primecareApi.getDashboardData()
        setData(realData)
      } catch (err) {
        console.error('Failed to load data from PrimeCare API:', err)
        setError(`Erro ao conectar com a API PrimeCare: ${err.message}`)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const tabs = [
    { id: 'geral', label: 'Visão Geral', icon: 'dashboard' },
    { id: 'recruitment', label: 'Recrutamento', icon: 'person_search' },
    { id: 'operations', label: 'Operações', icon: 'schedule' },
    { id: 'financial', label: 'Financeiro', icon: 'attach_money' },
    { id: 'quality', label: 'Qualidade', icon: 'star' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-medium text-primary">Dashboard Analítico PrimeCare</h1>
              <p className="text-sm text-gray-600 mt-1">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin material-icons text-sm">refresh</span>
                    Carregando dados da API...
                  </span>
                ) : error ? (
                  <span className="text-red-600">❌ {error}</span>
                ) : (
                  <span className="text-green-600">✅ Dados em tempo real da API PrimeCare</span>
                )}
              </p>
            </div>
            <img
              src="https://ciacuidadores.com.br/wp-content/themes/naitech_ciacuidadores/img/logo.svg"
              alt="Cia Cuidadores"
              className="h-12"
            />
          </div>
        </div>
      </header>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex gap-2 -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
                }`}
              >
                <span className="material-icons text-sm">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState error={error} onRetry={() => window.location.reload()} />
        ) : data ? (
          <>
            {activeTab === 'geral' && <GeneralView data={data} />}
            {activeTab === 'recruitment' && <RecruitmentView data={data.recruitment} />}
            {activeTab === 'operations' && <OperationsView data={data.operations} />}
            {activeTab === 'financial' && <FinancialView data={data.financial} />}
            {activeTab === 'quality' && <QualityView data={data.quality} />}
          </>
        ) : null}
      </div>

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-primary hover:text-purple-800 font-medium transition-colors"
        >
          <span className="material-icons">arrow_back</span>
          Voltar para Home
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">
            © 2025 Cia Cuidadores | Desenvolvido por <span className="text-accent font-medium">CODR Studio</span>
          </p>
        </div>
      </footer>
    </div>
  )
}

function GeneralView({ data }) {
  return (
    <div className="space-y-8">
      {/* Hero KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          icon="person_add"
          label="Candidatos Este Mês"
          value={data.recruitment.candidatos_mes}
          change={data.recruitment.variacao_mes}
          color="primary"
        />
        <KPICard
          icon="groups"
          label="Guardiões Ativos"
          value={data.operations.guardioes_ativos}
          subtitle={`de ${data.operations.guardioes_total} totais`}
          color="success"
        />
        <KPICard
          icon="attach_money"
          label="Receita Mensal"
          value={`R$ ${(data.financial.receita_bruta / 1000).toFixed(0)}k`}
          subtitle={`Margem ${data.financial.margem}%`}
          color="accent"
        />
        <KPICard
          icon="star"
          label="NPS"
          value={data.quality.nps}
          subtitle="Zona de Excelência"
          color="info"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funil de Recrutamento */}
        <div className="card">
          <h3 className="text-xl font-medium text-gray-800 mb-6 flex items-center gap-2">
            <span className="material-icons text-primary">filter_alt</span>
            Funil de Recrutamento
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={funnelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-orange-50 rounded-lg">
            <p className="text-sm text-orange-800">
              ⚠️ <strong>Gargalo identificado:</strong> 76,7% dos candidatos não chegam na entrevista
            </p>
          </div>
        </div>

        {/* Evolução Financeira */}
        <div className="card">
          <h3 className="text-xl font-medium text-gray-800 mb-6 flex items-center gap-2">
            <span className="material-icons text-success">trending_up</span>
            Evolução Financeira (12 meses)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="receita" stackId="1" stroke="#7566a0" fill="#7566a0" name="Receita" />
              <Area type="monotone" dataKey="custo" stackId="2" stroke="#f44336" fill="#f44336" name="Custo" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              ✅ <strong>Crescimento:</strong> +28% em receita nos últimos 12 meses
            </p>
          </div>
        </div>
      </div>

      {/* Alertas */}
      <div className="card border-l-4 border-l-warning">
        <h3 className="text-xl font-medium text-gray-800 mb-4 flex items-center gap-2">
          <span className="material-icons text-warning">notification_important</span>
          Alertas e Recomendações
        </h3>
        <div className="space-y-3">
          <Alert type="critical" message="87 candidatos aguardando contato há mais de 7 dias" action="Ativar automação WhatsApp" />
          <Alert type="warning" message="Inadimplência: 21% (acima da meta de 10%)" action="Implementar cobrança automática" />
          <Alert type="info" message="Adesão ao ponto: 70% (meta: 95%)" action="Ativar assistente de ponto inteligente" />
        </div>
      </div>
    </div>
  )
}

function RecruitmentView({ data }) {
  return (
    <div className="space-y-8">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KPICard icon="assignment" label="Currículos Total" value={data.total_curriculos} color="primary" />
        <KPICard icon="event" label="Entrevistas Agendadas" value={data.entrevistas_agendadas} color="accent" />
        <KPICard icon="check_circle" label="Admitidos" value={data.admitidos} color="success" />
        <KPICard icon="percent" label="Taxa de Conversão" value={`${data.taxa_conversao}%`} change={-8} color="info" />
      </div>

      {/* Conversão ao longo do tempo */}
      <div className="card">
        <h3 className="text-xl font-medium text-gray-800 mb-6">Taxa de Conversão Mensal</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={conversionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="taxa" stroke="#7566a0" strokeWidth={3} name="Taxa (%)" />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-orange-50 rounded-lg">
          <p className="text-sm text-orange-800">
            ⚠️ <strong>Tendência de queda:</strong> Taxa caiu 18% desde abril. Automação WhatsApp pode recuperar 15 pontos percentuais.
          </p>
        </div>
      </div>

      {/* Tempo médio por etapa */}
      <div className="card">
        <h3 className="text-xl font-medium text-gray-800 mb-6">Tempo Médio por Etapa</h3>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 text-gray-600">Etapa</th>
              <th className="text-right py-3 text-gray-600">Atual</th>
              <th className="text-right py-3 text-gray-600">Meta</th>
              <th className="text-right py-3 text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            <TimelineRow label="Cadastro → 1º Contato" current="3 dias" target="24 horas" status="critical" />
            <TimelineRow label="Contato → Entrevista" current="5 dias" target="48 horas" status="critical" />
            <TimelineRow label="Entrevista → Admissão" current="2 dias" target="24 horas" status="warning" />
            <TimelineRow label="TOTAL" current="18 dias" target="5 dias" status="critical" bold />
          </tbody>
        </table>
      </div>
    </div>
  )
}

function OperationsView({ data }) {
  const adesaoData = [
    { categoria: 'Excelente (95-100%)', valor: 45, cor: '#006400' },
    { categoria: 'Bom (80-94%)', valor: 72, cor: '#7566a0' },
    { categoria: 'Regular (60-79%)', valor: 30, cor: '#ffde01' },
    { categoria: 'Crítico (<60%)', valor: 20, cor: '#f44336' }
  ]

  return (
    <div className="space-y-8">
      {/* Status em Tempo Real */}
      <div className="card border-l-4 border-l-success">
        <div className="flex items-center gap-4 mb-6">
          <span className="material-icons text-5xl text-success">schedule</span>
          <div>
            <h2 className="text-2xl font-medium text-gray-800">Operação em Tempo Real</h2>
            <p className="text-gray-600">Atualizado há 5 minutos</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-success mb-1">{data.guardioes_ativos}</div>
            <div className="text-sm text-gray-600">Guardiões Ativos</div>
            <div className="text-xs text-gray-500 mt-1">{Math.round((data.guardioes_ativos / data.guardioes_total) * 100)}% do total</div>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-info mb-1">{data.plantoes_iniciados}/{data.plantoes_hoje}</div>
            <div className="text-sm text-gray-600">Plantões Iniciados Hoje</div>
            <div className="text-xs text-gray-500 mt-1">{Math.round((data.plantoes_iniciados / data.plantoes_hoje) * 100)}% no horário</div>
          </div>

          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="text-3xl font-bold text-primary mb-1">{data.assistidos_ativos}</div>
            <div className="text-sm text-gray-600">Assistidos Ativos</div>
            <div className="text-xs text-gray-500 mt-1">{Math.round((data.plantoes_iniciados / data.assistidos_ativos) * 100 * 0.97)}% com cobertura</div>
          </div>
        </div>
      </div>

      {/* Adesão ao Ponto */}
      <div className="card">
        <h3 className="text-xl font-medium text-gray-800 mb-6">Adesão ao Ponto - Setembro 2025</h3>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-medium">Adesão Geral: {data.adesao_ponto}%</span>
            <span className="text-sm text-orange-600">⚠️ 25 pontos abaixo da meta (95%)</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div className="bg-primary h-4 rounded-full" style={{ width: `${data.adesao_ponto}%` }}></div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={adesaoData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="categoria" type="category" width={150} />
            <Tooltip />
            <Bar dataKey="valor" radius={[0, 8, 8, 0]}>
              {adesaoData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.cor} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Alertas Operacionais */}
      <div className="card">
        <h3 className="text-xl font-medium text-gray-800 mb-4">Alertas Operacionais</h3>
        <div className="space-y-3">
          <Alert type="critical" message="João Silva - Não registrou entrada no plantão das 7h" />
          <Alert type="critical" message="Sr. José (Centro) - Sem guardião escalado para amanhã" />
          <Alert type="warning" message="Maria Santos - Plantão estendido há 2h (hora extra)" />
          <Alert type="warning" message="Pedro Costa - 3 atrasos consecutivos esta semana" />
          <Alert type="info" message="5 assistidos completam 6 meses de contrato esta semana" />
        </div>
      </div>
    </div>
  )
}

function FinancialView({ data }) {
  return (
    <div className="space-y-8">
      {/* Resumo Financeiro */}
      <div className="card border-l-4 border-l-success">
        <h2 className="text-2xl font-medium text-gray-800 mb-6">Resumo Financeiro - Setembro 2025</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="mb-4">
              <div className="text-sm text-gray-600 mb-1">Receita Bruta</div>
              <div className="text-3xl font-bold text-success">R$ {(data.receita_bruta / 1000).toFixed(0)}k</div>
              <div className="text-xs text-green-600">+8% vs mês anterior</div>
            </div>
            <div className="mb-4">
              <div className="text-sm text-gray-600 mb-1">Custos Pessoal</div>
              <div className="text-2xl font-bold text-gray-700">R$ {(data.custo_pessoal / 1000).toFixed(0)}k</div>
              <div className="text-xs text-gray-500">61,2% da receita</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Outras Despesas</div>
              <div className="text-2xl font-bold text-gray-700">R$ {(data.outras_despesas / 1000).toFixed(0)}k</div>
              <div className="text-xs text-gray-500">21,2% da receita</div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center p-8 bg-gradient-to-br from-success to-green-700 rounded-lg text-white">
            <div className="text-sm mb-2">Lucro Líquido</div>
            <div className="text-5xl font-bold mb-2">R$ {(data.lucro_liquido / 1000).toFixed(0)}k</div>
            <div className="text-xl">Margem: {data.margem}%</div>
            <div className="text-sm mt-2 opacity-90">+22% vs mês anterior 🎉</div>
          </div>
        </div>
      </div>

      {/* Contas a Receber e Pagar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-medium text-gray-800 mb-4">Contas a Receber</h3>
          <div className="mb-4">
            <div className="text-3xl font-bold text-gray-800">R$ {(data.contas_receber / 1000).toFixed(0)}k</div>
            <div className="text-sm text-gray-600">Total a receber</div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm">Em dia (79%)</span>
              <span className="font-medium text-success">R$ {((data.contas_receber - data.contas_receber_vencidas) / 1000).toFixed(0)}k</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Vencidas (21%)</span>
              <span className="font-medium text-warning">R$ {(data.contas_receber_vencidas / 1000).toFixed(0)}k</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-orange-50 rounded-lg">
            <p className="text-xs text-orange-800">⚠️ Inadimplência: {data.inadimplencia}% (acima da meta de 10%)</p>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-medium text-gray-800 mb-4">Contas a Pagar</h3>
          <div className="mb-4">
            <div className="text-3xl font-bold text-gray-800">R$ {(data.contas_pagar / 1000).toFixed(0)}k</div>
            <div className="text-sm text-gray-600">Total a pagar</div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm">Em dia (92%)</span>
              <span className="font-medium text-success">R$ {((data.contas_pagar - data.contas_pagar_vencidas) / 1000).toFixed(0)}k</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Vencidas (8%)</span>
              <span className="font-medium text-warning">R$ {(data.contas_pagar_vencidas / 1000).toFixed(0)}k</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <p className="text-xs text-green-800">✅ Gestão de pagamentos saudável</p>
          </div>
        </div>
      </div>

      {/* Evolução Histórica */}
      <div className="card">
        <h3 className="text-xl font-medium text-gray-800 mb-6">Evolução Histórica (12 meses)</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7566a0" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#7566a0" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorCusto" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f44336" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#f44336" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="receita" stroke="#7566a0" fillOpacity={1} fill="url(#colorReceita)" name="Receita (R$ mil)" />
            <Area type="monotone" dataKey="custo" stroke="#f44336" fillOpacity={1} fill="url(#colorCusto)" name="Custo Total (R$ mil)" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Crescimento Anual</div>
            <div className="text-2xl font-bold text-primary">+28%</div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Lucro Médio Mensal</div>
            <div className="text-2xl font-bold text-success">R$ 135k</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function QualityView({ data }) {
  return (
    <div className="space-y-8">
      {/* NPS Card */}
      <div className="card border-l-4 border-l-success">
        <h2 className="text-2xl font-medium text-gray-800 mb-6">Net Promoter Score (NPS)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="text-center mb-6">
              <div className="text-6xl font-bold text-success mb-2">{data.nps}</div>
              <div className="text-lg text-gray-600">Zona de Excelência ✅</div>
              <div className="text-sm text-gray-500">Meta: 70 (+2 pontos acima)</div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Promotores (9-10)</span>
                <span className="font-medium text-success">{data.promotores} (75%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Neutros (7-8)</span>
                <span className="font-medium text-gray-600">{data.neutros} (19%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Detratores (0-6)</span>
                <span className="font-medium text-warning">{data.detratores} (6%)</span>
              </div>
            </div>
          </div>

          <div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={npsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({name, value}) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {npsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Reclamações */}
      <div className="card">
        <h3 className="text-xl font-medium text-gray-800 mb-4">Reclamações e Ocorrências</h3>
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg font-medium">{data.reclamacoes_mes} ocorrências este mês</span>
            <span className="text-sm text-success">-19% vs mês anterior ✅</span>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 text-gray-600">Tipo</th>
              <th className="text-right py-3 text-gray-600">Set/25</th>
              <th className="text-right py-3 text-gray-600">Ago/25</th>
              <th className="text-right py-3 text-gray-600">Variação</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-3">Atraso/Falta</td>
              <td className="text-right">18</td>
              <td className="text-right">22</td>
              <td className="text-right text-success">-18% ✅</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">Conflito familiar</td>
              <td className="text-right">8</td>
              <td className="text-right">12</td>
              <td className="text-right text-success">-33% ✅</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">Erro de medicação</td>
              <td className="text-right">2</td>
              <td className="text-right">1</td>
              <td className="text-right text-warning">+100% ⚠️</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">Outros</td>
              <td className="text-right">5</td>
              <td className="text-right">7</td>
              <td className="text-right text-success">-29% ✅</td>
            </tr>
            <tr className="font-bold">
              <td className="py-3">TOTAL</td>
              <td className="text-right">{data.reclamacoes_mes}</td>
              <td className="text-right">42</td>
              <td className="text-right text-success">{data.variacao_reclamacoes}% ✅</td>
            </tr>
          </tbody>
        </table>

        <div className="mt-4 p-4 bg-orange-50 rounded-lg">
          <p className="text-sm text-orange-800">
            🚨 <strong>ALERTA:</strong> Erro de medicação aumentou 100% (de 1 para 2). Ação: Revisar protocolo e treinar equipe.
          </p>
        </div>
      </div>

      {/* Motivos de Insatisfação */}
      <div className="card">
        <h3 className="text-xl font-medium text-gray-800 mb-4">Motivos de Insatisfação (Detratores)</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm">Troca frequente de guardião</span>
              <span className="text-sm font-medium">36% (4 casos)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-warning h-2 rounded-full" style={{ width: '36%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm">Atrasos e faltas</span>
              <span className="text-sm font-medium">27% (3 casos)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-warning h-2 rounded-full" style={{ width: '27%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm">Problemas de comunicação</span>
              <span className="text-sm font-medium">18% (2 casos)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-warning h-2 rounded-full" style={{ width: '18%' }}></div>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">💡 <strong>Quick win:</strong> Humanização de Relatórios pode eliminar 9% dos detratores</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">💡 <strong>Oportunidade:</strong> Sistema de Matching reduz trocas em 50%</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Componentes auxiliares
function KPICard({ icon, label, value, subtitle, change, color = 'primary' }) {
  const colorClasses = {
    primary: 'text-primary bg-purple-50',
    success: 'text-success bg-green-50',
    accent: 'text-gray-800 bg-yellow-50',
    info: 'text-info bg-blue-50'
  }

  return (
    <div className="card">
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <span className="material-icons text-3xl">{icon}</span>
        </div>
        <div className="flex-grow">
          <div className="text-sm text-gray-600 mb-1">{label}</div>
          <div className="text-3xl font-bold text-gray-800">{value}</div>
          {subtitle && <div className="text-xs text-gray-500 mt-1">{subtitle}</div>}
          {change !== undefined && (
            <div className={`text-sm mt-1 ${change >= 0 ? 'text-success' : 'text-warning'}`}>
              {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% vs mês anterior
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Alert({ type, message, action }) {
  const typeConfig = {
    critical: { icon: 'error', bgColor: 'bg-red-50', textColor: 'text-red-800', iconColor: 'text-red-600' },
    warning: { icon: 'warning', bgColor: 'bg-orange-50', textColor: 'text-orange-800', iconColor: 'text-orange-600' },
    info: { icon: 'info', bgColor: 'bg-blue-50', textColor: 'text-blue-800', iconColor: 'text-blue-600' }
  }

  const config = typeConfig[type]

  return (
    <div className={`flex items-start gap-3 p-4 rounded-lg ${config.bgColor}`}>
      <span className={`material-icons ${config.iconColor}`}>{config.icon}</span>
      <div className="flex-grow">
        <p className={`text-sm ${config.textColor}`}>{message}</p>
        {action && <p className={`text-xs ${config.textColor} mt-1 font-medium`}>→ Ação: {action}</p>}
      </div>
    </div>
  )
}

function TimelineRow({ label, current, target, status, bold }) {
  const statusConfig = {
    critical: 'text-red-600',
    warning: 'text-orange-600',
    success: 'text-green-600'
  }

  return (
    <tr className={`border-b ${bold ? 'font-bold' : ''}`}>
      <td className="py-3">{label}</td>
      <td className="text-right">{current}</td>
      <td className="text-right">{target}</td>
      <td className={`text-right ${statusConfig[status]}`}>
        {status === 'critical' ? '🔴' : status === 'warning' ? '🟡' : '🟢'}
      </td>
    </tr>
  )
}

// Loading State Component
function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <span className="material-icons text-6xl text-primary animate-spin mb-4">refresh</span>
      <h3 className="text-xl font-medium text-gray-800 mb-2">Carregando dados da API PrimeCare...</h3>
      <p className="text-gray-600">Buscando currículos, funcionários, assistidos e dados financeiros</p>
      <div className="mt-8 space-y-2 w-full max-w-md">
        <div className="h-2 bg-gray-200 rounded overflow-hidden">
          <div className="h-full bg-primary animate-pulse" style={{width: '40%'}}></div>
        </div>
        <div className="h-2 bg-gray-200 rounded overflow-hidden">
          <div className="h-full bg-primary animate-pulse" style={{width: '70%'}}></div>
        </div>
        <div className="h-2 bg-gray-200 rounded overflow-hidden">
          <div className="h-full bg-primary animate-pulse" style={{width: '55%'}}></div>
        </div>
      </div>
    </div>
  )
}

// Error State Component
function ErrorState({ error, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <span className="material-icons text-6xl text-red-600 mb-4">error_outline</span>
      <h3 className="text-xl font-medium text-gray-800 mb-2">Erro ao Carregar Dados</h3>
      <p className="text-gray-600 mb-6 text-center max-w-md">{error}</p>
      <div className="space-y-3">
        <button
          onClick={onRetry}
          className="btn-primary flex items-center gap-2"
        >
          <span className="material-icons">refresh</span>
          Tentar Novamente
        </button>
        <div className="text-sm text-gray-500 text-center">
          <p>Verifique:</p>
          <ul className="mt-2 space-y-1 text-left">
            <li>• Token JWT válido no arquivo .env</li>
            <li>• Conexão com a internet</li>
            <li>• API PrimeCare online</li>
            <li>• CORS configurado (usar proxy se necessário)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
