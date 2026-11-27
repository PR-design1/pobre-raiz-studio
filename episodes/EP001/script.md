# EP001 — Roteiro oficial (refação do piloto)

> Versão 2 · 27/11/2026 · segue o modelo do Capítulo 11.20 e as regras de som do Capítulo 12
> Status: **aguardando aprovação do roteiro → gravação da narração no ElevenLabs**

---

## IDENTIFICAÇÃO
| Campo | Definição |
|---|---|
| Código do episódio | EP001 |
| Título | Zé pagou o mínimo do cartão. Foi aí que o Jureco nasceu. |
| Categoria | Histórias de endividamento (11.8) |
| Formato | Vídeo curto vertical 9:16 · 1080 × 1920 |
| Duração estimada | 55 a 60 s (a duração real será a do áudio) |
| Objetivo educativo | Mostrar que pagar só o mínimo leva o saldo para o rotativo, um dos créditos mais caros do país, e que a saída é parar de aumentar a dívida, negociar e quitar. |
| Personagens participantes | Zé Raiz, Sr. Juros, Jureco (3 — dentro do limite do 9.18) |
| Combinação narrativa | Zé Raiz + Sr. Juros + Jureco (prioritária, 9.17) |
| Cenários necessários | `banco_sr_juros` (atendimento), `casa_raiz_sala`, `ambiente_digital` (fatura do cartão), `estudio_financeiro`, `ambiente_metaforico` (Jureco gigante imaginado) |
| Fase dos personagens | Zé: Fase 1 → início da Fase 3 (3.13). Sr. Juros: endividamento básico (5.16). Jureco: estreia. |

---

## RESUMO DA HISTÓRIA
O Sr. Juros oferece ao Zé um cartão sem anuidade. O Zé compra uma TV de R$ 2.000 e, quando a fatura chega, paga só o mínimo de R$ 300. Os R$ 1.700 restantes entram no rotativo e o Jureco nasce. Em um mês a dívida passa de R$ 1.900. O Zé imagina o pior cenário (a dívida dobrando) e decide agir: guarda o cartão, negocia o saldo e paga as parcelas sem novas compras. O Jureco encolhe a cada parcela até desaparecer. Hoje o Zé paga a fatura inteira.

---

## GANCHO
| Narração | Ação visual |
|---|---|
| "Uma TV de dois mil reais poderia virar uma dívida de até três mil e quatrocentos." | Abre já em close na TV nova na sala do Zé; a etiqueta "R$ 2.000" gira e vira um contador vermelho que sobe até "R$ 3.400"; o Zé, ao lado, deixa cair o queixo (expressão Surpresa). |

---

## ROTEIRO DE NARRAÇÃO
*(texto limpo para colar no ElevenLabs, com a voz oficial do canal)*

```
Uma TV de dois mil reais poderia virar uma dívida de até três mil e quatrocentos.

Tudo começou quando o Sr. Juros ofereceu ao Zé um cartão sem anuidade.

O Zé comprou a TV no crédito.

Quando a fatura chegou, ele viu um botão tentador: pagar o mínimo. Só trezentos reais.

Ele pagou.

E os mil e setecentos que faltavam entraram no rotativo.

Foi aí que o Jureco nasceu.

Segundo o Banco Central, em outubro de 2026, os juros médios do rotativo passaram de quatrocentos por cento ao ano.

Em um único mês, a dívida do Zé já tinha passado de mil e novecentos reais.

A lei limita os juros e encargos ao valor da dívida.

Mesmo assim, ela poderia dobrar.

O Zé percebeu o tamanho do problema.

Dessa vez, ele resolveu fazer diferente.

Guardou o cartão, negociou o saldo e passou a pagar as parcelas sem fazer novas compras.

A cada parcela paga, o Jureco ficava menor. Até sumir.

Hoje, o Zé paga a fatura inteira.

O problema nunca foi o cartão. Era o pagamento mínimo.

E você, já caiu nessa?

Pobre Raiz. Finanças sem frescura!
```
Contagem: ~155 palavras → ~57–60 s a 155–165 palavras por minuto (faixa de vídeos curtos do 12.7). Se passar de 60 s, ajustar a velocidade da voz, sem acelerar artificialmente.

