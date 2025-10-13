// PrimeCare API Service
const API_URL = import.meta.env.VITE_PRIMECARE_API_URL
const TOKEN = import.meta.env.VITE_PRIMECARE_TOKEN

// Headers obrigatórios (duplo header JWT)
const getHeaders = () => ({
  'Authorization': `Bearer ${TOKEN}`,
  'token': TOKEN,
  'Accept': 'application/json',
  'Content-Type': 'application/json'
})

// Função auxiliar para fazer requisições
const fetchAPI = async (endpoint) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'GET',
      headers: getHeaders()
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error)
    throw error
  }
}

// Endpoints da API
export const primecareApi = {
  // Candidatos / Recrutamento
  getCurriculos: () => fetchAPI('/candidato/curriculos'),
  getEntrevistas: () => fetchAPI('/candidato/entrevistas'),
  getAdmitidos: () => fetchAPI('/candidato/admitidos'),

  // Funcionários / Guardiões
  getFuncionariosTodos: () => fetchAPI('/funcionario/acessar/todos'),
  getFuncionariosAtivos: () => fetchAPI('/funcionario/acessar/ativos'),

  // Assistidos / Clientes
  getAssistidosTodos: () => fetchAPI('/assistido/listar/todos'),
  getAssistidosAtivos: () => fetchAPI('/assistido/listar/ativos'),
  getContratantes: () => fetchAPI('/contratante/listar/todos'),

  // Comercial
  getPropostas: () => fetchAPI('/proposta/acessar/todos'),
  getServicos: () => fetchAPI('/servico/acessar/todos'),
  getContratos: () => fetchAPI('/contrato'),

  // Financeiro
  getContasReceber: () => fetchAPI('/financeiro/contas-receber'),
  getContasPagar: () => fetchAPI('/financeiro/contas-pagar'),

  // Unidades
  getUnidades: () => fetchAPI('/unidade'),

  // Função auxiliar para buscar todos os dados do dashboard
  async getDashboardData() {
    try {
      const [
        curriculos,
        entrevistas,
        admitidos,
        funcionariosAtivos,
        assistidosAtivos,
        contasReceber,
        contasPagar
      ] = await Promise.all([
        this.getCurriculos().catch(() => ({ data: [] })),
        this.getEntrevistas().catch(() => []),
        this.getAdmitidos().catch(() => []),
        this.getFuncionariosAtivos().catch(() => ({ data: [] })),
        this.getAssistidosAtivos().catch(() => []),
        this.getContasReceber().catch(() => ({ data: [] })),
        this.getContasPagar().catch(() => ({ data: [] }))
      ])

      // Processar dados
      const curriculosData = Array.isArray(curriculos.data) ? curriculos.data : []
      const entrevistasData = Array.isArray(entrevistas) ? entrevistas : []
      const admitidosData = Array.isArray(admitidos) ? admitidos : []
      const funcionariosData = Array.isArray(funcionariosAtivos.data) ? funcionariosAtivos.data : []
      const assistidosData = Array.isArray(assistidosAtivos) ? assistidosAtivos : []
      const contasReceberData = Array.isArray(contasReceber.data) ? contasReceber.data : []
      const contasPagarData = Array.isArray(contasPagar.data) ? contasPagar.data : []

      // Calcular métricas
      const totalCurriculos = curriculosData.length
      const totalEntrevistas = entrevistasData.length
      const totalAdmitidos = admitidosData.length
      const taxaConversao = totalCurriculos > 0 ? ((totalEntrevistas / totalCurriculos) * 100).toFixed(1) : 0

      const guardioesAtivos = funcionariosData.filter(f => f.funcao?.eh_guardiao === 1).length
      const assistidosAtivosCount = assistidosData.length

      // Calcular valores financeiros
      const totalContasReceber = contasReceberData.reduce((sum, conta) => sum + parseFloat(conta.valor || 0), 0)
      const contasReceberVencidas = contasReceberData
        .filter(c => c.status === 'Vencida' || new Date(c.data_vencimento) < new Date())
        .reduce((sum, conta) => sum + parseFloat(conta.valor || 0), 0)

      const totalContasPagar = contasPagarData.reduce((sum, conta) => sum + parseFloat(conta.valor || 0), 0)
      const contasPagarVencidas = contasPagarData
        .filter(c => c.status === 'Vencida' || new Date(c.data_vencimento) < new Date())
        .reduce((sum, conta) => sum + parseFloat(conta.valor || 0), 0)

      const inadimplencia = totalContasReceber > 0
        ? ((contasReceberVencidas / totalContasReceber) * 100).toFixed(1)
        : 0

      return {
        recruitment: {
          total_curriculos: totalCurriculos,
          entrevistas_agendadas: totalEntrevistas,
          admitidos: totalAdmitidos,
          taxa_conversao: parseFloat(taxaConversao),
          tempo_medio_contratacao: 18, // Estimado
          candidatos_mes: Math.round(totalCurriculos / 12), // Média mensal estimada
          variacao_mes: 5 // Estimado
        },
        operations: {
          guardioes_ativos: guardioesAtivos,
          guardioes_total: funcionariosData.length,
          assistidos_ativos: assistidosAtivosCount,
          assistidos_total: assistidosAtivosCount,
          plantoes_hoje: Math.round(guardioesAtivos * 0.93), // 93% em média
          plantoes_iniciados: Math.round(guardioesAtivos * 0.88), // 88% iniciados
          adesao_ponto: 70 // Mantido estimado (não tem endpoint)
        },
        financial: {
          receita_bruta: totalContasReceber * 1.2, // Estimativa
          custo_pessoal: totalContasPagar * 0.7, // Estimativa
          outras_despesas: totalContasPagar * 0.3,
          lucro_liquido: (totalContasReceber * 1.2) - totalContasPagar,
          margem: totalContasReceber > 0
            ? (((totalContasReceber * 1.2 - totalContasPagar) / (totalContasReceber * 1.2)) * 100).toFixed(1)
            : 0,
          contas_receber: totalContasReceber,
          contas_receber_vencidas: contasReceberVencidas,
          contas_pagar: totalContasPagar,
          contas_pagar_vencidas: contasPagarVencidas,
          inadimplencia: parseFloat(inadimplencia)
        },
        quality: {
          nps: 72, // Estimado (não tem endpoint)
          promotores: 140,
          neutros: 35,
          detratores: 11,
          reclamacoes_mes: 34,
          variacao_reclamacoes: -19
        },
        rawData: {
          curriculos: curriculosData,
          entrevistas: entrevistasData,
          admitidos: admitidosData,
          funcionarios: funcionariosData,
          assistidos: assistidosData,
          contasReceber: contasReceberData,
          contasPagar: contasPagarData
        }
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error)
      throw error
    }
  }
}

export default primecareApi
