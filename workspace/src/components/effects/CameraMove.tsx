import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';

interface CameraMoveProps {
  children: React.ReactNode;
  /** 运镜模式：punchIn 口播自动切景别 | slowPush 电影慢推 | handheld 真实手持微晃 | shake 瞬间震屏 */
  mode?: 'punchIn' | 'slowPush' | 'handheld' | 'shake';
  /** punchIn 切换间隔（帧数，默认每 6 秒 = 180 帧轻切一次 1.0 ↔ 1.08） */
  punchIntervalFrames?: number;
  /** slowPush 总时长（帧数） */
  durationInFrames?: number;
  /** shake 触发帧号 */
  shakeAtFrame?: number;
  /** 缩放/晃动强度倍率 */
  intensity?: number;
}

/**
 * 后期运镜组件：专治单机位口播“静态看困”，支持自动切景别、电影慢推、自然手持呼吸感与震屏
 */
export const CameraMove: React.FC<CameraMoveProps> = ({
  children,
  mode = 'punchIn',
  punchIntervalFrames = 180,
  durationInFrames = 300,
  shakeAtFrame = 0,
  intensity = 1,
}) => {
  const frame = useCurrentFrame();

  let scale = 1;
  let tx = 0;
  let ty = 0;
  let rot = 0;

  if (mode === 'punchIn') {
    const cycle = Math.floor(frame / Math.max(1, punchIntervalFrames));
    scale = cycle % 2 === 1 ? 1 + 0.08 * intensity : 1;
  } else if (mode === 'slowPush') {
    scale = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1 + 0.1 * intensity], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (mode === 'handheld') {
    scale = 1.03;
    tx = noise2D('cam-x', frame * 0.012, 0) * 10 * intensity;
    ty = noise2D('cam-y', 0, frame * 0.012) * 7 * intensity;
    rot = noise2D('cam-r', frame * 0.01, 1) * 0.45 * intensity;
  } else if (mode === 'shake') {
    const d = frame - shakeAtFrame;
    if (d >= 0 && d <= 12) {
      const decay = 1 - d / 12;
      tx = Math.sin(d * 2.8) * 18 * decay * intensity;
      ty = Math.cos(d * 2.2) * 10 * decay * intensity;
    }
  }

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${tx}px, ${ty}px) scale(${scale}) rotate(${rot}deg)`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
