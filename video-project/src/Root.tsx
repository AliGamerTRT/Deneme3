import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { FPS, HEIGHT, WIDTH } from "./config";
import { Film } from "./Film";
import { Film2 } from "./Film2";
import { defaultFilmProps, filmSchema } from "./schema";
import { defaultLaughterProps, laughterSchema } from "./schema2";
import { T } from "./timing/clock";
import { T2 } from "./timing/clock2";

export const RemotionRoot: React.FC = () => (
  <>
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
    <Composition
      id="LaughterHealth"
      component={Film2}
      schema={laughterSchema}
      defaultProps={defaultLaughterProps}
      width={WIDTH}
      height={HEIGHT}
      fps={FPS}
      durationInFrames={Math.round((T2.end + defaultLaughterProps.tailSeconds) * FPS)}
      calculateMetadata={({ props }) => ({
        durationInFrames: Math.round((T2.end + props.tailSeconds) * FPS),
        props,
      })}
    />
  </>
);
