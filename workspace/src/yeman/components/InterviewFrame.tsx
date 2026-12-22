import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Video } from '@remotion/media';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';
import { ACTS, getActAtTime } from '../script';

interface InterviewFrameProps {
  /** 相对于原视频起点的秒数 */
  mainSec: number;
}

/**
 * 主讲电影画框布局：
 * 1. 顶部：极简国风主题标题 + 四幕情绪进度条
 * 2. 中部：1000×640 圆角电影视窗，精确微裁底边，彻底隐藏原片老式繁体硬字幕与右下角旧角标
 * 3. 左上角：新中式半透明幕次徽标，自然覆盖原凤凰台标
 * 4. 特效：21.2s ~ 26.8s「啪！错了，太冷」拍案震屏 + 朱砂印章大字砸入
 */
export const InterviewFrame: React.FC<InterviewFrameProps> = ({ mainSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act = getActAtTime(mainSec);

  // 21.2s 南师扔板子「啪！」瞬间画面弹性微震
  const slapSec = 21.2;
  const slapDelta = mainSec - slapSec;
  const isShaking = slapDelta >= 0 && slapDelta <= 0.38;
  const shakeDecay = isShaking ? Math.max(0, 1 - slapDelta / 0.38) : 0;
  const shakeX = isShaking ? Math.sin(slapDelta * 68) * 18 * shakeDecay : 0;
  const shakeY = isShaking ? Math.cos(slapDelta * 54) * 10 * shakeDecay : 0;

  // 朱砂印章砸入特效（22.4s ~ 26.8s）
  const stampVisible = mainSec >= 22.3 && mainSec <= 27.2;
  const stampFrame = Math.max(0, Math.round((mainSec - 22.3) * fps));
  const stampSpring = stampVisible
    ? spring({ frame: stampFrame, fps, config: { damping: 11, stiffness: 220, mass: 0.7 } })
    : 0;
  const stampOut = interpolate(mainSec, [26.4, 27.2], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 视频随剧情轻微调色（前段微冷，后段微暖，让老电视画质更有电影质感）
  const warmMix = interpolate(mainSec, [34, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const videoFilter =
    warmMix < 0.5
      ? 'contrast(1.06) saturate(0.92) brightness(0.98)'
      : 'contrast(1.06) saturate(1.08) brightness(1.02)';

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* 顶部标题区（避开手机状态栏，y=115 起） */}
      <div
        style={{
          position: 'absolute',
          top: 115,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            color: act.accent,
            fontSize: 26,
            letterSpacing: '0.26em',
            fontFamily: FONT_FAMILY.sans,
            fontWeight: 500,
          }}
        >
          <span style={{ width: 28, height: 1.5, backgroundColor: act.accent, opacity: 0.7 }} />
          <span>叶曼谈南怀瑾先生</span>
          <span style={{ width: 28, height: 1.5, backgroundColor: act.accent, opacity: 0.7 }} />
        </div>

        <h1
          style={{
            margin: 0,
            color: '#f8fafc',
            fontFamily: FONT_FAMILY.serif,
            fontSize: 54,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textAlign: 'center',
            textShadow: '0 4px 18px rgba(0,0,0,0.6)',
          }}
        >
          修行不是冷，而是热
        </h1>

        {/* 四幕极简章节指示条 */}
        <div
          style={{
            marginTop: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          {ACTS.map((item) => {
            const active = item.id === act.id;
            return (
              <div
                key={item.id}
                style={{
                  padding: '6px 18px',
                  borderRadius: 999,
                  fontSize: 22,
                  fontFamily: FONT_FAMILY.sans,
                  letterSpacing: '0.08em',
                  border: active
                    ? `1.5px solid ${item.accent}`
                    : '1px solid rgba(255,255,255,0.14)',
                  backgroundColor: active ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.02)',
                  color: active ? item.accent : 'rgba(203, 213, 225, 0.55)',
                  fontWeight: active ? 600 : 400,
                }}
              >
                {item.numeral}·{item.title}
              </div>
            );
          })}
        </div>
      </div>

      {/* 居中电影胶片视窗（1000×588，精密裁去老片底部的硬字幕与右下角旧角标） */}
      <div
        style={{
          position: 'absolute',
          top: 396,
          left: 40,
          width: 1000,
          height: 588,
          borderRadius: 26,
          overflow: 'hidden',
          border: `1.5px solid ${act.accent}55`,
          boxShadow: '0 28px 80px rgba(0, 0, 0, 0.72)',
          backgroundColor: '#000',
        }}
      >
        {/*
          原片 880×720 放大至 1020×835，居中微向上（top: -10, left: -10）
          底部老式繁体硬字幕 + 右下角「葉曼·無惑人生」被视窗底边 100% 干净裁切，
          叶曼老师与主持人的头肩构图更加紧凑饱满。
        */}
        <Video
          src={staticFile('yeman/yeman_clean.mp4')}
          style={{
            position: 'absolute',
            top: -10,
            left: -10,
            width: 1020,
            height: 835,
            objectFit: 'cover',
            filter: videoFilter,
          }}
        />

        {/* 柔和四边电影暗角（自然融化老标清边缘） */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse 88% 82% at 52% 48%, rgba(0,0,0,0) 58%, rgba(8,10,15,0.62) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* 优雅的新中式幕次角签，严丝合缝覆盖原片左上角凤凰台标 */}
        <div
          style={{
            position: 'absolute',
            top: 18,
            left: 18,
            width: 236,
            height: 156,
            borderRadius: 18,
            background:
              'linear-gradient(135deg, rgba(10, 14, 22, 0.96) 0%, rgba(15, 20, 32, 0.92) 100%)',
            border: `1.5px solid ${act.accent}66`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 24px',
            boxShadow: '0 12px 32px rgba(0,0,0,0.55)',
          }}
        >
          <div
            style={{
              color: act.accent,
              fontSize: 22,
              letterSpacing: '0.24em',
              fontFamily: FONT_FAMILY.sans,
              opacity: 0.92,
            }}
          >
            第 {act.numeral} 幕
          </div>
          <div
            style={{
              color: '#f8fafc',
              fontSize: 36,
              fontWeight: 700,
              fontFamily: FONT_FAMILY.serif,
              letterSpacing: '0.12em',
              marginTop: 8,
            }}
          >
            {act.title}
          </div>
        </div>
      </div>

      {/* 中下部核心金句留白区（平时展示克制的意象副标，拍案瞬间砸入朱砂印章！） */}
      <div
        style={{
          position: 'absolute',
          top: 1036,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {stampVisible ? (
          <div
            style={{
              opacity: Math.min(stampSpring, stampOut),
              transform: `scale(${interpolate(stampSpring, [0, 1], [1.45, 1])}) rotate(-2deg)`,
              padding: '18px 48px',
              borderRadius: 14,
              border: '2.5px solid rgba(248, 113, 113, 0.85)',
              background: 'rgba(127, 29, 29, 0.75)',
              boxShadow: '0 20px 50px rgba(185, 28, 28, 0.45)',
              color: '#fef2f2',
              fontSize: 66,
              fontFamily: FONT_FAMILY.serif,
              fontWeight: 700,
              letterSpacing: '0.16em',
            }}
          >
            错了 · 太冷！
          </div>
        ) : (
          <div
            style={{
              opacity: 0.78,
              color: '#cbd5e1',
              fontSize: 26,
              fontFamily: FONT_FAMILY.serif,
              letterSpacing: '0.18em',
              textAlign: 'center',
            }}
          >
            {mainSec < 19.8 && '「我心如明月，寒潭清皎洁」'}
            {mainSec >= 19.8 && mainSec < 36.8 && '「南师棒喝：清冷孤寂，并非究竟」'}
            {mainSec >= 36.8 && mainSec < 65.5 && '「我心如灯笼，点火内外红 · 明朝日出东」'}
            {mainSec >= 65.5 && '「却原来姹紫嫣红开遍 · 此刻方知良辰美景」'}
          </div>
        )}
      </div>

      {/* 极细底部播放进度线（贴合视窗正下方） */}
      <div
        style={{
          position: 'absolute',
          top: 1002,
          left: 44,
          right: 44,
          height: 3,
          borderRadius: 99,
          backgroundColor: 'rgba(255,255,255,0.12)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.min(100, Math.max(0, (frame / (137 * fps)) * 100))}%`,
            backgroundColor: act.accent,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
