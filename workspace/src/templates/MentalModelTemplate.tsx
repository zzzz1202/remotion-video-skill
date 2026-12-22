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

export interface ModelNode {
  step: string;
  title: string;
  desc: string;
  appearAtFrame: number;
}

export type MentalModelProps = {
  kicker: string;
  title: string;
  nodes: ModelNode[];
  takeaway: string;
}

/**
 * 模板 2：Dan Koe 极简哲学 · 思维模型流程图
 * 深炭黑画布 + 发光几何节点 + 实时描边箭头，把抽象方法论一眼变成“可收藏脑图”。
 */
export const MentalModelTemplate: React.FC<MentalModelProps> = ({
  kicker,
  title,
  nodes,
  takeaway,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_PRESETS.smooth });
  const lastAppear = nodes[nodes.length - 1]?.appearAtFrame ?? 60;
  const takeawayIn = spring({
    frame: Math.max(0, frame - (lastAppear + 14)),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  let activeIdx = 0;
  nodes.forEach((n, i) => {
    if (frame >= n.appearAtFrame) activeIdx = i;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#09090b',
        backgroundImage:
          'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(251, 191, 36, 0.08) 0%, rgba(9, 9, 11, 0) 70%), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: FONT_FAMILY.sans,
        color: '#fafafa',
        padding: '84px 110px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* 顶部极简标题 */}
      <div
        style={{
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [18, 0])}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            color: '#fbbf24',
            fontSize: 24,
            letterSpacing: '0.32em',
            fontWeight: 600,
          }}
        >
          {kicker}
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 64,
            fontWeight: 700,
            fontFamily: FONT_FAMILY.serif,
            letterSpacing: '0.06em',
          }}
        >
          {title}
        </h1>
      </div>

      {/* 中央流程节点与动态连线 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
          margin: '20px 0',
        }}
      >
        {nodes.map((node, i) => {
          const visible = frame >= node.appearAtFrame;
          const p = visible
            ? spring({
                frame: Math.max(0, frame - node.appearAtFrame),
                fps,
                config: SPRING_PRESETS.snappy,
              })
            : 0;
          const isCurrent = i === activeIdx;

          // 连线描边进度（在下一个节点出现前 10 帧开始生长）
          const nextNode = nodes[i + 1];
          const arrowProg = nextNode
            ? interpolate(
                frame,
                [nextNode.appearAtFrame - 12, nextNode.appearAtFrame + 4],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              )
            : 0;

          return (
            <React.Fragment key={i}>
              <div
                style={{
                  flex: 1,
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px) scale(${isCurrent ? 1.04 : 0.98})`,
                  padding: '44px 34px',
                  borderRadius: 24,
                  background: isCurrent
                    ? 'linear-gradient(180deg, rgba(39, 39, 42, 0.95) 0%, rgba(24, 24, 27, 0.98) 100%)'
                    : 'rgba(24, 24, 27, 0.78)',
                  border: isCurrent
                    ? '2px solid rgba(251, 191, 36, 0.85)'
                    : '1.5px solid rgba(255, 255, 255, 0.14)',
                  boxShadow: isCurrent
                    ? '0 20px 60px rgba(251, 191, 36, 0.16)'
                    : '0 12px 32px rgba(0,0,0,0.45)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                  minHeight: 330,
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    color: isCurrent ? '#fbbf24' : '#71717a',
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                  }}
                >
                  {node.step}
                </div>
                <div style={{ fontSize: 42, fontWeight: 800, color: '#ffffff' }}>{node.title}</div>
                <div style={{ fontSize: 26, color: '#a1a1aa', lineHeight: 1.55 }}>{node.desc}</div>
              </div>

              {nextNode && (
                <svg width="74" height="40" viewBox="0 0 74 40" style={{ flexShrink: 0 }}>
                  <line
                    x1="4"
                    y1="20"
                    x2={4 + 58 * arrowProg}
                    y2="20"
                    stroke="#fbbf24"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity={arrowProg > 0 ? 0.9 : 0.12}
                  />
                  {arrowProg > 0.75 && (
                    <polyline
                      points="52,10 66,20 52,30"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 底部一句心法收束 */}
      <div
        style={{
          opacity: takeawayIn,
          transform: `translateY(${interpolate(takeawayIn, [0, 1], [18, 0])}px)`,
          alignSelf: 'center',
          padding: '18px 44px',
          borderRadius: 999,
          border: '1px solid rgba(251, 191, 36, 0.38)',
          background: 'rgba(251, 191, 36, 0.08)',
          color: '#fef3c7',
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: '0.06em',
        }}
      >
        {takeaway}
      </div>

      {nodes.map((n, i) => (
        <Sequence key={`msfx-${i}`} from={n.appearAtFrame} durationInFrames={20}>
          <Audio src={staticFile('assets/sfx/emphasis_switch.wav')} volume={0.22} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
