Pronto
| **QueryDatabase** | **DADOS** brutos, registros, números, métricas e entidades. | Sim (\`type: dataset\`) | Não |
| **SearchKB** | **CONCEITOS**, definições, políticas, procedimentos e regras internas. | Sim (\`type: knowledge\`) | Não |
| **WriteMarkdown** | **Redige e compila** o conteúdo final da resposta, integrando todos os recursos. | Não | Sim |
| **SendEmail** | Envia notificação por e-mail ou relatórios compilados. | Não | Não |

Criar
| **DataProcessor** | **Transforma, agrega e calcula** dados brutos (Ex: médias, desvios, agrupamento). | Sim (\`type: dataset\`) | Sim (dataset) |
| **CreateChart** | Gera URLs de **gráficos** para o markdown (visualização de dados processados). | Não | Sim (dataset) |
| **WriteArtifact** | **Renderiza artefatos** anexados à tarefa (PDF, CSV, Markdown separado, etc.). | Não | Sim |
| **WebSearch** | Pesquisa Google (notícias, legislação, contexto externo). | Sim (\`type: websurvey\`) | Não |
| **Think** | Ajusta o plano em tempo de execução. | Não | Sim |

Criar/Fundir
| **InsightGenerator** | **Analisa** dados e conhecimento para **extrair conclusões, padrões e anomalias**. | Sim (\`type: knowledge\`) | Sim (dataset, knowledge) |
| **Insight** | **Gera insights profundos** sobre a requisição do cliente, identificando implicações estratégicas e oportunidades. | Sim (\`type: knowledge\`) | Sim (dataset, knowledge) |
