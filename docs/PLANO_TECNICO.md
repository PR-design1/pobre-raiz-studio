# Plano Técnico de Implementação — Pobre Raiz Studio

> Versão 1 · 27/11/2026 · atende ao item 15.41 da Bíblia Oficial v1.0.0
> **Status: recomendações aprovadas pelo criador em 27/11/2026 ("faça conforme sugestão"). A Fase 01 aguarda a autorização expressa de início (15.41), o GitHub (P2) e os dados do notebook (P3). Nenhum código foi escrito.**

---

## 1. Consolidação (15.41, itens 1, 2 e 5)
| Item | Situação |
|---|---|
| Documento central | `docs/BIBLIA_OFICIAL_POBRE_RAIZ.md`: os 15 capítulos transcritos na íntegra e o Encerramento, seguidos de ANEXOS separados (checklists, mapas, decisões, notas). |
| Definições preservadas | Nenhum texto oficial foi alterado. Tudo que a IA acrescentou fica nos ANEXOS, marcado como nível 8 da hierarquia 14.2. |
| Decisões do criador | D1–D9 registradas como nível 1 (ver ANEXOS da Bíblia). |
| Referências dos 6 personagens | `assets/references/characters/<id>/referencia.webp`: ze_raiz, dona_raiz, sr_juros, juninho_ostentacao, seu_real, jureco. Cada folha tem frente, perfil, costas e 5 expressões. Cores mapeadas para a paleta oficial (D1). |
| Diagrama de relacionamentos | `assets/references/diagrams/relacionamentos.png` |
| Histórico | `CHANGELOG.md` (v1.0.0) |
| Contexto rápido | `PROJECT_CONTEXT.md` (14.28) |

---

## 2. Contradições identificadas (15.41, item 3)
| # | Contradição | Referências | Proposta |
|---|---|---|---|
| **C1** ✅ | **Escopo do piloto.** O 15.38 sugere piloto com **Zé + Jureco**, sala + ambiente digital, ~45 s, tema "A dívida que crescia mesmo quando Zé pagava a fatura". A decisão **D4 (Opção A)** antecipou Sr. Juros + banco para o EP001 atual (~57 s). | 15.38 × D4 × 13.32 × 15.39 | ✅ **Aprovado pelo criador: EP001 alinhado ao 15.38** (substitui a D4/Opção A). Roteiro v3 em `episodes/EP001/script.md`. Motivo original: O tema do EP001 (pagar o mínimo e a dívida crescer) já é o mesmo do 15.38. Basta tirar o Sr. Juros e o banco (o cartão chega por notificação no app) e enxugar para ~45 s. Assim o piloto valida a arquitetura com menos componentes, como pede o 15.39, e o Sr. Juros entra no EP002. |
| C2 ✅ | Pastas de áudio: o 12.23 define `audio/` na raiz; o 13.3 define `assets/audio/`. | 12.23 × 13.3 | Usar `assets/audio/` com as subpastas do 12.23. |
| C3 ✅ | Narração: o 13.30 a coloca em `episodes/EP001/narration.wav`; o 12.23 em `audio/narration/EP001_narracao_final.wav`. | 13.30 × 12.23 | A narração fica **só na pasta do episódio** (não é reutilizável). A biblioteca de áudio guarda trilhas, efeitos e marca. Nomes seguem o 12.23 (`EP001_narracao_final.wav`). |
| C4 ✅ | Balão de pensamento. O 2.12, o 3.11 e o 14.11 proíbem balões de **fala**; o 10.17 permite representar **pensamentos**. O roteiro do EP001 usa um "balão de pensamento" com o Jureco gigante imaginado. | 2.12 × 10.17 | Permitir balão de pensamento **só com imagens, sem texto e sem formato de fala**. Confirmar. |
| C5 ✅ | Mixagem e legendas: o 15.2 atribui ao CapCut "mixagem, legendas, exportação"; os Caps. 12 e 13 colocam isso no Studio. | 15.2 × 12/13 | O Studio gera o vídeo final completo (legendas, mix, exportação). O CapCut fica para **ajustes pontuais**. Atenção: músicas e efeitos da biblioteca interna do CapCut não podem ser presumidos como liberados para uso comercial (14.34). |
| C6 ✅ | Autoria dos roteiros: o 15.2 atribui roteiros ao ChatGPT; o roteiro do EP001 foi escrito pelo Claude. | 15.2 | Não é conflito de regra. O roteiro do EP001 é uma **proposta**: o criador aprova ou pede revisão (pode ser no ChatGPT). |
| C7 ✅ | Trilha sonora no piloto: o 12.13 prevê trilhas; o 15.38 lista só "efeitos sonoros"; não há trilha licenciada disponível. | 12.13 × 15.38 | Piloto **sem trilha**, com narração, efeitos sintetizados (obra original) e assinatura sonora. A trilha entra quando houver fonte licenciada registrada (12.25). |

