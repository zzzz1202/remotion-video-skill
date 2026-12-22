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

export interface CollageCard {
  source: string;
  date: string;
  headline: string;
  highlight: string;
  rotateDeg: number;
  appearAtFrame: number;
}

export type XiaolinCollageProps = {
  topicBadge: string;
  cards: CollageCard[];
  bottomVerdict: string;
};

/**
 * 小Lin说模板 3：报刊剪报拼贴风（Desk Research）
 * 模拟新闻、财报、社交动态依次以微倾斜角度拍落桌面，带立体投影与荧光笔高亮，告别死板 PPT。
 */
export const XiaolinCollageTemplate: React.FC<XiaolinCollageProps> = ({
  topicBadge,
  cards,
  bottomVerdict,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const verdictIn = spring({ frame: Math.max(0, frame - 68), fps, config: SPRING_PRESETS.snappy });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#e7e2d8',
        backgroundImage:
          'radial-gradient(rgba(68, 64, 60, 0.14) 1.5px, transparent 1.5px)',
        backgroundSize: '26px 26px',
        padding: '64px 86px',
        fontFamily: FONT_FAMILY.sans,
        color: '#1c1917',
      }}
    >
      {/* 顶部红色档案标签 */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 26px',
          borderRadius: 8,
          backgroundColor: '#1c1917',
          color: '#fef3c7',
          fontSize: 26,
          fontWeight: 800,
          letterSpacing: '0.12em',
          marginBottom: 42,
        }}
      >
        <span>DESK RESEARCH</span>
        <span style={{ opacity: 0.4 }}>|</span>
        <span>{topicBadge}</span>
      </div>

      {/* 3 张错落倾斜的报刊剪报卡片 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 36,
          marginTop: 18,
        }}
      >
        {cards.map((card, i) => {
          const visible = frame >= card.appearAtFrame;
          const p = visible
            ? spring({
                frame: Math.max(0, frame - card.appearAtFrame),
                fps,
                config: { damping: 13, stiffness: 170, mass: 0.9 },
              })
            : 0;
          const scale = interpolate(p, [0, 1], [1.22, 1]);
          const hlSweep = interpolate(
            frame,
            [card.appearAtFrame + 10, card.appearAtFrame + 28],
            [0, 100],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          return (
            <div
              key={i}
              style={{
                flex: 1,
                opacity: p,
                transform: `scale(${scale}) rotate(${card.rotateDeg}deg)`,
                backgroundColor: '#fffdf9',
                border: '2px solid rgba(41, 37, 36, 0.18)',
                borderRadius: 12,
                boxShadow: '0 24px 54px rgba(28, 25, 23, 0.22)',
                padding: '36px 34px 44px',
                minHeight: 500,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* 报头眉标 */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderBottom: '3px solid #1c1917',
                    paddingBottom: 14,
                    marginBottom: 26,
                  }}
                >
                  <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: '0.08em' }}>
                    {card.source}
                  </span>
                  <span style={{ fontSize: 20, color: '#78716c', fontWeight: 600 }}>
                    {card.date}
                  </span>
                </div>

                {/* 报刊标题 */}
                <div
                  style={{
                    fontFamily: FONT_FAMILY.serif,
                    fontSize: 38,
                    fontWeight: 700,
                    lineHeight: 1.48,
                    color: '#1c1917',
                  }}
                >
                  {card.headline}
                </div>
              </div>

              {/* 荧光笔重点摘录 */}
              <div
                style={{
                  marginTop: 28,
                  paddingTop: 20,
                  borderTop: '1px dashed rgba(41, 37, 36, 0.25)',
                  fontSize: 28,
                  fontWeight: 800,
                  lineHeight: 1.5,
                }}
              >
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    backgroundImage: `linear-gradient(90deg, #fde047 0%, #fde047 ${hlSweep}%, transparent ${hlSweep}%)`,
                    boxDecorationBreak: 'clone',
                    WebkitBoxDecorationBreak: 'clone',
                  }}
                >
                  {card.highlight}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部定论红章横条 */}
      <div
        style={{
          position: 'absolute',
          bottom: 58,
          left: 86,
          right: 86,
          opacity: verdictIn,
          transform: `translateY(${interpolate(verdictIn, [0, 1], [24, 0])}px)`,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            padding: '18px 46px',
            borderRadius: 14,
            backgroundColor: '#b91c1c',
            color: '#ffffff',
            fontSize: 34,
            fontWeight: 800,
            boxShadow: '0 16px 38px rgba(185, 28, 28, 0.38)',
            letterSpacing: '0.04em',
          }}
        >
          {bottomVerdict}
        </div>
      </div>

      {cards.map((c, i) => (
        <Sequence key={`csfx-${i}`} from={c.appearAtFrame} durationInFrames={24}>
          <Audio src={staticFile('assets/sfx/transition_page_turn.wav')} volume={0.26} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
