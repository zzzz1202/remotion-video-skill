import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

interface StickerBadgeProps {
  emoji?: string;
  label: string;
  bgColor?: string;
  borderColor?: string;
  textColor?: string;
  delayFrames?: number;
  rotateDeg?: number;
}

/**
 * 幽默/吐槽/重点提示贴纸徽章
 */
export const StickerBadge: React.FC<StickerBadgeProps> = ({
  emoji = '💡',
  label,
  bgColor = 'rgba(239, 68, 68, 0.92)',
  borderColor = '#fecaca',
  textColor = '#ffffff',
  delayFrames = 0,
  rotateDeg = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.bouncy,
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 26px',
        borderRadius: 999,
        backgroundColor: bgColor,
        border: `2.5px solid ${borderColor}`,
        color: textColor,
        fontFamily: FONT_FAMILY.sans,
        fontSize: 34,
        fontWeight: 700,
        boxShadow: '0 14px 30px rgba(0,0,0,0.45)',
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [0.5, 1])}) rotate(${rotateDeg}deg)`,
      }}
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </div>
  );
};
