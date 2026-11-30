# CHANGELOG — Universo Pobre Raiz

## Pobre Raiz Studio (código)
### studio-0.17.0 — 30/11/2026 · Mãos v4 (pedido do criador: "aparece um círculo")
- Punho redesenhado com anatomia: dorso mais largo que o pulso, 4 nós dos dedos, vincos dos dedos dobrados e sombra embaixo; gira junto com o antebraço (antes era um círculo fixo). Polegar no estilo "luva" (opção 2 escolhida pelo criador): sem volume à mostra, só um vinco na lateral de dentro.
- Mão aberta: palma maior, dedos longos e separados (médio maior, mindinho menor), polegar colado ao indicador (regra de gestos).
- Encaixe no pulso sem "punho de camisa": o contorno da mão começa na linha do contorno do braço. Vale para Zé, elenco e Sr. Juros.
- Testes `MaosTeste` e `MaosZoom`.
### studio-0.16.0 — 30/11/2026 · D25: 60 qps + Zé de 3/4 e de perfil
- `Episodio60`: envelope dos episódios novos (motor de movimento v4 + desfoque de movimento); `FPS_V4 = 60`.
- Zé com giro contínuo de 0 (frente) a 1 (3/4) e 2 (perfil): olho e sobrancelha do lado de lá encolhem e somem, orelha vai para o meio da cabeça, boca e bochechas acompanham, e os efeitos do rosto (suor, lágrimas, pavor, rugas) seguem o giro.
- Testes: `GiroTeste` (folha 5 ângulos × 3 expressões) e `GiroAnim` (60 qps).
- Elenco dos Causos (Figurante) com o mesmo giro até o perfil: orelha, olho do lado de lá some, boca/bigode/bochecha acompanham, óculos (de grau e escuros) com haste até a orelha no perfil, brinco vai para a orelha visível. Teste `GiroElencoTeste`.
### studio-0.15.0 — 29/11/2026 · HISTORIA01 + EP009 (✅ aprovados pelo criador; vídeos finais entregues)
- HISTORIA01 "Quando o preço mudava todo dia" (longo, Dinheiro na História): cenários novos `supermercado_anos90` (setores organizados, entrada, ilha de promoção, refrigerador, hortifrúti, caixa), `cozinha_1993` (mesa detalhada) e `varanda`; Dona Lurdes, remarcador, vó e neta; etiquetadora, cédulas que trocam de nome, CR$ × URV, bola de neve na ladeira, cofre bloqueado, régua URV, balão de lembrança e comentários subindo. Final −14,2 LUFS / −1,2 dBTP; thumbnail a partir da referência do criador.
- EP009 "O boleto que não era do banco": cenário novo `ponto_onibus`; golpista (silhueta), lupa, checklist, boleto com layout real e boleto falso com sinais de golpe. Final −14,2 LUFS / −1,4 dBTP.
- Figurante: penteados `puffs` e cachos com volume atrás, estampa, brincos, faixa, bigode, crachá, cartola, capa, avental.
### studio-0.14.0 — 29/11/2026 · CAUSOS002 (✅ aprovado pelo criador; vídeo final entregue)
- Cenário novo `museu_dos_tipos` (vitrines com spot, plaquinhas de latão que giram, cordão de veludo).
- Elenco novo: o Mágico (cartola + capa; voz "Dioke") e a Dona Cida (coque, óculos, avental; voz "Mariana – Bright and expressive").
- Animações novas: dinheiro que vira fumaça, pilha de presentes, chuva de boletos, coelho da cartola, guarda-chuva pequeno, envelopes com destino.
- Figurantes: toca de Natal igual à do Zé; acessórios cartola, capa e avental.
- CAUSOS002 final masterizado (−14,2 LUFS / −1,4 dBTP), SRT com falas, thumbnails (Papai Noel com barba só na thumbnail) e pacote de publicação.
- BOASVINDAS: calendário semanal atualizado para a agenda D21 (trecho emendado no final aprovado).
### studio-0.13.0 — 29/11/2026 · Estilo v3 dos personagens + CAUSOS001 (✅ aprovado pelo criador; vídeo final entregue)
- Estilo v3 (pedido do criador, referência enviada): sombreamento suave, brilho e bochechas; olhos com íris, dois brilhos e sem o tracinho de cílio; bochecha acompanha o tom de pele.
- Camisas em peça única (manga integrada ao tronco, sem ombro sobreposto); terno do Sr. Juros em peça única com sombreado e lenço; Jureco com volume.
- Mãos: mão aberta com dedos e contorno único (polegar colado, regra de gestos), punho com dobras; figurantes com a mão na própria cor de pele (fim do `<style>` global).
- Carro novo (`src/props/Carro.tsx`): SUV prata em vista lateral, inspirado na referência do criador.
- Cenários com chão/asfalto estendidos (fim da faixa creme no rodapé em enquadramentos verticais).
- CAUSOS001 "Dublê de rico": final masterizado (−14,2 LUFS / −1,3 dBTP), SRT com falas, thumbnails e pacote de publicação. Vídeos anteriores mantidos no estilo antigo (decisão do criador).
### studio-0.7.0 — 28/11/2026 · Fase 07 — Sr. Juros + EP002 (✅ aprovado pelo criador; vídeo final entregue)
- Sr. Juros (✅ aprovado): 12 expressões, poses próprias, gravata com movimento.
- EP002 "A parcela que cabia no bolso": composição completa (14 cenas), dados e validação financeira.
- Objetos e tela de oferta de empréstimo; confete; 3 sons novos; tela final com Curta e Compartilhe.
- Novo cenário `banco_escritorio` (pedido do criador). Joinha do Zé redesenhado (o antigo podia parecer gesto obsceno); EP001 re-renderizado (v2).
### studio-0.6.0 — 27/11/2026 · Fase 06 — EP001 (✅ aprovado pelo criador; vídeo final entregue)
- Composição EP001 completa (12 cenas), dados e validação financeira, storyboard e textos de publicação.
- Prévia 540×960 gerada para revisão (15.18).
- Vídeo final masterizado (−13,8 LUFS / −1,45 dBTP), legendas .srt e registro de continuidade.
- Tela final: logo recortado em círculo com fundo transparente (`logo_pobre_raiz_v1_circulo.png`), sem o quadrado; pedido do criador. Prévia v03.
- Zé Raiz: tronco remodelado (cápsula macia, ombros redondos, barra arredondada) e mangas curtas em tubo, a pedido do criador ("camisa muito quadrada"); base: primeiro vídeo. Prévia v02.