**Configuração no ElevenLabs (12.11, ponto de partida):** voz clonada oficial · Stability 45% · Similarity 80% · Style Exaggeration 15% · Speed 1,05 · Speaker Boost ativado · exportar **WAV 48 kHz** (se não houver, MP3 de alta qualidade) · nome do arquivo `EP001_narracao_v01.wav`.

**Estados emocionais por trecho (12.9):** gancho = Curiosidade/Surpresa · cartão e compra = Humor · fatura e rotativo = Preocupação · dado do Banco Central = Explicação · "dobrar" = Surpresa · "resolveu fazer diferente" = Determinação · Jureco sumindo = Satisfação · encerramento = Reflexão.

---

## ROTEIRO TÉCNICO
*Tempos estimados. Depois da gravação, serão recalculados pelas marcações de cada palavra no áudio, e o áudio manda.*

| # | Tempo | Narração | Cenário | Personagens / expressões | Ação principal | Câmera | Texto / valores na tela | Gráficos e efeitos | Som (não verbal) | Transição |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0,0–3,5 | Uma TV de dois mil reais poderia virar… três mil e quatrocentos. | `casa_raiz_sala` (dia) | Zé: Alegria → Surpresa | Etiqueta da TV vira contador vermelho subindo | Close na TV → abre para plano médio com o Zé | R$ 2.000 → **R$ 3.400** (com "até") | Contador monetário; brilho vermelho de alerta | "tic-tic" do contador; "boing" de susto | Corte |
| 2 | 3,5–7,5 | Tudo começou quando o Sr. Juros ofereceu… sem anuidade. | `banco_sr_juros` (atendimento, claro) | Sr. Juros: Simpatia → Persuasão; Zé: Entusiasmo | Sr. Juros entrega cartão embrulhado com laço de presente (5.11); confete | Plano médio dos dois no balcão; leve aproximação | Placa no balcão: "ANUIDADE R$ 0" | Confete, brilho no cartão | Fanfarra curta | Corte com "whoosh" |
| 3 | 7,5–9,5 | O Zé comprou a TV no crédito. | `casa_raiz_sala` | Zé: Comemoração (óculos escuros entram) | Caixa da TV desliza; Zé passa o cartão na maquininha e coloca os óculos | Plano geral da sala | — | Brilhos | "bip" da maquininha | Corte |
| 4 | 9,5–14,5 | Quando a fatura chegou… pagar o mínimo. Só trezentos reais. | `ambiente_digital` (app fictício de fatura) | Zé: Surpresa (óculos caem) → Alegria aliviada | Celular: fatura R$ 2.000; botão dourado "PAGAR MÍNIMO" pulsa; mão do Zé aproxima | Close no celular; push-in no botão | Fatura R$ 2.000,00 · Mínimo **R$ 300,00** · Total R$ 2.000,00 | Pulso e brilho no botão | "plim" | Aperto do botão vira transição |
| 5 | 14,5–18,5 | Ele pagou. E os mil e setecentos… rotativo. | `estudio_financeiro` (fundo claro) | Zé: Alegria → Confusão | Nota de R$ 2.000 se divide: R$ 300 sai verde ✔; R$ 1.700 escorrega para uma placa "ROTATIVO" | Plano médio | R$ 2.000 − R$ 300 = **R$ 1.700** | Setas; R$ 1.700 em vermelho com ícone ⚠ | "whoosh" | Corte |
| 6 | 18,5–20,0 | Foi aí que o Jureco nasceu. | `estudio_financeiro` | Jureco: Travessura (Estado 1, ≈20% da altura do Zé); Zé: Medo | `jureco_spawn` saindo da fatura em uma nuvenzinha | Close no Jureco | — | Nuvem de surgimento | "pop" | Corte |
| 7 | 20,0–25,5 | Segundo o Banco Central… quatrocentos por cento ao ano. | `estudio_financeiro` + Sr. Juros | Sr. Juros: Ganância (esfrega as mãos); Jureco: Fome | Barra vermelha sobe até "400%+"; Jureco come símbolos de % | Leve tilt para cima acompanhando a barra | **+400% ao ano** · rodapé: "Fonte: Banco Central — taxa média do rotativo, out/2026: 446% a.a." | Barra de juros; % flutuando | Mastigação caricata | Corte |
| 8 | 25,5–29,0 | Em um único mês, a dívida… mil e novecentos reais. | `casa_raiz_sala` | Jureco cresce para Estado 2 (≈45%); Zé: Preocupação (mãos na cabeça) | Calendário vira 1 página; contador R$ 1.700 → R$ 1.958; `jureco_grow` | Plano médio | R$ 1.700 → **R$ 1.958** · rodapé: "simulação: 15,2% ao mês, sem IOF" | Calendário animado; contador | Som de crescimento | Corte |
| 9 | 29,0–34,0 | A lei limita… Mesmo assim, ela poderia dobrar. | `ambiente_metaforico` (imaginação do Zé) | Jureco imaginado gigante (Estado 4), contorno tracejado/translúcido; Zé: Medo | Balão de pensamento abre; Jureco gigante enche a sala; régua "teto da lei" para no dobro | Afastamento rápido | R$ 1.700 → **até R$ 3.400** · "Teto legal: juros + encargos ≤ 100% da dívida" | Linha do teto; contorno tracejado = "pode acontecer" | Passos exagerados; "estalo" | Balão estoura, volta à realidade |
| 10 | 34,0–37,5 | O Zé percebeu o tamanho do problema. Dessa vez, ele resolveu fazer diferente. | `casa_raiz_sala` | Zé: Arrependimento → Determinação; Jureco real (Estado 2) | Zé tira os óculos, respira, postura firme | Close no Zé | — | — | — | Corte |
| 11 | 36,0–41,5 | Guardou o cartão, negociou o saldo… sem novas compras. | `casa_raiz_sala` → `banco_sr_juros` | Zé: Determinação; Sr. Juros: Frustração (sorriso some) | Zé guarda o cartão numa gaveta; no banco, assina parcelamento; Sr. Juros ajeita a gravata, sem graça | Movimento lateral entre ambientes | "Cartão guardado" ✔ · "Saldo parcelado" ✔ · "Novas compras: 0" | Selos verdes | "clique" da gaveta; carimbo | Corte |
| 12 | 41,5–46,0 | A cada parcela paga… Até sumir. | `casa_raiz_sala` | Jureco: Medo → Derrota; Zé: Alegria crescente | Calendário avança; a cada boleto pago, `jureco_shrink` (2 → 1 → 0); no fim, `jureco_disappear` em nuvenzinha | Plano médio fixo | Barra de saldo devedor caindo até **R$ 0** | Barra verde de progresso; nuvem | "esvaziar de balão"; "puf" | Corte |
| 13 | 46,0–48,5 | Hoje, o Zé paga a fatura inteira. | `ambiente_digital` | Zé: Confiança (óculos de volta, mãos na cintura) | Botão "PAGAR TOTAL" verde pressionado; ✔ | Close no celular → plano médio | "Fatura paga: total ✔" · "Juros: R$ 0" | Check verde | "plim" | Corte |
| 14 | 48,5–52,5 | O problema nunca foi o cartão. Era o pagamento mínimo. | `estudio_financeiro` | Zé aponta | Cartão com ✔ verde; botão "MÍNIMO" com ⚠ vermelho (sem chifres — o vilão simbólico agora é o Jureco) | Plano médio | ✔ CARTÃO · ⚠ SÓ O MÍNIMO | — | — | Corte |
| 15 | 52,5–57,0 | E você, já caiu nessa? Pobre Raiz. Finanças sem frescura! | `casa_raiz_sala` | Zé: Alegria, aponta para a câmera; tchau | Logo POBRE RAIZ + slogan entram (elemento de encerramento) | Close no Zé → logo | **POBRE RAIZ — FINANÇAS SEM FRESCURA!** · ícone de comentário (sem balão de fala) | Brilho no logo | Vinheta curta (≤ 1 s) | Fim |

