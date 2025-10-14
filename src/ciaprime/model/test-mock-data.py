#!/usr/bin/env python3
"""
Script de teste para validar os dados mock do CiaPrime
Uso: python test-mock-data.py
"""

import json
from pathlib import Path
from datetime import datetime

# Cores para output
class Colors:
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    RED = '\033[91m'
    CYAN = '\033[96m'
    RESET = '\033[0m'
    BOLD = '\033[1m'

def print_header(text):
    print(f"\n{Colors.CYAN}{Colors.BOLD}{text}{Colors.RESET}")

def print_success(text):
    print(f"{Colors.GREEN}✓{Colors.RESET} {text}")

def print_warning(text):
    print(f"{Colors.YELLOW}⚠{Colors.RESET} {text}")

def print_error(text):
    print(f"{Colors.RED}✗{Colors.RESET} {text}")

def print_info(text):
    print(f"  {text}")

def main():
    print_header("🧪 Teste de Dados Mock - CiaPrime")

    # Carregar dados
    mock_file = Path(__file__).parent / "mock-database.json"

    try:
        with open(mock_file, 'r', encoding='utf-8') as f:
            db = json.load(f)
        print_success(f"Arquivo carregado: {mock_file.name}")
    except Exception as e:
        print_error(f"Erro ao carregar arquivo: {e}")
        return False

    # Estatísticas gerais
    print_header("📊 Estatísticas Gerais")

    total_docs = 0
    for collection_name in db.keys():
        if collection_name != "info" and isinstance(db[collection_name], list):
            count = len(db[collection_name])
            total_docs += count
            if count > 0:
                print_info(f"{collection_name}: {count} documentos")

    print_success(f"Total: {total_docs} documentos em {len([k for k in db.keys() if k != 'info'])} collections")

    # Validar estrutura de cada solução
    print_header("🎯 Validação por Solução")

    # 1. Recrutamento Automatizado
    print("\n1️⃣  Recrutamento Automatizado + Memória de Entrevista")

    candidatos = db.get("candidatos", [])
    entrevistas = db.get("entrevistas", [])
    interacoes = db.get("interacoes_whatsapp", [])

    if candidatos:
        c = candidatos[0]
        print_success(f"Candidato: {c['nome']} (score: {c['score_confianca']}%)")
        print_info(f"  Status: {c['status']}, Convocado: {c['convocado']}")
        print_info(f"  Experiência: {c['experiencia']['anos_total']} anos")
    else:
        print_error("Nenhum candidato encontrado")

    if entrevistas:
        e = entrevistas[0]
        print_success(f"Entrevista: {e['status']} - {e['resultado']}")
        print_info(f"  Soft skills score: {e['analise_ia']['soft_skills']['score_total']}")
        print_info(f"  Green flags: {len(e['analise_ia']['green_flags'])}")
    else:
        print_error("Nenhuma entrevista encontrada")

    if interacoes:
        print_success(f"Interações WhatsApp: {len(interacoes)} mensagens")
        for msg in interacoes:
            print_info(f"  • {msg['tipo']}: {'respondida' if msg.get('respondida') else 'enviada'}")
    else:
        print_error("Nenhuma interação WhatsApp encontrada")

    # 2. Humanização de Relatórios
    print("\n2️⃣  Humanização de Relatórios")

    relatorios = db.get("relatorios", [])
    if relatorios:
        print_success(f"{len(relatorios)} relatórios")
        for r in relatorios:
            print_info(f"  • {r['data_plantao']}: {r['status']}")
            if r.get('alertas_detectados'):
                print_warning(f"    Alertas: {len(r['alertas_detectados'])}")
                for alerta in r['alertas_detectados']:
                    print_info(f"      - {alerta['tipo']} ({alerta['severidade']})")
    else:
        print_error("Nenhum relatório encontrado")

    # 3. Assistente de Expectativas
    print("\n3️⃣  Assistente de Expectativas Inteligente")

    expectativas = db.get("expectativas", [])
    registros = db.get("registros_expectativas", [])
    comportamento = db.get("comportamento_guardiao", [])

    if expectativas:
        print_success(f"{len(expectativas)} expectativas configuradas")
        for exp in expectativas:
            print_info(f"  • {exp['nome']}: tolerância {exp['tolerancia_minutos']}min")

    if comportamento:
        print_success(f"{len(comportamento)} guardiões monitorados")
        for comp in comportamento:
            nivel_emoji = {"verde": "🟢", "amarelo": "🟡", "vermelho": "🔴"}
            print_info(f"  {nivel_emoji.get(comp['nivel'], '⚪')} {comp['nivel']}: {comp['pct_falha']}% falha")
    else:
        print_error("Nenhum comportamento registrado")

    # 4. Matching Inteligente
    print("\n4️⃣  Matching Inteligente")

    assistidos = db.get("assistidos", [])
    matching = db.get("analises_matching", [])

    if assistidos:
        a = assistidos[0]
        print_success(f"Assistido: {a['nome']}, {a['idade']} anos")
        print_info(f"  Condições: {', '.join(a['condicoes_saude'])}")

    if matching:
        m = matching[0]
        print_success(f"Análise de matching: {m['status']}")
        print_info(f"  Candidatos analisados: {m['processamento']['candidatos_analisados']}")
        print_info(f"  Elegíveis: {m['processamento']['candidatos_elegiveis']}")
        if m.get('resultados'):
            best = m['resultados'][0]
            print_info(f"  Melhor match: score {best['score_total']}%")
    else:
        print_error("Nenhuma análise de matching encontrada")

    # 5. Dashboard Analítico
    print("\n5️⃣  Dashboard Analítico + Chat IA")

    metricas = db.get("metricas_dashboard", [])
    insights = db.get("insights_ia", [])
    conversas = db.get("conversas_chat", [])

    if metricas:
        m = metricas[0]
        print_success(f"Métricas do dia {m['data']}")
        print_info(f"  Currículos: {m['recrutamento']['curriculos_cadastrados']}")
        print_info(f"  Entrevistas: {m['recrutamento']['entrevistas_realizadas']}")
        print_info(f"  Taxa no-show: {m['recrutamento']['taxa_no_show']*100:.1f}%")

    if insights:
        print_success(f"{len(insights)} insights gerados pela IA")
        for ins in insights:
            emoji = {"critica": "🔴", "media": "🟡", "baixa": "🟢"}
            print_info(f"  {emoji.get(ins['severidade'], '⚪')} {ins['titulo']}")

    if conversas:
        conv = conversas[0]
        print_success(f"Conversa: {len(conv['mensagens'])} mensagens")

    # 6. Plataforma de Gestão
    print("\n6️⃣  Plataforma de Gestão")

    notificacoes = db.get("notificacoes", [])
    fila = db.get("fila_aprovacoes", [])
    usuarios = db.get("usuarios", [])

    if notificacoes:
        print_success(f"{len(notificacoes)} notificações")
        for not_ in notificacoes:
            emoji = {"critica": "🔴", "media": "🟡", "baixa": "🟢"}
            lida = "✓ lida" if not_.get('lida') else "não lida"
            print_info(f"  {emoji.get(not_['severidade'], '⚪')} {not_['tipo']}: {lida}")

    if fila:
        print_success(f"{len(fila)} itens na fila de aprovações")
        for item in fila:
            emoji = {"critica": "🔴", "media": "🟡", "baixa": "🟢"}
            print_info(f"  {emoji.get(item['severidade'], '⚪')} {item['tipo']}: {item['status']}")

    if usuarios:
        print_success(f"{len(usuarios)} usuários")
        for user in usuarios:
            print_info(f"  • {user['nome']} ({user['role']})")

    # Validações de integridade
    print_header("🔍 Validações de Integridade")

    # Candidato → Entrevista → Funcionário
    if candidatos and entrevistas:
        cand_id = candidatos[0]['_id']
        entrevista_match = any(e['candidato_id'] == cand_id for e in entrevistas)
        if entrevista_match:
            print_success("Relacionamento candidato → entrevista: OK")
        else:
            print_warning("Candidato sem entrevista associada")

    funcionarios = db.get("funcionarios", [])
    if funcionarios and candidatos:
        func = funcionarios[0]
        cand_match = any(c['_id'] == func['candidato_id'] for c in candidatos)
        if cand_match:
            print_success("Relacionamento funcionário → candidato: OK")
        else:
            print_warning("Funcionário sem candidato associado")

    # Assistido → Relatório
    if assistidos and relatorios:
        asst_id = assistidos[0]['_id']
        rel_match = any(r['assistido_id'] == asst_id for r in relatorios)
        if rel_match:
            print_success("Relacionamento assistido → relatório: OK")
        else:
            print_warning("Assistido sem relatório associado")

    # Funcionário → Relatório
    if funcionarios and relatorios:
        func_id = funcionarios[0]['_id']
        rel_match = any(r['funcionario_id'] == func_id for r in relatorios)
        if rel_match:
            print_success("Relacionamento funcionário → relatório: OK")
        else:
            print_warning("Funcionário sem relatório associado")

    # Resumo final
    print_header("✨ Resultado do Teste")

    collections_ok = 0
    collections_total = 17

    for collection_name in ["candidatos", "entrevistas", "interacoes_whatsapp",
                            "assistidos", "funcionarios", "relatorios",
                            "expectativas", "registros_expectativas", "comportamento_guardiao",
                            "analises_matching", "metricas_dashboard", "insights_ia", "conversas_chat",
                            "notificacoes", "fila_aprovacoes", "audit_logs", "usuarios"]:
        if db.get(collection_name) and len(db[collection_name]) > 0:
            collections_ok += 1

    print_success(f"Collections com dados: {collections_ok}/{collections_total}")
    print_success(f"Total de documentos: {total_docs}")

    if collections_ok >= 15:  # 85% das collections
        print(f"\n{Colors.GREEN}{Colors.BOLD}✓ Dados mock validados com sucesso!{Colors.RESET}")
        print_info("Os dados estão prontos para uso em demos e desenvolvimento.")
        return True
    else:
        print(f"\n{Colors.YELLOW}{Colors.BOLD}⚠ Validação parcial{Colors.RESET}")
        print_info(f"Apenas {collections_ok} de {collections_total} collections têm dados.")
        return False

if __name__ == "__main__":
    import sys
    success = main()
    sys.exit(0 if success else 1)
