import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Audio } from '@remotion/media';
import { CheckCircle2, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { FONT_FAMILY, SPRING_PRESETS } from '../styles/theme';

export type BentoGridProps = {
  badge: string;
  headerTitle: string;
  /** 核心大数字（自动滚动增长） */
  metricValue: number;
  metricSuffix: string;
  metricLabel: string;
  metricTrend: string;
  /** 右上核心要点列表 */
  pointsTitle: string;
  points: string[];
  /** 左下方法/金句卡 */
  quoteTitle: string;
  quoteBody: string;
  /** 右下口播小窗占位标签 */
  pipLabel?: string;
}

/**
 * 模板 4：Bento Grid 苹果发布会便当盒信息面板
 * 不对称深色毛玻璃网格，一屏呈现数据、要点、结论与口播画中画，现代高级感极强。
 */
export const BentoGridTemplate: React.FC<BentoGridProps> = ({
  badge,
  headerTitle,
  metricValue,
  metricSuffix,
  metricLabel,
  metricTrend,
  pointsTitle,
  points,
  quoteTitle,
  quoteBody,
  pipLabel = '主讲人画中画窗口（可嵌入实拍）',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const card2 = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_PRESETS.snappy });
  const card3 = spring({ frame: Math.max(0, frame - 16), fps, config: SPRING_PRESETS.snappy });
  const card4 = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_PRESETS.snappy });

  const numProgress = interpolate(frame, [6, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const displayNum = Math.round(metricValue * numProgress);

  const boxBase: React.CSSProperties = {
    borderRadius: 28,
    background: 'linear-gradient(160deg, rgba(30, 41, 59, 0.78) 0%, rgba(15, 23, 42, 0.92) 100%)',
    border: '1.5px solid rgba(148, 163, 184, 0.22)',
    boxShadow: '0 22px 54px rgba(0, 0, 0, 0.45)',
    padding: '38px 42px',
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#060913',
        backgroundImage:
          'radial-gradient(ellipse 65% 50% at 22% 20%, rgba(56, 189, 248, 0.16) 0%, rgba(6, 9, 19, 0) 70%), radial-gradient(ellipse 60% 50% at 82% 78%, rgba(139, 92, 246, 0.14) 0%, rgba(6, 9, 19, 0) 70%)',
        padding: '62px 86px',
        fontFamily: FONT_FAMILY.sans,
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
      }}
    >
      {/* 顶部标题 */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 20px',
              borderRadius: 999,
              background: 'rgba(56, 189, 248, 0.14)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38bdf8',
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}
          >
            <Sparkles size={20} />
            {badge}
          </span>
          <h1 style={{ margin: 0, fontSize: 48, fontWeight: 800, letterSpacing: '0.02em' }}>
            {headerTitle}
          </h1>
        </div>
      </div>

      {/* 2x2 不对称 Bento 网格 */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1.1fr 1.35fr',
          gridTemplateRows: '1.15fr 1fr',
          gap: 26,
        }}
      >
        {/* 格 1：核心大数字动态指标 */}
        <div
          style={{
            ...boxBase,
            opacity: card1,
            transform: `translateY(${interpolate(card1, [0, 1], [28, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background:
              'linear-gradient(155deg, rgba(14, 116, 144, 0.34) 0%, rgba(15, 23, 42, 0.92) 70%)',
            borderColor: 'rgba(56, 189, 248, 0.36)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 26, color: '#cbd5e1', fontWeight: 600 }}>{metricLabel}</span>
            <TrendingUp size={34} color="#38bdf8" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span
              style={{
                fontSize: 132,
                fontWeight: 900,
                fontFamily: FONT_FAMILY.display,
                color: '#38bdf8',
                lineHeight: 1,
              }}
            >
              {displayNum}
            </span>
            <span style={{ fontSize: 48, fontWeight: 700, color: '#bae6fd' }}>{metricSuffix}</span>
          </div>
          <div style={{ fontSize: 24, color: '#7dd3fc', fontWeight: 600 }}>{metricTrend}</div>
        </div>

        {/* 格 2：核心方法论要点列表 */}
        <div
          style={{
            ...boxBase,
            opacity: card2,
            transform: `translateY(${interpolate(card2, [0, 1], [28, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 30, fontWeight: 700 }}>
            <Layers size={28} color="#a78bfa" />
            <span>{pointsTitle}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {points.map((pt, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#f1f5f9',
                }}
              >
                <CheckCircle2 size={30} color="#34d399" style={{ flexShrink: 0 }} />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 格 3：一句话金句/底层结论 */}
        <div
          style={{
            ...boxBase,
            opacity: card3,
            transform: `translateY(${interpolate(card3, [0, 1], [28, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 16,
            background:
              'linear-gradient(155deg, rgba(124, 58, 237, 0.25) 0%, rgba(15, 23, 42, 0.92) 75%)',
            borderColor: 'rgba(167, 139, 250, 0.36)',
          }}
        >
          <div style={{ fontSize: 24, color: '#c4b5fd', letterSpacing: '0.16em', fontWeight: 700 }}>
            {quoteTitle}
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 700,
              fontFamily: FONT_FAMILY.serif,
              lineHeight: 1.5,
              color: '#f8fafc',
            }}
          >
            {quoteBody}
          </div>
        </div>

        {/* 格 4：主讲人画中画/实拍预留窗 */}
        <div
          style={{
            ...boxBase,
            opacity: card4,
            transform: `translateY(${interpolate(card4, [0, 1], [28, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            borderStyle: 'dashed',
            borderColor: 'rgba(148, 163, 184, 0.35)',
            color: '#94a3b8',
            fontSize: 26,
            gap: 10,
          }}
        >
          <span style={{ fontSize: 40 }}>🎬</span>
          <span>{pipLabel}</span>
        </div>
      </div>

      <Sequence from={0} durationInFrames={20}>
        <Audio src={staticFile('assets/sfx/emphasis_click.wav')} volume={0.22} />
      </Sequence>
      <Sequence from={16} durationInFrames={20}>
        <Audio src={staticFile('assets/sfx/emphasis_switch.wav')} volume={0.2} />
      </Sequence>
    </AbsoluteFill>
  );
};
