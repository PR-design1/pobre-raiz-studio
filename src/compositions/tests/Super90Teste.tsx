// Teste (HISTORIA01): supermercado anos 90, Dona Lurdes, o remarcador com a etiquetadora, carrinho e etiquetas.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {super90Layers, SUPER90, CarrinhoFerro} from '../../backgrounds/supermercado_anos90/Supermercado90';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {Etiquetadora, PilhaEtiquetas} from '../../props/Etiquetadora';

export const DONA_LURDES: FiguranteLook = {pele: '#B97A57', camisa: '#E76F51', estampa: 'bolinhas', estampaCor: '#FFF3E0', calca: '#3D5A80', saia: true, cabelo: '#2B1A12', hair: 'cacheado', faixa: '#F2B705', brincos: '#E9C46A', sapato: '#6B3E26'};
export const REMARCADOR: FiguranteLook = {pele: '#E3B58C', camisa: '#F7F7F2', calca: '#2F3E4E', cabelo: '#5A3A22', hair: 'curto', bigode: '#5A3A22', avental: '#1E8A5A', cracha: 'REPOSIÇÃO', sapato: '#222'};

export const Super90Teste: React.FC<{hora?: 'manha' | 'tarde'}> = ({hora = 'manha'}) => {
  const Y = SUPER90.characterY;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(1200,${Y})`}><CarrinhoFerro cheio={1} /></g>
        <Figurante look={DONA_LURDES} positionX={950} positionY={Y} scale={1} expression="happy" pose="presenting" />
        <Figurante look={REMARCADOR} positionX={1900} positionY={Y} scale={1} expression="confident" pose="holding_phone" facing={-1} held={{right: <g transform="scale(-1,1)"><Etiquetadora s={0.9} aperto={1} /></g>}} heldSize={{right: 60}} />
        <g transform={`translate(2400,${SUPER90.floorY - 330})`}><PilhaEtiquetas precos={['1.250', '1.480', '1.730', '2.040', '2.390']} n={5} w={150} /></g>
      </g>
    ),
  };
  const l = super90Layers({hora});
  return (
    <AbsoluteFill>
      <SceneView camera={{x: 2100, y: 1000, zoom: 0.4}} base={{x: 2100, y: 1000}} layers={[...l.background, world, ...l.foreground]} />
    </AbsoluteFill>
  );
};
