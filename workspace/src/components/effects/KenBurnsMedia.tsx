import React from 'react';
import { AbsoluteFill, Img, interpolate, random, useCurrentFrame } from 'remotion';

interface KenBurnsMediaProps {
  src: string;
  /** 运镜方向 */
  motion?: 'zoomIn' | 'zoomOut' | 'panLeft' | 'panRight';
  /** 总时长（帧数） */
  durationInFrames: number;
  /** 是否叠加电影暗角护字 */
  vignette?: boolean;
  /** 是否叠加细腻漂浮微尘粒子 */
  particles?: boolean;
  particleColor?: string;
}

/**
 * 电影级 B-roll 动态运镜容器：把任意静图转化为丝滑推拉摇移镜头 + 暗角 + 微尘
 */
export const KenBurnsMedia: React.FC<KenBurnsMediaProps> = ({
  src,
  motion = 'zoomIn',
  durationInFrames,
  vignette = true,
  particles = false,
  particleColor = '#fde68a',
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  let scale = 1.05;
  let tx = 0;
  if (motion === 'zoomIn') {
    scale = interpolate(p, [0, 1], [1.0, 1.12]);
  } else if (motion === 'zoomOut') {
    scale = interpolate(p, [0, 1], [1.12, 1.0]);
  } else if (motion === 'panLeft') {
    scale = 1.1;
    tx = interpolate(p, [0, 1], [24, -24]);
  } else if (motion === 'panRight') {
    scale = 1.1;
    tx = interpolate(p, [0, 1], [-24, 24]);
  }

  const dots = particles
    ? Array.from({ length: 14 }, (_, i) => {
        const x = random(`kb-x-${i}`) * 100;
        const y = (random(`kb-y-${i}`) * 100 - frame * (0.04 + random(`kb-s-${i}`) * 0.05) + 200) % 100;
        const sz = 2.5 + random(`kb-z-${i}`) * 3.5;
        const alpha = 0.2 + Math.sin(frame * 0.05 + i) * 0.14;
        return { x, y, sz, alpha, i };
      })
    : [];

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#090b10' }}>
      <Img
        src={src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateX(${tx}px)`,
        }}
      />
      {vignette && (
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(8,10,15,0.58) 0%, rgba(8,10,15,0.08) 38%, rgba(8,10,15,0.16) 66%, rgba(8,10,15,0.82) 100%)',
          }}
        />
      )}
      {dots.map((d) => (
        <div
          key={d.i}
          style={{
            position: 'absolute',
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.sz,
            height: d.sz,
            borderRadius: '9999px',
            backgroundColor: particleColor,
            opacity: Math.max(0, d.alpha),
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