Pontos que **não** são contradição (verificados): sapatos do Zé (3.2 × 14.5), nome do azul (2.2 × 14.13), arquivos financeiros (D5), estados do Jureco (8.6 × 13.14), formato e FPS (13.25 × 15.21).

---

## 3. Dúvidas e informações pendentes (15.41, item 4)
| # | Pendência | Quem resolve | Bloqueia |
|---|---|---|---|
| P1 ✅ | Decisão da C1: EP001 segue o 15.38 | — | — |
| P2 | Repositório GitHub privado `pobre-raiz-studio` + nome de usuário + acesso do app do Claude | Criador | Persistência (14.27). **Bloqueia o início da Fase 01** |
| P3 ✅ | Dados do notebook (recebidos em 27/11/2026, ver seção 6): versão do Windows, processador, RAM, placa de vídeo, espaço livre em disco; se Node.js e Git já estão instalados | Criador | Fase 01 (validação no notebook) |
| P4 | Aprovação do roteiro do EP001 (versão final após a P1) e depois a narração gravada | Criador | Fase 06 |
| P5 | Registro da configuração do ElevenLabs (12.11): ID da voz, modelo, parâmetros, formato | Criador, após gravar | Fase 06 |
| P6 ✅ | Logotipo oficial enviado pelo criador → `assets/logos/oficial/logo_pobre_raiz_v1.png` (as propostas da IA ficam como `deprecated`) | — | — |
| P7 ✅ | Distribuição das fontes (aprovada). Proposta: **Fredoka** em títulos, legendas e chamadas; **Nunito ExtraBold** em valores, porcentagens e gráficos; Baloo 2 como reserva | Criador aprova | Fase 01 |
| P8 ✅ | C4 aprovada (balão de pensamento só com imagens). O EP001 v3 não usa balão. | — | — |

---

## 4. Plano de implementação por fases (13.32 + 15.38/15.39)
Cada fase termina com uma **composição de teste** (13.31) e um **portão de aprovação** do criador. Nenhuma fase começa sem a anterior aprovada.

| Fase | Entregas | Composição de teste | Portão de aprovação |
|---|---|---|---|
| **01 — Estrutura** ✅ aprovada | Projeto Remotion + TypeScript; `config/brand.ts` (paleta oficial, contornos, fontes); `config/video.ts` (1080×1920 e 1920×1080, 30 fps); guia de áreas seguras (só na edição); importação de áudio; script de render preview e final | `StructureTest`: fundo da paleta, texto nas 3 fontes, guia de área segura, áudio de teste, 5 s | Abre e renderiza **no notebook Windows** |
| **02 — Zé Raiz** ✅ aprovada | Componente modular `ZeRaiz` (partes do 3.15), articulações (13.6), boné e óculos removíveis, expressões (neutral, happy, laughing, sad/cry, angry, scared, surprised, worried, confused, confident, relieved, determined, disappointed), poses básicas, idle (respiração, piscar), caminhada, âncoras de mão com celular e carteira | `ZeRaizCharacterTest` | Fiel à folha oficial lado a lado; sem membros desconectados |
| **03 — Cenários iniciais** ✅ aprovada | `casa_raiz_sala` (camadas 10.20, TV com tela independente), `ambiente_digital` (fatura do cartão, botões, notificação), `estudio_financeiro` (fundo claro); objetos: cartão, nota, moeda, fatura/boleto, celular, carteira, calendário | `SetsTest` | Cenários não competem com o Zé; valores editáveis |
| **04 — Jureco** ✅ aprovada | `Jureco` com estados absent → giant (8.6), crescimento a partir da base, cauda independente, `spawn`, `eat`, `grow`, `shrink`, `disappear`, expressões | `JurecoCharacterTest` | Escalas corretas relativas ao Zé; proporções mantidas |
| ~~04-A — Sr. Juros + banco~~ | Cancelada pela decisão C1; o Sr. Juros entra na Fase 07 (EP002) | — | — |
| **05 — Recursos narrativos** ✅ aprovada | Câmera (13.17), transições (cut, whoosh/slide, calendar_transition), `AnimatedCounter`, `DebtMeter`, `ProgressBar`, `BarChart`, legendas palavra por palavra a partir de marcações de tempo, efeitos visuais (suor, brilho, moedas, %), biblioteca de efeitos sonoros sintetizados (inclui os `sfx_jureco_*`), assinatura sonora, tela final com logo e slogan | `NarrativeKitTest` | Números no formato brasileiro e corretos; legenda sincronizada |
| **06 — Piloto EP001** | `episode.json`, `financial_data.json`, `financial_validation.json`, `narration.txt`, `subtitles.srt`, `publication.md`; preview → revisão tripla (15.19) → final | EP001 completo | Critérios da seção 7 |
| 07 — Expansão | Dona Raiz, Sr. Juros, Juninho, Seu Real, novos cenários e objetos, sempre puxados por um episódio (15.39) | — | — |

