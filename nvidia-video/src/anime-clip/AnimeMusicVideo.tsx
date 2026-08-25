import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
// Fonts are bundled locally via @fontsource because this environment has no
// access to fonts.googleapis.com (offline render).
import cinzel700 from "@fontsource/cinzel/files/cinzel-latin-700-normal.woff2";
import bebas400 from "@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2";
import { LYRICS, MUSIC_FILE, SCENES } from "./storyboard";
import type { AnimeScene } from "./types";

const cinzel = `"Cinzel", "Times New Roman", serif`;
const bebas = `"Bebas Neue", "Arial Narrow", sans-serif`;

const FontFaces: React.FC = () => (
  <style>{`
    @font-face { font-family: "Cinzel"; src: url(${cinzel700}) format("woff2"); font-weight: 700; font-style: normal; font-display: block; }
    @font-face { font-family: "Bebas Neue"; src: url(${bebas400}) format("woff2"); font-weight: 400; font-style: normal; font-display: block; }
  `}</style>
);

// Turn this on after placing your licensed audio at public/anime-clip/audio/song.mp3.
const HAS_MUSIC_ASSET = true;

const Placeholder: React.FC<{ scene: AnimeScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const drift = Math.sin(frame / 40) * 14;
  return <AbsoluteFill style={{ background: "radial-gradient(circle at 65% 22%, #284d76 0%, #101a2b 38%, #05070e 100%)", overflow: "hidden" }}>
    <div style={{ position:"absolute", inset:0, opacity:.55, background:"linear-gradient(120deg, transparent 5%, rgba(115,190,255,.17) 46%, transparent 70%)", transform:`translateX(${drift}px)` }} />
    <div style={{ position:"absolute", left:"8%", right:"8%", top:"16%", color:"rgba(255,255,255,.9)", fontFamily:cinzel, letterSpacing:5, fontSize:Math.min(width*.035,54), textAlign:"center" }}>ASSET PLACEHOLDER · SCENE {scene.id}</div>
    <div style={{ position:"absolute", left:"18%", right:"18%", top:"34%", color:"#dbeeff", fontFamily:"sans-serif", fontSize:Math.min(width*.019,28), lineHeight:1.5, textAlign:"center" }}>{scene.visual}</div>
    <div style={{ position:"absolute", left:"12%", right:"12%", bottom:height*.29, color:"rgba(174,212,245,.75)", fontFamily:"sans-serif", fontSize:Math.min(width*.012,18), lineHeight:1.45, textAlign:"center" }}>Adicione um visual em public/{scene.asset} e altere hasVisualAsset para true em src/anime-clip/storyboard.ts</div>
  </AbsoluteFill>;
};

const SceneVisual: React.FC<{ scene: AnimeScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const localDuration = Math.min(durationInFrames, scene.duration * 30);
  const scale = interpolate(frame, [0, localDuration], [1, 1.055], { extrapolateRight:"clamp" });
  if (!scene.hasVisualAsset) return <Placeholder scene={scene} />;
  // Images receive a Ken Burns move. For AI video clips, set assetKind: "video".
  if (scene.assetKind === "video") {
    return <OffthreadVideo src={staticFile(scene.asset)} style={{ width:"100%", height:"100%", objectFit:"cover" }} />;
  }
  return <Img src={staticFile(scene.asset)} style={{ width:"100%", height:"100%", objectFit:"cover", transform:`scale(${scale})` }} />;
};

const Lyrics: React.FC = () => {
  const frame = useCurrentFrame(); const time = frame / 30;
  const line = LYRICS.find((item) => time >= item.start && time < item.end);
  if (!line || (!line.original && !line.portuguese)) return null;
  const opacity = interpolate(time, [line.start, line.start + .25, line.end - .25, line.end], [0, 1, 1, 0], { extrapolateLeft:"clamp", extrapolateRight:"clamp" });
  const rise = interpolate(time, [line.start, line.start + .3], [10, 0], { extrapolateLeft:"clamp", extrapolateRight:"clamp" });
  return <div style={{ position:"absolute", bottom:64, left:"7%", right:"7%", zIndex:10, opacity, transform:`translateY(${rise}px)`, textAlign:"center", textShadow:"0 3px 10px rgba(0,0,0,.92)" }}>
    {line.original && <div style={{ color:"white", fontFamily:cinzel, fontWeight:700, fontSize:42, letterSpacing:1.2, lineHeight:1.2, textTransform:"uppercase", filter:"drop-shadow(0 0 5px rgba(255,255,255,.14))" }}>{line.original}</div>}
    <div style={{ color: line.original ? "#f5e8bf" : "white", fontFamily: line.original ? bebas : bebas, fontSize: line.original ? 31 : 44, letterSpacing: line.original ? 1.4 : 2.2, lineHeight:1.15, marginTop: line.original ? 7 : 0, textTransform:"uppercase", filter:"drop-shadow(0 2px 6px rgba(0,0,0,.55))" }}>{line.portuguese}</div>
  </div>;
};

const Scene: React.FC<{ scene: AnimeScene; fadeIn: boolean }> = ({ scene, fadeIn }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill>
    <SceneVisual scene={scene} />
    {fadeIn && <AbsoluteFill style={{ background:"black", opacity:interpolate(frame, [0, 8], [.75, 0], { extrapolateRight:"clamp" }), pointerEvents:"none" }} />}
  </AbsoluteFill>;
};

export const AnimeMusicVideo: React.FC = () => <AbsoluteFill style={{ backgroundColor:"black" }}>
  <FontFaces />
  {HAS_MUSIC_ASSET && <Audio src={staticFile(MUSIC_FILE)} volume={1} />}
  {SCENES.map((scene, index) => <Sequence key={scene.id} from={scene.start * 30} durationInFrames={scene.duration * 30}><Scene scene={scene} fadeIn={index > 0} /></Sequence>)}
  <Lyrics />
</AbsoluteFill>;

export const animeMusicVideoConfig = { id:"AnimeMusicVideo", component:AnimeMusicVideo, durationInFrames:240 * 30, fps:30, width:1920, height:1080 };
