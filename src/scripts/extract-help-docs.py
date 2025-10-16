#!/usr/bin/env python3
"""
Script para extrair documentação de páginas React e popular coleção help_docs no MongoDB.

Extrai conteúdo de componentes Hero, Section, e outros textos das páginas React.
"""

import os
import re
import json
from pathlib import Path
from datetime import datetime
from typing import List, Dict, Any

# Caminho base do projeto
BASE_DIR = Path(__file__).resolve().parent.parent
PAGES_DIR = BASE_DIR / "dashboard" / "src" / "pages"
OUTPUT_FILE = BASE_DIR / ".tmp" / "help_docs_extracted.json"


def extract_hero_content(content: str) -> Dict[str, str]:
    """Extrai conteúdo do componente Hero."""
    hero_match = re.search(
        r'<Hero[^>]*\n\s+subtitle="([^"]*)"[^>]*\n\s+title="([^"]*)"[^>]*\n\s+description="([^"]*)"',
        content,
        re.MULTILINE
    )

    if hero_match:
        return {
            "subtitle": hero_match.group(1),
            "title": hero_match.group(2),
            "description": hero_match.group(3)
        }
    return {}


def extract_sections(content: str) -> List[Dict[str, str]]:
    """Extrai títulos e subtítulos de Sections."""
    sections = []
    section_matches = re.finditer(
        r'<Section[^>]*\n(?:\s+id="([^"]*)"\n)?(?:\s+title="([^"]*)"\n)?(?:\s+subtitle="([^"]*)"\n)?',
        content,
        re.MULTILINE
    )

    for match in section_matches:
        section = {}
        if match.group(1):  # id
            section["id"] = match.group(1)
        if match.group(2):  # title
            section["title"] = match.group(2)
        if match.group(3):  # subtitle
            section["subtitle"] = match.group(3)

        if section:
            sections.append(section)

    return sections


def extract_text_content(content: str) -> List[str]:
    """Extrai textos longos de parágrafos e descrições."""
    texts = []

    # Extrai textos de tags <p>
    p_matches = re.finditer(r'<p[^>]*className="[^"]*text-[^"]*">([^<]+)</p>', content)
    for match in p_matches:
        text = match.group(1).strip()
        if len(text) > 30:  # Apenas textos substanciais
            texts.append(text)

    # Extrai description de FeatureCard
    feature_matches = re.finditer(r'description="([^"]+)"', content)
    for match in feature_matches:
        text = match.group(1).strip()
        if len(text) > 30:
            texts.append(text)

    return texts


def generate_keywords(content: Dict[str, Any]) -> List[str]:
    """Gera keywords baseado no conteúdo extraído."""
    keywords = set()

    # Texto completo para análise
    full_text = " ".join([
        content.get("title", ""),
        content.get("description", ""),
        " ".join(content.get("texts", []))
    ]).lower()

    # Keywords comuns do domínio
    domain_keywords = [
        "recrutamento", "candidato", "entrevista", "whatsapp", "ia", "automação",
        "relatório", "cuidador", "guardião", "assistido", "dashboard", "análise",
        "notificação", "alerta", "ponto", "expectativa", "matching", "chat",
        "plataforma", "gestão", "primeCare", "api", "agente", "bot"
    ]

    for keyword in domain_keywords:
        if keyword in full_text:
            keywords.add(keyword)

    # Adiciona palavras do título
    if "title" in content:
        words = re.findall(r'\b\w{4,}\b', content["title"].lower())
        keywords.update(words[:5])  # Max 5 palavras do título

    return list(keywords)


def get_category(file_path: str) -> str:
    """Determina categoria baseado no caminho do arquivo."""
    path_lower = file_path.lower()

    if "admin" in path_lower:
        return "admin"
    elif "dashboard" in path_lower:
        return "dashboard"
    elif "settings" in path_lower or "config" in path_lower:
        return "configuracao"
    elif "home" in path_lower:
        return "funcionalidade"
    else:
        return "funcionalidade"