**Onde o trabalho acontece.** O Claude desenvolve neste ambiente na nuvem (Linux) e envia ao GitHub. O criador baixa e roda no notebook Windows. Alternativa: conectar o notebook a uma sessão via Remote Control, para o Claude rodar testes diretamente nele.

---

## 5. Dependências (15.41, itens 7 e 9)
| Dependência | Uso | Licença | Custo |
|---|---|---|---|
| Node.js 22 LTS | Ambiente de execução | MIT (Node.js license) | Grátis |
| Remotion 4 (`remotion`, `@remotion/cli`, `@remotion/renderer`, `@remotion/media-utils`) | Linha do tempo, composição e render | Remotion License: grátis para pessoa física e empresas de até 3 pessoas (**D7: confirmado pelo criador**). Reavaliar se a equipe crescer. | Grátis no cenário atual |
| React 18 + react-dom | Componentes | MIT | Grátis |
| TypeScript | Tipagem | Apache-2.0 | Grátis |
| Zod | Validação dos dados dos episódios (usado pelo Remotion) | MIT | Grátis |
| FFmpeg / FFprobe | Já vêm embutidos no Remotion 4 | LGPL (uso como ferramenta; não afeta os vídeos) | Grátis |
| Chrome Headless Shell | Baixado automaticamente pelo Remotion para renderizar | BSD | Grátis |
| `@remotion/install-whisper-cpp` (whisper.cpp + modelo Whisper) | Marcações de tempo das palavras para legenda e sincronização | MIT / MIT | Grátis. **Suporte no Windows a confirmar na Fase 01.** Alternativa já validada neste projeto: alinhamento com faster-whisper na nuvem. |
| Fredoka, Nunito, Baloo 2 | Tipografia (arquivos locais em `assets/fonts/`, sem depender de internet no render) | SIL OFL 1.1 (uso comercial livre, **D9**) | Grátis |
| Git for Windows | Controle de versões | GPLv2 (uso da ferramenta) | Grátis |
| VS Code (opcional) | Editor | MIT (build da Microsoft com licença própria, gratuita) | Grátis |

**Ferramentas externas já usadas pelo criador:**
- ElevenLabs: uso comercial confirmado (D8).
- Canva Pro: assinatura do criador.
- CapCut: atenção às músicas e efeitos internos, que não devem ser presumidos como liberados para monetização (14.34).
- Dreamina: só para referências, conferir os termos de uso das imagens geradas.

**Nenhuma ferramenta paga nova é necessária.**

---

## 6. Requisitos do notebook Windows (15.41, item 8)
| Item | Mínimo | Recomendado |
|---|---|---|
| Sistema | Windows 10 64-bit (versão 1809 ou superior) | Windows 11 64-bit |
| Memória | 8 GB | 16 GB |
| Processador | 4 núcleos | 6 ou mais núcleos (o render usa concorrência ajustável) |
| Disco livre | 10 GB | 25 GB ou mais (dependências, cache do navegador, renders e áudios WAV) |
| Placa de vídeo | Não obrigatória (o render roda na CPU) | — |
| Software | Node.js 22 LTS, Git for Windows | VS Code |
| Pasta do projeto | Caminho **curto, sem espaços e sem acentos** (ex.: `C:\pobre-raiz-studio`) | — |
| Outros | Permitir scripts no PowerShell para o `npx` funcionar (`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`) | Desativar a suspensão do notebook durante renders longos |

---

### Notebook do criador (P3, recebido em 27/11/2026)
| Item | Valor | Avaliação |
|---|---|---|
| Modelo | Dell Inspiron 15 3530 | — |
| Sistema | Windows 64-bit, x64 (interface do Windows 11) | ✅ |
| Processador | Intel Core i5-1334U (13ª geração; 10 núcleos: 2 de desempenho + 8 de eficiência; 12 threads; perfil de 15 W) | ✅ acima do mínimo |
| Memória | 16 GB (15,7 GB utilizáveis) | ✅ recomendado |
| Placa de vídeo | Intel Iris Xe (integrada) | ✅ não é necessária: o render roda na CPU |
| Disco | 477 GB, ~216 GB livres | ✅ |