### studio-0.5.0 — 27/11/2026 · Fase 05 — Recursos narrativos (✅ aprovada pelo criador)
- Câmera por quadros-chave e tremor; transições; gráficos financeiros; efeitos visuais.
- Legendas palavra por palavra sincronizadas às marcações de tempo da narração.
- Biblioteca sonora original (20 efeitos + assinatura da marca); disparo por quadro.
- Tela final com logo e slogan; scripts de sincronização da narração e de masterização (−14 LUFS).

### studio-0.4.0 — 27/11/2026 · Fase 04 — Jureco (✅ aprovada pelo criador)
- Componente modular `Jureco` com 5 estados proporcionais ao Zé, crescimento elástico a partir da base e contorno constante.
- 12 expressões e as 13 animações especiais do 8.18; âncora de boca para alimentação simbólica.

### studio-0.3.0 — 27/11/2026 · Fase 03 — Cenários iniciais (✅ aprovada pelo criador)
- Sala de Zé Raiz em camadas com 4 variações; TV, gaveta, calendário e relógio interativos.
- App bancário fictício (5 telas + notificação), estúdio financeiro, câmera com parallax.
- Objetos: cartão, nota, moeda, fatura, calendário, TV; utilitário monetário em centavos.

### studio-0.2.0 — 27/11/2026 · Fase 02 — Zé Raiz (✅ aprovada pelo criador)
- Componente modular `ZeRaiz` com rig articulado, 15 expressões, 15 poses, idle/caminhada/pulo, óculos removíveis, âncoras.
- Objetos `Phone` e `Wallet`; ciclos de animação reutilizáveis; utilidades geométricas.
- Composições de teste e folhas de expressões/poses.

