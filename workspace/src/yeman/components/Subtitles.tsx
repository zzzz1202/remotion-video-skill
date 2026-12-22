import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';
import { FONT_FAMILY, SPRING_PRESETS, VIDEO_SPECS } from '../../styles/theme';
import { SUBTITLES } from '../script';

interface SubtitlesProps {
  /** 相对于原视频起点的秒数 */
  mainSec: number;
}

/**
 * 底部精校简体高亮字幕（严格位于短视频安全区之上，永不被平台按钮遮挡）
 */
export const Subtitles: React.FC<SubtitlesProps> = ({ mainSec }) => {
  const { fps } = useVideoConfig();
  const current = SUBTITLES.find((s) => mainSec >= s.start && mainSec < s.end);
  if (!current) return null;

  const relFrame = Math.max(0, Math.round((mainSec - current.start) * fps));
  const enter = spring({ frame: relFrame, fps, config: SPRING_PRESETS.snappy });

  const renderHighlighted = (text: string, hl?: string, color?: string) => {
    if (!hl || !text.includes(hl)) return text;
    const parts = text.split(hl);
    return (
      <>
        {parts[0]}
        <span
          style={{
            color: color || '#fbbf24',
            fontWeight: 700,
          }}
        >
          {hl}
        </span>
        {parts.slice(1).join(hl)}
      </>
    );
  };

  const isHost = current.speaker === '主持';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: VIDEO_SPECS.portraitSafeArea.bottom + 20, // 360px，完美避开抖音/视频号底部文案区
        left: 58,
        right: 58,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 50,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
      }}
    >
      {/* 讲者小徽标 */}
      {current.speaker && (
        <div
          style={{
            marginBottom: 12,
            padding: '4px 18px',
            borderRadius: 999,
            fontSize: 22,
            fontFamily: FONT_FAMILY.sans,
            letterSpacing: '0.16em',
            backgroundColor: isHost ? 'rgba(51, 65, 85, 0.82)' : 'rgba(153, 27, 27, 0.78)',
            color: isHost ? '#e2e8f0' : '#fef2f2',
            border: '1px solid rgba(255,255,255,0.18)',
          }}
        >
          {isHost ? '访谈主持' : '叶曼先生'}
        </div>
      )}

      {/* 字幕主体 */}
      <div
        style={{
          padding: '22px 36px',
          borderRadius: 20,
          backgroundColor: 'rgba(8, 10, 15, 0.78)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
          color: '#f8fafc',
          fontSize: 44,
          fontWeight: 600,
          lineHeight: 1.48,
          textAlign: 'center',
          fontFamily: FONT_FAMILY.sans,
          letterSpacing: '0.04em',
          maxWidth: 960,
        }}
      >
        {renderHighlighted(current.text, current.highlight, current.highlightColor)}
      </div>
    </div>
  );
};