**Observações:**
- Processador de notebook de baixo consumo: em renders longos ele pode reduzir a velocidade por aquecimento. Se o tempo de render oscilar muito ou o notebook esquentar, usar `REMOTION_CONCURRENCY=4` (ou 2).
- Deixar o notebook **na tomada** e no modo de energia "Melhor desempenho" durante os renders.
- Os tempos reais serão medidos no teste da Fase 01 (`docs/SETUP_WINDOWS.md`).

## 7. Critérios de validação do episódio piloto (15.41, item 11)
O piloto só é aprovado se **todos os itens críticos** passarem. As metas numéricas são propostas para aprovação.

| Critério (15.38) | Como medir | Meta | Classe |
|---|---|---|---|
| Fidelidade visual | Quadros do Zé e do Jureco lado a lado com as folhas oficiais | Silhueta, cores (paleta D1), boné, óculos, cauda e chifres corretos | Crítico |
| Articulação | Composição de teste com as poses nos extremos | Nenhum membro desconectado ou deformado | Crítico |
| Movimentos naturais | Revisão quadro a quadro dos movimentos principais | Easing em todos; ninguém parado mais de 2 s sem idle | Importante |
| Expressões | O criador identifica cada expressão sem legenda | 100% reconhecidas | Importante |
| Interação com objetos | Celular, cartão e carteira presos às âncoras durante o movimento | Sem objeto "flutuando" | Crítico |
| Sincronização | Eventos-chave (valores, crescimento do Jureco, efeitos) comparados às marcações de tempo das palavras | Diferença de no máximo 2 quadros (~0,07 s); vídeo = áudio ± 1 quadro | Crítico |
| Gráficos financeiros | Valores na tela × `financial_data.json` × narração | 100% idênticos; formato `R$ 1.700,00` | Crítico |
| Crescimento do Jureco | Tamanho em cada momento × saldo da história × regras 8.6/8.7/14.9 | Cresce só quando o saldo sobe, encolhe só quando o saldo cai de fato | Crítico |
| Legibilidade | Texto e legenda vistos num celular real | Tudo legível e fora das áreas de interface das plataformas | Crítico |
| Renderização | Render final sem erros; checagem de streams (H.264, AAC 48 kHz estéreo, yuv420p, 1080×1920, 30 fps) | 0 erros; quadros pretos ou congelados não intencionais = 0 | Crítico |
| Áudio | Medição de loudness | ≈ −14 LUFS, true peak ≤ −1 dBTP; narração original preservada (D2) | Importante |
| Desempenho no notebook | Tempo de render medido no notebook do criador | Preview ≤ 5 min · final ≤ 15 min para ~50 s. Base da Fase 01: preview 14,0 s para 5 s de teste (~2,8× o tempo real) | Importante |
| Reutilização | Lista de componentes do EP001 que servem ao EP002 sem alteração | ≥ 80% dos componentes reaproveitáveis só por parâmetros | Importante |
| Tempo de produção | Horas por etapa (15.35) | Registrado (serve de base, sem meta no piloto) | Registro |
| Identidade | Checklists 14.35 e 14.36 da Bíblia | 100% | Crítico |

---

## 8. Estrutura inicial proposta do repositório (15.41, item 10)
*(Só o desenho. Nada além de `docs/`, `assets/references/` e `episodes/EP001/script.md` existe hoje.)*

```
pobre-raiz-studio/
├── README.md
├── PROJECT_CONTEXT.md            ← contexto rápido (14.28)
├── CHANGELOG.md                  ← histórico (14.26)
├── package.json · tsconfig.json · remotion.config.ts
├── docs/
│   ├── BIBLIA_OFICIAL_POBRE_RAIZ.md
│   └── PLANO_TECNICO.md
├── registry/
│   ├── asset_registry.json       ← catálogo de recursos (14.23)
│   ├── continuity.json           ← continuidade (14.18)
│   └── ideas_database.json       ← banco de ideias (15.4)
├── assets/
│   ├── references/ characters/<id>/ · diagrams/
│   ├── fonts/                    ← Fredoka, Nunito, Baloo 2 (OFL)
│   ├── logos/
│   └── audio/                    ← estrutura do 12.23 (music, sound_effects, character_sounds/<id>, ambience, transitions, brand, mixes)
├── src/
│   ├── config/        brand.ts · video.ts · safeAreas.ts · audio.ts
│   ├── characters/    ZeRaiz/ · Jureco/ (cada um: partes, rig, expressions, poses, anchors)
│   ├── expressions/ · animations/ · camera/ · transitions/
│   ├── backgrounds/   casa_raiz_sala/ · ambiente_digital/ · estudio_financeiro/
│   ├── props/         card · banknote · coin · bill · phone · wallet · calendar
│   ├── graphics/      AnimatedCounter · DebtMeter · ProgressBar · BarChart
│   ├── effects/ · subtitles/ · audio/ · scenes/
│   ├── compositions/  testes (13.31) + episódios
│   └── utils/         easing · money (centavos inteiros, formato pt-BR) · timing
├── episodes/
│   └── EP001/  episode.json · narration.txt · script.md · storyboard.md ·
│               financial_data.json · financial_validation.json ·
│               EP001_narracao_final.wav · subtitles.srt · publication.md · renders/
├── renders/                      ← fora do Git (arquivos grandes)
└── tests/
```

