import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_FAMILY, SPRING_PRESETS } from '../../styles/theme';

interface BrollOverlayProps {
  /** 相对于原视频起点的秒数 */
  mainSec: number;
}

const calcEnvelope = (sec: number, start: number, end: number, fadeSec = 0.55) => {
  if (sec < start || sec > end) return 0;
  const fadeIn = interpolate(sec, [start, start + fadeSec], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(sec, [end - fadeSec, end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(fadeIn, fadeOut);
};

/**
 * 竖排古诗行（思源宋体，带柔和进场）
 */
const PoemLine: React.FC<{
  text: string;
  active: boolean;
  localSec: number;
  appearAt: number;
  color?: string;
  size?: number;
}> = ({ text, active, localSec, appearAt, color = '#f8fafc', size = 56 }) => {
  const { fps } = useVideoConfig();
  const relFrame = Math.max(0, Math.round((localSec - appearAt) * fps));
  const p = active ? spring({ frame: relFrame, fps, config: SPRING_PRESETS.smooth }) : 0;

  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
        color,
        fontSize: size,
        fontFamily: FONT_FAMILY.serif,
        fontWeight: 600,
        letterSpacing: '0.14em',
        lineHeight: 1.55,
        textShadow: '0 6px 24px rgba(0,0,0,0.78)',
      }}
    >
      {text}
    </div>
  );
};

/**
 * B-roll 1: 寒潭孤月（4.5s ~ 12.2s）
 */
