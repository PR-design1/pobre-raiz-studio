# EP001 — Roteiro oficial (episódio piloto do Pobre Raiz Studio)

> Versão 3 · 27/11/2026 · alinhada ao **15.38** (decisão C1 do criador) · modelo 11.20 · regras de som do Cap. 12
> Status: **roteiro proposto → aguardando aprovação do criador → gravação no ElevenLabs**
> Histórico: v1/v2 tinham Sr. Juros e o banco (Opção A). Foram substituídas pela decisão C1 (15.38: Zé + Jureco, sala + ambiente digital, ~45 s).

---

## IDENTIFICAÇÃO
| Campo | Definição |
|---|---|
| Código do episódio | EP001 |
| Título | A dívida que crescia mesmo quando Zé pagava a fatura |
| Categoria | Histórias de endividamento (11.8) · série "Jureco, o Monstro das Dívidas" (15.28) |
| Formato | Vídeo curto vertical 9:16 · 1080 × 1920 · 30 fps |
| Duração estimada | ~50 s (cerca de 135 palavras a 155–165 palavras por minuto; a duração real será a do áudio) |
| Objetivo educativo | Mostrar, com uma simulação validada, que pagar só o mínimo leva o restante para o rotativo, cujos juros altos fazem a dívida crescer mesmo com pagamento, e que a saída é parar de aumentá-la, negociar e pagar o saldo de fato (15.38) |
| Personagens | **Zé Raiz** e **Jureco** |
| Cenários | `casa_raiz_sala`, `ambiente_digital` (fatura do cartão, compra aprovada, parcelamento) |
| Objetos | celular, cartão, TV (tela independente, 13.16), calendário de parede, gaveta do rack |
| Gráficos | `AnimatedCounter`, `DebtMeter`, selo de taxa com fonte |
| Fases | Zé: Fase 1 → início da Fase 3 (3.13) · Jureco: estreia (Estados 0 → 1 → 2 → 1 → 0) |

---

## RESUMO DA HISTÓRIA
Zé compra uma TV de R$ 2.000 no cartão. Na fatura, paga só o mínimo de R$ 300 achando que resolveu. Os R$ 1.700 restantes vão para o rotativo e o Jureco nasce. Com os juros do rotativo, em um mês a dívida passa de R$ 1.900. Zé decide mudar: guarda o cartão, parcela o saldo pelo app e paga as parcelas sem novas compras. A cada parcela o saldo cai e o Jureco encolhe, até sumir.

---

## GANCHO
| Narração | Ação visual |
|---|---|
| "Zé pagou a fatura do cartão. Ou melhor: pagou uma parte. E a dívida cresceu mesmo assim." | Primeiro quadro: Zé sorrindo com o celular mostrando "Pagamento realizado ✔". Em "uma parte", o ✔ encolhe e mostra "R$ 300 de R$ 2.000". Em "cresceu", um contador vermelho sobe ao lado e o Zé faz expressão de surpresa. |

---

## ROTEIRO DE NARRAÇÃO
*(texto limpo para colar no ElevenLabs, com a voz oficial do canal)*

```
Zé pagou a fatura do cartão.

Ou melhor: pagou uma parte.

E a dívida cresceu mesmo assim.

Tudo começou com uma TV de dois mil reais no cartão.

Na fatura, um botão chamou atenção: pagar só o mínimo. Trezentos reais.

Zé pagou.

E os outros mil e setecentos foram para o rotativo.

Foi aí que o Jureco nasceu.

Os juros do rotativo passavam de quatrocentos por cento ao ano, segundo o Banco Central.

Em um mês, a dívida já tinha passado de mil e novecentos reais.

Dessa vez, Zé resolveu fazer diferente.

Guardou o cartão, parcelou o saldo e pagou as parcelas, sem fazer novas compras.

A cada parcela paga, o Jureco encolhia.

Até sumir.

O problema nunca foi o cartão. Era o pagamento mínimo.

E você, já caiu nessa?

Pobre Raiz. Finanças sem frescura!
```

**ElevenLabs (12.11, ponto de partida):** voz clonada oficial · Stability 45% · Similarity 80% · Style 15% · Speed 1,05 · Speaker Boost ativado · exportar WAV 48 kHz (ou MP3 de alta qualidade) · arquivo `EP001_narracao_v01.wav`.
**Emoção por trecho (12.9):** gancho = Curiosidade/Humor · compra = Humor · fatura/rotativo = Preocupação · taxa = Explicação · "mil e novecentos" = Surpresa · "fazer diferente" = Determinação · Jureco sumindo = Satisfação · fecho = Reflexão.

---

## ROTEIRO TÉCNICO
*Tempos estimados. Serão recalculados pelas marcações de tempo das palavras no áudio final (12.21 / 15.11).*

