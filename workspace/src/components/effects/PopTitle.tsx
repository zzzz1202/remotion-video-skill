import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

interface PopTitleProps {
  text: string;
  color?: string;
  strokeColor?: string;
  fontSize?: number;
  delayFrames?: number;
  rotateDeg?: number;
}

/**
 * 爆款花字：弹性弹出 + 粗描边投影（适合重点金句/标题）
 */
export const PopTitle: React.FC<PopTitleProps> = ({
  text,
  color = '#fde047',
  strokeColor = '#0f172a',
  fontSize = 68,
  delayFrames = 0,
  rotateDeg = -2,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.bouncy,
  });

  const scale = interpolate(p, [0, 1], [0.4, 1]);

  return (
    <div
      style={{
        display: 'inline-block',
        opacity: p,
        transform: `scale(${scale}) rotate(${rotateDeg}deg)`,
        fontFamily: FONT_FAMILY.sans,
        fontSize,
        fontWeight: 900,
        color,
        WebkitTextStroke: `3px ${strokeColor}`,
        textShadow: `0 8px 0 ${strokeColor}, 0 16px 32px rgba(0,0,0,0.55)`,
        letterSpacing: '0.04em',
      }}
    >
      {text}
    </div>
  );
};