### studio-0.1.0 — 27/11/2026 · Fase 01 — Estrutura
- Projeto Remotion/React/TypeScript criado com versões fixas.
- Configuração central: `src/config/brand.ts`, `video.ts`, `safeAreas.ts`, `audio.ts`, `fonts.ts`.
- Composições de teste da Fase 01 e guia de área segura.
- Fontes oficiais locais (OFL) e catálogo de recursos `registry/asset_registry.json`.
- EP001: narração v01 registrada (`narration_record.json`, `EP001_words.json`, `narration.txt`).
- Aprovação: **Fase 01 aprovada pelo criador** após teste no notebook Windows (fontes e som OK).

---

# Bíblia Oficial

Formato de versão conforme o 14.26 (vMAIOR.MENOR.CORREÇÃO).

## v1.0.1 — 27/11/2026
| Campo | Registro |
|---|---|
| Capítulos alterados | Nenhum (texto oficial intacto). Só os ANEXOS (registro de decisões). |
| Descrição | Criador aprovou as recomendações do plano técnico: C1 (EP001 segue o 15.38, substituindo a D4/Opção A), C2–C7, fontes (P7) e balão de pensamento (P8). Propostas de logotipo geradas (P6, pendente de escolha). |
| Impactos | Fase 04-A cancelada; Sr. Juros na Fase 07 (EP002). Roteiro do EP001 reescrito (v3, ~50 s). |
| Aprovação | Criador: "faça conforme sugestão" |

## v1.0.0 — 27/11/2026
| Campo | Registro |
|---|---|
| Versão | 1.0.0 (versão conceitual inicial, definida no Encerramento da Bíblia) |
| Capítulos | 01 a 15 + Encerramento, incorporados na íntegra |
| Descrição | Consolidação dos 15 capítulos em `docs/BIBLIA_OFICIAL_POBRE_RAIZ.md`; anexos separados do texto oficial; imagens oficiais dos 6 personagens e diagrama de relacionamentos registrados |
| Decisões do criador | D1 (paleta oficial nos personagens), D2 (normalização só na mixagem), D3 (texto do Cap. 09 prevalece sobre o diagrama), D4 (Opção A no EP001; ver contradição C1 no plano técnico), D5 (`financial_data.json` + `financial_validation.json`), D6 (criar repositório Git), D7 (Remotion: uso permitido), D8 (ElevenLabs: uso comercial permitido), D9 (fontes aprovadas) |
| Motivo | Conclusão da etapa de definição conceitual (15.41) |
| Impactos | Libera a elaboração do plano técnico; a implementação continua bloqueada até a aprovação do criador |
| Aprovação | Conteúdo dos capítulos: autoria do criador. Consolidação: pendente de conferência pelo criador |

### Histórico anterior (rascunhos)
- v0.1 a v0.14 (27/11/2026): incorporação progressiva dos capítulos 01→14, recebidos fora de ordem (o 09 chegou depois do 10 e do 11). As imagens oficiais chegaram depois do Cap. 08.

## Caminhada v2 (EP005, pedido do criador: "muito mecânico e lateral")
- Esqueleto compartilhado (Zé + figurantes): passada sincronizada com o deslocamento (`walkDistance`, pé plantado não patina),
  quadril desce no contato e sobe na passagem, joelho dobra para a frente (IK de 2 ossos), corpo inclinado 4°,
  rosto virado para o lado da caminhada (efeito 3/4), cabeça balança de leve.
- Braços em profundidade: o da frente dobra e cruza diante da barriga; o de trás encurta e passa por trás do tronco
  (antes abriam e fechavam para os lados).
- Parada suave: `animationIntensity` reduz a passada até os pés se juntarem. Folha de revisão: composição `WalkSheet`.
- Giro 3/4 na caminhada (pedido: "gira o rosto e o tronco pra frente"): traços do rosto deslizam para a frente e
  estreitam, boné (costuras, botão, aba) acompanha, orelha aparece do lado de trás; tronco estreita, gola vai para a
  frente, ombro e quadril do lado de longe recuam. Volta ao rosto de frente quando ele para (giro segue a intensidade).
