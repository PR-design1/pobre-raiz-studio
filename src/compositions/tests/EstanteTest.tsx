// Folha de revisão (D17): estante de histórias; os dois volumes saem da estante, vêm para a frente e se abrem.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView} from '../../camera/Camera';
import {estanteLayers, ESTANTE, LivroCauso, IconeRisada, IconeAmpulhetaMoeda, EtiquetaTrocando, CedulaTroca, TulipaBalanca, MascaraComedia} from '../../backgrounds/estante_de_historias/EstanteDeHistorias';
import {PALETTE} from '../../config/brand';

const kk = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});

export const EstanteTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const pullC = kk(t, 0.5, 1.5), openC = kk(t, 1.6, 2.4);
  const pullH = kk(t, 3.0, 4.0), openH = kk(t, 4.1, 4.9);
  const est = estanteLayers({t, pulled: {comedia: pullC > 0, historia: pullH > 0}});
  const cam = {x: 1700, y: 900, zoom: 0.62};
  const ov = (
    <g>
      {pullC > 0 && pullH < 0.5 ? (
        <g transform={`translate(${interpolate(pullC, [0, 1], [width * 0.36, width * 0.5])},${interpolate(pullC, [0, 1], [height * 0.36, height * 0.5])}) scale(${interpolate(pullC, [0, 1], [0.15, 0.85]) * (1 - kk(t, 2.8, 3.1) * 0.4)})`}>
          <LivroCauso titulo={['COMÉDIA']} cor="#E8A33A" icone={<IconeRisada />} open={openC} left={<g transform="translate(0,60)"><MascaraComedia t={t} s={1.2} /></g>}><g transform="scale(1.5)"><IconeRisada /></g></LivroCauso>
        </g>
      ) : null}
      {pullH > 0 ? (
        <g transform={`translate(${interpolate(pullH, [0, 1], [width * 0.62, width * 0.5])},${interpolate(pullH, [0, 1], [height * 0.45, height * 0.5])}) scale(${interpolate(pullH, [0, 1], [0.15, 0.85])})`}>
          <LivroCauso titulo={['DINHEIRO', 'NA HISTÓRIA']} cor="#7A4A2B" icone={<IconeAmpulhetaMoeda />} open={openH} left={<g><g transform="translate(-20,-150)"><EtiquetaTrocando t={t} s={1.2} /></g><g transform="translate(0,170)"><CedulaTroca k={kk(t, 5.0, 5.8)} s={1.2} /></g></g>}>
            <g transform="translate(0,40)"><TulipaBalanca tilt={kk(t, 5.4, 6.0)} s={1.15} /></g>
          </LivroCauso>
        </g>
      ) : null}
    </g>
  );
  return <AbsoluteFill style={{backgroundColor: PALETTE.creme}}><SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...est.background, ...est.foreground, {id: 'livros', screenSpace: true, node: ov}]} /></AbsoluteFill>;
};
void ESTANTE;
