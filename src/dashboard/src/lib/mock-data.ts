import { faker } from '@faker-js/faker/locale/pt_BR'
import type {
  Curriculo,
  Entrevista,
  Funcionario,
  Assistido,
  Contratante,
  Relatorio,
  Experiencia,
  Formacao,
  Disponibilidade,
  HistoricoAtendimento,
  AvaliacaoDesempenho,
  CondicaoSaude,
  HorarioAtendimento,
  DashboardMetrics,
  FunilRecrutamento,
  RecrutamentoFluxo,
} from '@/data/schemas/types'

// Seed determinístico para reprodutibilidade
faker.seed(1337)

// =============================================================================
// HELPERS
// =============================================================================

const REGIOES_JF = ['Centro', 'Norte', 'Sul', 'Leste', 'Oeste', 'São Pedro', 'Manoel Honório']
const AREAS_EXPERIENCIA = [
  'Cuidados com Idosos',
  'Cuidados Paliativos',
  'Alzheimer e Demências',
  'Cuidados Pós-Cirúrgicos',
  'Fisioterapia',
  'Enfermagem',
  'Cuidados Básicos',
]
const CARGOS = [
  'Cuidador de Idosos',
  'Auxiliar de Enfermagem',
  'Técnico de Enfermagem',
  'Enfermeiro',
  'Fisioterapeuta',
  'Acompanhante Terapêutico',
]

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomFromArray<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

function randomSubset<T>(array: T[], minSize = 1, maxSize?: number): T[] {
  const size = randomInt(minSize, maxSize ?? array.length)
  return faker.helpers.arrayElements(array, size)
}

// =============================================================================
// GERADORES DE EXPERIÊNCIAS E FORMAÇÕES
// =============================================================================

function generateExperiencia(): Experiencia {
  const anosAtras = randomInt(0, 15)
  const duracaoAnos = randomInt(1, 5)
  const aindaTrabalha = anosAtras === 0 && Math.random() > 0.7

  return {
    cargo: randomFromArray(CARGOS),
    empresa: faker.company.name(),
    periodo_inicio: faker.date
      .past({ years: Math.max(1, anosAtras + duracaoAnos) })
      .toISOString()
      .split('T')[0],
    periodo_fim: aindaTrabalha
      ? undefined
      : faker.date.past({ years: Math.max(1, anosAtras) }).toISOString().split('T')[0],
    ainda_trabalha: aindaTrabalha,
    descricao: faker.lorem.paragraph(),
    area: randomFromArray(AREAS_EXPERIENCIA),
  }
}

function generateFormacao(): Formacao {
  const nivel = randomFromArray<Formacao['nivel']>([
    'fundamental',
    'medio',
    'tecnico',
    'superior',
    'pos',
  ])
  const cursos: Record<Formacao['nivel'], string[]> = {
    fundamental: ['Ensino Fundamental'],
    medio: ['Ensino Médio'],
    tecnico: ['Técnico em Enfermagem', 'Técnico em Gerontologia', 'Cuidador de Idosos'],
    superior: ['Enfermagem', 'Fisioterapia', 'Gerontologia', 'Serviço Social'],
    pos: [
      'Especialização em Gerontologia',
      'Pós em Cuidados Paliativos',
      'Mestrado em Enfermagem',
    ],
  }

  return {
    nivel,
    curso: randomFromArray(cursos[nivel]),
    instituicao: faker.company.name(),
    status: randomFromArray<Formacao['status']>(['completo', 'cursando', 'incompleto']),
    ano_conclusao: nivel === 'fundamental' ? undefined : randomInt(2000, 2024),
  }
}

function generateDisponibilidade(): Disponibilidade {
  return {
    periodos: randomSubset<Disponibilidade['periodos'][number]>(
      ['manha', 'tarde', 'noite', 'madrugada'],
      2
    ),
    dias_semana: randomSubset<Disponibilidade['dias_semana'][number]>(
      ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'],
      3,
      7
    ),
    plantao_12h: Math.random() > 0.5,
    plantao_24h: Math.random() > 0.7,
  }
}

// =============================================================================
// GERADOR DE CURRÍCULOS
// =============================================================================

