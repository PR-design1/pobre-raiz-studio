// D25 para episódios já prontos (montados a 30 qps): desenha o episódio num instante deslocado (`off` = 0 ou 0,5
// quadro) com desfoque de movimento (obturador de 180° a 60 qps = 1/4 de quadro de 30 qps). Duas passadas
// (off 0 e off 0,5) intercaladas pelo ffmpeg viram o vídeo a 60 qps. O áudio vem do final já masterizado.
import React from 'react';
import {AbsoluteFill, Freeze, useCurrentFrame, useVideoConfig} from 'remotion';
import {MotionContext} from '../animations/life';

const SAMPLES = 5;
const SHUTTER = 0.25; // fração de um quadro de 30 qps

export const Sub60: React.FC<{off: number; children: React.ReactNode}> = ({off, children}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const ds = Array.from({length: SAMPLES}, (_, i) => ((i + 0.5) / SAMPLES - 0.5) * SHUTTER);
  return (
    <MotionContext.Provider value={{v4: true}}>
      <AbsoluteFill style={{isolation: 'isolate'}}>
        {ds.map((d, i) => (
          <AbsoluteFill key={i} style={{mixBlendMode: 'plus-lighter', filter: `opacity(${1 / SAMPLES})`}}>
            <Freeze frame={Math.max(0, Math.min(durationInFrames - 1, f + off + d))}>{children}</Freeze>
          </AbsoluteFill>
        ))}
      </AbsoluteFill>
    </MotionContext.Provider>
  );
};

/** Embrulha um componente de episódio para as passadas de 60 qps (props: off + as do episódio). */
export const sub60 = <P extends object>(Comp: React.FC<P>): React.FC<P & {off?: number}> => {
  const W: React.FC<P & {off?: number}> = ({off = 0, ...rest}) => <Sub60 off={off}><Comp {...(rest as P)} /></Sub60>;
  return W;
};
