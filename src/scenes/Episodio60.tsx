// D25: envelope padrão dos episódios novos — motor de movimento v4 ligado + desfoque de movimento (60 qps).
import React from 'react';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {MotionContext} from '../animations/life';

export const Episodio60: React.FC<{children: React.ReactNode; blur?: boolean}> = ({children, blur = true}) => (
  <MotionContext.Provider value={{v4: true}}>
    {blur ? <CameraMotionBlur shutterAngle={180} samples={5}>{children}</CameraMotionBlur> : children}
  </MotionContext.Provider>
);
