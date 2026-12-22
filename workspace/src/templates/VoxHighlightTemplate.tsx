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
import { FONT_FAMILY, SPRING_PRESETS } from '../styles/theme';

export type VoxHighlightProps = {
  /** 文献/书籍/文章出处 */
  sourceTitle: string;
  sourceMeta: string;
  /** 原文前半段（会被柔和压暗） */
  beforeText: string;
  /** 被荧光笔实时划出的核心金句 */
  highlightText: string;
  /** 原文后半段（会被柔和压暗） */
  afterText: string;
  /** 荧光笔开始划过的时间帧 */
  sweepStartFrame?: number;
  /** 荧光笔颜色（默认 Vox 经典暖黄） */
  markerColor?: string;
}

/**
 * 模板 3：Vox 杂志纪录片 · 原文荧光笔划重点
 * 纸张卡片微推镜 + 荧光笔实时涂抹核心金句 + 非重点文字压暗，瞬间建立极强权威感。
 */
export const VoxHighlightTemplate: React.FC<VoxHighlightProps> = ({
  sourceTitle,
  sourceMeta,
  beforeText,
  highlightText,
  afterText,
  sweepStartFrame = 18,
  markerColor = '#fde047',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: SPRING_PRESETS.smooth });
  const slowZoom = interpolate(frame, [0, 120], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  const sweep = interpolate(frame, [sweepStartFrame, sweepStartFrame + 26], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 划重点时周围文字柔和压暗，视线瞬间聚焦
  const dimOpacity = interpolate(frame, [sweepStartFrame, sweepStartFrame + 20], [0.85, 0.34], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#141311',
        backgroundImage:
          'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(234, 179, 8, 0.12) 0%, rgba(16, 15, 13, 0.96) 72%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '80px 140px',
      }}
    >
      {/* 模拟精装书页/杂志摘录卡片 */}
      <div
        style={{
          width: '100%',
          maxWidth: 1520,
          opacity: cardIn,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.95, 1]) * slowZoom})`,
          background: 'linear-gradient(180deg, #fbf8f1 0%, #f3ece0 100%)',
          borderRadius: 22,
          border: '1px solid rgba(168, 152, 124, 0.45)',
          boxShadow: '0 32px 90px rgba(0, 0, 0, 0.65)',
          padding: '64px 86px 76px',
          color: '#1c1917',
        }}
      >
        {/* 文献出处眉标 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 24,
            marginBottom: 42,
            borderBottom: '2px solid rgba(28, 25, 23, 0.15)',
            fontFamily: FONT_FAMILY.sans,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                width: 10,
                height: 32,
                borderRadius: 4,
                backgroundColor: '#dc2626',
              }}
            />
            <span style={{ fontSize: 30, fontWeight: 800, color: '#1c1917' }}>{sourceTitle}</span>
          </div>
          <span style={{ fontSize: 24, color: '#78716c', letterSpacing: '0.08em' }}>
            {sourceMeta}
          </span>
        </div>

        {/* 杂志正文与实时荧光笔涂抹 */}
        <div
          style={{
            fontFamily: FONT_FAMILY.serif,
            fontSize: 48,
            lineHeight: 1.85,
            letterSpacing: '0.03em',
          }}
        >
          <span style={{ opacity: dimOpacity }}>{beforeText}</span>
          <span
            style={{
              position: 'relative',
              display: 'inline',
              fontWeight: 700,
              color: '#111827',
              padding: '4px 10px',
              borderRadius: 8,
              backgroundImage: `linear-gradient(90deg, ${markerColor} 0%, ${markerColor} ${sweep}%, transparent ${sweep}%)`,
              boxDecorationBreak: 'clone',
              WebkitBoxDecorationBreak: 'clone',
            }}
          >
            {highlightText}
          </span>
          <span style={{ opacity: dimOpacity }}>{afterText}</span>
        </div>
      </div>

      {/* 翻纸与划重点轻音效 */}
      <Sequence from={0} durationInFrames={24}>
        <Audio src={staticFile('assets/sfx/transition_page_turn.wav')} volume={0.28} />
      </Sequence>
      <Sequence from={sweepStartFrame} durationInFrames={24}>
        <Audio src={staticFile('assets/sfx/emphasis_ding.wav')} volume={0.18} />
      </Sequence>
    </AbsoluteFill>
  );
};
