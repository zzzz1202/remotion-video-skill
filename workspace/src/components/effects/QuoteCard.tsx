import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

interface QuoteCardProps {
  tag?: string;
  lines: string[];
  author?: string;
  /** 风格：zen 国风墨金（霞鹜文楷） | modern 现代暗黑（思源黑体） */
  variant?: 'zen' | 'modern';
  delayFrames?: number;
}

/**
 * 通用高质感金句/诗词卡片（支持逐行交错入场）
 */
export const QuoteCard: React.FC<QuoteCardProps> = ({
  tag,
  lines,
  author,
  variant = 'zen',
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const isZen = variant === 'zen';

  return (
    <div
      style={{
        opacity: cardIn,
        transform: `translateY(${interpolate(cardIn, [0, 1], [24, 0])}px)`,
        padding: '48px 52px',
        borderRadius: 24,
        border: isZen
          ? '1px solid rgba(253, 230, 138, 0.34)'
          : '1px solid rgba(56, 189, 248, 0.32)',
        background: isZen ? 'rgba(18, 12, 10, 0.72)' : 'rgba(15, 23, 42, 0.78)',
        boxShadow: '0 24px 64px rgba(0, 0, 0, 0.5)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        maxWidth: 920,
      }}
    >
      {tag && (
        <div
          style={{
            color: isZen ? '#fbbf24' : '#38bdf8',
            fontSize: 24,
            letterSpacing: '0.3em',
            fontFamily: FONT_FAMILY.sans,
          }}
        >
          {tag}
        </div>
      )}

      {lines.map((line, i) => {
        const lp = spring({
          frame: Math.max(0, frame - delayFrames - 8 - i * 10),
          fps,
          config: SPRING_PRESETS.smooth,
        });
        return (
          <div
            key={i}
            style={{
              opacity: lp,
              transform: `translateY(${interpolate(lp, [0, 1], [18, 0])}px)`,
              color: isZen ? '#fef3c7' : '#f8fafc',
              fontSize: 48,
              fontWeight: 600,
              lineHeight: 1.55,
              textAlign: 'center',
              fontFamily: isZen ? FONT_FAMILY.kai : FONT_FAMILY.sans,
              letterSpacing: isZen ? '0.1em' : '0.04em',
            }}
          >
            {line}
          </div>
        );
      })}

      {author && (
        <div
          style={{
            marginTop: 8,
            color: '#cbd5e1',
            fontSize: 24,
            letterSpacing: '0.2em',
            fontFamily: FONT_FAMILY.sans,
            opacity: 0.85,
          }}
        >
          —— {author}
        </div>
      )}
    </div>
  );
};
