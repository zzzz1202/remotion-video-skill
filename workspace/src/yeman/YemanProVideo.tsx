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
import { Check, Newspaper, X } from 'lucide-react';
import { CameraMove, MaskReveal } from '../components/effects';
import { FONT_FAMILY, SPRING_PRESETS, VIDEO_SPECS } from '../styles/theme';
import { AtmosphereBg } from './components/AtmosphereBg';
import { Subtitles } from './components/Subtitles';
import { ACTS, FPS, getActAtTime, MAIN_FRAMES } from './script';

export const PRO_INTRO_FRAMES = Math.round(2.8 * FPS); // 84 帧
export const PRO_OUTRO_FRAMES = Math.round(3.2 * FPS); // 96 帧
export const PRO_TOTAL_FRAMES = PRO_INTRO_FRAMES + MAIN_FRAMES + PRO_OUTRO_FRAMES; // 4289 帧

const envelope = (sec: number, start: number, end: number, fade = 0.5) => {
  if (sec < start || sec > end) return 0;
  const fi = interpolate(sec, [start, start + fade], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fo = interpolate(sec, [end - fade, end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(fi, fo);
};

/**
 * 2.8 秒小Lin说式冷开场悬念片头（得意黑爆点 + 寒潭暗夜底图 + 拍案微震）
 */
const ProIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, PRO_INTRO_FRAMES], [1.02, 1.1], { extrapolateRight: 'clamp' });
  const tagIn = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const titleIn = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_PRESETS.snappy });
  const stampIn = spring({ frame: Math.max(0, frame - 22), fps, config: SPRING_PRESETS.bouncy });
  const outFade = interpolate(frame, [66, 83], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const shakeX = frame >= 22 && frame <= 30 ? Math.sin((frame - 22) * 2.6) * (30 - frame) * 1.8 : 0;

  return (
    <AbsoluteFill
      style={{
        opacity: outFade,
        overflow: 'hidden',
        backgroundColor: '#06080e',
        transform: `translateX(${shakeX}px)`,
      }}
    >
      <Img
        src={staticFile('yeman/broll_moon.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom})`,
          filter: 'brightness(0.45) contrast(1.1)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 48%, rgba(153, 27, 27, 0.34) 0%, rgba(6, 8, 14, 0.88) 72%)',
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 76px',
          gap: 32,
        }}
      >
        <div
          style={{
            opacity: tagIn,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 26px',
            borderRadius: 10,
            backgroundColor: '#b91c1c',
            color: '#fff',
            fontFamily: FONT_FAMILY.sans,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: '0.16em',
            boxShadow: '0 12px 30px rgba(185, 28, 28, 0.45)',
          }}
        >
          <Newspaper size={24} />
          <span>禅门公案 · 叶曼谈南怀瑾</span>
        </div>

        <div
          style={{
            opacity: titleIn,
            transform: `translateY(${interpolate(titleIn, [0, 1], [26, 0])}px)`,
            color: '#f8fafc',
            fontFamily: FONT_FAMILY.serif,
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.5,
            textAlign: 'center',
            textShadow: '0 6px 24px rgba(0,0,0,0.75)',
          }}
        >
          修禅三年，以为清冷皎洁
          <br />
          南师却把板子一扔，大喝：
        </div>

        <div
          style={{
            marginTop: 14,
            opacity: stampIn,
            transform: `scale(${interpolate(stampIn, [0, 1], [1.45, 1])}) rotate(-2deg)`,
            padding: '20px 54px',
            borderRadius: 16,
            border: '3px solid #f87171',
            background: 'rgba(127, 29, 29, 0.72)',
            color: '#fef2f2',
            fontFamily: FONT_FAMILY.display,
            fontSize: 92,
            letterSpacing: '0.1em',
            boxShadow: '0 24px 64px rgba(185, 28, 28, 0.5)',
          }}
        >
          「错了，太冷！」
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * 3.2 秒霞鹜文楷暖金余韵片尾
 */
const ProOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const in1 = spring({ frame, fps, config: SPRING_PRESETS.smooth });
  const in2 = spring({ frame: Math.max(0, frame - 16), fps, config: SPRING_PRESETS.smooth });
  const out = interpolate(frame, [78, 95], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: out,
        backgroundColor: '#0b0908',
        backgroundImage:
          'radial-gradient(ellipse 85% 55% at 50% 48%, rgba(217, 119, 6, 0.28) 0%, rgba(20, 14, 10, 0.94) 62%, #080706 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 88px',
      }}
    >
      <div
        style={{
          opacity: in1,
          transform: `translateY(${interpolate(in1, [0, 1], [24, 0])}px)`,
          textAlign: 'center',
          color: '#fef3c7',
          fontFamily: FONT_FAMILY.kai,
          fontSize: 60,
          lineHeight: 1.78,
          letterSpacing: '0.1em',
        }}
      >
        修行不在寒潭冷月
        <br />
        而在灯笼内外红、满院良辰美景
      </div>
      <div
        style={{
          marginTop: 52,
          opacity: in2,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          color: '#d6d3d1',
          fontSize: 28,
          letterSpacing: '0.24em',
          fontFamily: FONT_FAMILY.sans,
        }}
      >
        <span style={{ width: 46, height: 1.5, backgroundColor: 'rgba(251,191,36,0.55)' }} />
        <span>叶曼 · 无惑人生</span>
        <span style={{ width: 46, height: 1.5, backgroundColor: 'rgba(251,191,36,0.55)' }} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 主讲电影画框（接入 prep_media 暖润修色版 yeman_pro.mp4 + CameraMove 轻推呼吸 + 拍案快门震屏）
 */
const ProInterviewLayer: React.FC<{ mainSec: number }> = ({ mainSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act = getActAtTime(mainSec);

  // 21.2s 拍案震屏 + 快门白闪
  const slapDelta = mainSec - 21.2;
  const isShaking = slapDelta >= 0 && slapDelta <= 0.4;
  const decay = isShaking ? Math.max(0, 1 - slapDelta / 0.4) : 0;
  const shakeX = isShaking ? Math.sin(slapDelta * 68) * 18 * decay : 0;
  const shakeY = isShaking ? Math.cos(slapDelta * 54) * 10 * decay : 0;
  const flash = interpolate(mainSec, [21.2, 21.32, 21.52], [0, 0.35, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 朱砂印章砸入（22.2s ~ 27.2s）
  const stampVisible = mainSec >= 22.2 && mainSec <= 27.2;
  const stampFrame = Math.max(0, Math.round((mainSec - 22.2) * fps));
  const stampIn = stampVisible
    ? spring({ frame: stampFrame, fps, config: { damping: 10, stiffness: 220, mass: 0.7 } })
    : 0;
  const stampOut = interpolate(mainSec, [26.4, 27.2], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px)` }}>
      {/* 顶部标题区 */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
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
            fontWeight: 600,
          }}
        >
          <span style={{ width: 28, height: 1.5, backgroundColor: act.accent, opacity: 0.75 }} />
          <span>叶曼谈南怀瑾先生</span>
          <span style={{ width: 28, height: 1.5, backgroundColor: act.accent, opacity: 0.75 }} />
        </div>

        <h1
          style={{
            margin: 0,
            color: '#f8fafc',
            fontFamily: FONT_FAMILY.kai,
            fontSize: 60,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textShadow: '0 4px 20px rgba(0,0,0,0.65)',
          }}
        >
          修行不是冷，而是热
        </h1>

        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 16 }}>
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
                  border: active
                    ? `1.5px solid ${item.accent}`
                    : '1px solid rgba(255,255,255,0.14)',
                  backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.02)',
                  color: active ? item.accent : 'rgba(203, 213, 225, 0.55)',
                  fontWeight: active ? 700 : 400,
                }}
              >
                {item.numeral}·{item.title}
              </div>
            );
          })}
        </div>
      </div>

      {/* 居中电影胶片视窗（1000×588，100% 裁净老字幕与右下旧角标 + CameraMove 轻呼吸推镜） */}
      <div
        style={{
          position: 'absolute',
          top: 396,
          left: 40,
          width: 1000,
          height: 588,
          borderRadius: 26,
          overflow: 'hidden',
          border: `1.5px solid ${act.accent}66`,
          boxShadow: '0 28px 80px rgba(0, 0, 0, 0.72)',
          backgroundColor: '#000',
        }}
      >
        <CameraMove mode="punchIn" punchIntervalFrames={240} intensity={0.65}>
          <Video
            src={staticFile('yeman/yeman_pro.mp4')}
            style={{
              position: 'absolute',
              top: -10,
              left: -10,
              width: 1020,
              height: 835,
              objectFit: 'cover',
            }}
          />
        </CameraMove>

        {/* 柔和四边电影暗角 */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse 88% 82% at 52% 48%, rgba(0,0,0,0) 58%, rgba(8,10,15,0.58) 100%)',
            pointerEvents: 'none',
          }}
        />

        {flash > 0.01 && (
          <AbsoluteFill style={{ backgroundColor: `rgba(255,255,255,${flash})` }} />
        )}

        {/* 左上角新中式幕次角签（严丝合缝盖住凤凰台标） */}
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
            }}
          >
            第 {act.numeral} 幕
          </div>
          <div
            style={{
              color: '#f8fafc',
              fontSize: 38,
              fontWeight: 700,
              fontFamily: FONT_FAMILY.kai,
              letterSpacing: '0.1em',
              marginTop: 6,
            }}
          >
            {act.title}
          </div>
        </div>
      </div>

      {/* 进度细线 */}
      <div
        style={{
          position: 'absolute',
          top: 1002,
          left: 44,
          right: 44,
          height: 3.5,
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

      {/* 中下部留白：拍案瞬间砸入得意黑朱砂印章，平时呈现霞鹜文楷意境副题 */}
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
              opacity: Math.min(stampIn, stampOut),
              transform: `scale(${interpolate(stampIn, [0, 1], [1.45, 1])}) rotate(-2deg)`,
              padding: '16px 52px',
              borderRadius: 14,
              border: '3px solid #f87171',
              background: 'rgba(127, 29, 29, 0.84)',
              boxShadow: '0 20px 52px rgba(185, 28, 28, 0.5)',
              color: '#fef2f2',
              fontSize: 74,
              fontFamily: FONT_FAMILY.display,
              letterSpacing: '0.12em',
            }}
          >
            错了 · 太冷！
          </div>
        ) : (
          <div
            style={{
              opacity: 0.84,
              color: '#e2e8f0',
              fontSize: 30,
              fontFamily: FONT_FAMILY.kai,
              letterSpacing: '0.16em',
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
    </AbsoluteFill>
  );
};

/**
 * 霞鹜文楷诗行
 */
const KaiPoemLine: React.FC<{
  text: string;
  sec: number;
  appearAt: number;
  color?: string;
  size?: number;
}> = ({ text, sec, appearAt, color = '#f8fafc', size = 60 }) => {
  const { fps } = useVideoConfig();
  if (sec < appearAt) return null;
  const p = spring({
    frame: Math.max(0, Math.round((sec - appearAt) * fps)),
    fps,
    config: SPRING_PRESETS.smooth,
  });
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px)`,
        color,
        fontSize: size,
        fontFamily: FONT_FAMILY.kai,
        letterSpacing: '0.12em',
        lineHeight: 1.55,
        textShadow: '0 6px 24px rgba(0,0,0,0.82)',
      }}
    >
      {text}
    </div>
  );
};

/**
 * 全新升级 B-roll 与高级模板层（蒙版展开 + 实拍视频 + 破立对比卡 + Vox 荧光笔划重点）
 */
const ProVisualOverlay: React.FC<{ mainSec: number }> = ({ mainSec }) => {
  const { fps } = useVideoConfig();

  // 1. 寒潭孤月（4.5s ~ 12.2s）— MaskReveal splitOpen 卷轴对开 + 霞鹜文楷左对齐
  const moonOp = envelope(mainSec, 4.5, 12.2, 0.5);

  // 2. 暗夜红灯笼（39.8s ~ 47.0s）— MaskReveal circle 圆形点亮扩散
  const lanternOp = envelope(mainSec, 39.8, 47.0, 0.5);

  // 3. 实拍云海破晓日出视频（47.0s ~ 57.5s）— MaskReveal wipeRight 破晓横扫
  const sunriseOp = envelope(mainSec, 47.0, 57.5, 0.55);

  // 4. 破立对比知识图解卡（58.0s ~ 65.4s）— 融合 5 号模板：❌寒潭孤月 → ✅红灯朝日
  const contrastOp = envelope(mainSec, 58.0, 65.4, 0.5);

  // 5. 实拍暖光红花摇曳视频（78.5s ~ 86.8s）
  const flowerOp = envelope(mainSec, 78.5, 86.8, 0.55);

  // 6. 《牡丹亭》Vox 宣纸荧光笔实时划重点（107.2s ~ 121.8s）— 融合 3 号模板
  const peonyOp = envelope(mainSec, 107.2, 121.8, 0.6);

  return (
    <AbsoluteFill>
      {/* === B-roll 1: 寒潭孤月（卷轴对开蒙版） === */}
      {moonOp > 0.001 && (
        <Sequence from={Math.round(4.5 * fps)} durationInFrames={Math.round(7.8 * fps)}>
          <AbsoluteFill style={{ opacity: moonOp }}>
            <MaskReveal mode="splitOpen" durationInFrames={22}>
              <AbsoluteFill style={{ backgroundColor: '#050912', overflow: 'hidden' }}>
                <Img
                  src={staticFile('yeman/broll_moon.jpg')}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${interpolate(mainSec, [4.5, 12.2], [1.02, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
                  }}
                />
                <AbsoluteFill
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(4,9,18,0.62) 0%, rgba(4,9,18,0.08) 42%, rgba(4,9,18,0.88) 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 230,
                    left: 88,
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
                      letterSpacing: '0.3em',
                      fontFamily: FONT_FAMILY.sans,
                    }}
                  >
                    唐 · 寒山诗
                  </div>
                  <KaiPoemLine text="我心如明月" sec={mainSec} appearAt={4.7} color="#e0f2fe" />
                  <KaiPoemLine text="寒潭清皎洁" sec={mainSec} appearAt={6.4} color="#bae6fd" />
                  <KaiPoemLine text="无物可比拟" sec={mainSec} appearAt={8.2} color="#e2e8f0" />
                  <KaiPoemLine text="教我如何说" sec={mainSec} appearAt={9.7} color="#cbd5e1" />
                </div>
              </AbsoluteFill>
            </MaskReveal>
          </AbsoluteFill>
        </Sequence>
      )}

      {/* === B-roll 2: 暗夜红灯笼（圆形烛光蒙版点亮扩散） === */}
      {lanternOp > 0.001 && (
        <Sequence from={Math.round(39.8 * fps)} durationInFrames={Math.round(7.4 * fps)}>
          <AbsoluteFill style={{ opacity: lanternOp }}>
            <MaskReveal mode="circle" durationInFrames={26}>
              <AbsoluteFill style={{ backgroundColor: '#0c0606', overflow: 'hidden' }}>
                <Img
                  src={staticFile('yeman/broll_lantern.jpg')}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${interpolate(mainSec, [39.8, 47.0], [1.0, 1.1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
                  }}
                />
                <AbsoluteFill
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(12,6,6,0.68) 0%, rgba(12,6,6,0.08) 40%, rgba(12,6,6,0.88) 100%)',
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
                    }}
                  >
                    南师点拨 · 暖境
                  </div>
                  <KaiPoemLine text="我心如灯笼" sec={mainSec} appearAt={40.1} color="#fef2f2" size={64} />
                  <KaiPoemLine text="点火内外红" sec={mainSec} appearAt={42.1} color="#fda4af" size={68} />
                  <KaiPoemLine text="有物可比拟" sec={mainSec} appearAt={44.5} color="#fde68a" size={58} />
                </div>
              </AbsoluteFill>
            </MaskReveal>
          </AbsoluteFill>
        </Sequence>
      )}

      {/* === B-roll 3: Pexels 真实流动云海破晓日出视频（横向破晓蒙版） === */}
      {sunriseOp > 0.001 && (
        <Sequence from={Math.round(47.0 * fps)} durationInFrames={Math.round(10.8 * fps)}>
          <AbsoluteFill style={{ opacity: sunriseOp }}>
            <MaskReveal mode="wipeRight" durationInFrames={22}>
              <AbsoluteFill style={{ backgroundColor: '#140806', overflow: 'hidden' }}>
                <Video
                  src={staticFile('yeman/broll_sunrise_real.mp4')}
                  muted
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <AbsoluteFill
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,8,6,0.58) 0%, rgba(16,8,6,0.08) 38%, rgba(16,8,6,0.86) 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 250,
                    left: 80,
                    right: 80,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 22,
                  }}
                >
                  <div
                    style={{
                      color: '#fed7aa',
                      fontSize: 26,
                      letterSpacing: '0.34em',
                      fontFamily: FONT_FAMILY.sans,
                    }}
                  >
                    大开发 · 破晓之境
                  </div>
                  <KaiPoemLine text="明朝日出东" sec={mainSec} appearAt={48.0} color="#fffbeb" size={84} />
                  <KaiPoemLine
                    text="太阳的境界，比月亮更辽阔"
                    sec={mainSec}
                    appearAt={51.0}
                    color="#fde68a"
                    size={40}
                  />
                </div>
              </AbsoluteFill>
            </MaskReveal>
          </AbsoluteFill>
        </Sequence>
      )}

      {/* === 高潮模板融合：破立对比图解卡（58.0s ~ 65.4s，❌寒潭孤月 vs ✅红灯朝日） === */}
      {contrastOp > 0.001 && (() => {
        const flipAt = 60.2;
        const strike = interpolate(mainSec, [flipAt, flipAt + 0.55], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const topDim = interpolate(mainSec, [flipAt, flipAt + 0.6], [1, 0.42], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const bottomIn = spring({
          frame: Math.max(0, Math.round((mainSec - (flipAt + 0.2)) * fps)),
          fps,
          config: SPRING_PRESETS.bouncy,
        });
        return (
          <AbsoluteFill
            style={{
              opacity: contrastOp,
              backgroundColor: '#0c0b10',
              backgroundImage:
                'radial-gradient(ellipse 80% 55% at 50% 62%, rgba(217, 119, 6, 0.24) 0%, rgba(12, 11, 16, 0.96) 72%)',
              padding: '200px 68px 420px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 36,
              fontFamily: FONT_FAMILY.sans,
            }}
          >
            <div
              style={{
                textAlign: 'center',
                fontFamily: FONT_FAMILY.display,
                fontSize: 64,
                color: '#fef3c7',
                letterSpacing: '0.06em',
              }}
            >
              境界之别：一念大开发
            </div>

            {/* 上卡：❌ 寒潭孤月（动态红笔划掉） */}
            <div
              style={{
                position: 'relative',
                opacity: topDim,
                padding: '38px 42px',
                borderRadius: 24,
                backgroundColor: 'rgba(30, 41, 59, 0.85)',
                border: '2.5px solid rgba(125, 211, 252, 0.45)',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 99,
                    backgroundColor: 'rgba(220, 38, 38, 0.25)',
                    color: '#f87171',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={30} strokeWidth={3} />
                </div>
                <span style={{ fontSize: 36, fontWeight: 800, color: '#bae6fd' }}>
                  执着清冷 · 寒潭孤月
                </span>
              </div>
              <div style={{ fontSize: 30, color: '#cbd5e1', lineHeight: 1.5, paddingLeft: 60 }}>
                清凉孤绝、无物可比，虽有静气却失了人情温度
              </div>
              {strike > 0 && (
                <svg
                  viewBox="0 0 800 180"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                >
                  <line
                    x1="36"
                    y1="150"
                    x2={36 + 728 * strike}
                    y2={150 - 120 * strike}
                    stroke="#ef4444"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>

            {/* 下卡：✅ 红灯朝日（高光弹性弹出） */}
            <div
              style={{
                opacity: bottomIn,
                transform: `scale(${interpolate(bottomIn, [0, 1], [0.88, 1])})`,
                padding: '42px 42px',
                borderRadius: 24,
                background:
                  'linear-gradient(155deg, rgba(180, 83, 9, 0.45) 0%, rgba(127, 29, 29, 0.65) 100%)',
                border: '3px solid #fbbf24',
                boxShadow: '0 24px 60px rgba(217, 119, 6, 0.35)',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 99,
                    backgroundColor: '#fbbf24',
                    color: '#451a03',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Check size={30} strokeWidth={3.5} />
                </div>
                <span style={{ fontSize: 38, fontWeight: 900, color: '#fef08a' }}>
                  内外通明 · 红灯朝日
                </span>
              </div>
              <div style={{ fontSize: 32, color: '#fffbeb', fontWeight: 600, lineHeight: 1.5, paddingLeft: 60 }}>
                点火内外红、明朝日出东——温暖浩荡，照亮万物
              </div>
            </div>
          </AbsoluteFill>
        );
      })()}

      {/* === B-roll 4: Pexels 实拍暖光浅景深红花摇曳视频（78.5s ~ 86.8s） === */}
      {flowerOp > 0.001 && (
        <Sequence from={Math.round(78.5 * fps)} durationInFrames={Math.round(8.5 * fps)}>
          <AbsoluteFill style={{ opacity: flowerOp, overflow: 'hidden', backgroundColor: '#120d0a' }}>
            <Video
              src={staticFile('yeman/broll_flower_real.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <AbsoluteFill
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,10,8,0.56) 0%, rgba(16,10,8,0.06) 40%, rgba(16,10,8,0.84) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 250,
                left: 80,
                right: 80,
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
              <KaiPoemLine text="满院杜鹃盛开" sec={mainSec} appearAt={79.0} color="#fff7ed" size={70} />
            </div>
          </AbsoluteFill>
        </Sequence>
      )}

      {/* === B-roll 5: 《牡丹亭》Vox 宣纸荧光笔实时划重点（107.2s ~ 121.8s） === */}
      {peonyOp > 0.001 && (() => {
        const s1 = interpolate(mainSec, [108.4, 111.0], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const s2 = interpolate(mainSec, [111.8, 114.6], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const s3 = interpolate(mainSec, [115.2, 117.4], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const s4 = interpolate(mainSec, [117.8, 119.8], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const markStyle = (pct: number, color: string): React.CSSProperties => ({
          padding: '2px 10px',
          borderRadius: 8,
          backgroundImage: `linear-gradient(90deg, ${color} 0%, ${color} ${pct}%, transparent ${pct}%)`,
        });

        return (
          <AbsoluteFill style={{ opacity: peonyOp, overflow: 'hidden', backgroundColor: '#120d0a' }}>
            <Img
              src={staticFile('yeman/broll_courtyard.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(mainSec, [107.2, 121.8], [1.1, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
                filter: 'brightness(0.55)',
              }}
            />

            {/* 居中 Vox 精装宣纸书页卡片 + 实时荧光笔扫过 */}
            <div
              style={{
                position: 'absolute',
                top: 250,
                left: 64,
                right: 64,
                padding: '54px 52px 60px',
                borderRadius: 24,
                background: 'linear-gradient(180deg, #fcf9f2 0%, #f3eadc 100%)',
                border: '1.5px solid rgba(180, 150, 110, 0.55)',
                boxShadow: '0 32px 84px rgba(0, 0, 0, 0.65)',
                color: '#1c1917',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '2px solid rgba(28, 25, 23, 0.14)',
                  paddingBottom: 20,
                  marginBottom: 36,
                  fontFamily: FONT_FAMILY.sans,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 8, height: 28, borderRadius: 4, backgroundColor: '#b91c1c' }} />
                  <span style={{ fontSize: 28, fontWeight: 800 }}>明 · 汤显祖《牡丹亭》</span>
                </div>
                <span style={{ fontSize: 22, color: '#78716c', letterSpacing: '0.1em' }}>惊梦 · 皂罗袍</span>
              </div>

              <div
                style={{
                  fontFamily: FONT_FAMILY.kai,
                  fontSize: 50,
                  lineHeight: 1.9,
                  letterSpacing: '0.06em',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div>
                  原来<span style={markStyle(s1, '#fecdd3')}>姹紫嫣红开遍</span>，
                </div>
                <div>
                  似这般都付与<span style={markStyle(s2, '#e7e5e4')}>断井颓垣</span>。
                </div>
                <div>
                  <span style={markStyle(s3, '#fde047')}>良辰美景</span>奈何天，
                </div>
                <div>
                  <span style={markStyle(s4, '#fed7aa')}>赏心乐事</span>谁家院。
                </div>
              </div>
            </div>
          </AbsoluteFill>
        );
      })()}
    </AbsoluteFill>
  );
};

/**
 * 正片总控（含双段零版权 BGM + Audio Ducking 音频自动闪避 + 本地离线 SFX）
 */
const ProMainTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mainSec = frame / fps;

  // Audio Ducking：转场切镜瞬间微抬 BGM，人声说话期间柔和压低不抢戏
  const isTransitionMoment =
    (mainSec >= 4.2 && mainSec <= 5.2) ||
    (mainSec >= 39.5 && mainSec <= 41.0) ||
    (mainSec >= 46.8 && mainSec <= 48.2) ||
    (mainSec >= 78.2 && mainSec <= 79.5) ||
    (mainSec >= 106.8 && mainSec <= 108.2);

  return (
    <AbsoluteFill>
      <AtmosphereBg mainSec={mainSec} />
      <ProInterviewLayer mainSec={mainSec} />
      <ProVisualOverlay mainSec={mainSec} />
      <Subtitles mainSec={mainSec} />

      {/* 前半程禅意底乐（0s ~ 43s，带交叉淡出与 Ducking） */}
      <Sequence from={0} durationInFrames={Math.round(43 * fps)}>
        <Audio
          src={staticFile('assets/bgm/zen_calm_pad.mp3')}
          volume={(f) => {
            const s = f / fps;
            const env = interpolate(s, [0, 2, 38, 43], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return env * (isTransitionMoment ? 0.2 : 0.11);
          }}
        />
      </Sequence>

      {/* 后半程温暖叙事底乐（39s ~ 137s，双段无缝衔接 + Ducking） */}
      <Sequence from={Math.round(39 * fps)} durationInFrames={Math.round(56 * fps)}>
        <Audio
          src={staticFile('assets/bgm/warm_story_pad.mp3')}
          volume={(f) => {
            const s = f / fps;
            const env = interpolate(s, [0, 3, 52, 56], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return env * (isTransitionMoment ? 0.2 : 0.11);
          }}
        />
      </Sequence>
      <Sequence from={Math.round(92 * fps)} durationInFrames={Math.round(46 * fps)}>
        <Audio
          src={staticFile('assets/bgm/warm_story_pad.mp3')}
          volume={(f) => {
            const s = f / fps;
            const env = interpolate(s, [0, 3, 42, 46], [0, 1, 1, 0.2], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return env * (isTransitionMoment ? 0.2 : 0.11);
          }}
        />
      </Sequence>

      {/* 本地离线精准 SFX 卡点 */}
      <Sequence from={Math.round(4.5 * fps)} durationInFrames={24}>
        <Audio src={staticFile('assets/sfx/transition_whoosh.wav')} volume={0.18} />
      </Sequence>
      <Sequence from={Math.round(21.2 * fps)} durationInFrames={18}>
        <Audio src={staticFile('yeman/wood_slap.wav')} volume={0.44} />
      </Sequence>
      <Sequence from={Math.round(39.9 * fps)} durationInFrames={26}>
        <Audio src={staticFile('assets/sfx/emphasis_ding.wav')} volume={0.18} />
      </Sequence>
      <Sequence from={Math.round(47.0 * fps)} durationInFrames={24}>
        <Audio src={staticFile('assets/sfx/transition_whoosh.wav')} volume={0.22} />
      </Sequence>
      <Sequence from={Math.round(60.2 * fps)} durationInFrames={24}>
        <Audio src={staticFile('assets/sfx/twist_vine_boom.wav')} volume={0.2} />
      </Sequence>
      <Sequence from={Math.round(60.6 * fps)} durationInFrames={26}>
        <Audio src={staticFile('assets/sfx/emphasis_ding.wav')} volume={0.2} />
      </Sequence>
      <Sequence from={Math.round(78.5 * fps)} durationInFrames={24}>
        <Audio src={staticFile('assets/sfx/transition_whoosh.wav')} volume={0.18} />
      </Sequence>
      <Sequence from={Math.round(107.2 * fps)} durationInFrames={26}>
        <Audio src={staticFile('assets/sfx/transition_page_turn.wav')} volume={0.26} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const YemanProVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#06080e' }}>
      <Sequence from={0} durationInFrames={PRO_INTRO_FRAMES}>
        <ProIntro />
        <Sequence from={22} durationInFrames={18}>
          <Audio src={staticFile('yeman/wood_slap.wav')} volume={0.4} />
        </Sequence>
        <Sequence from={0} durationInFrames={PRO_INTRO_FRAMES}>
          <Audio src={staticFile('assets/bgm/zen_calm_pad.mp3')} volume={0.22} />
        </Sequence>
      </Sequence>

      <Sequence from={PRO_INTRO_FRAMES} durationInFrames={MAIN_FRAMES}>
        <ProMainTimeline />
      </Sequence>

      <Sequence from={PRO_INTRO_FRAMES + MAIN_FRAMES} durationInFrames={PRO_OUTRO_FRAMES}>
        <ProOutro />
        <Sequence from={4} durationInFrames={36}>
          <Audio src={staticFile('assets/sfx/emphasis_ding.wav')} volume={0.16} />
        </Sequence>
        <Sequence from={0} durationInFrames={PRO_OUTRO_FRAMES}>
          <Audio
            src={staticFile('assets/bgm/warm_story_pad.mp3')}
            volume={(f) =>
              interpolate(f, [0, 60, PRO_OUTRO_FRAMES], [0.22, 0.2, 0], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
