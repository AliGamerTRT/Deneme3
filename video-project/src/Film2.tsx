import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { AudioPlan2 } from "./audio/AudioPlan2";
import { Chrome } from "./components/Chrome";
import type { FilmProps } from "./schema";
import { T2 } from "./timing/clock2";
import { L01Hook } from "./scenes2/L01Hook";
import { L02Jokes } from "./scenes2/L02Jokes";
import { L03Interesting } from "./scenes2/L03Interesting";
import { L04StressMood } from "./scenes2/L04StressMood";
import { L05Relaxed } from "./scenes2/L05Relaxed";
import { L06Studies } from "./scenes2/L06Studies";
import { L07Question } from "./scenes2/L07Question";
import { L08NotProven } from "./scenes2/L08NotProven";
import { L09Memes } from "./scenes2/L09Memes";
import { L10Tragic } from "./scenes2/L10Tragic";
import { L11GoodNews } from "./scenes2/L11GoodNews";
import { L12Benefits } from "./scenes2/L12Benefits";
import { L13Laugh } from "./scenes2/L13Laugh";
import { L14Outro } from "./scenes2/L14Outro";

export type SceneProps = { p: FilmProps["palette"] };

/**
 * Beat map for the laughter film — every boundary is a named word of the
 * English narration (word-clock T2). Voice is the master clock.
 */
const beats: { id: string; from: number; to: number; C: React.FC<SceneProps> }[] = [
  { id: "01-hook", from: 0, to: T2.well, C: L01Hook },
  { id: "02-jokes", from: T2.well, to: T2.heres, C: L02Jokes },
  { id: "03-interesting", from: T2.heres, to: T2.when, C: L03Interesting },
  { id: "04-stressmood", from: T2.when, to: T2.it, C: L04StressMood },
  { id: "05-relaxed", from: T2.it, to: T2.and2, C: L05Relaxed },
  { id: "06-studies", from: T2.and2, to: T2.but, C: L06Studies },
  { id: "07-question", from: T2.but, to: T2.hold, C: L07Question },
  { id: "08-notproven", from: T2.hold, to: T2.so, C: L08NotProven },
  { id: "09-memes", from: T2.so, to: T2.i, C: L09Memes },
  { id: "10-tragic", from: T2.i, to: T2.but2, C: L10Tragic },
  { id: "11-goodnews", from: T2.but2, to: T2.laughing5, C: L11GoodNews },
  { id: "12-benefits", from: T2.laughing5, to: T2.so2, C: L12Benefits },
  { id: "13-laugh", from: T2.so2, to: T2.and4, C: L13Laugh },
  { id: "14-outro", from: T2.and4, to: T2.end + 1.62, C: L14Outro },
];

export const Film2: React.FC<FilmProps> = (props) => {
  const { fps } = useVideoConfig();
  const lastTo = beats[beats.length - 1].to;
  return (
    <AbsoluteFill style={{ backgroundColor: props.palette.paper }}>
      {beats.map((b) => {
        const to = Math.min(b.to, lastTo);
        return (
          <Sequence key={b.id} name={b.id} from={Math.round(b.from * fps)} durationInFrames={Math.max(1, Math.round((to - b.from) * fps))}>
            <b.C p={props.palette} />
          </Sequence>
        );
      })}
      <Chrome p={props.palette} label="LAUGHTER & HEALTH" />
      <AudioPlan2 props={props} />
    </AbsoluteFill>
  );
};
