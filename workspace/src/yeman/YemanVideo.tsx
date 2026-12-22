import React from 'react';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ding, whoosh } from '@remotion/sfx';
import { AtmosphereBg } from './components/AtmosphereBg';
import { BrollOverlay } from './components/BrollScenes';
import { InterviewFrame } from './components/InterviewFrame';
import { YemanIntro, YemanOutro } from './components/IntroOutro';
import { Subtitles } from './components/Subtitles';
import { INTRO_FRAMES, MAIN_FRAMES, OUTRO_FRAMES } from './script';

/**
 * 正片合成层：
 * - 底层：随四幕由冷入暖平滑演变的电影级氛围背景
 * - 中层：主讲电影画框（完整保留原视频连续音轨，零断档）
 * - 上层：5 处精准卡点全屏 B-roll 意境画卷（含 Remotion 原生动态日出与《牡丹亭》宣纸诗笺）
 * - 顶层：底部安全区以上的高对比思源高亮字幕
 * - 音效：克制且精准的拍案重击、点亮灯笼轻响、破晓切镜轻风
 */
const MainTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mainSec = frame / fps;

  return (
    <AbsoluteFill>
      <AtmosphereBg mainSec={mainSec} />
      <InterviewFrame mainSec={mainSec} />
      <BrollOverlay mainSec={mainSec} />
      <Subtitles mainSec={mainSec} />

      {/* 极克制的电影感 SFX 点缀（绝不盖过叶曼先生原声） */}
      {/* 1. 寒潭孤月切入轻风 */}
      <Sequence from={Math.round(4.5 * fps)} durationInFrames={35}>
        <Audio src={whoosh} volume={0.18} />
      </Sequence>

      {/* 2. 21.2s 南师把板子「啪！」一扔：沉稳拍案木击增强 */}
      <Sequence from={Math.round(21.2 * fps)} durationInFrames={18}>
        <Audio src={staticFile('yeman/wood_slap.wav')} volume={0.42} />
      </Sequence>

      {/* 3. 40.0s 红灯笼点亮瞬间轻清提示音 */}
      <Sequence from={Math.round(40.0 * fps)} durationInFrames={35}>
        <Audio src={ding} volume={0.16} />
      </Sequence>

      {/* 4. 47.2s 破晓日出转场轻风 */}
      <Sequence from={Math.round(47.2 * fps)} durationInFrames={35}>
        <Audio src={whoosh} volume={0.22} />
      </Sequence>

      {/* 5. 78.6s 推门满院杜鹃轻风 */}
      <Sequence from={Math.round(78.6 * fps)} durationInFrames={35}>
        <Audio src={whoosh} volume={0.18} />
      </Sequence>

      {/* 6. 107.2s 《牡丹亭》诗笺浮现轻风 */}
      <Sequence from={Math.round(107.2 * fps)} durationInFrames={35}>
        <Audio src={whoosh} volume={0.16} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const YemanVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#080a0f' }}>
      {/* 片头 2.5s 悬念钩子 + 拍案音效 */}
      <Sequence from={0} durationInFrames={INTRO_FRAMES}>
        <YemanIntro />
        <Sequence from={20} durationInFrames={18}>
          <Audio src={staticFile('yeman/wood_slap.wav')} volume={0.38} />
        </Sequence>
      </Sequence>

      {/* 正片 136.98s */}
      <Sequence from={INTRO_FRAMES} durationInFrames={MAIN_FRAMES}>
        <MainTimeline />
      </Sequence>

      {/* 片尾 3.0s 余韵收束 */}
      <Sequence from={INTRO_FRAMES + MAIN_FRAMES} durationInFrames={OUTRO_FRAMES}>
        <YemanOutro />
        <Sequence from={4} durationInFrames={Math.round(1.2 * fps)}>
          <Audio src={ding} volume={0.14} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
