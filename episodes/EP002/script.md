# EP002 — Roteiro oficial

> Versão 1 · 27/11/2026 · modelo 11.20 · regras de som do Cap. 12 · estreia do **Sr. Juros** (Fase 07, decisão C1)
> Status: **roteiro aprovado (narração v01 recebida)** · Ajuste de montagem pedido pelo criador: cenas na sala trocadas pelo **banco** do Sr. Juros, que surge de trás da mesa (em vez de sair do celular).

---

## IDENTIFICAÇÃO
| Campo | Definição |
|---|---|
| Código do episódio | EP002 |
| Título | A parcela que cabia no bolso |
| Títulos alternativos | "O empréstimo pré-aprovado do Sr. Juros" · "Zé fez a conta e o Sr. Juros perdeu o sorriso" |
| Categoria | Crédito e empréstimos (11.8) · série **"As Armadilhas de Sr. Juros"** (15.28) |
| Formato | Vídeo curto vertical 9:16 · 1080 × 1920 · 30 fps |
| Duração estimada | ~55 s (156 palavras; a duração real será a do áudio) |
| Objetivo educativo | Mostrar que uma parcela "pequena" pode esconder um custo total alto: **multiplicar parcela × prazo** e olhar o **CET** antes de aceitar um empréstimo. Mostrar também que, para algo que **não é urgente**, juntar o dinheiro antes sai mais barato. |
| Personagens | **Zé Raiz** e **Sr. Juros** (estreia). Jureco **não aparece** (Estado 0: Zé não contrata a dívida). |
| Cenários | `casa_raiz_sala` (só o gancho, S01) · **`banco_escritorio`** (escritório do Sr. Juros, 5.15; do S03 em diante, pedido do criador) · `ambiente_digital` (oferta de empréstimo, simulação) |
| Objetos | celular, contrato em rolo (se desenrola pelo chão, 5.11), calculadora, cofrinho, controle de videogame genérico (sem marca), calendário de parede |
| Gráficos | `AnimatedCounter`, `ProgressBar` (meta R$ 3.000), cartão de conta (12 × R$ 399) |
| Fases | Zé: Fase 2 → 3, quitou o cartão no EP001 e agora toma uma decisão consciente (3.13) · Sr. Juros: Simpatia → Persuasão → Surpresa → Frustração → Derrota/desmaio cômico (5.8, 5.11) |
| Continuidade | Depois do EP001: dívida do cartão quitada, cartão na gaveta, TV nova na sala, calendário em MAR. Aqui o calendário avança de MAR a NOV durante a economia. |

---

## RESUMO DA HISTÓRIA
Logo depois de quitar o cartão, Zé recebe no celular uma oferta de empréstimo pré-aprovado: R$ 3.000 na hora. O Sr. Juros salta da tela entre confetes e mostra só a parcela: 12 × R$ 399, "cabe no bolso". Zé quase aceita para comprar um videogame novo, mas desta vez faz a conta: 12 × 399 = **R$ 4.788**, quase **R$ 1.800 a mais**. O sorriso do Sr. Juros some. Zé recusa e faz o contrário: guarda R$ 399 por mês. Em 8 meses tem **R$ 3.192**, mais que os R$ 3.000, sem pagar juros. O Sr. Juros desmaia de forma caricata. Fecho: empréstimo não é vilão, mas parcela pequena pode esconder conta grande. Olhe o total e o CET.

---

## GANCHO
| Narração | Ação visual |
|---|---|
| "Zé tinha acabado de quitar o cartão quando o celular apitou." | Primeiro quadro: Zé no sofá, comemorando com o selo verde "Dívida quitada ✔" (eco do EP001). O celular vibra; notificação gigante: "💰 EMPRÉSTIMO PRÉ-APROVADO". |

---

## ROTEIRO DE NARRAÇÃO
*(texto limpo para colar no ElevenLabs, com a voz oficial do canal)*

```
Zé tinha acabado de quitar o cartão quando o celular apitou.

Empréstimo pré-aprovado: três mil reais, na hora.

Era o Sr. Juros. Ele sempre aparece quando a gente está animado.

E só mostrava a parte bonita: doze parcelas de trezentos e noventa e nove reais. Cabe no bolso, né?

Zé quase aceitou, para comprar um videogame novo.

Mas, dessa vez, ele fez a conta.

Doze vezes trezentos e noventa e nove dá quatro mil, setecentos e oitenta e oito reais.

Quase mil e oitocentos a mais, só para ter o dinheiro antes.

O sorriso do Sr. Juros sumiu.

Zé recusou. E fez o contrário: guardou trezentos e noventa e nove por mês.

Em oito meses, já tinha os três mil. Sem pagar um centavo de juros.

Empréstimo não é vilão. Mas parcela pequena pode esconder uma conta grande.

Antes de aceitar, olhe o total e o CET.

E você, já fez essa conta?

Pobre Raiz. Finanças sem frescura!
```

