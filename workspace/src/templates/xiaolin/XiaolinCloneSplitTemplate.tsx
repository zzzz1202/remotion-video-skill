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
import { Audio, Video } from '@remotion/media';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

export type XiaolinCloneSplitProps = {
  /** 同机位左侧正经讲者视频（public 相对路径，可选） */
  leftVideo?: string;
  /** 同机位右侧吐槽分身视频（public 相对路径，可选） */
  rightVideo?: string;
  leftRoleName: string;
  leftLine: string;
  rightRoleName: string;
  rightLine: string;
  /** 右侧吐槽分身出声/弹气泡的帧号 */
  roastAppearFrame?: number;
  /** 是否开启中线隐形羽化模式（同机位双实拍时无缝合进同一房间） */
  seamlessBlend?: boolean;
};

/**
 * 小Lin说模板 4：左右分身「自我吐槽」双机位合成模板（预留待用）
 * 拍摄只需固定三脚架不动：先坐左半边讲正经分析，再坐右半边录吐槽反应。
 * 传入 leftVideo + rightVideo 后，中线无缝拼合，自动触发幽默吐槽气泡与音效。
 */
export const XiaolinCloneSplitTemplate: React.FC<XiaolinCloneSplitProps> = ({
  leftVideo,
  rightVideo,
  leftRoleName,
  leftLine,
  rightRoleName,
  rightLine,
  roastAppearFrame = 32,
  seamlessBlend = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftIn = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_PRESETS.snappy });
  const roastIn = spring({
    frame: Math.max(0, frame - roastAppearFrame),
    fps,
    config: SPRING_PRESETS.bouncy,
  });

  // 吐槽弹出时的轻微震屏增强喜剧节奏
  const delta = frame - roastAppearFrame;
  const shakeX = delta >= 0 && delta <= 8 ? Math.sin(delta * 2.5) * (8 - delta) * 1.6 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        fontFamily: FONT_FAMILY.sans,
        overflow: 'hidden',
        transform: `translateX(${shakeX}px)`,
      }}
    >
      {/* 左半屏：理性正经本尊 */}
      <AbsoluteFill
        style={{
          clipPath: 'inset(0 50% 0 0)',
          background: 'linear-gradient(160deg, #1e293b 0%, #0f172a 100%)',
        }}
      >
        {leftVideo ? (
          <Video
            src={staticFile(leftVideo)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div
            style={{
              width: '50%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#94a3b8',
              gap: 14,
            }}
          >
            <span style={{ fontSize: 64 }}>🧑‍🏫</span>
            <span style={{ fontSize: 32, fontWeight: 700, color: '#e2e8f0' }}>
              左机位：正经讲解本尊
            </span>
            <span style={{ fontSize: 22, opacity: 0.75 }}>固定机位坐画面左半边录制</span>
          </div>
        )}
      </AbsoluteFill>

      {/* 右半屏：灵魂吐槽分身 */}
      <AbsoluteFill
        style={{
          clipPath: 'inset(0 0 0 50%)',
          background: 'linear-gradient(160deg, #3b171b 0%, #170d10 100%)',
        }}
      >
        {rightVideo ? (
          <Video
            src={staticFile(rightVideo)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div
            style={{
              marginLeft: '50%',
              width: '50%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fda4af',
              gap: 14,
            }}
          >
            <span style={{ fontSize: 64 }}>🤨</span>
            <span style={{ fontSize: 32, fontWeight: 700, color: '#ffe4e6' }}>
              右机位：灵魂吐槽分身
            </span>
            <span style={{ fontSize: 22, opacity: 0.8 }}>机位不动，换到画面右半边吐槽</span>
          </div>
        )}
      </AbsoluteFill>

      {/* 分界线（演示或对比模式显示微细光缝；同机位无缝合拍模式 seamlessBlend=true 时隐藏） */}
      {!seamlessBlend && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 4,
            marginLeft: -2,
            background:
              'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)',
          }}
        />
      )}

      {/* 左上角人设徽标 + 发言气泡 */}
      <div
        style={{
          position: 'absolute',
          top: 64,
          left: 72,
          width: 780,
          opacity: leftIn,
          transform: `translateY(${interpolate(leftIn, [0, 1], [-20, 0])}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 16,
        }}
      >
        <div
          style={{
            padding: '8px 24px',
            borderRadius: 999,
            backgroundColor: '#0284c7',
            color: '#ffffff',
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          {leftRoleName}
        </div>
        <div
          style={{
            padding: '22px 32px',
            borderRadius: 22,
            backgroundColor: 'rgba(248, 250, 252, 0.95)',
            color: '#0f172a',
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1.45,
            boxShadow: '0 16px 38px rgba(0, 0, 0, 0.38)',
          }}
        >
          “{leftLine}”
        </div>
      </div>

      {/* 右上/中右：吐槽分身人设徽标 + 爆款花字气泡 */}
      {frame >= roastAppearFrame && (
        <div
          style={{
            position: 'absolute',
            top: 64,
            right: 72,
            width: 780,
            opacity: roastIn,
            transform: `scale(${interpolate(roastIn, [0, 1], [0.72, 1])}) rotate(1.5deg)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 16,
          }}
        >
          <div
            style={{
              padding: '8px 24px',
              borderRadius: 999,
              backgroundColor: '#e11d48',
              color: '#ffffff',
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            {rightRoleName}
          </div>
          <div
            style={{
              padding: '24px 34px',
              borderRadius: 24,
              backgroundColor: '#fef08a',
              border: '3px solid #1c1917',
              color: '#1c1917',
              fontSize: 40,
              fontWeight: 900,
              fontFamily: FONT_FAMILY.display,
              lineHeight: 1.4,
              boxShadow: '0 18px 42px rgba(0, 0, 0, 0.45)',
              textAlign: 'right',
            }}
          >
            “{rightLine}”
          </div>
        </div>
      )}

      {/* 吐槽反转音效 */}
      <Sequence from={roastAppearFrame} durationInFrames={26}>
        <Audio src={staticFile('assets/sfx/twist_record_scratch.wav')} volume={0.26} />
      </Sequence>
    </AbsoluteFill>
  );
};
