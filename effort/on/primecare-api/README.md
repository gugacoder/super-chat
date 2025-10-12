# PrimeCare API - Documentação

**Última atualização:** 2025-10-12
**Status:** Documentado
**Base URL:** `https://ws.ciaprimecare.com.br/api/`

---

## Autenticação

### Método: JWT Bearer Token

#### Endpoint de Login

```
POST https://ws.ciaprimecare.com.br/api/auth/login
```

**Headers:**
```
Content-Type: application/json
Accept: application/json
```

**Body:**
```json
{
  "email": "usuario@exemplo.com",
  "password": "senha"
}
```

**Exemplo de Requisição (curl):**
```bash
curl -X POST "https://ws.ciaprimecare.com.br/api/auth/login" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "email": "guga.coder@gmail.com",
    "password": "123456"
  }'
```

**Resposta de Sucesso (200 OK):**
```json
{
  "data": {
    "id": "af4374c5-1cb7-498a-8624-19e492b91fd0",
    "name": "Guga coder",
    "email": "guga.coder@gmail.com",
    "perfil": 1,
    "cpf_usuario": "790.384.807-09",
    "rg_usuario": "11111",
    "sexo": "M",
    "dt_nascimento": "08/10/2025",
    "tel_contato": "3232332322",
    "is_whatsapp": 0,
    "foto_perfil": null,
    "nome_rua": "Rua Doutor Constantino Paleta",
    "numero_residencia": null,
    "cep": "36015450",
    "cidade": "Juiz de Fora",
    "bairro": "Centro",
    "estado": "MG",
    "confirmation_token": null,
    "email_verified_at": null,
    "created_at": "08 Oct, 2025",
    "updated_at": "2025-10-08T14:24:08.000000Z",
    "tenant_id": 1,
    "funcionario_id": "6a3b42d5-2e86-45cc-a6f7-2b9c76a6e488",
    "complemento": null,
    "ativo": 1,
    "phone_number_id": null
  },
  "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "abilities": [
    {
      "action": "manage",
      "subject": "all"
    }
  ],
  "foto_funcionario": "1ef2e69b-94a0-6f96-b1c4-024283dc25ae.png"
}
```

**Campos Importantes da Resposta:**
- `token`: JWT Bearer Token a ser usado em requisições subsequentes
- `data.id`: ID do usuário autenticado
- `data.tenant_id`: ID do tenant/unidade
- `abilities`: Permissões do usuário

**Headers Adicionais Retornados:**
```
Set-Cookie: laravel_session=kwdCQdboOQDF5oSDgXVGDr3IMYhn2IkCRGsvFis4; expires=Sun, 12 Oct 2025 17:33:59 GMT; Max-Age=7200; path=/; secure; httponly; samesite=lax
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 59
Access-Control-Allow-Origin: *
Cache-Control: no-cache, private
```

**Rate Limiting:**
- Limite: 60 requisições
- Janela de tempo: Não especificado nos headers (presumivelmente por minuto)

---

## Autenticação em Requisições Subsequentes

### Usando Bearer Token

**Headers obrigatórios:**
```
Authorization: Bearer {token}
Accept: application/json
token: {token}
```

**⚠️ Importante:** O sistema utiliza **dois headers** para autenticação:
- `Authorization: Bearer {token}` (padrão JWT)
- `token: {token}` (header customizado)

Ambos devem conter o mesmo valor do token JWT.

**Exemplo:**
```bash
curl "https://ws.ciaprimecare.com.br/api/{endpoint}" \
  -H "Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..." \
  -H "token: eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..." \
  -H "Accept: application/json"
```

---

## Endpoints Disponíveis

### Funcionários Ativos

#### Listar Todos os Funcionários Ativos

```
GET https://ws.ciaprimecare.com.br/api/funcionario/acessar/ativos
```

**Descrição:** Retorna a lista completa de todos os funcionários ativos do sistema.