**Legendas:** palavra por palavra (como no piloto) em Fredoka ou Baloo 2, branco com contorno #161616; valores e palavras-chave em amarelo #FFD447 (2.2/2.10). Fica fora das áreas de interface do Shorts.

---

## PLANO DE SOM (Capítulo 12)
| Tempo aprox. | Camada | Elemento | Observação |
|---|---|---|---|
| 0,0 | — | **Sem vinheta**: a narração começa no primeiro quadro | 12.17 |
| 0,0–9,5 | Trilha | `music_shopping` (leve, ukulele/marimba) | 15–25 dB abaixo da voz, com ducking |
| 3,5 | Personagem | Motivo curto e elegante do Sr. Juros | só aqui, com moderação |
| 7,5–9,5 | Efeito | Cartão na maquininha + caixa registradora | sincronizado com a compra |
| 9,5–14,5 | Trilha | entra `music_financial_tension` | — |
| 14,5 | **Silêncio** | A trilha para por ~0,5 s antes de "Ele pagou" | 12.18 |
| 18,5 | Jureco | `sfx_jureco_spawn` | — |
| 20–25 | Jureco | `sfx_jureco_eat` (mastigação) | — |
| 25,5–29 | Jureco | `sfx_jureco_grow` (ascendente, elástico) | — |
| 29–34 | Jureco | `sfx_jureco_step` (passos exagerados do Jureco imaginado) | — |
| 34–37,5 | Trilha | entra `music_discovery` → `music_planning` | — |
| 37,5–41,5 | Efeito | Gaveta fechando, carimbo do parcelamento | — |
| 41,5–46 | Jureco + trilha | `sfx_jureco_shrink` a cada parcela; `sfx_jureco_disappear` no fim; `music_progress` | som descendente quando o saldo cai |
| 46–48,5 | Efeito | "Pagamento aprovado" | — |
| 52,5–57 | Marca | `brand_signature_01` (1–2 s, com moeda) junto do logo e slogan | 12.17 |

