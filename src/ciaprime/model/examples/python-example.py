#!/usr/bin/env python3
"""
Exemplos de uso do modelo MongoDB CiaPrime em Python

Instalar dependências:
    pip install pymongo

Executar:
    python python-example.py
"""

from pymongo import MongoClient
from datetime import datetime, timedelta
from typing import List, Dict

MONGODB_URI = "mongodb://localhost:27017"
DATABASE_NAME = "ciaprime_demo"


def exemplos():
    client = MongoClient(MONGODB_URI)
    db = client[DATABASE_NAME]

    print("✅ Conectado ao MongoDB\n")

    try:
        # ========================================
        # 1. RECRUTAMENTO AUTOMATIZADO
        # ========================================
        print("📋 1. Buscar candidatos aprovados para convocar\n")

        candidatos = list(db.candidatos.find({
            "status": "aprovado",
            "convocado": False,
            "score_confianca": {"$gte": 80}
        }))

        print(f"   Encontrados {len(candidatos)} candidatos")
        for c in candidatos:
            print(f"   - {c['nome']} (score: {c['score_confianca']}%)")
        print()

        # ========================================
        # 2. MATCHING INTELIGENTE
        # ========================================
        print("🎯 2. Buscar candidatos para assistido com Alzheimer no Centro\n")

        candidatos_match = list(db.candidatos.find({
            "status": "aprovado",
            "experiencia.areas": "Alzheimer",
            "endereco.bairro": "Centro",
            "disponibilidade.inicio_imediato": True
        }))

        print(f"   Encontrados {len(candidatos_match)} candidatos elegíveis")
        for c in candidatos_match:
            print(f"   - {c['nome']} ({c['experiencia']['anos_total']} anos exp.)")
        print()

        # ========================================
        # 3. HUMANIZAÇÃO DE RELATÓRIOS
        # ========================================
        print("📝 3. Relatórios aguardando revisão humana\n")

        relatorios = list(db.relatorios.find({
            "status": "aguardando_revisao",
            "validacao.tentativa": {"$gte": 2}
        }))

        print(f"   {len(relatorios)} relatórios precisam de atenção")
        for r in relatorios:
            print(f"   - Assistido: {r['assistido_id']} ({r['validacao']['tentativa']} tentativas)")
        print()

        # ========================================
        # 4. ASSISTENTE DE EXPECTATIVAS
        # ========================================
        print("⚠️  4. Guardiões em risco de perder prêmio\n")

        comportamentos = list(db.comportamento_guardiao.find({
            "nivel": "vermelho",
            "pct_falha": {"$gte": 50}
        }))

        print(f"   {len(comportamentos)} guardiões em nível vermelho")

        for comp in comportamentos:
            funcionario = db.funcionarios.find_one({"_id": comp["funcionario_id"]})
            expectativa = db.expectativas.find_one({"_id": comp["expectativa_id"]})

            nome = funcionario["nome"] if funcionario else comp["funcionario_id"]
            exp_nome = expectativa["nome"] if expectativa else comp["expectativa_id"]

            print(f"   - {nome}: {comp['pct_falha']}% falha em \"{exp_nome}\"")
        print()

        # ========================================
        # 5. DASHBOARD ANALÍTICO
        # ========================================
        print("📊 5. Métricas da última semana\n")

        data_limite = datetime.now() - timedelta(days=7)

        metricas = list(db.metricas_dashboard.aggregate([
            {
                "$match": {
                    "data": {"$gte": data_limite.isoformat()},
                    "periodo": "dia"
                }
            },
            {
                "$group": {
                    "_id": None,
                    "curriculos_total": {"$sum": "$recrutamento.curriculos_cadastrados"},
                    "entrevistas_total": {"$sum": "$recrutamento.entrevistas_realizadas"},
                    "taxa_no_show_media": {"$avg": "$recrutamento.taxa_no_show"},
                    "adesao_ponto_media": {"$avg": "$ponto.adesao_pct"}
                }
            }
        ]))

        if metricas:
            m = metricas[0]
            print(f"   Currículos: {m['curriculos_total']}")
            print(f"   Entrevistas: {m['entrevistas_total']}")
            print(f"   Taxa no-show média: {m['taxa_no_show_media'] * 100:.1f}%")
            print(f"   Adesão ponto média: {m['adesao_ponto_media'] * 100:.1f}%")
        else:
            print("   Sem métricas disponíveis para a última semana")
        print()

        # ========================================
        # 6. INSIGHTS PROATIVOS
        # ========================================
        print("💡 6. Insights não visualizados\n")

        insights = list(db.insights_ia.find({
            "visualizado": False
        }).sort([("severidade", -1), ("data_geracao", -1)]))

        print(f"   {len(insights)} insights pendentes")
        for i in insights:
            emoji = "🔴" if i["severidade"] == "critica" else "🟡" if i["severidade"] == "media" else "🔵"
            print(f"   {emoji} {i['titulo']}")
        print()

        # ========================================
        # 7. FILA DE APROVAÇÕES
        # ========================================
        print("✅ 7. Itens na fila de aprovações\n")

        fila = list(db.fila_aprovacoes.find({
            "status": "pendente"
        }).sort([("severidade", -1), ("prazo_timeout", 1)]))

        print(f"   {len(fila)} itens aguardando ação")
        for item in fila:
            prazo = datetime.fromisoformat(item["prazo_timeout"].replace("Z", "+00:00"))
            minutos = int((prazo - datetime.now()).total_seconds() / 60)

            emoji = "🔴" if item["severidade"] == "critica" else "🟡" if item["severidade"] == "media" else "🟢"
            print(f"   {emoji} {item['tipo']}: {item['titulo']} ({minutos} min restantes)")
        print()

        # ========================================
        # 8. ANÁLISE HISTÓRICA
        # ========================================
        print("📈 8. Histórico de entrevistas por resultado\n")

        historico = list(db.entrevistas.aggregate([
            {
                "$group": {
                    "_id": "$resultado",
                    "total": {"$sum": 1},
                    "duracao_media": {"$avg": "$duracao_minutos"}
                }
            },
            {"$sort": {"total": -1}}
        ]))

        for h in historico:
            resultado = h["_id"] or "Sem resultado"
            duracao = f"{h['duracao_media']:.1f}min" if h.get("duracao_media") else "N/A"
            print(f"   {resultado}: {h['total']} entrevistas (média {duracao})")
        print()

        # ========================================
        # 9. EXEMPLO DE INSERÇÃO
        # ========================================
        print("➕ 9. Exemplo de inserção de novo candidato\n")

        novo_candidato = {
            "_id": "cand_demo_001",
            "nome": "João Demo",
            "telefone": "+5532999990000",
            "email": "joao.demo@example.com",
            "status": "novo",
            "convocado": False,
            "score_confianca": 85,
            "canal_origem": "Facebook",
            "created_at": datetime.utcnow().isoformat() + "Z"
        }

        # Verificar se já existe
        existing = db.candidatos.find_one({"_id": novo_candidato["_id"]})

        if not existing:
            db.candidatos.insert_one(novo_candidato)
            print(f"   ✅ Candidato '{novo_candidato['nome']}' inserido com sucesso")
        else:
            print(f"   ℹ️  Candidato já existe no banco")
        print()

        # ========================================
        # 10. EXEMPLO DE ATUALIZAÇÃO
        # ========================================
        print("✏️  10. Exemplo de atualização de candidato\n")

        result = db.candidatos.update_one(
            {"_id": "cand_demo_001"},
            {
                "$set": {
                    "status": "em_analise",
                    "updated_at": datetime.utcnow().isoformat() + "Z"
                }
            }
        )

        if result.matched_count > 0:
            print(f"   ✅ Candidato atualizado (modified: {result.modified_count})")
        else:
            print(f"   ℹ️  Candidato não encontrado")
        print()

    except Exception as error:
        print(f"❌ Erro: {error}")
    finally:
        client.close()
        print("🔌 Conexão fechada")


if __name__ == "__main__":
    exemplos()
