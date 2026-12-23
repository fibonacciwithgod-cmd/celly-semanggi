import React from "react";
import {Composition} from "remotion";
import {Scene01} from "./Scene01";
export const RemotionRoot: React.FC = () => (
  <Composition id="Scene01" component={Scene01} durationInFrames={367} fps={24} width={1080} height={1920} />
);
