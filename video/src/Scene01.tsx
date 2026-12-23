import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";

type FigureProps = {x: number; y: number; shirt: string; pants: string; hair: string; bob: number; longHair?: boolean};

const Figure: React.FC<FigureProps> = ({x, y, shirt, pants, hair, bob, longHair}) => (
  <div style={{position: "absolute", left: x, top: y + bob, width: 260, height: 780}}>
    {longHair ? (
      <>
        <div style={{position: "absolute", left: 45, top: 10, width: 180, height: 460, borderRadius: "90px 90px 60px 60px", background: hair}} />
        <div style={{position: "absolute", left: 30, top: 180, width: 55, height: 300, borderRadius: 40, background: hair}} />
        <div style={{position: "absolute", left: 185, top: 180, width: 55, height: 300, borderRadius: 40, background: hair}} />
      </>
    ) : (
      <>
        <div style={{position: "absolute", left: 62, top: 0, width: 66, height: 95, borderRadius: "60px 20px 10px 10px", background: hair, transform: "rotate(-8deg)"}} />
        <div style={{position: "absolute", left: 142, top: 0, width: 66, height: 95, borderRadius: "20px 60px 10px 10px", background: hair, transform: "rotate(8deg)"}} />
      </>
    )}
    <div style={{position: "absolute", left: 90, top: 35, width: 90, height: 110, borderRadius: 50, background: "#e8b89a"}} />
    <div style={{position: "absolute", left: 40, top: 230, width: 180, height: 300, borderRadius: 40, background: shirt}} />
    <div style={{position: "absolute", left: 60, top: 520, width: 140, height: 260, borderRadius: 20, background: pants}} />
  </div>
);

export const Scene01: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = interpolate(frame, [0, 367], [1.0, 1.06]);
  const bob = Math.sin(frame / 12) * 4;
  const irkhamX = interpolate(frame, [0, 72], [1200, 620], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: "linear-gradient(#f4efe6, #e2d3b8)", overflow: "hidden"}}>
      <div style={{position: "absolute", inset: 0, transform: `scale(${camera})`, transformOrigin: "center"}}>
        <div style={{position: "absolute", left: 180, top: 1240, width: 720, height: 60, background: "#8b5e3c", borderRadius: 8}} />
        <div style={{position: "absolute", left: 240, top: 1300, width: 40, height: 220, background: "#6b4429"}} />
        <div style={{position: "absolute", left: 820, top: 1300, width: 40, height: 220, background: "#6b4429"}} />
        <Figure x={260} y={700} shirt="#f4a6b8" pants="#e8d8b5" hair="#2a1d18" bob={bob} longHair />
        <div style={{position: "absolute", left: 470, top: 1010, width: 120, height: 120, borderRadius: 60, background: "#4f8a3c"}} />
        <div style={{position: "absolute", left: 500, top: 1050, width: 60, height: 60, borderRadius: 30, background: "#6fae55"}} />
        <div style={{position: "absolute", left: irkhamX, top: 700, width: 260, height: 780}}>
          <Figure x={0} y={0} shirt="#1c1c1c" pants="#e8d8b5" hair="#141414" bob={bob} />
          <div style={{position: "absolute", left: -40, top: 520, width: 90, height: 90, borderRadius: 45, background: "#222"}} />
        </div>
      </div>
      <Sequence from={0}><Audio src={staticFile("audio/s01_1_celly.mp3")} /></Sequence>
      <Sequence from={177}><Audio src={staticFile("audio/s01_2_irkham.mp3")} /></Sequence>
      <Sequence from={281}><Audio src={staticFile("audio/s01_3_celly.mp3")} /></Sequence>
    </AbsoluteFill>
  );
};