---

## 9. O que é pedido ao criador agora
1. **Aprovar este plano**, ou pedir ajustes.
2. Responder às pendências **P1 a P8**, com prioridade para a **P1** (escopo do piloto), a **P2** (GitHub) e a **P3** (dados do notebook).
3. **Autorizar expressamente** o início da Fase 01 (15.41).

---

## 10. Registro de execução
### Fase 01 — Estrutura (iniciada em 27/11/2026, com autorização expressa do criador)
| Entrega | Situação |
|---|---|
| Projeto Remotion 4.0.543 + React 19.1.10 + TypeScript 5.9.3 (versões fixas, todas com ≥ 2 semanas de publicação) | ✅ |
| `remotion.config.ts`: pasta pública = `assets/`, H.264, yuv420p, Rec.709, navegador e concorrência opcionais por variável de ambiente | ✅ |
| `src/config/brand.ts` (paleta, cores semânticas, contornos, fontes, cores dos personagens conforme a D1) | ✅ |
| `src/config/video.ts`, `safeAreas.ts`, `audio.ts`, `fonts.ts` (fontes locais, licença OFL) | ✅ |
| Guia de área segura (`src/utils/SafeAreaGuide.tsx`) | ✅ |
| Composições de teste: `StructureTest`, `StructureTestHorizontal`, `StructureTestSafeArea` | ✅ |
| Typecheck sem erros | ✅ |
| Render final 1080×1920 e 1920×1080: H.264 · yuv420p · bt709 · 30 fps · AAC 48 kHz estéreo · 5 s | ✅ (nuvem) |
| Render preview (540×960) | ✅ (nuvem) |
| `registry/asset_registry.json` iniciado | ✅ |
| Guia de instalação no Windows (`docs/SETUP_WINDOWS.md`) | ✅ |
| **Portão: abrir e renderizar no notebook Windows** | ✅ **Aprovado pelo criador (27/11/2026)**: fontes corretas, som tocou. Tempos no notebook: **render final 5 s = 62,4 s** (inclui o download único do navegador interno) · **preview = 14,0 s**. |

**Problemas encontrados e corrigidos:**
- A saída inicial veio em `yuvj420p`; com Rec.709 passou a sair `yuv420p`, como pede o 13.27.
- A fonte "Baloo 2" não carregava porque o nome precisa de aspas no CSS; foi criada a função `fontFamily()` em `brand.ts`.
- O layout horizontal não cabia na altura; a escala foi ajustada.

### Fase 02 — Zé Raiz (iniciada em 27/11/2026, após a aprovação da Fase 01)
| Entrega | Situação |
|---|---|
| Componente `ZeRaiz` modular: cabeça, boné, olhos, pupilas, sobrancelhas, boca, óculos, tronco, braços (braço e antebraço), mãos, pernas, pés, efeitos (3.15) | ✅ |
| Articulações (13.6): pescoço (inclinação da cabeça), ombros, cotovelos, punhos, quadril, joelhos, tornozelos | ✅ |
| Parâmetros universais (13.7): `positionX/Y`, `scale`, `rotation`, `opacity`, `facing`, `expression`, `pose`, `animation`, `animationSpeed`, `animationIntensity`, `visible`, `accessoryState` (óculos 0–1, boné), `startFrame`, `endFrame` + transição de pose (`previousPose`/`poseTransition`) | ✅ |
| 15 expressões: neutral, happy, laughing, excited, sad (choro), angry, scared, surprised, worried, confused, thinking, confident, relieved, determined, disappointed | ✅ |
| 15 poses: standing, hands_on_hips, arms_crossed, hands_on_head, pointing, thumbs_up, holding_phone, holding_wallet, holding_phone_and_wallet, celebrating, thinking, worried, defeated, presenting, checking_pockets | ✅ |
| Movimentos: idle (respiração + piscadas naturais), caminhada, pulo com antecipação, tremor | ✅ |
| Âncoras (13.15): mãos, cabeça, ombro, pés (`getZeRaizAnchors`) + objetos desenhados sob os dedos (`held`) | ✅ |
| Objetos `Phone` e `Wallet` | ✅ |
| Composições de teste `ZeRaizCharacterTest` (50,5 s), `ZeRaizExpressionSheet`, `ZeRaizPoseSheet` | ✅ renderizadas |
| **Portão: fidelidade à folha oficial (aprovação do criador)** | ✅ **Aprovado (27/11/2026)** |

