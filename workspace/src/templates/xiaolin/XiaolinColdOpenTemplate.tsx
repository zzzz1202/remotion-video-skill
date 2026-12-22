import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Audio, Video } from '@remotion/media';
import { Newspaper, Sparkles } from 'lucide-react';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

export type XiaolinColdOpenProps = {
  /** 全屏背景新闻/故事图（public 相对路径，可选） */
  bgImage?: string;
  /** 左下角圆形小窗内的口播视频（public 相对路径，可选） */
  speakerVideo?: string;
  /** 顶部悬念新闻眉标 */
  newsTag: string;
  /** 核心悬念大标题 */
  headline: string;
  /** 副标/悬念追问 */
  subline: string;
  /** 底部同步字幕 */
  subtitle: string;
  /** 小窗讲者名牌 */
  speakerLabel?: string;
};

/**
 * 小Lin说模板 1：黄金冷开场 + 左下角圆形小窗
 * 前 15 秒全屏铺开新闻/故事素材，人缩在左下角精致圆窗里抛悬念，高潮切回全屏真人。
 */
export const XiaolinColdOpenTemplate: React.FC<XiaolinColdOpenProps> = ({
  bgImage,
  speakerVideo,
  newsTag,
  headline,
  subline,
  subtitle,
  speakerLabel = '主讲人小窗',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slowZoom = interpolate(frame, [0, 120], [1.0, 1.08], {
    extrapolateRight: 'clamp',
  });
  const titleIn = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_PRESETS.snappy });
  const pipIn = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_PRESETS.bouncy });
  const subIn = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_PRESETS.smooth });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#111318',
        overflow: 'hidden',
        fontFamily: FONT_FAMILY.sans,
      }}
    >
      {/* 全屏新闻/故事背景层（支持实拍图或默认电影感暗暖网格背景） */}
      {bgImage ? (
        <Img
          src={staticFile(bgImage)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${slowZoom})`,
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            transform: `scale(${slowZoom})`,
            background:
              'radial-gradient(ellipse 80% 70% at 62% 38%, rgba(217, 119, 6, 0.24) 0%, rgba(30, 41, 59, 0.72) 52%, #0b0f19 100%)',
          }}
        />
      )}

      {/* 柔和上下暗角护字 */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(10,12,18,0.72) 0%, rgba(10,12,18,0.18) 42%, rgba(10,12,18,0.82) 100%)',
        }}
      />

      {/* 中上方新闻悬念大字卡 */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 22,
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [28, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 22px',
            borderRadius: 10,
            backgroundColor: '#dc2626',
            color: '#ffffff',
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: '0.12em',
            boxShadow: '0 10px 28px rgba(220, 38, 38, 0.45)',
          }}
        >
          <Newspaper size={22} />
          <span>{newsTag}</span>
        </div>

        <h1
          style={{
            margin: 0,
            color: '#ffffff',
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.24,
            letterSpacing: '0.02em',
            textShadow: '0 8px 32px rgba(0, 0, 0, 0.65)',
            maxWidth: 1450,
          }}
        >
          {headline}
        </h1>

        <div
          style={{
            opacity: subIn,
            transform: `translateY(${interpolate(subIn, [0, 1], [16, 0])}px)`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 26px',
            borderRadius: 14,
            backgroundColor: 'rgba(255, 251, 235, 0.94)',
            color: '#1c1917',
            fontSize: 32,
            fontWeight: 700,
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.4)',
          }}
        >
          <Sparkles size={26} color="#d97706" />
          <span>{subline}</span>
        </div>
      </div>

      {/* 左下角标志性圆形主讲人小窗 */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          bottom: 112,
          opacity: pipIn,
          transform: `scale(${interpolate(pipIn, [0, 1], [0.55, 1])})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            width: 310,
            height: 310,
            borderRadius: '9999px',
            overflow: 'hidden',
            border: '6px solid #fbbf24',
            boxShadow:
              '0 22px 54px rgba(0, 0, 0, 0.68), 0 0 0 10px rgba(251, 191, 36, 0.18)',
            backgroundColor: '#1e293b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {speakerVideo ? (
            <Video
              src={staticFile(speakerVideo)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: '#cbd5e1',
                fontSize: 24,
                gap: 8,
                textAlign: 'center',
                padding: 20,
              }}
            >
              <span style={{ fontSize: 54 }}>🎙️</span>
              <span style={{ fontWeight: 700, color: '#fef3c7' }}>{speakerLabel}</span>
              <span style={{ fontSize: 18, opacity: 0.75 }}>传入 speakerVideo 自动播放</span>
            </div>
          )}
        </div>
      </div>

      {/* 底部清爽同步字幕（避让左下圆形小窗，居中偏右或底部居中） */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 430,
          right: 84,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            padding: '12px 30px',
            borderRadius: 12,
            backgroundColor: 'rgba(10, 12, 18, 0.84)',
            border: '1px solid rgba(255,255,255,0.16)',
            color: '#f8fafc',
            fontSize: 34,
            fontWeight: 600,
          }}
        >
          {subtitle}
        </div>
      </div>

      <Sequence from={6} durationInFrames={25}>
        <Audio src={staticFile('assets/sfx/transition_whoosh.wav')} volume={0.2} />
      </Sequence>
      <Sequence from={14} durationInFrames={20}>
        <Audio src={staticFile('assets/sfx/emphasis_click.wav')} volume={0.24} />
      </Sequence>
    </AbsoluteFill>
  );
};