export function generateCurriculo(id: number): Curriculo {
  const nome = faker.person.fullName()
  const dataNascimento = faker.date.birthdate({ min: 18, max: 65, mode: 'age' })
  const idade = new Date().getFullYear() - dataNascimento.getFullYear()

  return {
    id,
    nome,
    cpf: faker.string.numeric('###.###.###-##'),
    telefone: faker.phone.number('(32) 9####-####'),
    email: faker.internet.email({ firstName: nome.split(' ')[0] }),
    data_nascimento: dataNascimento.toISOString().split('T')[0],
    idade,
    genero: randomFromArray<Curriculo['genero']>(['M', 'F', 'Outro']),
    regiao: randomFromArray(REGIOES_JF),
    endereco: {
      logradouro: faker.location.street(),
      numero: faker.location.buildingNumber(),
      complemento: Math.random() > 0.7 ? faker.location.secondaryAddress() : undefined,
      bairro: randomFromArray(REGIOES_JF),
      cidade: 'Juiz de Fora',
      estado: 'MG',
      cep: faker.location.zipCode('36###-###'),
    },
    experiencias: Array.from({ length: randomInt(1, 4) }, () => generateExperiencia()),
    formacoes: Array.from({ length: randomInt(1, 3) }, () => generateFormacao()),
    habilidades: randomSubset(AREAS_EXPERIENCIA, 2, 5),
    disponibilidade: generateDisponibilidade(),
    pretensao_salarial: randomInt(1500, 4000),
    observacoes: Math.random() > 0.7 ? faker.lorem.paragraph() : undefined,
    status: randomFromArray<Curriculo['status']>([
      'novo',
      'em_analise',
      'aprovado',
      'reprovado',
      'contratado',
    ]),
    data_cadastro: faker.date.past({ years: 2 }).toISOString().split('T')[0],
    ultima_atualizacao: faker.date.recent({ days: 30 }).toISOString().split('T')[0],
  }
}

export function generateCurriculos(count: number): Curriculo[] {
  return Array.from({ length: count }, (_, i) => generateCurriculo(i + 1))
}

// =============================================================================
// GERADOR DE ENTREVISTAS
// =============================================================================

export function generateEntrevista(id: number, candidatoId: number): Entrevista {
  const candidato = generateCurriculo(candidatoId)
  const recomendacao = randomFromArray<Entrevista['recomendacao']>([
    'contratar',
    'contratar_reserva',
    'nao_contratar',
  ])

  return {
    id,
    candidato_id: candidatoId,
    candidato_nome: candidato.nome,
    data_entrevista: faker.date.recent({ days: 60 }).toISOString().split('T')[0],
    entrevistador: faker.person.fullName(),
    avaliacao: {
      comunicacao: randomInt(1, 5),
      experiencia: randomInt(1, 5),
      empatia: randomInt(1, 5),
      disponibilidade: randomInt(1, 5),
      apresentacao: randomInt(1, 5),
    },
    pontos_fortes: randomSubset(
      [
        'Experiência comprovada com idosos',
        'Boa comunicação',
        'Empatia e paciência',
        'Flexibilidade de horários',
        'Formação técnica',
        'Referências positivas',
      ],
      2,
      4
    ),
    pontos_atencao: randomSubset(
      [
        'Pouca experiência com demências',
        'Disponibilidade limitada',
        'Sem formação técnica',
        'Primeira experiência formal',
        'Mora longe da região central',
      ],
      0,
      2
    ),
    observacoes: faker.lorem.paragraph(),
    recomendacao,
    status: randomFromArray<Entrevista['status']>([
      'realizada',
      'agendada',
      'cancelada',
      'nao_compareceu',
    ]),
    transcricao: Math.random() > 0.5 ? faker.lorem.paragraphs(3) : undefined,
  }
}

export function generateEntrevistas(count: number): Entrevista[] {
  return Array.from({ length: count }, (_, i) => generateEntrevista(i + 1, i + 1))
}

// =============================================================================
// GERADOR DE FUNCIONÁRIOS
// =============================================================================