**Limitações conhecidas (não implementadas nesta fase):**
- Só a **vista frontal**. As vistas de perfil e de costas da folha oficial ficam para quando um episódio precisar.
- A caminhada é frontal, com balanço; uma caminhada de perfil depende da vista lateral.
- A pose `arms_crossed` é uma aproximação (punhos na frente do peito).
- Sem deformação elástica ("squash & stretch") no corpo do Zé; o recurso fica reservado para o Jureco (Fase 04).
- Tempo de render do teste completo na nuvem: 73 s para 50,5 s de vídeo.

### Fase 03 — Cenários iniciais (iniciada em 27/11/2026, após a aprovação da Fase 02)
| Entrega | Situação |
|---|---|
| `casa_raiz_sala`: mundo 3400×1920 em camadas (10.20), variações dia/tarde/noite/chuva (10.22), elementos da 10.2 (sofá, TV, rack, mesa de centro, tapete, janela com cortinas, planta, relógio, porta, fotos da família) | ✅ |
| Interativos independentes (13.16): tela da TV, gaveta do rack, calendário (virada de página), relógio (hora por parâmetro) | ✅ |
| `ambiente_digital`: fatura do cartão, pagamento realizado, compra aprovada, parcelamento, notificação, celular em close; valores por parâmetro, sem marcas reais | ✅ |
| `estudio_financeiro`: fundo claro, piso, moedas flutuantes, humores neutro/alerta/progresso | ✅ |
| Objetos: cartão, nota, moeda, fatura/boleto, calendário, TV (+ celular e carteira da Fase 02) | ✅ |
| Câmera básica com parallax por camada e enquadramentos 9:16 / 16:9 (10.21 / 10.23) | ✅ |
| Valores em centavos e formatação `R$ 1.250,00` (13.20 / 14.20) | ✅ |
| Testes `SetsTest` (vertical, 20 s) e `SetsTestHorizontal` (5 s) | ✅ renderizados |
| **Portão: aprovação do criador** | ✅ **Aprovado (27/11/2026)**, incluindo cores da sala, escala 1,05 e nota estilizada |

**Decisões de implementação, aprovadas com o criador:**
- Cores da sala: parede azul-claro clareado com creme, chão marrom clareado (variações da paleta, como permite o 2.2), sofá verde, tapete amarelo com borda laranja, cortinas amarelas.
- Escala do personagem na sala: 1,05 (proporcional à porta). Os closes no vertical usam o zoom da câmera, sem aumentar o personagem (10.25: não alterar proporções para caber no cenário).
- A nota de dinheiro é estilizada (verde com "R$"), propositalmente diferente das cédulas reais.

### Fase 04 — Jureco (iniciada em 27/11/2026, após a aprovação da Fase 03)
| Entrega | Situação |
|---|---|
| Componente `Jureco` modular (8.17): corpo, barriga, chifres, olhos, pupilas, sobrancelhas, boca, dentes, língua, bochechas, braços, mãos, pernas, pés, cauda com ponta de seta, sombra, efeitos | ✅ |
| Estados oficiais (8.6): 0 ausente · 1 ≈20% · 2 ≈45% · 3 ≈80% · 4 ≈180–300% da altura do Zé (padrão 220%), calculados a partir da escala do personagem na cena | ✅ |
| Cresce e encolhe **a partir dos pés**; contorno com espessura constante na tela em qualquer tamanho (8.17) | ✅ |
| Transição elástica entre estados (`elasticStateTransition`), com deformação moderada (2.6) | ✅ |
| Parâmetros (13.14): `debtState`, `debtAmount` (informativo), `bellyScale`, `tailRotation`, `hunger`, `squash`, `spawn`, `disappear` + universais | ✅ |
| 12 expressões (8.9): happy, mischievous, greedy, hungry, satisfied, surprised, scared, sad, angry, confused, desperate, defeated | ✅ |
| Animações (8.18): spawn, idle (respiração, piscar, cauda), eat, grow, shrink, walk, run, jump, happy, scared, sleep (Zzz), defeat, disappear (nuvem) | ✅ |
| Âncoras: boca (alimentação simbólica), cabeça, pés (`getJurecoAnchors`) | ✅ |
| Teste `JurecoCharacterTest` (39,7 s) e folha `JurecoSheet` | ✅ renderizados |
| **Portão: aprovação do criador** | ✅ **Aprovado (27/11/2026)** |

**Notas:**
- O desaparecimento usa só a nuvem, **sem texto "puf"**, para não haver palavras ligadas ao personagem (8.12 / 12.16).
- Língua num vermelho claro (variação) para contrastar com o corpo vermelho; a palavra final fica com o criador.
- Vista só frontal, como no Zé; o perfil fica para quando um episódio precisar.

