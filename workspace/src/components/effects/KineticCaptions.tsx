import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_FAMILY, SPRING_PRESETS, VIDEO_SPECS } from '../../styles/theme';

export interface CaptionEntry {
  startSec: number;
  endSec: number;
  text: string;
  speaker?: string;
  highlight?: string;
  highlightColor?: string;
}

interface KineticCaptionsProps {
  captions: CaptionEntry[];
  /** 当前视频时间（秒），默认用 frame / fps */
  currentSec?: number;
  /** 竖屏底部避让高度，默认使用短视频安全区 360px */
  bottomOffset?: number;
  fontSize?: number;
}

/**
 * 通用短视频高对比动态字幕（自动避开抖音/视频号底部安全区，支持讲者徽标与关键词变色高亮）
 */
export const KineticCaptions: React.FC<KineticCaptionsProps> = ({
  captions,
  currentSec,
  bottomOffset = VIDEO_SPECS.portraitSafeArea.bottom + 20,
  fontSize = 44,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = currentSec ?? frame / fps;

  const cur = captions.find((c) => sec >= c.startSec && sec < c.endSec);
  if (!cur) return null;

  const relFrame = Math.max(0, Math.round((sec - cur.startSec) * fps));
  const enter = spring({ frame: relFrame, fps, config: SPRING_PRESETS.snappy });

  const renderText = () => {
    if (!cur.highlight || !cur.text.includes(cur.highlight)) return cur.text;
    const parts = cur.text.split(cur.highlight);
    return (
      <>
        {parts[0]}
        <span style={{ color: cur.highlightColor || '#fbbf24', fontWeight: 700 }}>
          {cur.highlight}
        </span>
        {parts.slice(1).join(cur.highlight)}
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: bottomOffset,
        left: 56,
        right: 56,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 50,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
      }}
    >
      {cur.speaker && (
        <div
          style={{
            marginBottom: 10,
            padding: '4px 18px',
            borderRadius: 999,
            fontSize: 22,
            fontFamily: FONT_FAMILY.sans,
            letterSpacing: '0.14em',
            backgroundColor: 'rgba(15, 23, 42, 0.86)',
            color: '#e2e8f0',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          {cur.speaker}
        </div>
      )}
      <div
        style={{
          padding: '20px 34px',
          borderRadius: 20,
          backgroundColor: 'rgba(8, 10, 15, 0.8)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
          color: '#f8fafc',
          fontSize,
          fontWeight: 600,
          lineHeight: 1.48,
          textAlign: 'center',
          fontFamily: FONT_FAMILY.sans,
          letterSpacing: '0.04em',
          maxWidth: 960,
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};