**Mix final (12.20):** ≈ −14 LUFS integrado · true peak ≤ −1 dBTP · 48 kHz estéreo · exportação AAC. A narração original é preservada; o ajuste de ganho acontece só na mixagem.
**Origem dos sons:** efeitos e assinatura sintetizados do zero (originais). Trilhas dependem de uma fonte licenciada a definir, registrada conforme o 12.25.

---

## VALIDAÇÃO FINANCEIRA
| Item | Cálculo / fonte | Resultado |
|---|---|---|
| Saldo após pagar o mínimo | R$ 2.000 − R$ 300 | **R$ 1.700** ✔ |
| Taxa média do rotativo (real) | Banco Central — pessoas físicas, rotativo total, **outubro/2026: 446,0% a.a.** (divulgado em 27/11/2026; série SGS 25477) | narração: "passaram de 400% ao ano" ✔ |
| Taxa mensal equivalente | (1 + 4,46)^(1/12) − 1 | **≈ 15,2% a.m.** |
| Saldo após 1 mês (simulação) | R$ 1.700 × 1,152 | **≈ R$ 1.958** → "passou de mil e novecentos" ✔ |
| Teto legal | Lei 14.690/2023, art. 28 §1º + Res. CMN 5.112/2023, em vigor desde 03/01/2024: juros e encargos do rotativo e do parcelamento da fatura ≤ 100% da dívida original | R$ 1.700 + até R$ 1.700 = **até R$ 3.400** → "poderia dobrar" ✔ (o piloto dizia "mais que dobrar", o que **é incorreto** pelas regras atuais) |
| Gancho | dívida máxima permitida em juros e encargos sobre o saldo | "até R$ 3.400" ✔ |
| Regra dos 30 dias | Res. CMN 4.549/2017: o saldo só pode ficar no rotativo até o vencimento da fatura seguinte; depois, parcelamento | coerente com "negociou o saldo" ✔ |

**Premissas e ressalvas (Cap. 11.16)**
- A conta de R$ 1.958 é uma **simulação** com a taxa média de out/2026, sem IOF. O IOF é tributo e não entra no teto de 100%, então o valor real pode ser um pouco maior. A frase "passou de mil e novecentos" continua verdadeira.
- A taxa média muda todo mês. Se o vídeo for publicado depois de dezembro de 2026, conferir a série do Banco Central e atualizar o rodapé.
- Pelas regras do 8.7 e do 9.10, o Jureco **não encolhe** na hora da negociação, porque renegociar não é quitar. Ele só encolhe quando as parcelas são pagas.
- Não se cita nenhum banco real. O "banco" é o `banco_sr_juros`, fictício.