**ElevenLabs (12.11):** mesma voz e configuração do EP001 (Stability 50% · Similarity 75%, a confirmar) · arquivo `EP002_narracao_v01` (WAV 48 kHz de preferência).
**Pronúncia:** "CET" deve ser lido como **"cê-é-tê"**. Se a voz ler "cet", escrever `cê é tê` só no texto do ElevenLabs.
**Emoção por trecho (12.9):** gancho = Alegria/Curiosidade · oferta = Humor (tom de "propaganda") · "Cabe no bolso, né?" = ironia leve · "fez a conta" = Determinação · resultado da conta = Surpresa · "sorriso sumiu" = Humor · economia = Satisfação · fecho = Reflexão.

---

## ROTEIRO TÉCNICO
*Tempos estimados. Serão recalculados pelas marcações de tempo das palavras no áudio final (12.21 / 15.11).*

| # | Tempo | Narração | Cenário | Personagens / expressões | Ação | Câmera | Texto / valores | Gráficos / efeitos | Som | Transição |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0,0–3,5 | Zé tinha acabado… o celular apitou. | `casa_raiz_sala` (dia) | Zé: celebrating → surprised | Selo "Dívida quitada ✔" some; celular vibra na mão do Zé | Plano médio | ✔ Dívida quitada | Tremor do celular | `sfx_notification` | cut |
| 2 | 3,5–6,5 | Empréstimo pré-aprovado… na hora. | `ambiente_digital` (oferta) | — | Tela nova `LoanOfferScreen`: "PRÉ-APROVADO", **R$ 3.000,00**, botão "QUERO AGORA" pulsando | Close no celular | **R$ 3.000** · "na hora" | Brilhos, pulso do botão | "plim" | zoom-out |
| 3 | 6,5–10,5 | Era o Sr. Juros… animado. | `casa_raiz_sala` | **Sr. Juros (estreia)**: Simpatia; Zé: surprised → excited | Sr. Juros "sai" da tela do celular numa chuva de confetes, ajeita o paletó e faz reverência | Plano médio, os dois no quadro | — | Confetes, brilho | "ta-dá" curto (novo, sintetizado) | cut |
| 4 | 10,5–16,0 | E só mostrava… Cabe no bolso, né? | `casa_raiz_sala` | Sr. Juros: Persuasão (sorriso lateral, olhos semicerrados); Zé: excited | Sr. Juros aponta para uma plaquinha **"12× R$ 399"** em letras grandes, enquanto atrás dele um **contrato gigante se desenrola pelo chão** (5.11) | Leve aproximação nos dois | **12× de R$ 399** (grande) | Contrato em rolo | "whoosh" do rolo | cut |
| 5 | 16,0–18,5 | Zé quase aceitou… videogame novo. | `casa_raiz_sala` | Zé: excited (imagina); Sr. Juros: Ganância (esfrega as mãos) | Controle de videogame genérico brilha na mão do Zé; o polegar vai até "QUERO AGORA" | Close na mão/celular | — | Brilho no controle | — | cut |
| 6 | 18,5–20,5 | Mas, dessa vez, ele fez a conta. | `casa_raiz_sala` | Zé: thinking → determined | O polegar **para** no ar. Zé guarda o controle e pega a calculadora | Close no Zé | — | — | **silêncio ~0,4 s** antes de "Mas" (12.18) · "clic" | cut |
| 7 | 20,5–26,5 | Doze vezes… setecentos e oitenta e oito reais. | inserto `ambiente_digital` (calculadora) | Zé: surprised | Cartão de conta: **12 × R$ 399 =** contador sobe até **R$ 4.788** | Close na conta | 12 × R$ 399 = **R$ 4.788** | `AnimatedCounter` | teclas da calculadora · "boing" no resultado | cut |
| 8 | 26,5–30,0 | Quase mil e oitocentos… dinheiro antes. | inserto | — | Comparação: **R$ 3.000** (verde) × **R$ 4.788** (vermelho); a diferença se destaca: **+ R$ 1.788** | Plano fechado | Você recebe **R$ 3.000** · Você paga **R$ 4.788** · **+ R$ 1.788** | Barras lado a lado | "estalo" | cut |
| 9 | 30,0–32,0 | O sorriso do Sr. Juros sumiu. | `casa_raiz_sala` | Sr. Juros: Simpatia → **Frustração** (o sorriso "derrete") | O contrato se enrola de volta sozinho | Close no Sr. Juros | — | — | "uóóó" descendente (novo) | cut |
| 10 | 32,0–36,5 | Zé recusou… por mês. | `casa_raiz_sala` | Zé: confident; Sr. Juros: Surpresa | Zé toca em "Agora não" ✔; coloca a primeira nota no **cofrinho** | Plano médio | ✔ Recusado · **R$ 399 / mês** | — | `sfx_coin` | cut |
| 11 | 36,5–41,5 | Em oito meses… centavo de juros. | `casa_raiz_sala` | Zé: happy → celebrating; Sr. Juros: **Derrota → desmaio caricato** (5.11) | Calendário vira MAR → NOV; a cada virada uma moeda cai no cofrinho; `ProgressBar` enche até **R$ 3.192**; o Zé ergue o controle (comprado à vista) | Plano médio fixo | Meta **R$ 3.000** · Guardado **R$ 3.192** ✔ · **Juros: R$ 0** | Barra verde | moedas ×8 · "aprovado" | cut |
| 12 | 41,5–46,5 | Empréstimo não é vilão… conta grande. | `ambiente_digital` | — | Placa "12× R$ 399" **pequena** e, atrás dela, a conta **R$ 4.788** grande | Plano médio | parcela pequena · **conta grande** | — | — | cut |
| 13 | 46,5–49,0 | Antes de aceitar, olhe o total e o CET. | `ambiente_digital` | — | Checklist: ✔ **Valor total** · ✔ **CET (Custo Efetivo Total)** | Plano médio | **CET = Custo Efetivo Total** | Selos verdes | "plim" ×2 | cut |
| 14 | 49,0–55,0 | E você, já fez essa conta? Pobre Raiz. Finanças sem frescura! | `casa_raiz_sala` → tela final | Zé: happy, aponta para a câmera; Sr. Juros, ao fundo, se recompõe e ajeita a gravata | Logo em círculo + slogan | Close no Zé → logo | **POBRE RAIZ — FINANÇAS SEM FRESCURA!** | — | `brand_signature_01` | fim |