**Headers:**
```
Authorization: Bearer {token}
Accept: application/json
token: {token}
```

**Parâmetros:** Nenhum

**Exemplo de Requisição:**
```bash
curl "https://ws.ciaprimecare.com.br/api/funcionario/acessar/ativos" \
  -H "Authorization: Bearer SEU_TOKEN_JWT" \
  -H "Accept: application/json" \
  -H "token: SEU_TOKEN_JWT"
```

**Resposta de Sucesso (200 OK):**
```json
{
  "current_page": 1,
  "data": [
    {
      "id": "089e013c-d848-41d8-ae49-21e87a9d4992",
      "nome": "Adriana Aparecida Fernandes Ricardo",
      "email": "adrianaaparecidasa@hotmail.com",
      "cpf": "079.543.356-26",
      "foto_funcionario": "1ef2e88b-8820-6b14-a5b3-024283dc25ae.png",
      "rg": "MG12852516",
      "data_nascimento": "1973-10-14",
      "idade": 0,
      "funcao_id": "410350a1-19e1-438e-b58a-2a9585cc4-90",
      "sexo": "F",
      "num_celular": "(32) 98871-7222",
      "estado_civil": 2,
      "cep": "36033470",
      "logradouro": "Rua Belarmino de Assis",
      "num_residencia": 69,
      "cidade": "Juiz de Fora",
      "bairro": "Santa Luzia",
      "estado": "MG",
      "complemento": null,
      "formacao": 11,
      "outros_cursos": null,
      "competencia_tecnica": null,
      "salario": 1725.43,
      "forma_pagamento": 3,
      "numero_conta": "43253-6",
      "agencia": "0001",
      "dia_pagamento": null,
      "tipo_chave_pix": 2,
      "chave_pix": "(32) 98871-7222",
      "data_admissao": "2020-09-01",
      "indicacao": null,
      "tenant_id": 1,
      "created_at": "2020-08-04T03:00:00.000000Z",
      "updated_at": "2025-09-18T16:24:38.000000Z",
      "ativo": 1,
      "escala": "12x36 diurno",
      "contrato": "https://ws.ciaprimecare.com.br/storage/contratos/...",
      "premio": null,
      "contrato_assinado": 1,
      "checarLocalizacao": 0,
      "tem_curso_cia": null,
      "matricula": 131,
      "dependentes": [
        {
          "id": "uuid",
          "nome": "Nome do Dependente",
          "numero_celular": "(32) 99999-9999",
          "grau_parentesco": 1,
          "funcionario_id": "uuid",
          "tenant_id": 1,
          "created_at": "2020-08-04T03:00:00.000000Z",
          "updated_at": "2020-08-04T03:00:00.000000Z"
        }
      ],
      "funcao": {
        "id": "410350a1-19e1-438e-b58a-2a9585cc4-90",
        "nome": "Guardião",
        "eh_guardiao": 1,
        "created_at": null,
        "updated_at": null,
        "relationship_search": "nome"
      }
    }
  ],
  "total": 167,
  "per_page": 999999,
  "last_page": 1
}
```

**Campos Importantes:**
- `data`: Array com todos os funcionários ativos
- `data_nascimento`: Data de nascimento no formato `YYYY-MM-DD`
- `total`: Total de funcionários ativos (167 no momento da documentação)
- `per_page`: Limite por página (999999 = retorna todos de uma vez)
- `funcao.eh_guardiao`: Indica se o funcionário é um cuidador/guardião (1 = sim, 0 = não)
- `ativo`: Status do funcionário (1 = ativo, 0 = inativo)
- `matricula`: Número de matrícula do funcionário
- `dependentes`: Array de dependentes cadastrados

---

### Aniversariantes do Mês

**🎂 Como Funciona o Sistema de Aniversariantes:**

O sistema PrimeCare **NÃO possui um endpoint específico de filtro de aniversariantes do mês**. O funcionamento é:

