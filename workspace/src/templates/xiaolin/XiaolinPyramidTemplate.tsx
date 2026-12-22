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
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

export interface PyramidLevel {
  label: string;
  enLabel: string;
  desc: string;
  metric: string;
  colorFrom: string;
  colorTo: string;
  appearAtFrame: number;
}

export type XiaolinPyramidProps = {
  title: string;
  subtitle: string;
  /** 从顶层到底层排列的 4 个层级（动画会自动从下往上逐层堆叠弹入） */
  levels: PyramidLevel[];
  footerTakeaway: string;
};

/**
 * 小Lin说模板 2：金字塔层级图（逐层从下往上弹入 + 右侧连线解释 + 数据标注）
 * 极其适合拆解公司架构、人群分层、财富分配、认知层级。
 */
export const XiaolinPyramidTemplate: React.FC<XiaolinPyramidProps> = ({
  title,
  subtitle,
  levels,
  footerTakeaway,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_PRESETS.smooth });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#f6f3ec',
        backgroundImage:
          'radial-gradient(ellipse 80% 70% at 35% 45%, rgba(251, 191, 36, 0.12) 0%, rgba(246, 243, 236, 1) 70%)',
        padding: '62px 92px',
        fontFamily: FONT_FAMILY.sans,
        color: '#1c1917',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* 顶部标题 */}
      <div
        style={{
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [18, 0])}px)`,
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          borderBottom: '2px solid rgba(28, 25, 23, 0.12)',
          paddingBottom: 20,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 54, fontWeight: 900, letterSpacing: '0.02em' }}>
          {title}
        </h1>
        <span style={{ fontSize: 26, color: '#78716c', fontWeight: 600 }}>{subtitle}</span>
      </div>

      {/* 主体：左金字塔梯形堆叠 + 右侧引导线与说明 */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 18,
          margin: '22px 0',
        }}
      >
        {levels.map((lv, idx) => {
          const visible = frame >= lv.appearAtFrame;
          const p = visible
            ? spring({
                frame: Math.max(0, frame - lv.appearAtFrame),
                fps,
                config: SPRING_PRESETS.bouncy,
              })
            : 0;

          // 顶层最窄，底层最宽（形成清晰金字塔阶梯）
          const widthPct = 42 + idx * 17; // 42%, 59%, 76%, 93%
          const isTop = idx === 0;

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 32,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
              }}
            >
              {/* 左侧居中金字塔块容器 */}
              <div style={{ width: 920, display: 'flex', justifyContent: 'center' }}>
                <div
                  style={{
                    width: `${widthPct}%`,
                    height: 136,
                    borderRadius: 18,
                    background: `linear-gradient(135deg, ${lv.colorFrom} 0%, ${lv.colorTo} 100%)`,
                    boxShadow: isTop
                      ? '0 18px 40px rgba(217, 119, 6, 0.35)'
                      : '0 12px 26px rgba(28, 25, 23, 0.16)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    padding: '0 24px',
                    position: 'relative',
                  }}
                >
                  <div style={{ fontSize: 36, fontWeight: 900, letterSpacing: '0.04em' }}>
                    {lv.label}
                  </div>
                  <div style={{ fontSize: 20, opacity: 0.88, letterSpacing: '0.12em', marginTop: 4 }}>
                    {lv.enLabel}
                  </div>
                </div>
              </div>

              {/* 水平连接引导线 */}
              <div
                style={{
                  width: 56,
                  height: 3,
                  backgroundColor: lv.colorFrom,
                  borderRadius: 99,
                  flexShrink: 0,
                }}
              />

              {/* 右侧数据与说明卡 */}
              <div
                style={{
                  flex: 1,
                  padding: '20px 28px',
                  borderRadius: 16,
                  backgroundColor: '#ffffff',
                  border: `2px solid ${lv.colorFrom}44`,
                  boxShadow: '0 10px 24px rgba(28, 25, 23, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 20,
                }}
              >
                <div style={{ fontSize: 27, fontWeight: 600, color: '#292524', lineHeight: 1.4 }}>
                  {lv.desc}
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    fontFamily: FONT_FAMILY.display,
                    color: lv.colorFrom,
                    flexShrink: 0,
                  }}
                >
                  {lv.metric}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部总结条 */}
      <div
        style={{
          alignSelf: 'center',
          padding: '14px 40px',
          borderRadius: 999,
          backgroundColor: '#1c1917',
          color: '#fef3c7',
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: '0.04em',
        }}
      >
        {footerTakeaway}
      </div>

      {levels.map((lv, i) => (
        <Sequence key={`psfx-${i}`} from={lv.appearAtFrame} durationInFrames={20}>
          <Audio
            src={staticFile(i === 0 ? 'assets/sfx/emphasis_ding.wav' : 'assets/sfx/emphasis_click.wav')}
            volume={0.24}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
