import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../styles/theme';

interface MaskRevealProps {
  children: React.ReactNode;
  /** 蒙版模式：circle 圆形展开 | wipeRight 向右擦除 | splitOpen 中间对开 | spotlight 聚光灯聚焦 */
  mode?: 'circle' | 'wipeRight' | 'splitOpen' | 'spotlight';
  /** 动画持续帧数 */
  durationInFrames?: number;
  delayFrames?: number;
  /** spotlight 模式下的聚光圆心百分比 [x%, y%] 与半径百分比 */
  spotCenter?: [number, number];
  spotRadiusPct?: number;
}

/**
 * 影视级蒙版遮罩组件：支持圆形展开、无痕擦除、卷轴对开、聚光灯局部高亮聚焦
 */
export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  mode = 'wipeRight',
  durationInFrames = 24,
  delayFrames = 0,
  spotCenter = [50, 50],
  spotRadiusPct = 28,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    durationInFrames,
    config: SPRING_PRESETS.smooth,
  });

  if (mode === 'spotlight') {
    const dimAlpha = interpolate(p, [0, 1], [0, 0.72]);
    return (
      <AbsoluteFill>
        {children}
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(circle at ${spotCenter[0]}% ${spotCenter[1]}%, rgba(0,0,0,0) ${spotRadiusPct * 0.75}%, rgba(6,8,14,${dimAlpha}) ${spotRadiusPct + 12}%)`,
          }}
        />
      </AbsoluteFill>
    );
  }

  let clipPath = 'none';
  if (mode === 'circle') {
    const r = interpolate(p, [0, 1], [0, 145]);
    clipPath = `circle(${r}% at 50% 50%)`;
  } else if (mode === 'wipeRight') {
    const rightInset = interpolate(p, [0, 1], [100, 0]);
    clipPath = `inset(0 ${rightInset}% 0 0)`;
  } else if (mode === 'splitOpen') {
    const side = interpolate(p, [0, 1], [50, 0]);
    clipPath = `inset(0 ${side}% 0 ${side}%)`;
  }

  return <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>;
};
