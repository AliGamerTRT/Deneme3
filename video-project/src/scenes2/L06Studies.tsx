import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowHead, DrawPath, Node } from "../components/Diagram";
import { Label, MaskedLine, Micro } from "../components/Type2";
import { LaughFace } from "./motifs";
import type { SceneProps } from "../Film2";

/**
 * Beat 6 — "some studies find people who laugh more often tend to have better
 * health." Animated-diagrams method; honest ASSOCIATION framing (not proof).
 */
export const L06Studies: React.FC<SceneProps> = ({ p }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 320 }}>
        <MaskedLine at={-0.1} duration={0.4}>
          <Label size={48} color={p.ink} tracking={3} weight={700}>Some studies find</Label>
        </MaskedLine>
      </div>
      <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: "absolute", left: 0, top: 560 }}>
        <Node x={60} y={120} w={380} h={140} label="LAUGH MORE" color={p.acid} ink={p.ink} at={0.2} fontSize={40} filled />
        <Node x={640} y={120} w={380} h={140} label="BETTER HEALTH" color={p.cobalt} ink={p.paper} at={1.1} fontSize={36} filled />
        <DrawPath d="M 440 190 L 640 190" at={1.6} duration={0.5} stroke={p.ink} width={6} />
        <ArrowHead x={636} y={190} angle={0} at={2.0} color={p.ink} size={20} />
        <text x={540} y={150} textAnchor="middle" fontFamily='"Space Grotesk", sans-serif' fontSize={26} fontWeight={600} fill={p.gray} letterSpacing={2}>LINKED TO</text>
      </svg>
      <div style={{ position: "absolute", left: 80, top: 1080, display: "flex", alignItems: "center", gap: 24 }}>
        <LaughFace size={90} color={p.acid} stroke={9} />
        <Micro style={{ color: p.gray }}>MORE LAUGHTER → BETTER HEALTH</Micro>
      </div>
      <Micro style={{ position: "absolute", left: 80, top: 1240, color: p.coral }}>ASSOCIATION, NOT PROOF.</Micro>
    </AbsoluteFill>
  );
};
