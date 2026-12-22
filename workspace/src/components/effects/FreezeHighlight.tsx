import React from 'react';
import {
  AbsoluteFill,
  Freeze,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Audio } from '@remotion/media';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

interface FreezeHighlightProps {
  children: React.ReactNode;
  /** 要定格冻结的帧号 */
  freezeAtFrame: number;
  /** 定格时弹出的大字标题/人物介绍/吐槽金句 */
  caption: string;
  subCaption?: string;
  /** 是否在定格瞬间转为电影感微低饱和高对比 */
  monochromeTint?: boolean;
  /** 是否播放相机快门音效 */
  withShutterSfx?: boolean;
}

/**
 * 影视级定格高光组件（Freeze Frame）：
 * 在精彩表情/金句瞬间冻结画面 + 轻微缩放定格 + 胶片高对比 + 弹出大字标签与快门音效
 */
export const FreezeHighlight: React.FC<FreezeHighlightProps> = ({
  children,
  freezeAtFrame,
  caption,
  subCaption,
  monochromeTint = true,
  withShutterSfx = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({ frame, fps, config: SPRING_PRESETS.bouncy });
  const scale = interpolate(frame, [0, 45], [1.0, 1.07], { extrapolateRight: 'clamp' });
  const flash = interpolate(frame, [0, 4, 10], [0.75, 0.25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Freeze frame={freezeAtFrame}>
        <AbsoluteFill
          style={{
            transform: `scale(${scale})`,
            filter: monochromeTint
              ? 'grayscale(0.75) contrast(1.18) brightness(0.88)'
              : 'contrast(1.1) brightness(0.92)',
          }}
        >
          {children}
        </AbsoluteFill>
      </Freeze>

      {/* 快门白闪瞬间 */}
      {flash > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(255, 255, 255, ${flash})` }} />
      )}

      {/* 电影感定格大字卡片 */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          bottom: 136,
          opacity: p,
          transform: `translateY(${interpolate(p, [0, 1], [36, 0])}px) rotate(-1.5deg)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 12,
        }}
      >
        <div
          style={{
            padding: '14px 34px',
            borderRadius: 12,
            backgroundColor: '#facc15',
            color: '#0f172a',
            fontFamily: FONT_FAMILY.display,
            fontSize: 64,
            fontWeight: 900,
            boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
          }}
        >
          {caption}
        </div>
        {subCaption && (
          <div
            style={{
              padding: '8px 24px',
              borderRadius: 8,
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              color: '#f8fafc',
              fontFamily: FONT_FAMILY.sans,
              fontSize: 28,
              fontWeight: 600,
            }}
          >
            {subCaption}
          </div>
        )}
      </div>

      {withShutterSfx && (
        <Sequence from={0} durationInFrames={20}>
          <Audio src={staticFile('assets/sfx/transition_shutter.wav')} volume={0.32} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
