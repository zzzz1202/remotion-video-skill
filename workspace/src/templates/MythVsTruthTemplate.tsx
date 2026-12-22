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
import { Check, X } from 'lucide-react';
import { FONT_FAMILY, SPRING_PRESETS } from '../styles/theme';

export type MythVsTruthProps = {
  title: string;
  mythLabel: string;
  mythPoints: string[];
  truthLabel: string;
  truthPoints: string[];
  /** 划掉左侧误区并点亮右侧正解的触发帧 */
  flipFrame?: number;
}

/**
 * 模板 5：手绘破立对比（❌ 常见误区 → ✅ 底层正解）
 * 专治“换脑/颠覆常识”段落：先展示误区 → 动态红笔划掉 → 右侧正解弹出高亮。
 */
export const MythVsTruthTemplate: React.FC<MythVsTruthProps> = ({
  title,
  mythLabel,
  mythPoints,
  truthLabel,
  truthPoints,
  flipFrame = 30,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftIn = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const strikeProg = interpolate(frame, [flipFrame, flipFrame + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightIn = spring({
    frame: Math.max(0, frame - (flipFrame + 8)),
    fps,
    config: SPRING_PRESETS.bouncy,
  });
  const leftDim = interpolate(frame, [flipFrame, flipFrame + 18], [1, 0.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#f7f4ec',
        backgroundImage:
          'radial-gradient(rgba(120, 113, 108, 0.14) 1.5px, transparent 1.5px)',
        backgroundSize: '28px 28px',
        padding: '74px 104px',
        fontFamily: FONT_FAMILY.sans,
        color: '#1c1917',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* 顶部标题 */}
      <div style={{ textAlign: 'center' }}>
        <h1
          style={{
            margin: 0,
            fontSize: 64,
            fontWeight: 900,
            fontFamily: FONT_FAMILY.display,
            letterSpacing: '0.04em',
            color: '#1c1917',
          }}
        >
          {title}
        </h1>
      </div>

      {/* 左右双栏破立卡片 */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 48, marginTop: 32 }}>
        {/* 左侧：误区卡片 + 动态红笔划叉 */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            opacity: leftIn * leftDim,
            transform: `translateY(${interpolate(leftIn, [0, 1], [32, 0])}px)`,
            background: '#ffffff',
            borderRadius: 28,
            border: '3px solid #fca5a5',
            boxShadow: '0 20px 48px rgba(28, 25, 23, 0.08)',
            padding: '48px 46px',
            minHeight: 580,
            display: 'flex',
            flexDirection: 'column',
            gap: 30,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 99,
                backgroundColor: '#fee2e2',
                color: '#dc2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={34} strokeWidth={3} />
            </div>
            <span style={{ fontSize: 40, fontWeight: 800, color: '#b91c1c' }}>{mythLabel}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 10 }}>
            {mythPoints.map((pt, i) => (
              <div
                key={i}
                style={{
                  fontSize: 34,
                  fontWeight: 600,
                  lineHeight: 1.5,
                  color: '#44403c',
                  paddingLeft: 18,
                  borderLeft: '5px solid #fca5a5',
                }}
              >
                {pt}
              </div>
            ))}
          </div>

          {/* 动态手绘红笔斜线划掉 */}
          {strikeProg > 0 && (
            <svg
              viewBox="0 0 600 500"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
            >
              <line
                x1="40"
                y1="440"
                x2={40 + 520 * strikeProg}
                y2={440 - 380 * strikeProg}
                stroke="#dc2626"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0.82"
              />
            </svg>
          )}
        </div>

        {/* 右侧：底层正解卡片（高光弹出） */}
        <div
          style={{
            flex: 1,
            opacity: rightIn,
            transform: `scale(${interpolate(rightIn, [0, 1], [0.88, 1])})`,
            background: 'linear-gradient(160deg, #064e3b 0%, #022c22 100%)',
            borderRadius: 28,
            border: '3px solid #34d399',
            boxShadow: '0 26px 64px rgba(6, 78, 59, 0.35)',
            padding: '48px 46px',
            minHeight: 580,
            color: '#ecfdf5',
            display: 'flex',
            flexDirection: 'column',
            gap: 30,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 99,
                backgroundColor: '#10b981',
                color: '#022c22',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Check size={34} strokeWidth={3.5} />
            </div>
            <span style={{ fontSize: 40, fontWeight: 800, color: '#6ee7b7' }}>{truthLabel}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 10 }}>
            {truthPoints.map((pt, i) => (
              <div
                key={i}
                style={{
                  fontSize: 34,
                  fontWeight: 700,
                  lineHeight: 1.5,
                  color: '#ffffff',
                  paddingLeft: 18,
                  borderLeft: '5px solid #34d399',
                }}
              >
                {pt}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Sequence from={flipFrame} durationInFrames={22}>
        <Audio src={staticFile('assets/sfx/twist_vine_boom.wav')} volume={0.22} />
      </Sequence>
      <Sequence from={flipFrame + 8} durationInFrames={24}>
        <Audio src={staticFile('assets/sfx/emphasis_ding.wav')} volume={0.24} />
      </Sequence>
    </AbsoluteFill>
  );
};
