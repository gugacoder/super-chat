/**
 * Script para gerar dados mockados estáticos em JSON
 * Executa com: npx tsx generate-mocks.ts
 */

import { writeFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { generateMockDataSet } from './src/lib/mock-data'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const MOCKS_DIR = join(__dirname, 'src', 'data', 'mocks')

// Garantir que o diretório existe
mkdirSync(MOCKS_DIR, { recursive: true })

console.log('🔄 Gerando dados mockados...')

// Gerar dataset completo
const data = generateMockDataSet({
  curriculos: 50,
  entrevistas: 30,
  funcionarios: 25,
  assistidos: 40,
  relatorios: 20,
})

// Salvar cada tipo em seu arquivo JSON
console.log('💾 Salvando arquivos JSON...')

writeFileSync(
  join(MOCKS_DIR, 'curriculos.json'),
  JSON.stringify(data.curriculos, null, 2),
  'utf-8'
)
console.log(`   ✓ curriculos.json (${data.curriculos.length} registros)`)

writeFileSync(
  join(MOCKS_DIR, 'entrevistas.json'),
  JSON.stringify(data.entrevistas, null, 2),
  'utf-8'
)
console.log(`   ✓ entrevistas.json (${data.entrevistas.length} registros)`)

writeFileSync(
  join(MOCKS_DIR, 'funcionarios.json'),
  JSON.stringify(data.funcionarios, null, 2),
  'utf-8'
)
console.log(`   ✓ funcionarios.json (${data.funcionarios.length} registros)`)

writeFileSync(
  join(MOCKS_DIR, 'assistidos.json'),
  JSON.stringify(data.assistidos, null, 2),
  'utf-8'
)
console.log(`   ✓ assistidos.json (${data.assistidos.length} registros)`)

writeFileSync(
  join(MOCKS_DIR, 'relatorios.json'),
  JSON.stringify(data.relatorios, null, 2),
  'utf-8'
)
console.log(`   ✓ relatorios.json (${data.relatorios.length} registros)`)

console.log('\n✅ Geração de mocks concluída!')
console.log(`📁 Arquivos salvos em: ${MOCKS_DIR}`)