### Fase 05 — Recursos narrativos (iniciada em 27/11/2026, após a aprovação da Fase 04)
| Entrega | Situação |
|---|---|
| Câmera por quadros-chave (zoom/pan/close/wide) com easing + tremor controlado (13.17) | ✅ |
| Transições: SlideIn, ZoomIn, Flash, Wipe, FadeIn; corte seco como padrão (13.19) | ✅ |
| Gráficos (13.20): contador monetário, medidor de saldo devedor, barra de progresso, gráfico de barras, selos com símbolo, rodapé de fonte/premissa | ✅ |
| Efeitos visuais (13.21): símbolos flutuantes (%), chuva de moedas, brilhos, anel de impacto | ✅ |
| Legendas palavra por palavra a partir das marcações de tempo (13.22/13.23): junta números ("1.700", "400%", "2 mil"), aplica grafia oficial ("Jureco", "Pobre Raiz", "frescura!") e destaca valores e palavras-chave em amarelo | ✅ |
| Biblioteca sonora original: 11 efeitos gerais, 9 do Jureco (12.16) e assinatura da marca (12.17), em WAV 48 kHz estéreo | ✅ |
| `SoundCue` (efeito no quadro exato, volume em dB) | ✅ |
| Tela final: logo oficial + "Finanças sem frescura!" + assinatura sonora (~2 s) | ✅ |
| `npm run sync:episodes` (narração de `episodes/` → pasta pública) e `npm run master` (mix final a −14 LUFS / ≤ −1 dBTP, imagem sem reencode, decisão D2) | ✅ |
| Teste `NarrativeKitTest` com os primeiros 15 s da narração real do EP001: mix medido em **−13,5 LUFS / −1,0 dBTP**, H.264 yuv420p, AAC 48 kHz estéreo | ✅ |
| **Portão: aprovação do criador** | ✅ **Aprovado (27/11/2026)** |

**Problemas encontrados e corrigidos:**
- O contador mostrava "R$ 1.700,00" antes da hora (violaria o 15.17). Agora nenhum contador aparece antes do quadro de início.
- Textos presos ao cenário eram cortados pelo zoom; foram movidos para a camada de tela (camada 08).
- O FFmpeg embutido no Remotion não tem o codificador de vídeo nulo; a medição de loudness passou a usar só o áudio (`-vn`).

### Fase 06 — Episódio piloto EP001 (iniciada em 27/11/2026, após a aprovação da Fase 05)
- Composição `EP001` (`src/compositions/episodes/EP001.tsx`), com 1468 quadros sobre a narração v01 (48,93 s). Há 12 cenas sincronizadas às palavras da narração (`episodes/EP001/episode.json`).
- Dados financeiros em `financial_data.json` e validação em `financial_validation.json`: taxa média do rotativo do BCB em out/2026 (446,0% a.a.) e teto legal de 100% (Lei 14.690/2023, Res. CMN 5.112/2023).
- Legendas palavra por palavra, 25 efeitos sonoros nos tempos das palavras e tela final aos 46,3 s.
- Prévia em resolução reduzida (15.18): `renders/EP001/EP001_preview_v02.mp4` (540×960, 48,94 s; v02 com o tronco do Zé remodelado, arredondado no estilo do primeiro vídeo, a pedido do criador). **Aguardando revisão do criador.**
- Após a aprovação: render final, masterização (−14 LUFS / −1 dBTP), controle de qualidade, `subtitles.srt` e registro de continuidade.
- ✅ **Prévia v03 aprovada pelo criador** ("mudanças aprovadas"). Mudanças pedidas: tronco do Zé arredondado (v02) e logo da tela final só com o círculo (v03).
- Entrega final: `renders/EP001/EP001_final_vertical.mp4`, com H.264 1080×1920 yuv420p bt709 30 fps, AAC 48 kHz estéreo e 1468 quadros (48,93 s).
- Controle de qualidade: −13,8 LUFS integrado, true peak −1,45 dBTP (a masterização passou a mirar −1,5 dBTP como margem para o AAC), nenhum quadro preto, e a única imagem parada é a do logo nos últimos 1,6 s (esperado).
- Legendas: `episodes/EP001/subtitles.srt` (27 blocos, ≤ 42 caracteres), gerado por `scripts/make_srt.py`. Registro de continuidade preenchido (anexo da Bíblia).

