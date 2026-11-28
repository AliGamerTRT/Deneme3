import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { AudioPlan } from "./audio/AudioPlan";
import { Chrome } from "./components/Chrome";
import type { FilmProps } from "./schema";
import { T } from "./timing/clock";
import { S01Hook } from "./scenes/S01Hook";
import { S02Fark } from "./scenes/S02Fark";
import { S03Guzel } from "./scenes/S03Guzel";
import { S04Soz } from "./scenes/S04Soz";
import { S05Peki } from "./scenes/S05Peki";
import { S06Beyin } from "./scenes/S06Beyin";
import { S07Oncelik } from "./scenes/S07Oncelik";
import { S08Atalar } from "./scenes/S08Atalar";
import { S09Evrim } from "./scenes/S09Evrim";
import { S10Terim } from "./scenes/S10Terim";
import { S11Bugun } from "./scenes/S11Bugun";
import { S12Mesaj } from "./scenes/S12Mesaj";
import { S13Hata } from "./scenes/S13Hata";
import { S14Hazirlik } from "./scenes/S14Hazirlik";
import { S15Gercek } from "./scenes/S15Gercek";
import { S16Kapanis } from "./scenes/S16Kapanis";

export type SceneProps = { p: FilmProps["palette"] };

/**
 * The beat map — every boundary is a named word of the supplied narration.
 * Voice is the master clock (html-explainer word-clock method, ported).
 */
const beats: { id: string; from: number; to: number; C: React.FC<SceneProps> }[] = [
  { id: "01-hook", from: 0, to: T.hic, C: S01Hook },
  { id: "02-fark", from: T.hic, to: T.gun, C: S02Fark },
  { id: "03-guzel", from: T.gun, to: T.ama, C: S03Guzel },
  { id: "04-soz", from: T.ama, to: T.peki, C: S04Soz },
  { id: "05-peki", from: T.peki, to: T.aslinda, C: S05Peki },
  { id: "06-beyin", from: T.aslinda, to: T.beynimiz, C: S06Beyin },
  { id: "07-oncelik", from: T.beynimiz, to: T.binlerce, C: S07Oncelik },
  { id: "08-atalar", from: T.binlerce, to: T.bu, C: S08Atalar },
  { id: "09-evrim", from: T.bu, to: T.psikolojide, C: S09Evrim },
  { id: "10-terim", from: T.psikolojide, to: T.ama2, C: S10Terim },
  { id: "11-bugun", from: T.ama2, to: T.birisi, C: S11Bugun },
  { id: "12-mesaj", from: T.birisi, to: T.gecmiste, C: S12Mesaj },
  { id: "13-hata", from: T.gecmiste, to: T.bunlarin, C: S13Hata },
  { id: "14-hazirlik", from: T.bunlarin, to: T.fakat, C: S14Hazirlik },
  { id: "15-gercek", from: T.fakat, to: T.bazen, C: S15Gercek },
  { id: "16-kapanis", from: T.bazen, to: T.end + 1.64, C: S16Kapanis },
];

export const Film: React.FC<FilmProps> = (props) => {
  const { fps } = useVideoConfig();
  const lastTo = beats[beats.length - 1].to;
  return (
    <AbsoluteFill style={{ backgroundColor: props.palette.ink }}>
      {beats.map((b) => {
        const to = Math.min(b.to, lastTo);
        return (
          <Sequence
            key={b.id}
            name={b.id}
            from={Math.round(b.from * fps)}
            durationInFrames={Math.max(1, Math.round((to - b.from) * fps))}
          >
            <b.C p={props.palette} />
          </Sequence>
        );
      })}
      <Chrome p={props.palette} />
      <AudioPlan props={props} />
    </AbsoluteFill>
  );
};