- Braço do lado de longe (mão esquerda do personagem) fica escondido atrás do tronco durante a caminhada em 3/4 (pedido do criador).
- Braço de perto (direito) na caminhada 3/4: sempre na frente do tronco, balançando frente/trás no plano da tela (o ombro não some mais).
- Figurantes: cabelo longo redesenhado (cai atrás das costas, desenhado atrás do corpo; franja com risca; volume acompanha o giro 3/4).
- Figurantes: topo do cabelo longo = contorno da cabeça (encaixe perfeito); volume de trás arredondado. D18: autorrevisão antes da prévia.
- Braço de longe (esquerdo) na caminhada 3/4 refeito: ombro sempre visível na borda do peito; balança em oposição ao direito, aparece à frente do peito na ida e some atrás das costas na volta (antes ficava 100% escondido e parecia não ter braço).
- Calça: quadril arredondado (cápsula) ligando as pernas e pontas das pernas arredondadas — sem quinas quadradas entre pernas e tronco na caminhada (Zé e figurantes).

## EP005 "Natal em 10 vezes" — final (28/11/2026)
- Final `renders/EP005/EP005_final_vertical.mp4` (69,1 s; −14,1 LUFS; −1,37 dBTP), SRT, thumbnails (horizontal e vertical),
  pacote de publicação (sáb 05/12, 11h) e registro de continuidade na bíblia. Prévias v01→v05 (caminhada v2, giro 3/4,
  braços, cabelo das figurantes, quadril da calça, legendas no topo no corredor).
- EP005 thumbnails v2: fundo verde-natalino, Zé grande em choque com a NOVA touca de Natal (acessório `accessoryState.hat = 'natal'`), presente vermelho com fita de parcelas JAN→OUT, Jureco, selo '10× SEM JUROS'.
- EP005 thumbnails v3: volta à composição da v1 (Zé com cartão + pilha no portal OUT) com fundo verde-natalino; touca de Natal redesenhada (silhueta única lisa, faixa curva com pontas arredondadas, ponta para dentro do quadro); Jureco em cima do portal deixando o OUT visível.
- EP005 thumbnails final (escolha do criador): composição do presente + fita de parcelas + Zé em choque, agora com a touca de Natal e fundo azul de noite de Natal (a touca vermelha não se perde); selo sem corte, JAN visível, Jureco livre na vertical.

## Boas-vindas (roteiro aprovado 28/11/2026)
- Cenários novos (D17): `rua_bairro` (fim de tarde, casas coloridas, padaria/mercadinho genéricos, ponto de ônibus, postes que acendem, casa do Zé nº 27) e `estante_de_historias` (biblioteca dos Causos; volumes 'Comédia' e 'Dinheiro na História' que saem da estante e abrem; ilustrações: etiqueta de preço trocando, cédula antiga→nova, tulipa na balança contra uma casinha, casca de banana).
- Agenda: Boas-vindas no domingo 06/12, 10h.

## D19 · padrão de chamadas (29/11/2026)
- `EndCard`: 3º botão **Siga o canal** (sininho), apertado no quadro 62 depois de Curta (38) e Compartilhe (50); layout em 2 linhas no vertical e 3 lado a lado no horizontal (logo menor).
- Fala final padrão em todo vídeo: "Curte, compartilha com quem precisa e segue o canal." · longos com chamada curta no primeiro terço. EP006 já atualizado.
- Celular segurado pela borda lateral (prop `Phone`, `grip` padrão): o punho não cobre mais a tela nem o rosto (pedido do criador, EP006).
- Mão 'grip' (nova) para o celular: palma atrás, 4 dedos dobrados na borda de FORA, polegar por cima; celular do lado de dentro, na altura do peito (anatomia natural da mão direita, pedido do criador). Objetos pendurados (sacolas, cartões) continuam com o punho 'hold'.
- Celular segurado: o público vê o VERSO (capa colorida + câmeras), a tela fica virada para o personagem; dedos abraçando a borda de fora, polegar escondido do lado da tela (pedido do criador). Celulares com conteúdo de tela (`screen`) e os close-ups continuam de frente.
- Mão 'grip' generalizada para objetos achatados segurados (celular, calculadora, cartão, envelope, carteira), nas duas mãos: o objeto fica ao lado do punho (`heldSize` = largura), dedos na borda de fora. Poses holding_phone / holding_wallet usam 'grip'; 'hold' (punho) fica para objetos pendurados (sacolas). Folha de revisão: `GripSheet`.
- Cabelos dos figurantes v2: calota no contorno da cabeça (sem pele no topo), topete nascendo da curva, cachos numa silhueta só, rabo e coque com elástico. Olhos: pálpebra com a cor de pele do próprio personagem (antes aparecia um quadrado). Mesa do restaurante: velas e taças entre os convidados.