### Fase 07 — EP002 + Sr. Juros (iniciada em 27/11/2026, após a publicação do EP001)
- Roteiro v1 aprovado (o criador enviou a narração). Narração v01: 56,69 s (1701 quadros). ElevenLabs: EXCLUSIVA, 50%/75%, v4.
- ✅ **Sr. Juros aprovado pelo criador**: componente modular (`src/characters/SrJuros/`) no esqueleto compartilhado do Zé; 12 expressões (5.8); poses próprias (esfregar as mãos, ajeitar a gravata, reverência, oferecer); gravata com movimento independente (5.17); desmaio por rotação.
- Novos recursos: `LoanOfferScreen`; objetos `Calculator`, `PiggyBank`, `GameController`, `ContractScroll`, `PriceSign`; efeito `Confetti`; 3 sons sintetizados (fanfarra, "uóóó", teclas).
- Pedido do criador: tela final com botões animados **Curta** e **Compartilhe** (vale para todos os episódios).
- Legendas: as regras novas juntam "R" + "$" + número e palavras com hífen; a legenda do EP001 não mudou.
- Prévia v01 (540×960, 56,7 s). Pedidos do criador: (1) trocar a sala pelo **banco** → novo cenário `banco_escritorio` (5.15: roxo e dourado, cofre, mesa executiva, cadeira, computador, contratos, gráficos, letreiro genérico "BANCO"), com o Sr. Juros surgindo de trás da mesa; (2) **joinha** do Zé redesenhado (polegar de lado e dedos dobrados à mostra), porque o antigo podia ser lido como gesto obsceno.
- Prévia v03: `renders/EP002/EP002_preview_v03.mp4`. **Aguardando revisão do criador.**
- EP001 corrigido (joinha novo + tela final com Curta/Compartilhe): `renders/EP001/EP001_final_vertical_v2.mp4` (−13,8 LUFS, −1,43 dBTP).

- ✅ **Prévia v03 aprovada pelo criador.** Vídeo final: `renders/EP002/EP002_final_vertical.mp4` (H.264 1080×1920 bt709 30 fps, AAC 48 kHz estéreo, 1701 quadros). Controle de qualidade: −13,8 LUFS, −1,26 dBTP, nenhum quadro preto, maior trecho parado de 1,4 s. Legendas `subtitles.srt` (27 blocos). Thumbnail 1280×720 + vertical. Registro de continuidade preenchido.

### Estratégia de monetização (28/11/2026, pedido do criador: 1 vídeo longo por semana)
Regras conferidas nas páginas oficiais:
- **YouTube:** o nível de entrada (500 inscritos + 3 envios em 90 dias + 3.000 h ou 3 mi de Shorts) não muda e está disponível no Brasil. O Programa de Parcerias completo exige, para canais novos a partir de 01/02/2027, 1.000 inscritos + 8.000 h em 365 dias ou 20 mi de Shorts em 90 dias. As horas do feed de Shorts não contam. Política de "conteúdo não original": o que é genérico ou repetitivo não é monetizado, e a análise vale para o canal inteiro. Voz clonada do próprio criador e animação não realista não precisam de aviso de IA.
- **TikTok:** o Programa de Recompensas do Criador funciona no Brasil e exige 18+, conta pessoal, 10 mil seguidores e 100 mil visualizações em 30 dias. Só paga vídeos originais com **mais de 1 minuto** e pelo menos 1.000 visualizações no "Para você". Visualização qualificada: 5 s ou mais.
- **Impacto na produção:** os curtos passam a ter **61–75 s**. Entra **1 vídeo longo por semana** (16:9, 6–8 min, domingo 10h) a partir de 13/12, junto com 2 curtos originais (terça e quinta) e 1 corte do longo (sábado). É preciso preparar o pipeline horizontal. Agenda: `docs/canal/agenda_postagens.html`.

### LONGO 01 — primeiro vídeo longo (16:9), aprovado em 28/11/2026
- Narração em 3 partes unidas (pausas de 0,6 s), 5 min 06 s. Composição `LONGO01`, com 13 capítulos e 5 cenários: sala, `palco_destaque` (novo), app, banco e planejamento.
- Pedido do criador: cenários mais elaborados, no nível do primeiro vídeo. Para isso entraram o `palco_destaque` (canhão de luz em 4 cores, cortinas, poeira, roleta do rotativo), a luz quente e a vinheta nos cenários claros. Também foi corrigido o card que piscava (0:16).
- Final: `renders/LONGO01/LONGO01_final_horizontal.mp4`, com 1920×1080 bt709, 307,6 s, −14,1 LUFS, −1,08 dBTP, nenhum quadro preto e trechos parados de no máximo 2,2 s. Legendas com 170 blocos. Thumbnail e pacote de publicação com capítulos.
- Cortes verticais (61–90 s) para Shorts e TikTok: composição `LONGO01Cut`, com o trecho do longo sem legenda no centro, título, legenda grande e a chamada "vídeo completo no canal".
