#!/usr/bin/env node
/**
 * Gerador de dados mock em volume para testes
 * Gera 50-100 documentos por collection com dados realistas
 */

const { MongoClient } = require('mongodb');
const crypto = require('crypto');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=sandbox';
const DATABASE_NAME = process.env.MONGO_DATABASE || 'sandbox';
const VOLUME = parseInt(process.argv[2]) || 50; // Quantos registros gerar

// Dados realistas brasileiros
const NOMES_MASC = ['João', 'José', 'Carlos', 'Pedro', 'Paulo', 'Lucas', 'Gabriel', 'Rafael', 'Felipe', 'Bruno', 'Marcos', 'André', 'Thiago', 'Diego', 'Rodrigo'];
const NOMES_FEM = ['Maria', 'Ana', 'Francisca', 'Antônia', 'Adriana', 'Juliana', 'Márcia', 'Fernanda', 'Patricia', 'Aline', 'Carla', 'Sandra', 'Cristina', 'Vanessa', 'Beatriz'];
const SOBRENOMES = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Lima', 'Costa', 'Ferreira', 'Rodrigues', 'Almeida', 'Nascimento', 'Araújo', 'Carvalho', 'Ribeiro', 'Martins'];
const BAIRROS_JF = ['Centro', 'São Mateus', 'Santa Luzia', 'Benfica', 'Cascatinha', 'São Pedro', 'Manoel Honório', 'Grajaú', 'Granbery', 'Bom Pastor'];
const LOGRADOUROS = ['Rua', 'Avenida', 'Travessa', 'Alameda'];
const DIAGNOSTICOS = [
  'Alzheimer', 'Demência', 'Parkinson', 'AVC sequela', 'Diabetes',
  'Hipertensão', 'Cardiopatia', 'Osteoporose', 'Depressão', 'Ansiedade',
  'Fratura de fêmur', 'Artrose', 'DPOC', 'Insuficiência renal', 'Câncer em tratamento'
];

// Helpers
const uuid = () => crypto.randomUUID();
const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomDate = (start, end) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
const cpf = () => {
  const n = () => randomInt(0, 9);
  return `${n()}${n()}${n()}.${n()}${n()}${n()}.${n()}${n()}${n()}-${n()}${n()}`;
};
const telefone = () => `(32) 9${randomInt(8000, 9999)}-${randomInt(1000, 9999)}`;
const cep = () => `36${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}-${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}`;

function nomeCompleto(genero = 'F') {
  const nomes = genero === 'M' ? NOMES_MASC : NOMES_FEM;
  return `${random(nomes)} ${random(SOBRENOMES)} ${random(SOBRENOMES)}`;
}

function endereco() {
  return {
    cep: cep(),
    logradouro: `${random(LOGRADOUROS)} ${random(SOBRENOMES)}`,
    numero: String(randomInt(1, 999)),
    complemento: Math.random() > 0.7 ? `Apto ${randomInt(101, 305)}` : null,
    bairro: random(BAIRROS_JF),
    cidade: 'Juiz de Fora',
    estado: 'MG'
  };
}