def get_url_from_filename(filename: str) -> str:
    """Converte nome de arquivo em URL."""
    # Remove .tsx e converte CamelCase para kebab-case
    name = filename.replace(".tsx", "")

    # Casos especiais
    url_map = {
        "Home": "/",
        "RecrutamentoAutomatizado": "/recrutamento-automatizado",
        "MemoriaDeEntrevista": "/memoria-de-entrevista",
        "DashboardAnalitico": "/dashboard-analitico",
        "ChatAnaliticoComIA": "/chat-analitico-com-ia",
        "HumanizacaoDeRelatorios": "/humanizacao-de-relatorios",
        "AssistenteDeExpectativasInteligente": "/assistente-de-expectativas-inteligente",
        "MatchingInteligenteCandidatoAssistido": "/matching-inteligente-candidato-assistido",
        "PlataformaDeGestaoParaOCiaPrime": "/plataforma-de-gestao-para-o-ciaprime",
        "Agentes": "/agentes",
        "Inventario": "/inventario",
        "AnaliseDeEntrevista": "/analise-de-entrevista",
        "DashboardPage": "/dashboard",
        "NotificationsPage": "/dashboard/notifications",
        "QueuePage": "/dashboard/queue",
        "ChatPage": "/dashboard/chat",
        "SettingsPage": "/configuracoes"
    }

    return url_map.get(name, f"/{name.lower()}")


def extract_page_content(file_path: Path) -> Dict[str, Any]:
    """Extrai todo conteúdo relevante de uma página."""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    hero = extract_hero_content(content)
    sections = extract_sections(content)
    texts = extract_text_content(content)

    # Monta conteúdo estruturado
    page_data = {
        "file": str(file_path.relative_to(BASE_DIR)),
        "filename": file_path.name,
        "title": hero.get("title", ""),
        "subtitle": hero.get("subtitle", ""),
        "description": hero.get("description", ""),
        "sections": sections,
        "texts": texts[:10],  # Limita a 10 primeiros textos
        "url": get_url_from_filename(file_path.name),
        "categoria": get_category(str(file_path))
    }

    # Gera keywords
    page_data["keywords"] = generate_keywords(page_data)

    return page_data


def create_help_doc(page_data: Dict[str, Any]) -> Dict[str, Any]:
    """Cria documento help_docs a partir dos dados da página."""

    # Monta conteúdo consolidado
    conteudo_parts = []

    if page_data["title"]:
        conteudo_parts.append(f"# {page_data['title']}")

    if page_data["subtitle"]:
        conteudo_parts.append(f"**{page_data['subtitle']}**")

    if page_data["description"]:
        conteudo_parts.append(page_data["description"])

    # Adiciona seções
    for section in page_data["sections"]:
        if "title" in section:
            conteudo_parts.append(f"\n## {section['title']}")
        if "subtitle" in section:
            conteudo_parts.append(section["subtitle"])

    # Adiciona textos relevantes
    if page_data["texts"]:
        conteudo_parts.append("\n### Detalhes")
        conteudo_parts.extend(page_data["texts"][:5])

    conteudo = "\n\n".join(conteudo_parts)

    return {
        "_id": f"help_{page_data['filename'].replace('.tsx', '').lower()}",
        "titulo": page_data["title"] or page_data["filename"].replace(".tsx", ""),
        "descricao": page_data["description"] or page_data["subtitle"] or "",
        "conteudo": conteudo,
        "keywords": page_data["keywords"],
        "categoria": page_data["categoria"],
        "url": page_data["url"],
        "secao": page_data["subtitle"] or "",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat()
    }


def main():
    """Processa todas as páginas e gera arquivo JSON."""
    print("🔍 Extraindo documentação das páginas React...")

    # Encontra todos arquivos .tsx
    tsx_files = list(PAGES_DIR.rglob("*.tsx"))

    # Filtra apenas páginas principais (exclui layouts e componentes auxiliares)
    page_files = [
        f for f in tsx_files
        if not any(x in str(f) for x in ["Layout", "sections"])
    ]

    print(f"📄 Encontradas {len(page_files)} páginas")

    # Extrai conteúdo de cada página
    help_docs = []
    for file_path in page_files:
        print(f"  ➜ Processando {file_path.name}...")
        try:
            page_data = extract_page_content(file_path)
            help_doc = create_help_doc(page_data)
            help_docs.append(help_doc)
        except Exception as e:
            print(f"    ⚠️  Erro ao processar {file_path.name}: {e}")

    # Cria diretório .tmp se não existir
    OUTPUT_FILE.parent.mkdir(exist_ok=True)

    # Salva resultado
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(help_docs, f, ensure_ascii=False, indent=2)

    print(f"\n✅ Extração concluída!")
    print(f"📊 Total de documentos: {len(help_docs)}")
    print(f"💾 Arquivo salvo em: {OUTPUT_FILE.relative_to(BASE_DIR)}")
    print(f"\n📌 Próximo passo: Popular MongoDB com esses dados")


if __name__ == "__main__":
    main()
