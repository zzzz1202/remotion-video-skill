import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

interface HighlightTextProps {
  text: string;
  /** 高亮方式：marker 荧光笔涂抹 | underline 手绘下划线 */
  mode?: 'marker' | 'underline';
  color?: string;
  textColor?: string;
  fontSize?: number;
  delayFrames?: number;
}

/**
 * 口播/干货常用：荧光笔涂抹 & 手绘下划线强调组件
 */
export const HighlightText: React.FC<HighlightTextProps> = ({
  text,
  mode = 'marker',
  color = '#facc15',
  textColor = '#0f172a',
  fontSize = 48,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const widthPct = interpolate(progress, [0, 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: mode === 'marker' ? '2px 14px' : '0 4px 6px',
        fontFamily: FONT_FAMILY.sans,
        fontSize,
        fontWeight: 700,
        color: mode === 'marker' ? textColor : '#f8fafc',
      }}
    >
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: mode === 'marker' ? 4 : 0,
          height: mode === 'marker' ? '82%' : 8,
          width: `${widthPct}%`,
          backgroundColor: color,
          borderRadius: mode === 'marker' ? 8 : 4,
          zIndex: 0,
        }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{text}</span>
    </span>
  );
};