export function generateFuncionario(id: number): Funcionario {
  const nome = faker.person.fullName()
  const dataAdmissao = faker.date.past({ years: 5 })

  return {
    id,
    nome,
    cpf: faker.string.numeric('###.###.###-##'),
    telefone: faker.phone.number('(32) 9####-####'),
    email: faker.internet.email({ firstName: nome.split(' ')[0] }),
    data_nascimento: faker.date.birthdate({ min: 20, max: 60, mode: 'age' }).toISOString().split('T')[0],
    data_admissao: dataAdmissao.toISOString().split('T')[0],
    cargo: randomFromArray(CARGOS),
    setor: 'Operacional',
    status: randomFromArray<Funcionario['status']>([
      'ativo',
      'inativo',
      'ferias',
      'licenca',
      'afastado',
    ]),
    salario: randomInt(2000, 5000),
    carga_horaria: randomInt(20, 44),
    banco_horas: randomInt(-20, 40),
    assistidos_atendendo: Array.from({ length: randomInt(1, 3) }, () => randomInt(1, 200)),
    historico_atendimentos: Array.from({ length: randomInt(2, 10) }, (_, i) => ({
      assistido_id: randomInt(1, 200),
      assistido_nome: faker.person.fullName(),
      data_inicio: faker.date.past({ years: 2 }).toISOString().split('T')[0],
      data_fim: i > 0 && Math.random() > 0.5 ? faker.date.recent({ days: 180 }).toISOString().split('T')[0] : undefined,
      avaliacao_familiar: randomInt(3, 5),
      observacoes: Math.random() > 0.7 ? faker.lorem.sentence() : undefined,
    })),
    avaliacoes: Array.from({ length: randomInt(1, 5) }, () => ({
      data: faker.date.past({ years: 1 }).toISOString().split('T')[0],
      avaliador: faker.person.fullName(),
      criterios: {
        pontualidade: randomInt(3, 5),
        qualidade_atendimento: randomInt(3, 5),
        relacionamento: randomInt(3, 5),
        proatividade: randomInt(3, 5),
      },
      comentarios: faker.lorem.paragraph(),
    })),
    observacoes: Math.random() > 0.8 ? faker.lorem.sentence() : undefined,
  }
}

export function generateFuncionarios(count: number): Funcionario[] {
  return Array.from({ length: count }, (_, i) => generateFuncionario(i + 1))
}

// =============================================================================
// GERADOR DE ASSISTIDOS
// =============================================================================

export function generateAssistido(id: number): Assistido {
  const idade = randomInt(60, 95)
  const nivelDependencia = randomFromArray<Assistido['nivel_dependencia']>([
    'baixa',
    'media',
    'alta',
    'total',
  ])

  return {
    id,
    nome: faker.person.fullName(),
    idade,
    genero: randomFromArray<Assistido['genero']>(['M', 'F']),
    condicoes_saude: randomSubset<CondicaoSaude>(
      [
        {
          tipo: 'Alzheimer',
          descricao: 'Demência em estágio moderado',
          medicamentos: ['Donepezila', 'Memantina'],
          cuidados_especiais: ['Supervisão constante', 'Rotina estruturada'],
        },
        {
          tipo: 'Diabetes',
          descricao: 'Diabetes tipo 2 controlada',
          medicamentos: ['Metformina', 'Insulina NPH'],
          cuidados_especiais: ['Controle glicêmico', 'Dieta balanceada'],
        },
        {
          tipo: 'Hipertensão',
          descricao: 'Hipertensão arterial sistêmica',
          medicamentos: ['Losartana', 'Hidroclorotiazida'],
          cuidados_especiais: ['Pressão arterial diária', 'Dieta hipossódica'],
        },
      ],
      1,
      3
    ),
    nivel_dependencia: nivelDependencia,
    mobilidade: randomFromArray<Assistido['mobilidade']>([
      'autonomo',
      'auxiliado',
      'cadeira_rodas',
      'acamado',
    ]),
    cognicao: randomFromArray<Assistido['cognicao']>(['preservada', 'leve', 'moderada', 'severa']),
    necessidades_especiais: randomSubset(
      ['Banho assistido', 'Alimentação assistida', 'Medicação controlada', 'Fisioterapia'],
      1,
      3
    ),
    endereco: {
      logradouro: faker.location.street(),
      numero: faker.location.buildingNumber(),
      complemento: Math.random() > 0.7 ? faker.location.secondaryAddress() : undefined,
      bairro: randomFromArray(REGIOES_JF),
      cidade: 'Juiz de Fora',
      estado: 'MG',
      cep: faker.location.zipCode('36###-###'),
      regiao: randomFromArray(REGIOES_JF),
    },
    contratante_id: randomInt(1, 100),
    funcionario_id: Math.random() > 0.3 ? randomInt(1, 80) : undefined,
    horarios_atendimento: [
      {
        dias_semana: randomSubset<HorarioAtendimento['dias_semana'][number]>(
          ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'],
          5,
          7
        ),
        horario_inicio: '08:00',
        horario_fim: '18:00',
        tipo: randomFromArray<HorarioAtendimento['tipo']>([
          'presencial',
          'plantao_12h',
          'plantao_24h',
        ]),
      },
    ],
    status: randomFromArray<Assistido['status']>([
      'ativo',
      'inativo',
      'aguardando_cuidador',
      'suspenso',
    ]),
    observacoes: Math.random() > 0.7 ? faker.lorem.paragraph() : undefined,
    data_cadastro: faker.date.past({ years: 3 }).toISOString().split('T')[0],
  }
}

