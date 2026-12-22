import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

/**
 * 2.5 秒电影感悬念片头（75 帧）
 */
export const YemanIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tagIn = spring({ frame, fps, config: SPRING_PRESETS.smooth });
  const line1In = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_PRESETS.snappy });
  const punchIn = spring({ frame: Math.max(0, frame - 20), fps, config: SPRING_PRESETS.bouncy });
  const fadeOut = interpolate(frame, [58, 74], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 拍案金句砸入时的微震
  const shakeX =
    frame >= 20 && frame <= 26 ? Math.sin((frame - 20) * 2.6) * (26 - frame) * 1.4 : 0;

  return (
    <AbsoluteFill
      style={{
        opacity: fadeOut,
        backgroundColor: '#080a0f',
        backgroundImage:
          'radial-gradient(ellipse 75% 48% at 50% 45%, rgba(165, 38, 32, 0.28) 0%, rgba(12, 18, 30, 0.85) 55%, #06080c 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 84px',
        fontFamily: FONT_FAMILY.serif,
        transform: `translateX(${shakeX}px)`,
      }}
    >
      {/* 极简竖向引线 */}
      <div
        style={{
          width: 2,
          height: interpolate(tagIn, [0, 1], [0, 72]),
          background: 'linear-gradient(180deg, rgba(251,191,36,0) 0%, rgba(251,191,36,0.75) 100%)',
          marginBottom: 32,
        }}
      />

      {/* 顶部小引标 */}
      <div
        style={{
          opacity: tagIn,
          transform: `translateY(${interpolate(tagIn, [0, 1], [16, 0])}px)`,
          color: '#cbd5e1',
          fontSize: 30,
          letterSpacing: '0.28em',
          fontFamily: FONT_FAMILY.sans,
          marginBottom: 36,
        }}
      >
        叶曼谈南怀瑾先生
      </div>

      {/* 悬念设问 */}
      <div
        style={{
          opacity: line1In,
          transform: `translateY(${interpolate(line1In, [0, 1], [28, 0])}px)`,
          color: '#f8fafc',
          fontSize: 54,
          fontWeight: 600,
          lineHeight: 1.55,
          textAlign: 'center',
          letterSpacing: '0.06em',
        }}
      >
        修禅三年，以为清冷皎洁
        <br />
        南师却把板子一扔，大喝：
      </div>

      {/* 朱砂爆点大字 */}
      <div
        style={{
          marginTop: 52,
          opacity: punchIn,
          transform: `scale(${interpolate(punchIn, [0, 1], [1.35, 1])})`,
          padding: '18px 46px',
          borderRadius: 12,
          border: '2px solid rgba(248, 113, 113, 0.65)',
          background: 'rgba(153, 27, 27, 0.35)',
          color: '#fef2f2',
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: '0.14em',
          boxShadow: '0 20px 60px rgba(185, 28, 28, 0.35)',
        }}
      >
        「错了，太冷！」
      </div>
    </AbsoluteFill>
  );
};

/**
 * 3 秒余韵片尾（90 帧）
 */
export const YemanOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const in1 = spring({ frame, fps, config: SPRING_PRESETS.smooth });
  const in2 = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_PRESETS.smooth });
  const fadeOut = interpolate(frame, [74, 89], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fadeOut,
        backgroundColor: '#0b0908',
        backgroundImage:
          'radial-gradient(ellipse 80% 50% at 50% 48%, rgba(217, 119, 6, 0.24) 0%, rgba(24, 16, 12, 0.92) 60%, #090807 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 92px',
        fontFamily: FONT_FAMILY.serif,
      }}
    >
      <div
        style={{
          opacity: in1,
          transform: `translateY(${interpolate(in1, [0, 1], [24, 0])}px)`,
          textAlign: 'center',
          color: '#fef3c7',
          fontSize: 56,
          fontWeight: 600,
          lineHeight: 1.75,
          letterSpacing: '0.08em',
        }}
      >
        修行不在寒潭冷月
        <br />
        而在灯笼内外红、满院良辰美景
      </div>

      <div
        style={{
          marginTop: 48,
          opacity: in2,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          color: '#d6d3d1',
          fontSize: 28,
          letterSpacing: '0.24em',
          fontFamily: FONT_FAMILY.sans,
        }}
      >
        <span style={{ width: 42, height: 1, backgroundColor: 'rgba(251,191,36,0.5)' }} />
        <span>叶曼 · 无惑人生</span>
        <span style={{ width: 42, height: 1, backgroundColor: 'rgba(251,191,36,0.5)' }} />
      </div>
    </AbsoluteFill>
  );
};
