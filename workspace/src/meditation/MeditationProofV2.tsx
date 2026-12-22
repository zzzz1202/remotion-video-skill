import React from 'react';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Audio, Video } from '@remotion/media';
import {
  CreamBoardTemplate,
  LightTalkTemplate,
  MentalModelTemplate,
  MythVsTruthTemplate,
  VoxHighlightTemplate,
} from '../templates';
import { CUES, SECTIONS } from './script';

const FPS = 30;
const DUR = 90 * FPS;

/**
 * 《打坐上》验证段 V2 —— 真正套用 skill 模板版
 *
 * 核心修正（相对 V1）：V1 只用自写浮层（左上角小标签），一个模板都没套。
 * 本版把 skill 模板作为「插入镜头」密集呈现，全程用 LightTalk 透明包装层：
 *
 *   全程底片  : 画幅C 1920x1080，原硬字幕完整保留（L-Cut 原声不断）
 *   全程包装层: LightTalkTemplate(transparentBg) 顶部章节进度 + 左侧真实台词要点
 *   插入镜头  : VoxHighlight(手印金句) → MentalModel(调身次第)
 *               → MythVsTruth(含胸拔背破立) → CreamBoard(五心朝上)
 *
 * 所有卡片文字 = 画面硬字幕逐字原文（src/meditation/script.ts），
 * 所有卡点 = 该句真实出现秒数，禁止自拟文案。
 */

/** 当前时刻正在讲的台词（真实逐字表） */
const activeCueText = (sec: number): string => {
  let last = '';
  for (const c of CUES) {
    if (sec >= c.t) last = c.text;
    else break;
  }
  return last;
};

/** 当前语义段落索引 */
const activeSectionIdx = (sec: number): number => {
  let idx = 0;
  SECTIONS.forEach((s, i) => {
    if (sec >= s.start) idx = i;
  });
  return idx;
};

/** 全程透明包装层：LightTalk 模板，只占顶部章节条 + 左侧要点，讲者与原字幕不被遮挡 */
const LiveWrapper: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const sidePoints = [
    { text: '因为手印可以导引身体气脉的疏通', appearAtFrame: 8 * FPS },
    { text: '手是气的头', appearAtFrame: 16 * FPS },
    { text: '基本的定印是这样的', appearAtFrame: 34 * FPS },
    { text: '含胸拔背', appearAtFrame: 62 * FPS },
    { text: '五心朝上', appearAtFrame: 68 * FPS },
    { text: '一点一点循序渐进地进步', appearAtFrame: 88 * FPS },
  ];
  return (
    <LightTalkTemplate
      chapters={SECTIONS.map((s) => s.label)}
      activeChapterIdx={activeSectionIdx(sec)}
      sidePoints={sidePoints}
      subtitle=""
      transparentBg
    />
  );
};

export const MeditationProofV2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {/* 底层：画幅C全屏底片，原硬字幕完整保留，原声 L-Cut 全程不断 */}
      <Sequence from={0} durationInFrames={DUR}>
        <Video
          src={staticFile('meditation_c_sample.mp4')}
          style={{ position: 'absolute', width: 1920, height: 1080, objectFit: 'cover' }}
        />
      </Sequence>

      {/* 禅意垫乐全程低音量铺底 */}
      <Audio src={staticFile('assets/bgm/zen_calm_pad.mp3')} volume={0.1} loop />

      {/* 全程包装层：LightTalk 透明模板 */}
      <Sequence from={0} durationInFrames={DUR}>
        <LiveWrapper />
      </Sequence>

      {/* 插入镜头 1 · VoxHighlight 荧光笔划重点 @ 手印金句 t=8s
          文案=讲者原句，6秒插入，音频 L-Cut 继续 */}
      <Sequence from={8 * FPS} durationInFrames={6 * FPS}>
        <VoxHighlightTemplate
          sourceTitle="打坐上 · 讲者原文"
          sourceMeta="26:08"
          beforeText="因为"
          highlightText="手印可以导引身体气脉的疏通"
          afterText=""
          sweepStartFrame={20}
        />
      </Sequence>

      {/* 插入镜头 2 · MentalModel 次第流程图 @ 定印/调身次第 t=30s
          节点全部取自真实台词，无臆造 */}
      <Sequence from={30 * FPS} durationInFrames={16 * FPS}>
        <MentalModelTemplate
          kicker="打坐调身 · 次第"
          title="从散乱到安住"
          nodes={[
            { step: '01', title: '调整散乱', desc: '动作调一下 缓解疲劳', appearAtFrame: 12 },
            { step: '02', title: '手印', desc: '导引气脉疏通', appearAtFrame: 70 },
            { step: '03', title: '定印', desc: '两个手放在膝上', appearAtFrame: 140 },
            { step: '04', title: '含胸拔背', desc: '下巴微收', appearAtFrame: 210 },
          ]}
          takeaway="一点一点 循序渐进地进步"
        />
      </Sequence>

      {/* 插入镜头 3 · MythVsTruth 破立对比 @ 含胸拔背 t=48s
          误区与正解均取自讲者原话 */}
      <Sequence from={48 * FPS} durationInFrames={14 * FPS}>
        <MythVsTruthTemplate
          title="含胸拔背 · 常见误区"
          mythLabel="常见误区"
          mythPoints={['胸口这块 很闷很夹得紧', '挺胸昂头（讲者提醒：不要）']}
          truthLabel="讲者正解"
          truthPoints={['把这块稍稍乍开', '含胸拔背 下巴微收']}
          flipFrame={150}
        />
      </Sequence>

      {/* 插入镜头 4 · CreamBoard 三列讲解板 @ 五心朝上 t=66s
          三列全部取自真实台词 */}
      <Sequence from={66 * FPS} durationInFrames={14 * FPS}>
        <CreamBoardTemplate
          headerTitle="五心朝上 · 讲者原文"
          columns={[
            { tag: '手心朝上', lines: ['然后两个手', '手心朝上'], accentColor: '#3b82f6', appearAtFrame: 12 },
            { tag: '脚板心朝上', lines: ['脚板心也朝上', '手心也朝上'], accentColor: '#8b5cf6', appearAtFrame: 80 },
            { tag: '做不到也没关系', lines: ['咱们朝不了了', '就两手心吧'], accentColor: '#ea580c', appearAtFrame: 170 },
          ]}
          bubbleLines={['没关系的']}
          bubbleAppearFrame={300}
          footerNote="讲者原文 · 26:00–27:30"
          subtitle="咱们朝不了了 就两手心吧"
          transparentBg={false}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