const MoonBroll: React.FC<{ sec: number }> = ({ sec }) => {
  const opacity = calcEnvelope(sec, 4.5, 12.2, 0.55);
  if (opacity <= 0.001) return null;

  const progress = interpolate(sec, [4.5, 12.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(progress, [0, 1], [1.02, 1.12]);
  const translateY = interpolate(progress, [0, 1], [12, -18]);

  return (
    <AbsoluteFill style={{ opacity, overflow: 'hidden', backgroundColor: '#050912' }}>
      <Img
        src={staticFile('yeman/broll_moon.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      />
      {/* 上下轻暗角护字 */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(4,9,18,0.68) 0%, rgba(4,9,18,0.12) 38%, rgba(4,9,18,0.18) 65%, rgba(4,9,18,0.88) 100%)',
        }}
      />
      {/* 寒山诗四句卡片（左对齐留白构图，把右上角整轮明月完整让出） */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 88,
          right: 88,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 18,
        }}
      >
        <div
          style={{
            color: '#93c5fd',
            fontSize: 26,
            letterSpacing: '0.32em',
            fontFamily: FONT_FAMILY.sans,
            marginBottom: 8,
            opacity: 0.9,
          }}
        >
          唐 · 寒山诗
        </div>
        <PoemLine text="我心如明月" active={sec >= 4.7} localSec={sec} appearAt={4.7} color="#e0f2fe" />
        <PoemLine text="寒潭清皎洁" active={sec >= 6.4} localSec={sec} appearAt={6.4} color="#bae6fd" />
        <PoemLine text="无物可比拟" active={sec >= 8.2} localSec={sec} appearAt={8.2} color="#e2e8f0" />
        <PoemLine text="教我如何说" active={sec >= 9.7} localSec={sec} appearAt={9.7} color="#cbd5e1" />
      </div>
    </AbsoluteFill>
  );
};

/**
 * B-roll 2: 暗夜红灯笼（39.8s ~ 47.2s）
 */
const LanternBroll: React.FC<{ sec: number }> = ({ sec }) => {
  const opacity = calcEnvelope(sec, 39.8, 47.2, 0.55);
  if (opacity <= 0.001) return null;

  const progress = interpolate(sec, [39.8, 47.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(progress, [0, 1], [1.0, 1.1]);
  // 点火刹那暖光渐盛
  const glowBoost = interpolate(sec, [39.8, 42.2, 47.2], [0.2, 0.72, 0.55], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity, overflow: 'hidden', backgroundColor: '#0c0606' }}>
      <Img
        src={staticFile('yeman/broll_lantern.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
        }}
      />
      {/* 灯笼中心炽热呼吸光晕 */}
      <AbsoluteFill
        style={{
          opacity: glowBoost,
          background:
            'radial-gradient(circle at 50% 46%, rgba(251, 113, 60, 0.36) 0%, rgba(185, 28, 28, 0.14) 36%, rgba(10, 6, 6, 0) 68%)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(10,6,6,0.68) 0%, rgba(10,6,6,0.08) 38%, rgba(10,6,6,0.16) 66%, rgba(10,6,6,0.88) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 84,
          right: 84,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            color: '#fca5a5',
            fontSize: 26,
            letterSpacing: '0.32em',
            fontFamily: FONT_FAMILY.sans,
            marginBottom: 8,
          }}
        >
          南师点拨 · 暖境
        </div>
        <PoemLine text="我心如灯笼" active={sec >= 40.1} localSec={sec} appearAt={40.1} color="#fef2f2" size={62} />
        <PoemLine text="点火内外红" active={sec >= 42.1} localSec={sec} appearAt={42.1} color="#fda4af" size={64} />
        <PoemLine text="有物可比拟" active={sec >= 44.5} localSec={sec} appearAt={44.5} color="#fde68a" size={56} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * B-roll 3: Remotion 原生动态「云海破晓 · 明朝日出东」（47.0s ~ 57.6s）
 * 一轮炽热红日随语音实时破云跃出东方，层叠水墨远山与流动金雾丝滑推进
 */
const SunriseDynamicBroll: React.FC<{ sec: number }> = ({ sec }) => {
  const opacity = calcEnvelope(sec, 47.0, 57.6, 0.65);
  if (opacity <= 0.001) return null;

  const progress = interpolate(sec, [47.0, 57.6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 红日从地平线缓缓升起
  const sunY = interpolate(progress, [0, 0.72, 1], [1160, 740, 690]);
  const sunScale = interpolate(progress, [0, 1], [0.88, 1.06]);
  const glowIntensity = interpolate(progress, [0, 0.5, 1], [0.45, 0.95, 1]);
  const cloudDrift1 = interpolate(progress, [0, 1], [-55, 65]);
  const cloudDrift2 = interpolate(progress, [0, 1], [50, -70]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        overflow: 'hidden',
        background:
          'linear-gradient(180deg, #1b0c12 0%, #5b1d1c 28%, #b8441e 56%, #ec8a32 76%, #24100d 100%)',
      }}
    >
      {/* 破晓多层柔和电影霞光（摒弃硬边射线，与实拍电影画风融为一体） */}
      <AbsoluteFill
        style={{
          opacity: glowIntensity,
          background: `radial-gradient(ellipse 95% 52% at 50% ${Math.round((sunY / 1920) * 100)}%, rgba(254, 240, 138, 0.88) 0%, rgba(251, 146, 60, 0.54) 30%, rgba(194, 65, 12, 0.24) 56%, rgba(0,0,0,0) 82%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.55 * glowIntensity,
          transform: `translateY(${interpolate(progress, [0, 1], [60, -40])}px)`,
          background:
            'radial-gradient(ellipse 120% 24% at 50% 60%, rgba(254, 215, 170, 0.55) 0%, rgba(249, 115, 22, 0.22) 48%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* 升腾赤金红日（柔光外晕） */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: sunY,
          width: 300,
          height: 300,
          marginLeft: -150,
          marginTop: -150,
          borderRadius: '9999px',
          transform: `scale(${sunScale})`,
          background:
            'radial-gradient(circle at 50% 48%, #fffbeb 0%, #fef08a 42%, #fb923c 78%, rgba(234,88,12,0.7) 100%)',
          boxShadow:
            '0 0 90px rgba(254, 240, 138, 0.9), 0 0 190px rgba(249, 115, 22, 0.72), 0 0 340px rgba(185, 28, 28, 0.48)',
        }}
      />

      {/* 远山与柔和云海层叠 SVG */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="mtn1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b271c" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#260e0b" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="mtn2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b1511" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#140807" stopOpacity="0.98" />
          </linearGradient>
          <radialGradient id="mist1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#fed7aa" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* 远景浅墨山峦 */}
        <path
          d="M0 1165 Q240 1035 490 1110 T1080 1055 L1080 1920 L0 1920 Z"
          fill="url(#mtn1)"
        />
        {/* 流动金雾层 1 */}
        <g transform={`translate(${cloudDrift1}, 0)`}>
          <ellipse cx="300" cy="1185" rx="520" ry="120" fill="url(#mist1)" />
          <ellipse cx="820" cy="1225" rx="540" ry="130" fill="url(#mist1)" />
        </g>
        {/* 中景重墨群山 */}
        <path
          d="M0 1275 Q210 1165 440 1240 T860 1190 T1080 1250 L1080 1920 L0 1920 Z"
          fill="url(#mtn2)"
        />
        {/* 流动金雾层 2 */}
        <g transform={`translate(${cloudDrift2}, 0)`}>
          <ellipse cx="540" cy="1335" rx="680" ry="110" fill="url(#mist1)" />
        </g>
        {/* 近景暗山剪影 */}
        <path
          d="M0 1405 Q290 1310 590 1380 T1080 1325 L1080 1920 L0 1920 Z"
          fill="#110807"
        />
      </svg>

      {/* 上下压暗护字 */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,7,8,0.58) 0%, rgba(18,7,8,0) 32%, rgba(16,8,7,0.18) 68%, rgba(14,7,7,0.88) 100%)',
        }}
      />

      {/* 诗句题字 */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <div
          style={{
            color: '#fed7aa',
            fontSize: 26,
            letterSpacing: '0.32em',
            fontFamily: FONT_FAMILY.sans,
          }}
        >
          大开发 · 破晓之境
        </div>
        <PoemLine
          text="明朝日出东"
          active={sec >= 48.0}
          localSec={sec}
          appearAt={48.0}
          color="#fffbeb"
          size={76}
        />
        <PoemLine
          text="太阳的境界，比月亮更辽阔"
          active={sec >= 51.0}
          localSec={sec}
          appearAt={51.0}
          color="#fde68a"
          size={38}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * B-roll 4 & 5: 满院春花（78.5s ~ 88.2s）与《牡丹亭》宣纸诗笺（107.2s ~ 121.8s）
 */
const CourtyardAndPeonyBroll: React.FC<{ sec: number }> = ({ sec }) => {
  const frame = useCurrentFrame();
  const opFirst = calcEnvelope(sec, 78.5, 88.2, 0.6);
  const opSecond = calcEnvelope(sec, 107.2, 121.8, 0.65);
  const opacity = Math.max(opFirst, opSecond);
  if (opacity <= 0.001) return null;

  const isSecond = opSecond > opFirst;
  const scale = isSecond
    ? interpolate(sec, [107.2, 121.8], [1.12, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : interpolate(sec, [78.5, 88.2], [1.0, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // 飘落花瓣微粒
  const petals = Array.from({ length: 14 }, (_, i) => {
    const startX = random(`pet-x-${i}`) * 100;
    const startY = random(`pet-y-${i}`) * 100;
    const fall = (startY + frame * (0.14 + random(`pet-s-${i}`) * 0.12)) % 115 - 10;
    const sway = Math.sin(frame * 0.045 + i * 1.3) * 28;
    const rot = (frame * (1.2 + random(`pet-r-${i}`) * 2)) % 360;
    const sz = 10 + random(`pet-z-${i}`) * 10;
    return { x: startX, y: fall, sway, rot, sz, i };
  });

  return (
    <AbsoluteFill style={{ opacity, overflow: 'hidden', backgroundColor: '#120d0a' }}>
      <Img
        src={staticFile('yeman/broll_courtyard.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          filter: isSecond ? 'brightness(0.82) contrast(1.04)' : 'brightness(0.95) saturate(1.08)',
        }}
      />

      {/* 暖阳氛围与护字暗层 */}
      <AbsoluteFill
        style={{
          background: isSecond
            ? 'linear-gradient(180deg, rgba(14,10,8,0.72) 0%, rgba(14,10,8,0.42) 45%, rgba(14,10,8,0.88) 100%)'
            : 'linear-gradient(180deg, rgba(16,10,8,0.52) 0%, rgba(16,10,8,0.06) 40%, rgba(16,10,8,0.82) 100%)',
        }}
      />

      {/* 飘落红粉色花瓣 */}
      {petals.map((p) => (
        <div
          key={p.i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.sz,
            height: p.sz * 0.65,
            borderRadius: '60% 40% 60% 40%',
            backgroundColor: p.i % 2 === 0 ? 'rgba(251, 113, 133, 0.72)' : 'rgba(253, 164, 175, 0.65)',
            transform: `translateX(${p.sway}px) rotate(${p.rot}deg)`,
          }}
        />
      ))}

      {/* 第一次切入：满院花开 */}
      {!isSecond && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 84,
            right: 84,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              color: '#fde68a',
              fontSize: 26,
              letterSpacing: '0.32em',
              fontFamily: FONT_FAMILY.sans,
            }}
          >
            推门见春 · 景与心合
          </div>
          <PoemLine
            text="满院杜鹃盛开"
            active={sec >= 79.0}
            localSec={sec}
            appearAt={79.0}
            color="#fff7ed"
            size={64}
          />
        </div>
      )}

      {/* 第二次切入：《牡丹亭》宣纸诗笺四句展开 */}
      {isSecond && (
        <div
          style={{
            position: 'absolute',
            top: 270,
            left: 72,
            right: 72,
            padding: '54px 48px',
            borderRadius: 24,
            border: '1px solid rgba(253, 230, 138, 0.32)',
            background: 'rgba(18, 12, 10, 0.62)',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.45)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              color: '#fbbf24',
              fontSize: 26,
              letterSpacing: '0.34em',
              fontFamily: FONT_FAMILY.sans,
              marginBottom: 4,
            }}
          >
            明 · 汤显祖《牡丹亭》
          </div>
          <PoemLine text="原来姹紫嫣红开遍" active={sec >= 108.2} localSec={sec} appearAt={108.2} color="#fda4af" size={50} />
          <PoemLine text="似这般都付与断井颓垣" active={sec >= 111.5} localSec={sec} appearAt={111.5} color="#e7e5e4" size={48} />
          <PoemLine text="良辰美景奈何天" active={sec >= 115.0} localSec={sec} appearAt={115.0} color="#fde68a" size={50} />
          <PoemLine text="赏心乐事谁家院" active={sec >= 117.6} localSec={sec} appearAt={117.6} color="#fed7aa" size={50} />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const BrollOverlay: React.FC<BrollOverlayProps> = ({ mainSec }) => {
  return (
    <AbsoluteFill>
      <MoonBroll sec={mainSec} />
      <LanternBroll sec={mainSec} />
      <SunriseDynamicBroll sec={mainSec} />
      <CourtyardAndPeonyBroll sec={mainSec} />
    </AbsoluteFill>
  );
};
