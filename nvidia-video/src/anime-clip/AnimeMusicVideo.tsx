import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
// Fonts are bundled locally via @fontsource because this environment has no
// access to fonts.googleapis.com (offline render).
import cinzel700 from "@fontsource/cinzel/files/cinzel-latin-700-normal.woff2";
import bebas400 from "@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2";
import { LYRICS, MUSIC_FILE, SINGLE_IMAGE } from "./storyboard";

const cinzel = `"Cinzel", "Times New Roman", serif`;
const bebas = `"Bebas Neue", "Arial Narrow", sans-serif`;

// Turn this on after placing your licensed audio at public/anime-clip/audio/song.mp3.
const HAS_MUSIC_ASSET = true;

const FontFaces: React.FC = () => (
  <style>{`
    @font-face { font-family: "Cinzel"; src: url(${cinzel700}) format("woff2"); font-weight: 700; font-style: normal; font-display: block; }
    @font-face { font-family: "Bebas Neue"; src: url(${bebas400}) format("woff2"); font-weight: 400; font-style: normal; font-display: block; }
  `}</style>
);

// One photo for the whole video, with a single slow continuous zoom so the
// static image still breathes. The bottom gradient keeps the subtitle readable.
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(frame, [0, durationInFrames], [1.02, 1.15], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "black", overflow: "hidden" }}>
      <Img
        src={staticFile(SINGLE_IMAGE)}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})` }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,.68) 0%, rgba(0,0,0,.30) 15%, rgba(0,0,0,0) 28%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const Lyrics: React.FC = () => {
  const frame = useCurrentFrame(); const time = frame / 30;
  const { width } = useVideoConfig();
  const line = LYRICS.find((item) => time >= item.start && time < item.end);
  if (!line || (!line.original && !line.portuguese)) return null;
  const opacity = interpolate(time, [line.start, line.start + .25, line.end - .25, line.end], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rise = interpolate(time, [line.start, line.start + .3], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", bottom: 72, left: "6%", right: "6%", zIndex: 10, opacity, transform: `translateY(${rise}px)`, textAlign: "center", textShadow: "0 4px 14px rgba(0,0,0,.95), 0 1px 3px rgba(0,0,0,.9)" }}>
      {line.original && (
        <div style={{ color: "white", fontFamily: cinzel, fontWeight: 700, fontSize: Math.min(52, width * .027), letterSpacing: 1.5, lineHeight: 1.2, textTransform: "uppercase", filter: "drop-shadow(0 0 6px rgba(255,255,255,.18))" }}>
          {line.original}
        </div>
      )}
      <div
        style={{
          color: line.original ? "#f5e8bf" : "white",
          fontFamily: bebas,
          fontSize: line.original ? Math.min(44, width * .023) : Math.min(78, width * .041),
          letterSpacing: line.original ? 1.6 : 3,
          lineHeight: 1.08,
          marginTop: line.original ? 10 : 0,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        {line.portuguese}
      </div>
    </div>
  );
};

export const AnimeMusicVideo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <FontFaces />
    {HAS_MUSIC_ASSET && <Audio src={staticFile(MUSIC_FILE)} volume={1} />}
    <Backdrop />
    <Lyrics />
  </AbsoluteFill>
);

export const animeMusicVideoConfig = { id: "AnimeMusicVideo", component: AnimeMusicVideo, durationInFrames: 240 * 30, fps: 30, width: 1920, height: 1080 };
