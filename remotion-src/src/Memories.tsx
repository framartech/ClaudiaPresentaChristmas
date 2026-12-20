import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, random} from 'remotion';
import {theme as T} from './theme';

const fontCss = `
@font-face{font-family:GreatVibes;src:url(${staticFile('fonts/greatvibes.woff2')}) format('woff2');}
@font-face{font-family:Cormorant;font-weight:400;src:url(${staticFile('fonts/cormorant-400-normal.woff2')}) format('woff2');}
@font-face{font-family:Cormorant;font-weight:600;src:url(${staticFile('fonts/cormorant-600-normal.woff2')}) format('woff2');}
@font-face{font-family:Cormorant;font-style:italic;src:url(${staticFile('fonts/cormorant-400-italic.woff2')}) format('woff2');}`;

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const BgMesh: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 40) * 8, b = Math.cos(f / 55) * 10;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + a}% ${20 + b}%, ${T.aurora2}55, transparent 55%), radial-gradient(ellipse at ${70 - b}% ${40 + a}%, ${T.aurora}44, transparent 50%), linear-gradient(180deg, ${T.night}, ${T.deep})`}} />;
};
const Grade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,16,38,0.35), rgba(11,16,38,0) 35%, rgba(11,16,38,0.75))', mixBlendMode: 'multiply'}} />;
const Vignette: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55))'}} />;
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: 0.08, mixBlendMode: 'overlay', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence baseFrequency='0.9' seed='${f % 7}'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`}} />;
};
const Snow: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>{Array.from({length: 40}).map((_, i) => {
    const x = random('x' + i) * 1080, sp = 1 + random('s' + i) * 2.2, r = 2 + random('r' + i) * 4;
    const y = ((random('y' + i) * 1350 + f * sp) % 1400) - 30;
    return <div key={i} style={{position: 'absolute', left: x + Math.sin((f + i * 20) / 25) * 14, top: y, width: r, height: r, borderRadius: '50%', background: '#fff', opacity: 0.7}} />;
  })}</AbsoluteFill>;
};

const KenBurns: React.FC<{src: string; dur: number; dir?: number}> = ({src, dur, dir = 1}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1.02, 1.12], {...c, easing: T.ease});
  const x = interpolate(f, [0, dur], [0, -24 * dir], {...c, easing: T.ease});
  return <AbsoluteFill style={{overflow: 'hidden'}}><Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s}) translateX(${x}px)`}} /></AbsoluteFill>;
};

const Words: React.FC<{text: string; size: number; font: string; color: string; delay?: number; italic?: boolean}> = ({text, size, font, color, delay = 0, italic}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * 0.28}}>{text.split(' ').map((w, i) => {
    const p = spring({frame: f - delay - i * 4, fps, config: T.spring});
    return <span key={i} style={{fontFamily: font, fontSize: size, color, fontStyle: italic ? 'italic' : 'normal', opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + p * 0.1})`, filter: `blur(${(1 - p) * 8}px)`, textShadow: '0 4px 30px rgba(0,0,0,0.5)', lineHeight: 1.1}}>{w}</span>;
  })}</div>;
};

const Scene: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const inP = spring({frame: f, fps, config: {damping: 20, stiffness: 90}});
  const out = interpolate(f, [dur - 10, dur], [1, 0], {...c, easing: T.easeIn});
  return <AbsoluteFill style={{opacity: Math.min(inP, out), transform: `scale(${1.06 - inP * 0.06})`}}>{children}</AbsoluteFill>;
};

const Caption: React.FC<{top: string; bottom: string}> = ({top, bottom}) => (
  <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 170}}>
    <Words text={top} size={120} font={T.script} color={T.cream} delay={8} />
    <div style={{height: 18}} />
    <Words text={bottom} size={44} font={T.serif} color={T.gold} delay={20} italic />
  </AbsoluteFill>
);

export const Memories: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const S = fps * 4; // 120 frames per scene
  const endP = spring({frame: f - 3 * S, fps, config: T.spring});
  return <AbsoluteFill style={{background: T.night}}>
    <style>{fontCss}</style>
    <BgMesh />
    <Sequence durationInFrames={S}><Scene dur={S}><KenBurns src={staticFile('foto1.jpg')} dur={S} /><Grade /><Caption top="Noi due" bottom="ogni momento, insieme" /></Scene></Sequence>
    <Sequence from={S} durationInFrames={S}><Scene dur={S}><AbsoluteFill><OffthreadVideo src={staticFile('clip.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill><Grade /><Caption top="Le nostre risate" bottom="le facce buffe, i baci rubati" /></Scene></Sequence>
    <Sequence from={2 * S} durationInFrames={S}><Scene dur={S}><KenBurns src={staticFile('foto2.jpg')} dur={S} dir={-1} /><Grade /><Caption top="Ogni viaggio" bottom="più bello perché ci sei tu" /></Scene></Sequence>
    <Sequence from={3 * S}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: endP}}>
        <Snow />
        <Words text="Prossima fermata..." size={52} font={T.serif} color={T.gold} delay={6} italic />
        <div style={{height: 24}} />
        <Words text="Islanda" size={220} font={T.script} color={T.cream} delay={18} />
        <div style={{marginTop: 30, width: interpolate(f - 3 * S, [30, 70], [0, 420], {...c, easing: T.ease}), height: 2, background: `linear-gradient(90deg, transparent, ${T.aurora}, transparent)`}} />
      </AbsoluteFill>
    </Sequence>
    <Vignette /><Grain />
  </AbsoluteFill>;
};
