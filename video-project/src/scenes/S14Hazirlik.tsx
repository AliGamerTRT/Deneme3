import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowHead, DrawPath, Node } from "../components/Diagram";
import { Hero, Label, MaskedLine, Micro } from "../components/Type";
import { palette } from "../styles/tokens";
import { T } from "../timing/clock";
import type { SceneProps } from "../Film";

/**
 * Beat 14 — synthesis: the two modern examples converge into one mind-system
 * node ("ZİHİN — HAZIRLIK"). The narration's hedge is kept visible: OLABİLİR.
 */
export const S14Hazirlik: React.FC<SceneProps> = ({ p }) => {
  const o = T.bunlarin;
  const tehAt = T.tehlikelere - o; // 2.09
  const hazAt = T.hazirlama - o; // 3.22
  const maybeAt = T.olabilir - o; // 5.18
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div style={{ position: "absolute", left: 80, top: 250 }}>
        <MaskedLine at={-0.12} duration={0.4}>
          <Micro size={34} color={palette.gray}>İKİ ÖRNEK, TEK SİSTEM</Micro>
        </MaskedLine>
      </div>
      <svg width={1080} height={900} viewBox="0 0 1080 900" style={{ position: "absolute", left: 0, top: 380 }}>
        <Node x={90} y={40} w={390} h={104} label="CEVAPSIZ MESAJ" color={p.coral} ink={p.ink} at={0.0} fontSize={34} />
        <Node x={600} y={40} w={390} h={104} label="TEKRAR EDEN HATA" color={p.coral} ink={p.ink} at={0.15} fontSize={34} />
        <DrawPath d="M 285 144 Q 285 330 470 430" at={0.5} duration={0.6} stroke={p.cobalt} width={4} />
        <DrawPath d="M 795 144 Q 795 330 610 430" at={0.7} duration={0.6} stroke={p.cobalt} width={4} />
        <ArrowHead x={470} y={430} angle={35} at={1.25} color={p.cobalt} size={15} />
        <ArrowHead x={610} y={430} angle={145} at={1.45} color={p.cobalt} size={15} />
        <Node x={350} y={440} w={380} h={130} label="ZİHİN" sub="seni hazırlıyor" color={p.cobalt} ink={p.paper} at={1.3} fontSize={52} filled />
        {/* original shield outline drawn around the mind node */}
        <DrawPath
          d="M 540 400 L 760 450 L 760 560 Q 760 660 540 700 Q 320 660 320 560 L 320 450 Z"
          at={2.0}
          duration={0.9}
          stroke={p.cobalt}
          width={3}
          opacity={0.65}
        />
      </svg>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1230, textAlign: "center" }}>
        <MaskedLine at={hazAt} duration={0.45}>
          <Label size={62} color={p.cobalt} tracking={5} weight={700} align="center">Hazırlık</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, top: 1420 }}>
        <MaskedLine at={tehAt} duration={0.45}>
          <Hero size={84} color={p.paper}>Seni tehlikelere</Hero>
        </MaskedLine>
        <MaskedLine at={tehAt + 0.3} duration={0.45}>
          <Hero size={84} color={p.cobalt}>hazırlıyor</Hero>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, top: 1680 }}>
        <MaskedLine at={maybeAt} duration={0.4}>
          <Label size={46} color={p.acid} tracking={4} weight={700}>Olabilir</Label>
        </MaskedLine>
        <MaskedLine at={maybeAt + 0.15} duration={0.4}>
          <Micro size={30} color={palette.gray} style={{ marginTop: 10 }}>KESİN DEĞİL — OLASI BİR AÇIKLAMA</Micro>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