export function generateAssistidos(count: number): Assistido[] {
  return Array.from({ length: count }, (_, i) => generateAssistido(i + 1))
}

// =============================================================================
// GERADOR DE RELATÓRIOS
// =============================================================================

export function generateRelatorio(id: number): Relatorio {
  const funcionario = generateFuncionario(randomInt(1, 80))
  const assistido = generateAssistido(randomInt(1, 200))

  const conteudoBruto = `
Paciente: ${assistido.nome}
Turno: manhã
Cheguei as 8h. ${assistido.nome} tava dormindo ainda. Acordei ele pra tomar cafe.
Ele comeu 1 pao com manteiga e tomou cafe com leite. Deu o remedio da pressao.
Fez xixi normal. Cocô nao fez hoje. Ele tava meio nervoso pq queria sair mas ta chovendo.
Dei banho nele depois do almoço. Almoçou arroz feijao e frango. Comeu bem.
A tarde ele ficou assistindo tv. Medida a pressao: 130x80. Ta tudo ok.
Às 18h dei o lanche. Iogurte e bolacha. Ele gostou.
  `.trim()

  return {
    id,
    data: faker.date.recent({ days: 30 }).toISOString().split('T')[0],
    funcionario_id: funcionario.id,
    funcionario_nome: funcionario.nome,
    assistido_id: assistido.id,
    assistido_nome: assistido.nome,
    turno: randomFromArray<Relatorio['turno']>(['manha', 'tarde', 'noite']),
    conteudo_bruto: conteudoBruto,
    conteudo_humanizado: undefined,
    conteudo_tecnico: undefined,
    status: randomFromArray<Relatorio['status']>([
      'pendente',
      'processando',
      'aprovado',
      'rejeitado',
    ]),
    tempo_processamento: Math.random() > 0.5 ? randomInt(2000, 8000) : undefined,
    criado_em: faker.date.recent({ days: 30 }).toISOString(),
    processado_em: Math.random() > 0.5 ? faker.date.recent({ days: 30 }).toISOString() : undefined,
  }
}

export function generateRelatorios(count: number): Relatorio[] {
  return Array.from({ length: count }, (_, i) => generateRelatorio(i + 1))
}

// =============================================================================
// EXPORTAÇÃO CONJUNTA
// =============================================================================

export interface MockDataSet {
  curriculos: Curriculo[]
  entrevistas: Entrevista[]
  funcionarios: Funcionario[]
  assistidos: Assistido[]
  relatorios: Relatorio[]
}

export function generateMockDataSet(counts = {
  curriculos: 50,
  entrevistas: 30,
  funcionarios: 25,
  assistidos: 40,
  relatorios: 20,
}): MockDataSet {
  return {
    curriculos: generateCurriculos(counts.curriculos),
    entrevistas: generateEntrevistas(counts.entrevistas),
    funcionarios: generateFuncionarios(counts.funcionarios),
    assistidos: generateAssistidos(counts.assistidos),
    relatorios: generateRelatorios(counts.relatorios),
  }
}
