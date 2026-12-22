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

export interface CreamColumnItem {
  tag: string;
  lines: string[];
  accentColor: string;
  appearAtFrame: number;
}

export type CreamBoardProps = {
  /** 顶部主标题 */
  headerTitle: string;
  /** 3 列逐项弹出卡片 */
  columns: CreamColumnItem[];
  /** 主讲人肩旁追问气泡 */
  bubbleLines?: string[];
  bubbleAppearFrame?: number;
  /** 底部出处/总结横条 */
  footerNote?: string;
  /** 底部演示字幕 */
  subtitle?: string;
  /** 是否显示透明背景（叠在实拍口播视频上时设为 true） */
  transparentBg?: boolean;
}

/**
 * 模板 1：奶油质感 · 口播动态讲解板（对标爆款知识口播三列图解）
 * 画面左侧/中上呈现结构化讲解板，右下预留主讲人出镜区。
 */
export const CreamBoardTemplate: React.FC<CreamBoardProps> = ({
  headerTitle,
  columns,
  bubbleLines = ['先看前提', '省下时间了吗？'],
  bubbleAppearFrame = 66,
  footerNote = '原文要点摘要 | 知识口播结构化图解模板',
  subtitle = '把抽象逻辑拆成三张逐项弹出的奶油卡片，观众一眼就能看懂重点',
  transparentBg = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const footerIn = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_PRESETS.smooth });
  const bubbleIn = spring({
    frame: Math.max(0, frame - bubbleAppearFrame),
    fps,
    config: SPRING_PRESETS.bouncy,
  });

  // 判断当前正在讲解哪一列（最新已出现的那一列为“当前环节”）
  let activeIdx = -1;
  columns.forEach((col, i) => {
    if (frame >= col.appearAtFrame) activeIdx = i;
  });

  const creamCardStyle: React.CSSProperties = {
    background: 'linear-gradient(180deg, #fffdf7 0%, #f5ead4 100%)',
    border: '2.5px solid rgba(180, 148, 102, 0.72)',
    boxShadow: '0 14px 32px rgba(24, 15, 6, 0.42), inset 0 2px 0 rgba(255,255,255,0.85)',
    color: '#2b1e14',
  };

  return (
    <AbsoluteFill
      style={{
        background: transparentBg
          ? 'transparent'
          : 'radial-gradient(ellipse 90% 80% at 35% 40%, #3a2a1e 0%, #1d1510 58%, #100c09 100%)',
        fontFamily: FONT_FAMILY.sans,
      }}
    >
      {/* 演示模式下右侧柔和主讲人占位提示（叠真实视频时 transparentBg=true 会自动隐藏） */}
      {!transparentBg && (
        <div
          style={{
            position: 'absolute',
            right: 84,
            bottom: 118,
            width: 440,
            height: 540,
            borderRadius: 28,
            border: '2px dashed rgba(245, 234, 212, 0.22)',
            background: 'rgba(255, 250, 240, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'rgba(245, 234, 212, 0.45)',
            fontSize: 26,
            gap: 10,
          }}
        >
          <span style={{ fontSize: 44 }}>🎙️</span>
          <span>主讲人出镜区</span>
          <span style={{ fontSize: 20, opacity: 0.75 }}>（叠在口播画面上自动透明）</span>
        </div>
      )}

      {/* 顶部主标题条 + 状态图例 */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 86,
          width: 1180,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [-24, 0])}px)`,
        }}
      >
        <div
          style={{
            ...creamCardStyle,
            padding: '16px 46px',
            borderRadius: 18,
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: '0.04em',
            textAlign: 'center',
          }}
        >
          {headerTitle}
        </div>

        {/* 图例指示：当前环节 / 已出现环节 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 20px',
              borderRadius: 999,
              background: 'rgba(255, 250, 240, 0.92)',
              border: '1.5px solid rgba(180, 148, 102, 0.6)',
              color: '#2b1e14',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 99,
                backgroundColor: '#ea580c',
                boxShadow: '0 0 0 3px rgba(234,88,12,0.28)',
              }}
            />
            <span>当前环节</span>
          </div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 20px',
              borderRadius: 999,
              background: 'rgba(255, 250, 240, 0.85)',
              border: '1.5px solid rgba(180, 148, 102, 0.5)',
              color: '#475569',
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 99,
                backgroundColor: '#3b82f6',
              }}
            />
            <span>已出现环节</span>
          </div>
        </div>
      </div>

      {/* 中间 3 列逐项弹出要点卡片 */}
      <div
        style={{
          position: 'absolute',
          top: 256,
          left: 86,
          width: 1180,
          display: 'flex',
          justifyContent: 'space-between',
          gap: 32,
        }}
      >
        {columns.map((col, idx) => {
          const visible = frame >= col.appearAtFrame;
          const rel = Math.max(0, frame - col.appearAtFrame);
          const p = visible ? spring({ frame: rel, fps, config: SPRING_PRESETS.bouncy }) : 0;
          const isCurrent = idx === activeIdx;
          const nodeColor = isCurrent ? '#ea580c' : col.accentColor;

          return (
            <div
              key={idx}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                opacity: p * (isCurrent ? 1 : 0.88),
                transform: `translateY(${interpolate(p, [0, 1], [36, 0])}px) scale(${isCurrent ? 1.03 : 0.97})`,
              }}
            >
              {/* 顶部双环彩色节点 */}
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '9999px',
                  backgroundColor: '#1e1b18',
                  border: `4px solid ${nodeColor}`,
                  boxShadow: isCurrent ? `0 0 24px ${nodeColor}99` : '0 8px 18px rgba(0,0,0,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '9999px',
                    backgroundColor: '#fffdf7',
                    border: `4px solid ${nodeColor}`,
                  }}
                />
              </div>

              {/* 上层小标题牌 */}
              <div
                style={{
                  ...creamCardStyle,
                  padding: '10px 28px',
                  borderRadius: 14,
                  fontSize: 30,
                  fontWeight: 700,
                  marginBottom: -10,
                  zIndex: 2,
                  borderColor: isCurrent ? '#ea580c' : 'rgba(180, 148, 102, 0.72)',
                }}
              >
                {col.tag}
              </div>

              {/* 下层核心结论大卡片 */}
              <div
                style={{
                  ...creamCardStyle,
                  width: '100%',
                  padding: '30px 22px 26px',
                  borderRadius: 20,
                  textAlign: 'center',
                  fontSize: 44,
                  fontWeight: 900,
                  lineHeight: 1.32,
                  letterSpacing: '0.02em',
                  borderWidth: isCurrent ? 3.5 : 2.5,
                  borderColor: isCurrent ? '#ea580c' : 'rgba(180, 148, 102, 0.72)',
                }}
              >
                {col.lines.map((line, li) => (
                  <div key={li}>{line}</div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* 主讲人肩旁追问对话气泡 */}
      {bubbleLines.length > 0 && frame >= bubbleAppearFrame && (
        <div
          style={{
            position: 'absolute',
            top: 632,
            left: 810,
            opacity: bubbleIn,
            transform: `scale(${interpolate(bubbleIn, [0, 1], [0.7, 1])})`,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              ...creamCardStyle,
              padding: '18px 34px',
              borderRadius: 24,
              fontSize: 32,
              fontWeight: 800,
              lineHeight: 1.35,
              textAlign: 'center',
            }}
          >
            {bubbleLines.map((b, bi) => (
              <div key={bi}>{b}</div>
            ))}
          </div>
          {/* 指向右侧主讲人的气泡尖角 */}
          <div
            style={{
              width: 0,
              height: 0,
              borderTop: '14px solid transparent',
              borderBottom: '14px solid transparent',
              borderLeft: '24px solid #f7edd9',
              marginLeft: -2,
            }}
          />
        </div>
      )}

      {/* 底部出处/总结横条 */}
      {footerNote && (
        <div
          style={{
            position: 'absolute',
            bottom: 132,
            left: 86,
            opacity: footerIn,
            ...creamCardStyle,
            padding: '12px 34px',
            borderRadius: 14,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          {footerNote}
        </div>
      )}

      {/* 底部同步口播字幕 */}
      {subtitle && (
        <div
          style={{
            position: 'absolute',
            bottom: 36,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              padding: '10px 28px',
              borderRadius: 10,
              backgroundColor: 'rgba(10, 10, 12, 0.78)',
              color: '#ffffff',
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: '0.03em',
            }}
          >
            {subtitle}
          </div>
        </div>
      )}

      {/* 逐列弹出轻音效 */}
      {columns.map((col, idx) => (
        <Sequence key={`sfx-${idx}`} from={col.appearAtFrame} durationInFrames={20}>
          <Audio src={staticFile('assets/sfx/emphasis_click.wav')} volume={0.28} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