| # | Tempo | Narração | Cenário | Personagens / expressões | Ação | Câmera | Texto / valores | Gráficos / efeitos | Som | Transição |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0,0–4,5 | Zé pagou… cresceu mesmo assim. | `casa_raiz_sala` | Zé: happy → confused → surprised | Celular: "Pagamento realizado ✔" → "R$ 300 de R$ 2.000"; contador vermelho sobe | Plano médio → aproximação leve | ✔ Pago · **R$ 300 de R$ 2.000** | `AnimatedCounter` vermelho | notificação · "boing" | cut |
| 2 | 4,5–7,5 | Tudo começou com uma TV… no cartão. | `casa_raiz_sala` (flashback, luz mais quente) | Zé: excited | Zé aproxima o cartão do celular; TV no rack liga com brilho | Plano geral | Etiqueta **R$ 2.000** na TV | Brilhos | "compra aprovada" | slide_left (volta no tempo) |
| 3 | 7,5–12,0 | Na fatura, um botão… Trezentos reais. | `ambiente_digital` (fatura) | — (mão do Zé) | Fatura R$ 2.000,00; botão "PAGAR MÍNIMO" pulsa; polegar aperta | Close no celular; zoom no botão | Total **R$ 2.000,00** · Mínimo **R$ 300,00** | Pulso e brilho do botão | "plim" | cut |
| 4 | 12,0–16,0 | Zé pagou. E os outros… rotativo. | `ambiente_digital` → `casa_raiz_sala` | Zé: relieved → confused | O valor se divide: R$ 300 sai verde ✔; R$ 1.700 escorrega para a etiqueta "ROTATIVO" | Plano médio | R$ 2.000 − R$ 300 = **R$ 1.700** | Setas; ícone ⚠ | **silêncio de ~0,5 s** antes de "Zé pagou" (12.18) · "whoosh" | cut |
| 5 | 16,0–18,0 | Foi aí que o Jureco nasceu. | `casa_raiz_sala` | Jureco: Estado 1 (≈20% da altura do Zé), travessura; Zé: scared | `jureco_spawn` saindo da tela do celular numa nuvenzinha e pousando na mesa de centro | Close no Jureco | — | Nuvem de surgimento | `sfx_jureco_spawn` | cut |
| 6 | 18,0–23,5 | Os juros do rotativo… Banco Central. | `casa_raiz_sala` | Jureco: fome (`jureco_eat`, come símbolos de %); Zé: worried | Símbolos de % flutuam e o Jureco os come | Plano médio | **+400% ao ano** · rodapé: *"Banco Central — taxa média do rotativo, out/2026: 446% a.a."* | % flutuantes | `sfx_jureco_eat` | cut |
| 7 | 23,5–27,5 | Em um mês, a dívida… mil e novecentos reais. | `casa_raiz_sala` | Jureco cresce para o Estado 2 (≈45%); Zé: hands_on_head | Calendário de parede vira 1 página; `DebtMeter` R$ 1.700 → R$ 1.958 | Leve afastamento para caber o Jureco | **R$ 1.958** · rodapé: *"simulação: 15,2% ao mês, sem IOF"* | `calendar_transition` curto | `sfx_jureco_grow` | cut |
| 8 | 27,5–29,5 | Dessa vez, Zé resolveu fazer diferente. | `casa_raiz_sala` | Zé: determined (postura firme); Jureco: surprised | Zé encara o Jureco e respira fundo | Close no Zé | — | — | (trilha: nenhuma no piloto, C7) | cut |
| 9 | 29,5–35,0 | Guardou o cartão, parcelou… novas compras. | `casa_raiz_sala` + inserto `ambiente_digital` | Zé: determined | Cartão entra na gaveta do rack (fecha); inserto no app: "Parcelar saldo" → ✔; selo "Novas compras: 0" | Plano médio + inserto | ✔ Cartão guardado · ✔ Saldo parcelado · **Novas compras: 0** | Selos verdes | gaveta "clic" · "aprovado" | cut |
| 10 | 35,0–39,0 | A cada parcela paga… Até sumir. | `casa_raiz_sala` | Jureco: scared → defeat → some; Zé: relieved → laughing | Calendário avança; a cada parcela o `DebtMeter` cai; `jureco_shrink` 2 → 1 → 0; `jureco_disappear` | Plano médio fixo | Saldo caindo até **R$ 0** | Barra verde; nuvenzinha "puf" | `sfx_jureco_shrink` ×2 · `sfx_jureco_disappear` | cut |
| 11 | 39,0–42,0 | O problema nunca foi o cartão. Era o pagamento mínimo. | `ambiente_digital` | — | Cartão com selo verde ✔; botão "MÍNIMO" com ⚠ vermelho | Plano médio | ✔ CARTÃO · ⚠ SÓ O MÍNIMO | — | "estalo" | cut |
| 12 | 42,0–47,0 | E você, já caiu nessa? Pobre Raiz. Finanças sem frescura! | `casa_raiz_sala` → tela final | Zé: happy, aponta para a câmera e acena | Logo oficial e slogan entram | Close no Zé → logo | **POBRE RAIZ — FINANÇAS SEM FRESCURA!** | Brilho no logo | `brand_signature_01` (1–2 s) | fim |

