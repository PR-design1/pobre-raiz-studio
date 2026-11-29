// Teste (HISTORIA01): cozinha de 1993 com a Dona Lurdes e o envelope de salário.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {coz93Layers, COZ93, MesaXadrez, EnvelopeSalario} from '../../backgrounds/cozinha_1993/Cozinha1993';
import {Figurante} from '../../characters/Elenco/Figurante';
import {DONA_LURDES} from './Super90Teste';

export const Coz93Teste: React.FC = () => {
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={DONA_LURDES} positionX={1750} positionY={COZ93.characterY} scale={1} expression="happy" pose="holding_phone" held={{right: <EnvelopeSalario s={0.45} aberto={1} />}} heldSize={{right: 90}} />
        <MesaXadrez />
      </g>
    ),
  };
  const l = coz93Layers({t: 0.4});
  return (
    <AbsoluteFill>
      <SceneView camera={{x: 1750, y: 1000, zoom: 0.55}} base={{x: 1750, y: 1000}} layers={[...l.background, world, ...l.foreground]} />
    </AbsoluteFill>
  );
};
