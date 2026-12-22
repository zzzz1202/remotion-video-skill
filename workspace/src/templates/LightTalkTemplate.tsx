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
import { CheckCircle2 } from 'lucide-react';
import { FONT_FAMILY, SPRING_PRESETS } from '../styles/theme';

export type LightTalkProps = {
  /** 顶部章节导航 */
  chapters: string[];
  activeChapterIdx: number;
  /** 侧边悬浮要点（逐条弹出） */
  sidePoints: { text: string; appearAtFrame: number }[];
  /** 底部同步字幕 */
  subtitle: string;
  /** 叠真实口播视频时设为 true */
  transparentBg?: boolean;
}

/**
 * 模板 6：Ali Abdaal 亲和力轻包装口播层
 * 保留主讲人真人口播为主视觉，仅用顶部章节进度条 + 左侧极简悬浮要点条 + 清晰字幕，亲和力与完播率兼得。
 */
export const LightTalkTemplate: React.FC<LightTalkProps> = ({
  chapters,
  activeChapterIdx,
  sidePoints,
  subtitle,
  transparentBg = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barIn = spring({ frame, fps, config: SPRING_PRESETS.smooth });

  return (
    <AbsoluteFill
      style={{
        background: transparentBg
          ? 'transparent'
          : 'radial-gradient(ellipse 85% 75% at 62% 52%, #1e293b 0%, #0f172a 65%, #020617 100%)',
        fontFamily: FONT_FAMILY.sans,
      }}
    >
      {/* 演示背景占位（叠真实视频时自动隐藏） */}
      {!transparentBg && (
        <div
          style={{
            position: 'absolute',
            right: 140,
            top: 210,
            width: 720,
            height: 700,
            borderRadius: 32,
            border: '2px dashed rgba(148, 163, 184, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'rgba(148, 163, 184, 0.55)',
            fontSize: 28,
            gap: 12,
          }}
        >
          <span style={{ fontSize: 52 }}>🎥</span>
          <span>真人口播主画面区（支持 1.0x ↔ 1.07x 轻推镜）</span>
        </div>
      )}

      {/* 顶部极简章节进度导航条 */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 72,
          right: 72,
          opacity: barIn,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        {chapters.map((ch, idx) => {
          const isCurrent = idx === activeChapterIdx;
          const isDone = idx < activeChapterIdx;
          return (
            <div
              key={idx}
              style={{
                padding: '10px 26px',
                borderRadius: 999,
                fontSize: 24,
                fontWeight: isCurrent ? 700 : 500,
                backgroundColor: isCurrent
                  ? '#ffffff'
                  : isDone
                    ? 'rgba(56, 189, 248, 0.22)'
                    : 'rgba(15, 23, 42, 0.65)',
                color: isCurrent ? '#0f172a' : isDone ? '#bae6fd' : 'rgba(226, 232, 240, 0.65)',
                border: isCurrent
                  ? '2px solid #ffffff'
                  : '1px solid rgba(255, 255, 255, 0.16)',
                boxShadow: isCurrent ? '0 10px 26px rgba(0, 0, 0, 0.35)' : 'none',
              }}
            >
              {idx + 1}. {ch}
            </div>
          );
        })}
      </div>

      {/* 左侧悬浮极简要点列表（绝不遮挡右侧主讲人） */}
      <div
        style={{
          position: 'absolute',
          left: 76,
          top: 260,
          width: 680,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        {sidePoints.map((pt, i) => {
          const visible = frame >= pt.appearAtFrame;
          const p = visible
            ? spring({
                frame: Math.max(0, frame - pt.appearAtFrame),
                fps,
                config: SPRING_PRESETS.snappy,
              })
            : 0;
          return (
            <div
              key={i}
              style={{
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [-40, 0])}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                padding: '22px 30px',
                borderRadius: 20,
                background: 'rgba(255, 255, 255, 0.94)',
                color: '#0f172a',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.3)',
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              <CheckCircle2 size={32} color="#0284c7" style={{ flexShrink: 0 }} />
              <span>{pt.text}</span>
            </div>
          );
        })}
      </div>

      {/* 底部清爽口播字幕 */}
      <div
        style={{
          position: 'absolute',
          bottom: 44,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            padding: '12px 32px',
            borderRadius: 12,
            backgroundColor: 'rgba(15, 23, 42, 0.82)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: '#f8fafc',
            fontSize: 34,
            fontWeight: 600,
          }}
        >
          {subtitle}
        </div>
      </div>

      {sidePoints.map((pt, i) => (
        <Sequence key={`lsfx-${i}`} from={pt.appearAtFrame} durationInFrames={18}>
          <Audio src={staticFile('assets/sfx/emphasis_click.wav')} volume={0.22} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