**Legendas:** palavra por palavra, em **Fredoka** branca com contorno preto #161616. Valores e palavras-chave em amarelo #FFD447. Números nos gráficos em **Nunito ExtraBold**. Tudo dentro das áreas seguras (13.26).
**Sem balão de pensamento** neste episódio: a cena da dívida "imaginada" foi retirada para caber em ~45 s.

---

## VALIDAÇÃO FINANCEIRA
*(vai para `financial_validation.json`; os valores-fonte vão para `financial_data.json` em centavos, D5)*

| Item | Cálculo / fonte | Resultado |
|---|---|---|
| Compra | TV | R$ 2.000,00 |
| Pagamento mínimo | dado da história | R$ 300,00 |
| Saldo para o rotativo | 2.000 − 300 | **R$ 1.700,00** ✔ |
| Taxa real citada | Banco Central, rotativo pessoa física, **out/2026: 446,0% a.a.** (divulgado em 27/11/2026) | narração: "passavam de quatrocentos por cento ao ano" ✔ |
| Taxa mensal equivalente | (1 + 4,46)^(1/12) − 1 | ≈ 15,2% a.m. |
| Saldo após 1 mês (simulação) | 1.700 × 1,152 | ≈ **R$ 1.958** → "passado de mil e novecentos" ✔ |
| Teto legal (contexto, não narrado) | Lei 14.690/2023 + Res. CMN 5.112/2023: juros e encargos ≤ 100% da dívida original | máximo de R$ 3.400 (sem IOF) |
| Regra do rotativo | Res. CMN 4.549/2017: só até o vencimento da fatura seguinte, depois parcelamento | coerente com "parcelou o saldo" ✔ |
| Encolhimento do Jureco | Parcelas fixas pagas reduzem o saldo devedor (amortização) | Jureco encolhe a cada parcela paga, **não** no momento do parcelamento ✔ (8.7, 14.9) |

**Premissas:** valores de compra e de mínimo são fictícios (exemplo). O cálculo de 1 mês é uma simulação com a taxa média de out/2026, sem IOF. O parcelamento também cobra juros (média de 194,7% a.a. em out/2026, segundo o Banco Central), e por isso o episódio **não mostra valores de parcela**: diz só que pagá-las reduz o saldo. Se o vídeo for publicado depois de dez/2026, atualizar o rodapé com a taxa mais recente.

---

## ENCERRAMENTO
- **Aprendizado:** "O problema nunca foi o cartão. Era o pagamento mínimo." (crédito não é vilão, 5.6 / 9.16)
- **Chamada para ação única (11.19):** "E você, já caiu nessa?"
- **Slogan + assinatura sonora** (11.18 / 12.17)

---

## MATERIAL DE PUBLICAÇÃO
- **Título:** A dívida que crescia mesmo quando Zé pagava a fatura
- **Alternativos:** "Zé pagou o mínimo e o Jureco nasceu" · "O botão da fatura que ninguém deveria apertar"
- **Descrição:**
  > O Zé comprou uma TV de R$ 2.000 no cartão e pagou só o mínimo da fatura. Os R$ 1.700 restantes foram para o rotativo, que em outubro de 2026 cobrava em média 446% ao ano, segundo o Banco Central. Veja como o Jureco nasceu e como o Zé fez ele sumir.
  >
  > Conteúdo educativo. Valores ilustrativos, sem IOF. Não é recomendação financeira.
  >
  > Pobre Raiz — Finanças sem frescura!
- **Comentário fixado:** "Você já pagou só o mínimo alguma vez? Conta aqui 👇"
- **Thumbnail:** Zé em close (surpreso) com o celular mostrando "MÍNIMO R$ 300"; Jureco (Estado 2) sorrindo por cima do ombro; texto "SÓ O MÍNIMO?" (Fredoka amarela, contorno preto).
- **Playlist:** Jureco, o Monstro das Dívidas
- **Hashtags:** #PobreRaiz #EducaçãoFinanceira #CartãoDeCrédito #Shorts
- **Fontes:** Banco Central do Brasil — estatísticas de crédito, out/2026.

---

## CONTROLE DE QUALIDADE (11.22) — resumo
O gancho é verdadeiro ("pagou uma parte") ✔ · um único conceito ✔ · Zé erra e aprende, sem ser humilhado ✔ · o Jureco segue as regras de tamanho ✔ · solução prática ✔ · cálculos validados ✔ · uma ação visual por frase ✔ · nenhum personagem fala ✔ · ~50 s ✔ · 2 personagens ✔ · só os cenários previstos para a primeira fase de construção ✔.