// Cores para output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  dim: '\x1b[2m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function generate() {
  log('\n🏭 Gerador de Dados Mock em Volume\n', 'cyan');
  log(`MongoDB: ${DATABASE_NAME}`, 'dim');
  log(`Volume: ${VOLUME} registros por collection\n`, 'dim');

  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    const db = client.db(DATABASE_NAME);
    log('✅ Conectado ao MongoDB\n', 'green');

    // Arrays para armazenar IDs gerados (relacionamentos)
    const candidatosIds = [];
    const funcionariosIds = [];
    const assistidosIds = [];
    const entrevistasIds = [];
    const expectativasIds = [];

    // 1. CANDIDATOS
    log(`📥 Gerando ${VOLUME} candidatos...`, 'yellow');
    const candidatos = [];
    for (let i = 0; i < VOLUME; i++) {
      const id = uuid();
      candidatosIds.push(id);

      candidatos.push({
        _id: id,
        nome: nomeCompleto(Math.random() > 0.3 ? 'F' : 'M'),
        telefone: telefone(),
        email: `candidato${i}@email.com`,
        cpf: cpf(),
        data_nascimento: randomDate(new Date(1970, 0, 1), new Date(2000, 0, 1)),
        endereco: endereco(),
        formacao: random(['Fundamental', 'Médio Completo', 'Técnico em Enfermagem', 'Superior Incompleto', 'Superior Completo']),
        tem_experiencia: Math.random() > 0.4,
        aprovado: Math.random() > 0.3,
        convocado: Math.random() > 0.5,
        score_confianca: randomInt(60, 98),
        disponibilidade_horario: random(['manhã', 'tarde', 'noite', 'integral', 'plantão 12h']),
        disponibilidade_inicio: random(['imediato', '15 dias', '30 dias']),
        data_cadastro: randomDate(new Date(2024, 0, 1), new Date()),
        source: 'mock_generated',
        created_at: new Date()
      });
    }
    await db.collection('candidatos').insertMany(candidatos);
    log(`   ✓ ${VOLUME} candidatos\n`, 'green');

    // 2. ENTREVISTAS
    log(`📥 Gerando ${Math.floor(VOLUME * 0.6)} entrevistas...`, 'yellow');
    const entrevistas = [];
    const numEntrevistas = Math.floor(VOLUME * 0.6);
    for (let i = 0; i < numEntrevistas; i++) {
      const id = uuid();
      entrevistasIds.push(id);

      const dataAgendada = randomDate(new Date(2024, 6, 1), new Date());
      const dataRealizada = Math.random() > 0.2 ? randomDate(dataAgendada, new Date()) : null;

      entrevistas.push({
        _id: id,
        candidato_id: random(candidatosIds),
        data_agendada: dataAgendada,
        data_realizada: dataRealizada,
        tipo: random(['presencial', 'remota', 'telefone']),
        status: dataRealizada ? 'realizada' : (Math.random() > 0.3 ? 'agendada' : 'cancelada'),
        avaliacao: dataRealizada ? random(['excelente', 'bom', 'regular', 'inadequado']) : null,
        observacoes: dataRealizada ? random([
          'Boa comunicação, experiência prévia',
          'Pontual, apresentação adequada',
          'Necessita treinamento em mobilização',
          'Perfil compatível para casos leves',
          'Experiência com Alzheimer'
        ]) : null,
        source: 'mock_generated',
        created_at: new Date()
      });
    }
    await db.collection('entrevistas').insertMany(entrevistas);
    log(`   ✓ ${numEntrevistas} entrevistas\n`, 'green');

    // 3. FUNCIONÁRIOS
    log(`📥 Gerando ${Math.floor(VOLUME * 0.3)} funcionários...`, 'yellow');
    const funcionarios = [];
    const numFunc = Math.floor(VOLUME * 0.3);
    for (let i = 0; i < numFunc; i++) {
      const id = uuid();
      funcionariosIds.push(id);

      const dataAdmissao = randomDate(new Date(2020, 0, 1), new Date());
      const ativo = Math.random() > 0.2;

      funcionarios.push({
        _id: id,
        candidato_id: random(candidatosIds),
        entrevista_id: random(entrevistasIds),
        nome: nomeCompleto(Math.random() > 0.2 ? 'F' : 'M'),
        matricula: `G${String(i + 1000).padStart(4, '0')}`,
        funcao: {
          cargo: 'Guardião',
          eh_guardiao: 1,
          nivel: random(['Junior', 'Pleno', 'Senior'])
        },
        cpf: cpf(),
        telefone: telefone(),
        email: `guardiao${i}@ciacuidadores.com.br`,
        data_admissao: dataAdmissao,
        data_demissao: ativo ? null : randomDate(dataAdmissao, new Date()),
        ativo,
        salario: randomInt(1800, 3500),
        escala: random(['12x36', '6x1', 'diarista', 'plantão']),
        source: 'mock_generated',
        created_at: new Date()
      });
    }
    await db.collection('funcionarios').insertMany(funcionarios);
    log(`   ✓ ${numFunc} funcionários\n`, 'green');

    // 4. ASSISTIDOS
    log(`📥 Gerando ${VOLUME} assistidos...`, 'yellow');
    const assistidos = [];
    for (let i = 0; i < VOLUME; i++) {
      const id = uuid();
      assistidosIds.push(id);

      const sexo = random(['M', 'F']);
      const idade = randomInt(65, 98);
      const numDiagnosticos = randomInt(1, 4);
      const diagnosticosList = [];
      for (let j = 0; j < numDiagnosticos; j++) {
        diagnosticosList.push(random(DIAGNOSTICOS));
      }

      assistidos.push({
        _id: id,
        nome: nomeCompleto(sexo),
        cpf: cpf(),
        data_nascimento: new Date(new Date().getFullYear() - idade, randomInt(0, 11), randomInt(1, 28)),
        sexo,
        idade,
        endereco: endereco(),
        diagnostico: {
          nome: diagnosticosList.join('\n'),
          usa_fralda: Math.random() > 0.5,
          deambula: Math.random() > 0.6,
          diabetico: diagnosticosList.includes('Diabetes'),
          hipertenso: diagnosticosList.includes('Hipertensão')
        },
        latitude: -21.7 + (Math.random() * 0.1),
        longitude: -43.3 + (Math.random() * 0.1),
        como_chegar: `Próximo ${random(['ao mercado', 'à padaria', 'à igreja', 'ao posto de saúde'])}. ${random(['Casa azul', 'Portão branco', 'Sobrado', 'Casa térrea'])}`,
        ativo: Math.random() > 0.4,
        contratante_id: uuid(),
        source: 'mock_generated',
        created_at: new Date()
      });
    }
    await db.collection('assistidos').insertMany(assistidos);
    log(`   ✓ ${VOLUME} assistidos\n`, 'green');

    // 5. EXPECTATIVAS
    log(`📥 Gerando 10 expectativas...`, 'yellow');
    const expectativas = [
      { nome: 'Registrar Entrada', tipo: 'ponto', gatilho: 'inicio_plantao', tolerancia_minutos: 15 },
      { nome: 'Enviar Relatório', tipo: 'relatorio', gatilho: 'fim_plantao', tolerancia_minutos: 30 },
      { nome: 'Confirmar Escala', tipo: 'comunicacao', gatilho: 'escala_publicada', tolerancia_horas: 24 },
      { nome: 'Reportar Medicação', tipo: 'medicacao', gatilho: 'horario_remedio', tolerancia_minutos: 20 },
      { nome: 'Atualizar Sinais Vitais', tipo: 'saude', gatilho: 'turno', tolerancia_horas: 4 },
      { nome: 'Registrar Saída', tipo: 'ponto', gatilho: 'fim_plantao', tolerancia_minutos: 15 },
      { nome: 'Comunicar Intercorrências', tipo: 'alerta', gatilho: 'evento', tolerancia_minutos: 10 },
      { nome: 'Confirmar Presença', tipo: 'comunicacao', gatilho: 'dia_anterior', tolerancia_horas: 12 },
      { nome: 'Foto Relatório', tipo: 'evidencia', gatilho: 'fim_plantao', tolerancia_minutos: 30 },
      { nome: 'Leitura Glicemia', tipo: 'saude', gatilho: 'programado', tolerancia_minutos: 30 }
    ];

    const expectativasDocs = expectativas.map((exp, i) => {
      const id = uuid();
      expectativasIds.push(id);
      return {
        _id: id,
        ...exp,
        descricao: `Expectativa de ${exp.nome.toLowerCase()}`,
        ativo: true,
        source: 'mock_generated',
        created_at: new Date()
      };
    });
    await db.collection('expectativas').insertMany(expectativasDocs);
    log(`   ✓ 10 expectativas\n`, 'green');

    // 6. REGISTROS DE EXPECTATIVAS
    log(`📥 Gerando ${VOLUME * 20} registros de expectativas...`, 'yellow');
    const registrosExp = [];
    const numRegistros = VOLUME * 20;
    for (let i = 0; i < numRegistros; i++) {
      const expectativa = random(expectativasDocs);
      const dataRegistro = randomDate(new Date(2025, 9, 1), new Date());

      registrosExp.push({
        _id: uuid(),
        funcionario_id: random(funcionariosIds),
        expectativa_id: expectativa._id,
        data: dataRegistro,
        horario_esperado: new Date(dataRegistro.getTime() + randomInt(-30, 30) * 60000),
        horario_realizado: Math.random() > 0.15 ? new Date(dataRegistro.getTime() + randomInt(-60, 120) * 60000) : null,
        atendeu: Math.random() > 0.15,
        atraso_minutos: randomInt(-10, 60),
        justificativa: Math.random() > 0.8 ? random(['Trânsito', 'Problema familiar', 'Esquecimento', 'Assistido dormindo']) : null,
        source: 'mock_generated',
        created_at: new Date()
      });
    }
    await db.collection('registros_expectativas').insertMany(registrosExp);
    log(`   ✓ ${numRegistros} registros de expectativas\n`, 'green');

    // 7. RELATÓRIOS
    log(`📥 Gerando ${VOLUME * 5} relatórios...`, 'yellow');
    const relatorios = [];
    const numRelatorios = VOLUME * 5;
    for (let i = 0; i < numRelatorios; i++) {
      const dataPlantao = randomDate(new Date(2025, 9, 1), new Date());

      relatorios.push({
        _id: uuid(),
        funcionario_id: random(funcionariosIds),
        assistido_id: random(assistidosIds),
        data_plantao: dataPlantao,
        turno: random(['manhã', 'tarde', 'noite', '12h']),
        relatorio_original: random([
          'Paciente bem, alimentou normalmente. Tomou medicação.',
          'Dia tranquilo. Paciente almoçou bem. Sem intercorrências.',
          'Paciente agitado pela manhã. Acalmou após medicação.',
          'Rotina normal. Higiene, alimentação e medicação ok.'
        ]),
        relatorio_humanizado: random([
          'Dona Maria teve um dia tranquilo. Almoçou toda a refeição e tomou os remédios nos horários corretos.',
          'Seu Paulo passou bem o dia. Fez todas as refeições e a medicação foi administrada conforme prescrito.',
          'Dona Ana apresentou um pouco de agitação pela manhã, mas após a medicação ficou mais calma.'
        ]),
        status: random(['enviado', 'aguardando_revisao', 'aprovado']),
        alertas: Math.random() > 0.8 ? ['recusa_alimentacao', 'agitacao'] : [],
        validacao: {
          tentativa: 1,
          aprovado: true
        },
        source: 'mock_generated',
        created_at: new Date()
      });
    }
    await db.collection('relatorios').insertMany(relatorios);
    log(`   ✓ ${numRelatorios} relatórios\n`, 'green');

    // 8. INTERAÇÕES WHATSAPP
    log(`📥 Gerando ${VOLUME * 3} interações WhatsApp...`, 'yellow');
    const interacoes = [];
    const numInteracoes = VOLUME * 3;
    for (let i = 0; i < numInteracoes; i++) {
      interacoes.push({
        _id: uuid(),
        candidato_id: random(candidatosIds),
        tipo: random(['convite_entrevista', 'confirmacao', 'lembrete', 'feedback']),
        telefone: telefone(),
        mensagem: random([
          'Olá! Você foi convocado para entrevista dia 15/10 às 14h.',
          'Confirme sua presença respondendo SIM.',
          'Lembrete: sua entrevista é amanhã às 14h.',
          'Obrigado por participar do processo seletivo!'
        ]),
        status: random(['enviada', 'entregue', 'lida', 'respondida']),
        resposta: Math.random() > 0.6 ? random(['SIM', 'OK', 'Confirmo', 'Estarei lá']) : null,
        data_envio: randomDate(new Date(2025, 8, 1), new Date()),
        source: 'mock_generated',
        created_at: new Date()
      });
    }
    await db.collection('interacoes_whatsapp').insertMany(interacoes);
    log(`   ✓ ${numInteracoes} interações WhatsApp\n`, 'green');

    // 9. COMPORTAMENTO GUARDIÃO
    log(`📥 Gerando ${funcionariosIds.length * 5} registros de comportamento...`, 'yellow');
    const comportamentos = [];
    for (const funcId of funcionariosIds) {
      for (const expId of expectativasIds.slice(0, 5)) {
        const oportunidades = randomInt(20, 100);
        const falhas = randomInt(0, oportunidades * 0.3);
        const pct_falha = (falhas / oportunidades) * 100;

        comportamentos.push({
          _id: uuid(),
          funcionario_id: funcId,
          expectativa_id: expId,
          janela_dias: 30,
          oportunidades,
          cumprimentos: oportunidades - falhas,
          falhas,
          pct_falha: pct_falha.toFixed(1),
          nivel: pct_falha < 10 ? 'verde' : pct_falha < 25 ? 'amarelo' : 'vermelho',
          ultima_atualizacao: new Date(),
          source: 'mock_generated',
          created_at: new Date()
        });
      }
    }
    await db.collection('comportamento_guardiao').insertMany(comportamentos);
    log(`   ✓ ${comportamentos.length} registros de comportamento\n`, 'green');

    // 10. NOTIFICAÇÕES
    log(`📥 Gerando ${VOLUME} notificações...`, 'yellow');
    const notificacoes = [];
    for (let i = 0; i < VOLUME; i++) {
      notificacoes.push({
        _id: uuid(),
        tipo: random(['alerta', 'lembrete', 'info', 'urgente']),
        titulo: random([
          'Relatório Pendente',
          'Confirmação de Escala Necessária',
          'Alerta: Medicação Atrasada',
          'Nova Escala Publicada',
          'Comportamento em Risco'
        ]),
        mensagem: 'Mensagem automática do sistema',
        severidade: random(['baixa', 'media', 'alta']),
        destinatarios: [random(funcionariosIds)],
        canais: random([['whatsapp'], ['in_app'], ['whatsapp', 'in_app']]),
        status: random(['pendente', 'enviada', 'lida']),
        data_criacao: randomDate(new Date(2025, 9, 1), new Date()),
        source: 'mock_generated',
        created_at: new Date()
      });
    }
    await db.collection('notificacoes').insertMany(notificacoes);
    log(`   ✓ ${VOLUME} notificações\n`, 'green');

    // Resumo
    log('\n✨ Geração concluída!\n', 'green');
    log('📊 Total gerado:', 'cyan');
    log(`   Candidatos: ${VOLUME}`, 'dim');
    log(`   Entrevistas: ${numEntrevistas}`, 'dim');
    log(`   Funcionários: ${numFunc}`, 'dim');
    log(`   Assistidos: ${VOLUME}`, 'dim');
    log(`   Expectativas: 10`, 'dim');
    log(`   Registros Expectativas: ${numRegistros}`, 'dim');
    log(`   Relatórios: ${numRelatorios}`, 'dim');
    log(`   Interações WhatsApp: ${numInteracoes}`, 'dim');
    log(`   Comportamento Guardião: ${comportamentos.length}`, 'dim');
    log(`   Notificações: ${VOLUME}`, 'dim');
    log(`\n   TOTAL: ${VOLUME + numEntrevistas + numFunc + VOLUME + 10 + numRegistros + numRelatorios + numInteracoes + comportamentos.length + VOLUME} documentos\n`, 'cyan');

    await client.close();
    log('🔌 Conexão fechada\n', 'dim');

  } catch (error) {
    console.error('\n❌ Erro:', error);
    process.exit(1);
  }
}

generate();