**Legendas:** palavra por palavra, iguais ao EP001 (Fredoka branca, contorno preto; valores e palavras-chave em amarelo). Palavras-chave: empréstimo, parcela, conta, juros, CET, total.
**Sr. Juros não fala** (5.12): só gestos, expressões, plaquinhas e números. Nada de boca animada em sincronia com a narração.
**Sem marcas reais** (5.10): app de banco fictício e controle de videogame genérico.

---

## VALIDAÇÃO FINANCEIRA
*(vai para `financial_validation.json`; os valores-fonte vão para `financial_data.json` em centavos, D5)*

| Item | Cálculo / fonte | Resultado |
|---|---|---|
| Valor oferecido | dado da história (oferta fictícia) | R$ 3.000,00 |
| Parcela | dado da história | 12 × R$ 399,00 |
| Total pago | 12 × 399 | **R$ 4.788,00** ✔ → "quatro mil, setecentos e oitenta e oito" |
| Custo do empréstimo | 4.788 − 3.000 | **R$ 1.788,00** ✔ → "quase mil e oitocentos a mais" |
| Taxa implícita da oferta (CET) | resolve 3.000 = 399 × [1 − (1 + i)^−12] / i | **≈ 8,04% a.m. ≈ 153% a.a.** (não narrada; pode ir no rodapé como "CET da oferta fictícia") |
| Economia mensal | dado da história | R$ 399,00 / mês |
| Tempo para juntar R$ 3.000 | 7 × 399 = 2.793 (não chega) · 8 × 399 = **3.192** ✔ | "Em oito meses, já tinha os três mil" ✔ |
| Juros pagos guardando | sem crédito | **R$ 0** ✔ ("sem pagar um centavo de juros") |
| CET | instituições financeiras são obrigadas a informar o Custo Efetivo Total antes da contratação (Res. CMN 3.517/2007) | ✔ (a norma será conferida na fonte oficial antes da publicação) |

**Premissas:**
- A oferta é **fictícia**: R$ 3.000 em 12 × R$ 399, com o CET já incluído na parcela.
- A economia não considera rendimento. Se o dinheiro ficasse numa aplicação, ele chegaria aos R$ 3.000 um pouco antes, então "oito meses" é uma estimativa conservadora.
- **Taxa média do Banco Central não é citada** neste episódio. Não consegui confirmar o dado de out/2026 do crédito pessoal não consignado em fonte oficial (o site do BC está bloqueado nesta sessão e as notícias divergem). Por isso a lição depende só da conta da oferta, que é verificável.
- O episódio **não** demoniza o crédito (5.6 / 5.18): a frase "Empréstimo não é vilão" deixa claro que o problema é aceitar sem fazer a conta, por algo que podia esperar.

---

## NOVOS RECURSOS NECESSÁRIOS (Fase 07)
| Recurso | Tipo | Observação |
|---|---|---|
| `SrJuros` | personagem (rig modular, 5.17) | Referência oficial `assets/references/characters/sr_juros/`. Expressões usadas: simpatia, persuasão, ganância, surpresa, frustração, derrota (+ desmaio). Gravata com movimento independente. |
| `LoanOfferScreen` | tela do app fictício | "Pré-aprovado", valor, parcela, botões "Quero agora" / "Agora não" |
| `ContractScroll` | objeto | Rolo de contrato que se desenrola e se enrola de volta |
| `Calculator`, `PiggyBank`, `GameController` | objetos | Genéricos, sem marca |
| Cartão de conta / comparação | gráfico | "12 × R$ 399 = R$ 4.788" e barras R$ 3.000 × R$ 4.788 |
| Efeitos sonoros novos | som sintetizado | "ta-dá" (entrada do Sr. Juros), "uóóó" descendente (frustração), teclas de calculadora |

Reaproveitados do EP001: sala, Zé, câmera, legendas, contador, barra de progresso, calendário, moedas, tela final, sons.
