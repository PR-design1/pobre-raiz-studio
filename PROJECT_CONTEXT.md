# PROJECT_CONTEXT — Pobre Raiz Studio
> Resumo para iniciar sessões de desenvolvimento (14.28). **Não substitui a Bíblia Oficial** (`docs/BIBLIA_OFICIAL_POBRE_RAIZ.md`). Atualizado em 27/11/2026.

## Identidade
- **Pobre Raiz — Finanças sem frescura!** Canal do YouTube (também TikTok e Instagram) de comédia educativa em animação cartoon 2D, em português brasileiro.
- Histórias fictícias do cotidiano brasileiro: problema → decisão → consequência → descoberta → solução → transformação.
- Nunca humilhar quem é pobre ou está endividado. Nunca prometer enriquecimento. Todo número tem que estar correto, com fonte e data quando for dado real.

## Regra absoluta
**NENHUM PERSONAGEM FALA** no Universo Pobre Raiz. Sem diálogos, balões de fala, lip-sync ou vozes de personagem. Só um **narrador externo** em 3ª pessoa: a voz clonada do criador no ElevenLabs.
**Exceção (D13/D14):** na linha **Causos do Dinheiro**, falas **curtas** de personagens são permitidas quando necessário (até ~8 palavras, 2–3 por episódio), com vozes prontas do ElevenLabs (uma fixa por personagem). A voz do criador é só do narrador.

## Personagens oficiais (referências em `assets/references/characters/`)
| ID | Papel | Marca visual |
|---|---|---|
| ze_raiz | Protagonista / mascote | Boné verde de aba lateral, camiseta laranja, calça azul-escura, óculos escuros removíveis |
| dona_raiz | Esposa, planejamento | Rabo de cavalo castanho, camiseta amarela, brincos amarelos, jeans |
| sr_juros | Antagonista, crédito caro | Terno roxo, gravata amarela, cabelo preto para trás, sem bigode |
| juninho_ostentacao | Melhor amigo, consumismo | Boné vermelho para trás, camiseta azul, corrente dourada |
| seu_real | Mentor | Calvo com laterais grisalhas, bigode, óculos redondos, suéter verde, caderno |
| jureco | A dívida (monstrinho) | Vermelho redondo, chifres e barriga amarelos, cauda de seta; 5 tamanhos (0 a 4) que seguem o saldo devedor |

## Identidade visual
- Paleta oficial (14.13): verde #168A55 · laranja #FF902F · amarelo #FFD447 · azul-claro #69C5E8 · creme #FFF4DF · vermelho #EF3434 · roxo #7952B3 · marrom #8B5E3C · azul-escuro #243B53 · branco #FFFFFF · preto #161616.
- **D1:** personagens na paleta oficial (o mapeamento está na Bíblia).
- Fontes: Fredoka, Baloo 2, Nunito ExtraBold.
- Fundos claros como padrão; fundo escuro só de forma pontual.

## Arquitetura técnica (Cap. 13)
- React + Remotion + TypeScript + SVG + JSON; FFmpeg embutido no Remotion.
- Alvo: notebook Windows (Dell Inspiron 15 3530 · i5-1334U · 16 GB · Iris Xe · ~216 GB livres). O desenvolvimento do Claude é feito na nuvem (Linux).
- 30 fps; 1080×1920 (Shorts) e 1920×1080; MP4 H.264 + AAC 48 kHz estéreo; mix ≈ −14 LUFS.
- A animação é sempre uma função do número do quadro. Valores financeiros entram como dados (`financial_data.json`, em centavos).

## Estado atual
| Item | Estado |
|---|---|
| Bíblia | **v1.0.0** consolidada |
| Plano técnico | `docs/PLANO_TECNICO.md`: recomendações aprovadas; registro de execução por fase |
| Código | Fases 01–07 ✅ aprovadas · EP001 e EP002 entregues |
| Recursos implementados | Configuração central (paleta, fontes, vídeo, áudio, áreas seguras), composições de teste. Ver `registry/asset_registry.json` |
| EP001 | Roteiro v3 **aprovado**; narração v01 recebida (48,93 s, 1468 quadros), com marcações de tempo por palavra em `EP001_words.json` |
| Logo | **Oficial:** `assets/logos/oficial/logo_pobre_raiz_v1.png` (enviado pelo criador) |
| Repositório remoto | ⏳ Aguardando o criador criar `pobre-raiz-studio` no GitHub e dar acesso |

## Próxima tarefa
EP002 entregue (`renders/EP002/EP002_final_vertical.mp4` + `episodes/EP002/subtitles.srt` + thumbnails). EP001 v2 corrigido (joinha) disponível. Próxima: **EP003**, quando o criador mandar o tema ou o roteiro. Pendentes: GitHub (P2, **lembrar**); dados de desempenho dos episódios.

## Ao iniciar uma sessão nova
Ler nesta ordem: este arquivo → `docs/BIBLIA_OFICIAL_POBRE_RAIZ.md` (anexos "Decisões do criador") → `docs/PLANO_TECNICO.md` → `CHANGELOG.md` → arquivos do episódio atual. Se faltar algum arquivo, avisar. Não inventar definições (14.27).
