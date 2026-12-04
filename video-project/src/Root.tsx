import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { FPS, HEIGHT, WIDTH } from "./config";
import { Film } from "./Film";
import { Film2 } from "./Film2";
import { Film3 } from "./Film3";
import { defaultFilmProps, filmSchema } from "./schema";
import { defaultLaughterProps, laughterSchema } from "./schema2";
import { film3Schema, propsPoster, propsKinetic, propsCutout, propsMixed } from "./schema3";
import { T } from "./timing/clock";
import { T2 } from "./timing/clock2";
import { T3 } from "./timing/clock3";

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
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((T.end + props.tailSeconds) * FPS), props })}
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
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((T2.end + props.tailSeconds) * FPS), props })}
    />
    {/* STYLE TEST — same narration, four style modes (60 fps, 1080×1920 Shorts). */}
    <Composition
      id="StylePoster"
      component={Film3}
      schema={film3Schema}
      defaultProps={propsPoster}
      width={WIDTH}
      height={HEIGHT}
      fps={FPS}
      durationInFrames={Math.round((T3.end + propsPoster.tailSeconds) * FPS)}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((T3.end + props.tailSeconds) * FPS), props })}
    />
    <Composition
      id="StyleKinetic"
      component={Film3}
      schema={film3Schema}
      defaultProps={propsKinetic}
      width={WIDTH}
      height={HEIGHT}
      fps={FPS}
      durationInFrames={Math.round((T3.end + propsKinetic.tailSeconds) * FPS)}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((T3.end + props.tailSeconds) * FPS), props })}
    />
    <Composition
      id="StyleCutout"
      component={Film3}
      schema={film3Schema}
      defaultProps={propsCutout}
      width={WIDTH}
      height={HEIGHT}
      fps={FPS}
      durationInFrames={Math.round((T3.end + propsCutout.tailSeconds) * FPS)}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((T3.end + props.tailSeconds) * FPS), props })}
    />
    <Composition
      id="StyleMixed"
      component={Film3}
      schema={film3Schema}
      defaultProps={propsMixed}
      width={WIDTH}
      height={HEIGHT}
      fps={FPS}
      durationInFrames={Math.round((T3.end + propsMixed.tailSeconds) * FPS)}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((T3.end + props.tailSeconds) * FPS), props })}
    />
  </>
);
