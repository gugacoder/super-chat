#!/usr/bin/env node
/**
 * Mostrar dados migrados do PrimeCare
 */

const { MongoClient } = require('mongodb');

const MONGO_URI = 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=sandbox';

async function show() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    const db = client.db('sandbox');

    console.log('\n📊 Dados Migrados do PrimeCare\n');

    // Contar por source
    const assistidos = db.collection('assistidos');
    const total = await assistidos.countDocuments();
    const fromPrimeCare = await assistidos.countDocuments({ source: 'primecare' });
    const mock = total - fromPrimeCare;

    console.log(`Collection: assistidos`);
    console.log(`├─ Total: ${total} documentos`);
    console.log(`├─ Da API PrimeCare: ${fromPrimeCare}`);
    console.log(`└─ Mock (teste): ${mock}\n`);

    // Mostrar alguns exemplos
    console.log('📝 Exemplos de assistidos migrados:\n');

    const samples = await assistidos
      .find({ source: 'primecare' })
      .limit(3)
      .toArray();

    samples.forEach((doc, i) => {
      console.log(`${i + 1}. ${doc.nome}`);
      console.log(`   ID: ${doc._id}`);
      console.log(`   CPF: ${doc.cpf || 'N/A'}`);
      console.log(`   Sexo: ${doc.sexo || 'N/A'}`);
      console.log(`   Ativo: ${doc.ativo ? 'Sim' : 'Não'}`);
      if (doc.diagnostico) {
        console.log(`   Diagnóstico: ${doc.diagnostico.nome || 'N/A'}`);
      }
      console.log(`   Migrado em: ${doc.imported_at?.toISOString()}`);
      console.log('');
    });

    // Estatísticas
    const ativos = await assistidos.countDocuments({ ativo: true, source: 'primecare' });
    const inativos = fromPrimeCare - ativos;

    console.log('📈 Estatísticas:\n');
    console.log(`├─ Ativos: ${ativos}`);
    console.log(`├─ Inativos: ${inativos}`);
    console.log(`└─ Taxa de ativos: ${((ativos/fromPrimeCare)*100).toFixed(1)}%\n`);

    await client.close();

  } catch (error) {
    console.error('Erro:', error.message);
    process.exit(1);
  }
}

show();
