// Personagens oficiais do Universo construídos sobre o rig do elenco (mesmo esqueleto do Zé: giro 3/4 e perfil,
// mãos v4, motor de movimento v4). Referências oficiais em assets/references/characters/.
import React from 'react';
import {Figurante, type FiguranteLook, type FiguranteProps} from './Figurante';

/** Dona Raiz (Bíblia, cap. 04): rabo de cavalo alto castanho com prendedor amarelo e franja de lado, brincos de
 *  bolinha dourados, cílios, camiseta amarela, calça jeans e sapatilha preta. Não tem voz própria. */
export const DONA_RAIZ_LOOK: FiguranteLook = {
  pele: '#F8DCC4', camisa: '#F5C518', calca: '#2F6DB5', sapato: '#2A2A2A', cabelo: '#6B3A1E', hair: 'rabo_alto',
  prendedor: '#F5C518', brincos: '#E9B825', brincoTipo: 'bolinha', cilios: true,
};

/** Juninho Ostentação (Bíblia, cap. 06): boné vermelho virado para trás (com a tira à mostra), óculos escuros,
 *  corrente e relógio dourados, camiseta azul, calça preta e tênis vermelho com sola branca. */
export const JUNINHO_LOOK: FiguranteLook = {
  pele: '#F6D8BE', camisa: '#1F4FB8', calca: '#2B2B2E', sapato: '#D62828', sola: '#FFFFFF', cabelo: '#1E1A18', hair: 'curto',
  bone: '#D62828', boneAbertura: true, oculosEscuros: true, corrente: '#F2C14E', relogio: true,
};

type P = Omit<FiguranteProps, 'look'> & {look?: Partial<FiguranteLook>};
export const DonaRaiz: React.FC<P> = ({look, ...p}) => <Figurante {...p} look={{...DONA_RAIZ_LOOK, ...look}} />;
export const Juninho: React.FC<P> = ({look, ...p}) => <Figurante {...p} look={{...JUNINHO_LOOK, ...look}} />;
