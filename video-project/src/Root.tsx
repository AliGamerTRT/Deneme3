import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { FPS, HEIGHT, WIDTH } from "./config";
import { Film } from "./Film";
import { defaultFilmProps, filmSchema } from "./schema";
import { T } from "./timing/clock";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="NegativityBias"
    component={Film}
    schema={filmSchema}
    defaultProps={defaultFilmProps}
    width={WIDTH}
    height={HEIGHT}
    fps={FPS}
    durationInFrames={Math.round((T.end + defaultFilmProps.tailSeconds) * FPS)}
    calculateMetadata={({ props }) => ({
      durationInFrames: Math.round((T.end + props.tailSeconds) * FPS),
      props,
    })}
  />
);