1. O frontend chama `GET /api/funcionario/acessar/ativos` que retorna **TODOS** os funcionários ativos de uma vez (167 registros)
2. O frontend filtra localmente usando JavaScript baseado no campo `data_nascimento`
3. A filtragem por mês é feita comparando o mês da `data_nascimento` com o mês selecionado no dropdown da interface

**Para obter aniversariantes de um mês específico:**

Você precisa:
1. Chamar `GET /api/funcionario/acessar/ativos`
2. Filtrar os registros onde o mês de `data_nascimento` corresponde ao mês desejado

**Exemplo de filtro usando jq (linha de comando):**
```bash
# Obter aniversariantes de outubro (mês 10)
curl "https://ws.ciaprimecare.com.br/api/funcionario/acessar/ativos" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "token: SEU_TOKEN" \
  -H "Accept: application/json" | \
  jq '.data[] | select(.data_nascimento | contains("-10-")) | {nome, data_nascimento}'
```

**Resultado esperado para outubro/2025:**
```json
{
  "nome": "Adriana Aparecida Fernandes Ricardo",
  "data_nascimento": "1973-10-14"
}
{
  "nome": "Cleide Amaral de Olveira",
  "data_nascimento": "1978-10-31"
}
{
  "nome": "Elaine Cristina Da Silva Lima",
  "data_nascimento": "1971-10-23"
}
{
  "nome": "Elson Tiago de Souza",
  "data_nascimento": "1985-10-03"
}
{
  "nome": "Eunice Guimarães de Oliveira",
  "data_nascimento": "1971-10-28"
}
{
  "nome": "Letícia Nascimento Bergamini",
  "data_nascimento": "1993-10-23"
}
{
  "nome": "Mara Lucia de Sá Vargas",
  "data_nascimento": "1962-10-25"
}
{
  "nome": "Maria Stela da Silva",
  "data_nascimento": "1967-10-16"
}
{
  "nome": "Maristela Lourenço da Silva",
  "data_nascimento": "1985-10-12"
}
```

**Exemplo em Python:**
```python
import requests
from datetime import datetime

TOKEN = "seu_token_jwt"
headers = {
    "Authorization": f"Bearer {TOKEN}",
    "Accept": "application/json",
    "token": TOKEN
}

response = requests.get(
    "https://ws.ciaprimecare.com.br/api/funcionario/acessar/ativos",
    headers=headers
)

funcionarios = response.json()['data']

# Filtrar aniversariantes de outubro
mes_desejado = 10
aniversariantes = [
    f for f in funcionarios
    if datetime.strptime(f['data_nascimento'], '%Y-%m-%d').month == mes_desejado
]

for aniv in aniversariantes:
    print(f"{aniv['nome']} - {aniv['data_nascimento']}")
```

**Exemplo em JavaScript/Node.js:**
```javascript
const axios = require('axios');

const TOKEN = 'seu_token_jwt';
const headers = {
  'Authorization': `Bearer ${TOKEN}`,
  'Accept': 'application/json',
  'token': TOKEN
};

axios.get('https://ws.ciaprimecare.com.br/api/funcionario/acessar/ativos', { headers })
  .then(response => {
    const funcionarios = response.data.data;

    // Filtrar aniversariantes de outubro (mês 10)
    const mesDesejado = 10;
    const aniversariantes = funcionarios.filter(f => {
      const mes = new Date(f.data_nascimento).getMonth() + 1;
      return mes === mesDesejado;
    });

    aniversariantes.forEach(aniv => {
      console.log(`${aniv.nome} - ${aniv.data_nascimento}`);
    });
  });
```

---

### Outros Módulos

**⚠️ Em Investigação:**

Os seguintes módulos foram identificados no frontend mas seus endpoints ainda não foram mapeados:
- Assistidos (rota frontend: `/listar-assistidos`)
- Guardiões (rota frontend: `/listar-guardioes`)
- Contratos
- Escalas
- Candidatos
- Treinamentos
- Financeiro
- Comercial
- WhatsApp
- Recursos Humanos

