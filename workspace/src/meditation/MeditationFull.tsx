import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { Audio, Video } from '@remotion/media';
import { FONT_FAMILY, SPRING_PRESETS } from '../styles/theme';

const FPS = 30;
const TOTAL_FRAMES = 58427; // 1947.57s @30fps

/**
 * 《打坐上》全片精剪版 —— 真实台词驱动
 * 画幅C全屏底片(原硬字幕保留) + 章节导航 + 画面原文金句卡 + 实修段呼吸环 + 禅意垫乐
 * 金句文字取自画面硬字幕逐帧校对，卡点对齐 small-whisper 词级时间戳
 */

/** 8 章语义段落（秒） */
const CHAPTERS = [
  { s: 0,    e: 300,   label: '打坐前的准备' },
  { s: 300,  e: 600,   label: '对治散乱与用功' },
  { s: 600,  e: 900,   label: '见地与修法' },
  { s: 900,  e: 1200,  label: '万法与观想' },
  { s: 1200, e: 1500,  label: '虚妄与观照' },
  { s: 1500, e: 1800,  label: '循序渐进' },
  { s: 1800, e: 1947,  label: '缘起与妄想' },
];

/** 金句卡：文字=画面字幕原文（逐帧校对），卡点=该句真实出现秒数 */
const GOLD_QUOTES = [
  { t: 1066, text: '这个世界没有大事小事' },
  { t: 1215, text: '你就算把全部万法抛弃了 你都破不尽的' },
  { t: 1406, text: '你怎么能看清楚虚妄呢' },
  { t: 1569, text: '手印可以导引身体气脉的疏通' },
  { t: 1748, text: '以自己的角度成道' },
  { t: 1908, text: '就刚刚开始清净 你就起座了' },
];

/** 真实静音/实修段（>12s，来自转录 gap 检测），加呼吸环 */
const SILENT_SEGMENTS = [
  { s: 149,  e: 182 },
  { s: 185,  e: 203 },
  { s: 206,  e: 218 },
  { s: 250,  e: 278 },
  { s: 317,  e: 353 },
];

/** 顶部章节导航 */
const ChapterNav: React.FC<{ sec: number }> = ({ sec }) => {
  const frame = useCurrentFrame();
  const cur = CHAPTERS.find((c) => sec >= c.s && sec < c.e) ?? CHAPTERS[0];
  const inS = spring({ frame, fps: FPS, config: SPRING_PRESETS.snappy });
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY.sans, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute', top: 36, left: 48,
          display: 'flex', gap: 8, opacity: inS * 0.92,
        }}
      >
        <span style={{
          padding: '8px 20px', borderRadius: 999, fontSize: 22, fontWeight: 700,
          color: '#fff8e8', background: 'rgba(120,53,15,0.78)',
          border: '1.5px solid rgba(245,200,130,0.7)',
        }}>{cur.label}</span>
        <span style={{
          padding: '8px 16px', borderRadius: 999, fontSize: 20,
          color: 'rgba(255,255,255,0.8)', background: 'rgba(20,18,15,0.42)',
        }}>{Math.floor(sec / 60)}:{String(Math.floor(sec % 60)).padStart(2,'0')}</span>
      </div>
    </AbsoluteFill>
  );
};

/** 呼吸环（实修静音段） */
const BreathRing: React.FC = () => {
  const frame = useCurrentFrame();
  const cycle = (frame % 120) / 120;
  const scale = interpolate(cycle, [0, 0.5, 1], [0.9, 1.06, 0.9], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const opacity = interpolate(cycle, [0, 0.5, 1], [0.16, 0.34, 0.16], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <div style={{
      position: 'absolute', top: '50%', left: '50%',
      width: 480, height: 480, marginLeft: -240, marginTop: -240,
      transform: `scale(${scale})`, opacity,
      border: '3px solid rgba(255,255,255,0.85)', borderRadius: '50%',
      boxShadow: '0 0 60px rgba(255,235,180,0.2)', pointerEvents: 'none',
    }} />
  );
};

/** 金句卡：只在命中时刻显示 4 秒，文字=画面原文 */
const GoldQuote: React.FC<{ sec: number }> = ({ sec }) => {
  const hit = GOLD_QUOTES.find((h) => sec >= h.t && sec < h.t + 4);
  if (!hit) return null;
  const lf = Math.round((sec - hit.t) * FPS);
  const inS = spring({ frame: lf, fps: FPS, config: SPRING_PRESETS.smooth });
  const out = interpolate(lf, [3 * FPS, 4 * FPS], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{
      justifyContent: 'center', alignItems: 'center',
      opacity: inS * out, fontFamily: FONT_FAMILY.kai, pointerEvents: 'none',
    }}>
      <div style={{
        padding: '36px 66px', borderRadius: 20,
        background: 'rgba(20,18,15,0.56)', border: '1px solid rgba(240,220,180,0.4)',
        color: '#fff6e2', fontSize: 58, letterSpacing: '0.06em',
        textShadow: '0 4px 24px rgba(0,0,0,0.7)',
      }}>{hit.text}</div>
    </AbsoluteFill>
  );
};

export const MeditationFull: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const inSilence = SILENT_SEGMENTS.some((s) => sec >= s.s && sec < s.e);

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {/* 底层：C 画幅全屏底片，原硬字幕完整保留 */}
      <Sequence from={0} durationInFrames={TOTAL_FRAMES}>
        <Video
          src={staticFile('打坐上_C底片.mp4')}
          style={{ position: 'absolute', width: 1920, height: 1080, objectFit: 'cover' }}
        />
      </Sequence>

      {/* 禅意垫乐全程低音量铺底 */}
      <Audio src={staticFile('assets/bgm/zen_calm_pad.mp3')} volume={0.10} loop />

      {/* 顶部章节导航（真实内容分章） */}
      <ChapterNav sec={sec} />

      {/* 真实静音/实修段呼吸环 */}
      {inSilence && (
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          <BreathRing />
        </AbsoluteFill>
      )}

      {/* 金句卡（画面原文，精确卡点） */}
      <GoldQuote sec={sec} />
    </AbsoluteFill>
  );
};
