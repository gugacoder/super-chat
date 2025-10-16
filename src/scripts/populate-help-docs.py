#!/usr/bin/env python3
"""
Script para popular a coleção help_docs no MongoDB com dados extraídos.

Lê o arquivo JSON gerado por extract-help-docs.py e insere no MongoDB.
"""

import json
import os
from pathlib import Path
from pymongo import MongoClient, errors
from pymongo.collection import Collection
from typing import List, Dict, Any


# Caminho base do projeto
BASE_DIR = Path(__file__).resolve().parent.parent
INPUT_FILE = BASE_DIR / ".tmp" / "help_docs_extracted.json"

# Configurações MongoDB (via env vars ou defaults)
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
MONGO_DB = os.getenv("MONGO_DB", "ciacuidadores")
MONGO_COLLECTION = "help_docs"


def connect_mongodb() -> Collection:
    """Conecta ao MongoDB e retorna a coleção help_docs."""
    try:
        client = MongoClient(MONGO_URI)
        # Testa conexão
        client.server_info()
        print(f"✅ Conectado ao MongoDB: {MONGO_URI}")

        db = client[MONGO_DB]
        collection = db[MONGO_COLLECTION]

        return collection

    except errors.ServerSelectionTimeoutError as e:
        print(f"❌ Erro ao conectar no MongoDB: {e}")
        print(f"   URI: {MONGO_URI}")
        print(f"   Verifique se o MongoDB está rodando e acessível")
        raise
    except Exception as e:
        print(f"❌ Erro inesperado ao conectar: {e}")
        raise


def create_indexes(collection: Collection):
    """Cria indexes na coleção para busca eficiente."""
    print("📊 Criando índices...")

    # Índice de texto para busca full-text
    try:
        collection.create_index([
            ("titulo", "text"),
            ("descricao", "text"),
            ("conteudo", "text"),
            ("keywords", "text")
        ], name="text_search_index")
        print("  ✓ Índice de texto criado")
    except errors.OperationFailure as e:
        print(f"  ⚠️  Índice de texto já existe ou erro: {e}")

    # Índices simples
    collection.create_index("keywords")
    collection.create_index("categoria")
    collection.create_index("url")
    print("  ✓ Índices simples criados")


def populate_collection(collection: Collection, docs: List[Dict[str, Any]]):
    """Popula a coleção com os documentos."""
    print(f"\n📝 Inserindo {len(docs)} documentos...")

    # Limpa coleção existente
    result = collection.delete_many({})
    print(f"  🗑️  Removidos {result.deleted_count} documentos antigos")

    # Insere novos documentos
    try:
        result = collection.insert_many(docs, ordered=False)
        print(f"  ✅ {len(result.inserted_ids)} documentos inseridos com sucesso!")
    except errors.BulkWriteError as e:
        # Pode ter duplicatas, mas continua
        print(f"  ⚠️  Alguns documentos não foram inseridos: {e.details}")
        print(f"  ✅ {e.details.get('nInserted', 0)} documentos inseridos")


def verify_data(collection: Collection):
    """Verifica os dados inseridos."""
    print("\n🔍 Verificando dados...")

    total = collection.count_documents({})
    print(f"  📊 Total de documentos: {total}")

    # Mostra amostra
    sample = collection.find_one()
    if sample:
        print(f"  📄 Exemplo de documento:")
        print(f"     ID: {sample['_id']}")
        print(f"     Título: {sample['titulo']}")
        print(f"     Keywords: {', '.join(sample['keywords'][:5])}")
        print(f"     URL: {sample['url']}")

    # Estatísticas por categoria
    pipeline = [
        {"$group": {"_id": "$categoria", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ]
    categories = list(collection.aggregate(pipeline))
    print(f"\n  📊 Documentos por categoria:")
    for cat in categories:
        print(f"     {cat['_id']}: {cat['count']}")


def test_search(collection: Collection):
    """Testa busca de texto."""
    print("\n🔎 Testando busca...")

    # Teste 1: Busca por keyword
    query = "recrutamento"
    results = list(collection.find(
        {"keywords": query},
        {"titulo": 1, "url": 1}
    ).limit(3))

    print(f"\n  Busca por keyword '{query}':")
    for doc in results:
        print(f"    • {doc['titulo']} → {doc['url']}")

    # Teste 2: Busca full-text
    query_text = "candidato entrevista"
    results = list(collection.find(
        {"$text": {"$search": query_text}},
        {"titulo": 1, "url": 1, "score": {"$meta": "textScore"}}
    ).sort([("score", {"$meta": "textScore"})]).limit(3))

    print(f"\n  Busca full-text '{query_text}':")
    for doc in results:
        print(f"    • {doc['titulo']} → {doc['url']}")


def main():
    """Função principal."""
    print("=" * 60)
    print("🚀 POPULANDO HELP_DOCS NO MONGODB")
    print("=" * 60)

    # Verifica se arquivo existe
    if not INPUT_FILE.exists():
        print(f"❌ Arquivo não encontrado: {INPUT_FILE}")
        print("   Execute primeiro: python src/scripts/extract-help-docs.py")
        return

    # Carrega dados
    print(f"\n📖 Lendo dados de {INPUT_FILE.relative_to(BASE_DIR)}...")
    with open(INPUT_FILE, 'r', encoding='utf-8') as f:
        docs = json.load(f)
    print(f"  ✅ {len(docs)} documentos carregados")

    # Conecta ao MongoDB
    collection = connect_mongodb()

    # Cria índices
    create_indexes(collection)

    # Popula coleção
    populate_collection(collection, docs)

    # Verifica dados
    verify_data(collection)

    # Testa busca
    test_search(collection)

    print("\n" + "=" * 60)
    print("✨ CONCLUÍDO!")
    print("=" * 60)
    print(f"\n💡 Próximo passo:")
    print(f"   Adicionar tool help_search_tool ao workflow n8n")
    print(f"   para permitir buscas nesta coleção")


if __name__ == "__main__":
    main()