Para mapear estes endpoints, utilize o script Playwright incluído neste repositório ou inspecione o tráfego de rede no navegador (DevTools).

---

## Arquitetura

**Frontend:** Angular (SPA)
- URL principal: `https://ciaprimecare.com.br/`
- Arquivos JS: `main.3c2fbc1dbd78d7a7.js`, `runtime.f4a74a3f27e728f1.js`, `polyfills.49a5ecaee1299690.js`
- Módulos carregados dinamicamente (lazy loading)
- Filtragem de dados feita no client-side

**Backend:** Laravel (API REST)
- URL da API: `https://ws.ciaprimecare.com.br/api/`
- Autenticação: JWT (tymon/jwt-auth)
- Sessões: Laravel Sessions (cookies)
- Estratégia: Retorna datasets completos, filtragem no frontend

**Servidor:** Apache/2.4.52 (Ubuntu)
**Certificado SSL:** Let's Encrypt (renovação automática)

---

## Notas de Segurança

⚠️ **IMPORTANTE - MODO SOMENTE LEITURA:**
- Esta API acessa o **sistema de produção**
- **JAMAIS** execute operações de escrita (POST/PUT/DELETE) sem autorização explícita
- Apenas consultas (GET) são permitidas para documentação
- Dados sensíveis de saúde (LGPD) - manter sigilo absoluto
- Não compartilhar tokens ou credenciais
- Tokens JWT possuem expiração (verificar campo `exp` no payload)
- Rate limit de 60 requisições (monitorar headers X-RateLimit-*)

---

## Códigos de Erro Comuns

**401 Unauthorized:**
```json
{
  "message": "Unauthenticated."
}
```
**Causa:** Token expirado ou inválido. Faça novo login.

**404 Not Found:**
```json
{
  "message": "Not Found"
}
```
**Causa:** Endpoint não existe ou rota incorreta.

**429 Too Many Requests:**
```json
{
  "message": "Too Many Attempts."
}
```
**Causa:** Rate limit excedido. Aguarde antes de fazer novas requisições.

---

## Ferramentas de Desenvolvimento

### Script Playwright para Captura de Requisições

Um script Python usando Playwright está disponível para automatizar login e capturar requisições de rede:

**Localização:** `./.tmp/capture_api.py` (temporário, não commitado)

**Uso:**
```bash
python capture_api.py
```

O script irá:
1. Fazer login automaticamente
2. Navegar para a página especificada
3. Capturar todas as requisições de API
4. Salvar screenshot e JSON das requisições em `./.tmp/`

---

## Checklist de Integração

- [x] Autenticação JWT implementada
- [x] Endpoint de aniversariantes documentado
- [ ] Endpoint de assistidos mapeado
- [ ] Endpoint de contratos mapeado
- [ ] Endpoint de escalas mapeado
- [ ] Webhook de notificações configurado
- [ ] Rate limiting tratado
- [ ] Renovação automática de token implementada
- [ ] Logs de auditoria configurados
- [ ] Tratamento de erros completo

---

## Recursos Adicionais

- **Credenciais de acesso:** Ver `atlas/dots/Acessos.md`
- **Contexto do cliente:** Ver `effort/on/Perfil do Cliente.md`
- **Integrações planejadas:** Ver `effort/on/Oportunidades.md`
- **Postman Collection:** (A criar)
- **Documentação Swagger:** Não disponível oficialmente

---

## Histórico de Mudanças

**2025-10-12:**
- ✅ Autenticação JWT documentada
- ✅ Endpoint `/funcionario/acessar/ativos` mapeado e testado
- ✅ Processo de obtenção de aniversariantes documentado
- ✅ Exemplos em Python, JavaScript e Bash adicionados
- ✅ Script Playwright criado para automação de captura

---

**Documentado por:** CODR Studio
**Projeto:** Cia Cuidadores - Transformação Digital
**Última validação:** 2025-10-12 16:00 UTC
