import React from "react";
import { Composition } from "remotion";
import { IsometricScene } from "./scenes/IsometricScene";

export const MyComposition: React.FC = () => {
  return (
    <Composition
      id="MyComp"
      component={IsometricScene}
      durationInFrames={300}
      fps={30}
      width={1280}
      height={720}
    />
  );
};