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
import { CUES, SECTIONS, FPS, type Cue } from './script';

const DUR = 90 * FPS;

/**
 * 《打坐上》验证段 V2 —— 严格按真实台词重排
 * 核心原则：所有浮层文字=讲者画面字幕原句，卡点=该句真实出现时刻
 * 数据来源：src/meditation/script.ts（逐帧读取画面硬字幕 + whisper 时间戳校验）
 */

/** 当前时刻正在讲的台词 */
const activeCue = (sec: number): Cue | undefined => {
  let last: Cue | undefined;
  for (const c of CUES) {
    if (sec >= c.t) last = c;
    else break;
  }
  return last;
};

/** 当前语义段落 */
const activeSection = (sec: number) =>
  SECTIONS.find((s) => sec >= s.start && sec < s.end) ?? SECTIONS[SECTIONS.length - 1];

/** 顶部语义段落导航（真实 6 段，非等分） */
const SectionNav: React.FC<{ sec: number }> = ({ sec }) => {
  const frame = useCurrentFrame();
  const cur = activeSection(sec);
  const inS = spring({ frame, fps: FPS, config: SPRING_PRESETS.snappy });
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY.sans, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(inS, [0, 1], [-20, 0])}px)`,
          display: 'flex',
          gap: 10,
          opacity: inS * 0.94,
        }}
      >
        {SECTIONS.map((s) => {
          const isCur = s.id === cur.id;
          return (
            <div
              key={s.id}
              style={{
                padding: '10px 22px',
                borderRadius: 999,
                fontSize: 24,
                fontWeight: isCur ? 700 : 500,
                color: isCur ? '#fff8e8' : 'rgba(255,255,255,0.72)',
                background: isCur ? 'rgba(120, 53, 15, 0.78)' : 'rgba(20, 18, 15, 0.42)',
                border: isCur ? '1.5px solid rgba(245, 200, 130, 0.7)' : '1px solid rgba(255,255,255,0.18)',
              }}
            >
              {s.label}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** 侧边要点卡：显示当前语义段落 + 讲者正在说的原句 */
const LivePoint: React.FC<{ sec: number }> = ({ sec }) => {
  const frame = useCurrentFrame();
  const cue = activeCue(sec);
  const secInfo = activeSection(sec);
  const inS = spring({ frame, fps: FPS, config: SPRING_PRESETS.smooth });
  if (!cue) return null;
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY.sans, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 70,
          width: 620,
          padding: '26px 32px',
          borderRadius: 18,
          background: 'rgba(20, 18, 15, 0.5)',
          border: '1px solid rgba(240, 220, 180, 0.3)',
          opacity: inS * 0.95,
        }}
      >
        <div style={{ fontSize: 22, color: '#f0c88a', marginBottom: 12, letterSpacing: '0.05em' }}>
          {secInfo.label}
        </div>
        <div style={{ fontSize: 34, color: '#fff6e2', lineHeight: 1.5, fontWeight: 500 }}>
          {cue.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 金句卡：只在核心原句出现的时刻弹出，文字=讲者原话 */
const QUOTE_HITS = [
  { t: 8,  text: '手印可以导引身体气脉的疏通' },
  { t: 62, text: '含胸拔背' },
  { t: 88, text: '一点一点循序渐进地进步' },
];

const QuoteCard: React.FC<{ sec: number }> = ({ sec }) => {
  const hit = QUOTE_HITS.find((h) => sec >= h.t && sec < h.t + 4);
  if (!hit) return null;
  const localFrame = Math.round((sec - hit.t) * FPS);
  const inS = spring({ frame: localFrame, fps: FPS, config: SPRING_PRESETS.smooth });
  const out = interpolate(localFrame, [3 * FPS, 4 * FPS], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: inS * out,
        fontFamily: FONT_FAMILY.kai,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          padding: '36px 66px',
          borderRadius: 20,
          background: 'rgba(20, 18, 15, 0.55)',
          border: '1px solid rgba(240, 220, 180, 0.38)',
          color: '#fff6e2',
          fontSize: 60,
          letterSpacing: '0.06em',
          textShadow: '0 4px 24px rgba(0,0,0,0.7)',
        }}
      >
        {hit.text}
      </div>
    </AbsoluteFill>
  );
};

export const MeditationProof: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {/* 底层：C 画幅全屏底片，原硬字幕保留 */}
      <Sequence from={0} durationInFrames={DUR}>
        <Video
          src={staticFile('meditation_c_sample.mp4')}
          style={{ position: 'absolute', width: 1920, height: 1080, objectFit: 'cover' }}
        />
      </Sequence>

      {/* 禅意垫乐全程低音量铺底（本段无静默留白，不做抬升） */}
      <Audio src={staticFile('assets/bgm/zen_calm_pad.mp3')} volume={0.12} />

      {/* 顶部真实语义段落导航 */}
      <SectionNav sec={sec} />

      {/* 侧边当前原句要点卡 */}
      <LivePoint sec={sec} />

      {/* 核心原句金句卡（严格卡在讲者说该句的时刻） */}
      <QuoteCard sec={sec} />
    </AbsoluteFill>
  );
};
