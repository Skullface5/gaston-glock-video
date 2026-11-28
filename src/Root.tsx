import React from "react";
import { Composition } from "remotion";
import { GastonGlockVideo } from "./videos/gaston-glock/Video";
import GG_CH from "./videos/gaston-glock/chapters.json";

const GGDUR = (GG_CH as unknown as { duration: number }).duration;

export const Root: React.FC = () => (
  <>
    <Composition
      id="GastonGlock"
      component={GastonGlockVideo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.ceil(GGDUR * 30)}
    />
  </>
);