---

## ENCERRAMENTO
- **Aprendizado principal:** "O problema nunca foi o cartão. Era o pagamento mínimo." O crédito não aparece como vilão (5.6), o comportamento sim.
- **Chamada para ação (única, 11.19):** "E você, já caiu nessa?"
- **Slogan:** "Pobre Raiz. Finanças sem frescura!"

---

## MATERIAL DE PUBLICAÇÃO
- **Título sugerido:** Zé pagou o mínimo do cartão. Foi aí que o Jureco nasceu.
- **Alternativas:** "A TV que quase custou o dobro" · "O botão do cartão que ninguém deveria apertar"
- **Descrição:**
  > O Zé ganhou um cartão sem anuidade, comprou uma TV e pagou só o mínimo da fatura. Os R$ 1.700 que sobraram foram para o rotativo, um dos créditos mais caros do Brasil (446% ao ano em média em outubro de 2026, segundo o Banco Central). Veja como o Jureco nasceu e como o Zé fez ele sumir.
  >
  > Conteúdo educativo. Valores ilustrativos, sem IOF. Não é recomendação financeira.
  >
  > Pobre Raiz — Finanças sem frescura!
- **Conceito de thumbnail:** Zé em close com expressão de Surpresa, olhando para o celular com o botão "MÍNIMO"; o Jureco (Estado 2) aparece por cima do ombro dele, sorrindo travesso. Fundo claro da sala, texto grande "SÓ O MÍNIMO?" em amarelo com contorno preto. No máximo 3 palavras.
- **Palavras-chave:** cartão de crédito, pagamento mínimo, rotativo, juros do cartão, dívida, educação financeira, finanças pessoais, como sair das dívidas
- **Hashtags:** #PobreRaiz #EducaçãoFinanceira #CartãoDeCrédito #Shorts

---

## CONTROLE DE QUALIDADE (11.22)
| Pergunta | Resposta |
|---|---|
| O gancho desperta curiosidade? | Sim. Valor concreto e surpreendente no primeiro segundo. |
| É fácil de entender? | Sim. Um conceito só (mínimo → rotativo). |
| O conflito é relevante? | Sim. A inadimplência do rotativo foi de 65,9% em out/2026, segundo o Banco Central. |
| Os personagens mantêm a personalidade? | Zé impulsivo e capaz de aprender. Sr. Juros simpático e persuasivo, nunca assustador. Jureco travesso. |
| As consequências são coerentes? | Sim, e o Jureco segue a regra de crescer e encolher com o saldo. |
| Há solução prática? | Sim: parar de usar o cartão, negociar, pagar as parcelas e depois pagar sempre a fatura total. |
| Os cálculos estão corretos? | Sim, ver a validação. Corrige o erro do piloto ("mais que dobrar"). |
| A animação corresponde à narração? | Sim, uma ação por frase. |
| O humor ajuda a história? | Cartão embrulhado de presente, Jureco comendo %, Sr. Juros perdendo o sorriso. |
| Há trechos desnecessários? | Não. |
| O encerramento entrega o aprendizado? | Sim. |
| O título bate com o conteúdo? | Sim. |
| Respeita a identidade do canal? | Sim. Não humilha o Zé e não demoniza o crédito. |
| A duração é compatível? | Sim, cerca de 57 s. |
| Dá para entender sem falas dos personagens? | Sim. |

---

## DIFERENÇAS EM RELAÇÃO AO PILOTO
| Piloto | EP01 |
|---|---|
| "Pode mais que dobrar" (incorreto) | "Poderia dobrar", com o teto legal citado |
| "Juros mais altos do mundo" sem fonte | Taxa do Banco Central com data |
| Sem fase de Transformação | Zé negocia, paga, Jureco some e ele passa a pagar o total |
| Banqueiro de bigode | Sr. Juros oficial |
| Bola "DÍVIDA" e botão com chifres | Jureco oficial |
| 4 cenas em fundo escuro | Estúdio financeiro claro; escuro só no balão de imaginação, se houver |
| Balão "…" no final | Ícone de comentário + logo e slogan |
| Inter Black | Fredoka / Baloo 2 |
| Sem slogan | Com slogan |
