import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';

interface AtmosphereBgProps {
  /** 相对于正片起点的秒数（片头为负数） */
  mainSec: number;
}

/**
 * 随四幕剧情由冷蓝（寒潭）→ 暗红（棒喝）→ 炽金（朝日）→ 暖琥珀（满院春光）平滑演变的电影级氛围背景。
 * 全程采用 radial-gradient 而非重计算 CSS blur，保证高质量的同时渲染极快。
 */
export const AtmosphereBg: React.FC<AtmosphereBgProps> = ({ mainSec }) => {
  const frame = useCurrentFrame();

  // 冷蓝层权重：前 36 秒主导，37~44 秒褪去
  const coldOpacity = interpolate(mainSec, [0, 35, 43], [1, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 朱砂炽热层权重：36 秒后渐起，48~65 秒最盛，之后柔化为暖阳
  const crimsonOpacity = interpolate(mainSec, [20, 23, 36, 44, 65, 90], [0, 0.45, 0.25, 0.95, 0.6, 0.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 暖金春光层权重：48 秒日出后一路温润至结尾
  const goldOpacity = interpolate(mainSec, [45, 55, 80, 137], [0, 0.85, 1, 0.9], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulse = 1 + Math.sin(frame / 45) * 0.04;

  // 细腻漂浮微尘粒子（确定性 random(seed)，严禁 Math.random()）
  const particles = Array.from({ length: 18 }, (_, i) => {
    const x = random(`px-${i}`) * 100;
    const baseY = random(`py-${i}`) * 100;
    const speed = 0.025 + random(`ps-${i}`) * 0.045;
    const size = 2 + random(`pz-${i}`) * 3.5;
    const y = (baseY - frame * speed + 200) % 100;
    const alpha = 0.14 + Math.sin(frame * 0.04 + i) * 0.1;
    const color = mainSec < 37 ? '#bae6fd' : mainSec < 66 ? '#fdba74' : '#fde68a';
    return { x, y, size, alpha, color, i };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#090b10', overflow: 'hidden' }}>
      {/* 冷蓝寒潭氛围 */}
      <AbsoluteFill
        style={{
          opacity: coldOpacity,
          transform: `scale(${pulse})`,
          background:
            'radial-gradient(ellipse 85% 55% at 50% 24%, rgba(30, 64, 115, 0.55) 0%, rgba(12, 22, 40, 0.85) 55%, #070a10 100%)',
        }}
      />

      {/* 朱砂灯笼炽热氛围 */}
      <AbsoluteFill
        style={{
          opacity: crimsonOpacity,
          transform: `scale(${pulse})`,
          background:
            'radial-gradient(ellipse 80% 50% at 50% 32%, rgba(185, 48, 36, 0.42) 0%, rgba(48, 15, 14, 0.72) 55%, rgba(10, 8, 9, 0) 100%)',
        }}
      />

      {/* 朝日暖阳与满院春光氛围 */}
      <AbsoluteFill
        style={{
          opacity: goldOpacity,
          transform: `scale(${pulse})`,
          background:
            'radial-gradient(ellipse 90% 58% at 50% 26%, rgba(217, 132, 46, 0.36) 0%, rgba(68, 34, 14, 0.52) 52%, rgba(12, 10, 9, 0) 100%)',
        }}
      />

      {/* 细微宣纸肌理光晕 */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.025) 0%, rgba(0,0,0,0.48) 100%)',
        }}
      />

      {/* 漂浮光尘 */}
      {particles.map((p) => (
        <div
          key={p.i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '9999px',
            backgroundColor: p.color,
            opacity: Math.max(0, p.alpha),
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
