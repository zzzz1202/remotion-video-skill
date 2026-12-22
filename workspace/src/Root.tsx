import './index.css';
import React from 'react';
import { Composition } from 'remotion';
import { DemoVideo, demoVideoSchema } from './DemoVideo';
import { loadCustomFonts } from './styles/loadFonts';
import { VIDEO_SPECS } from './styles/theme';

loadCustomFonts();
import {
  BentoGridTemplate,
  CreamBoardTemplate,
  LightTalkTemplate,
  MentalModelTemplate,
  MythVsTruthTemplate,
  VoxHighlightTemplate,
} from './templates';
import {
  XiaolinCloneSplitTemplate,
  XiaolinColdOpenTemplate,
  XiaolinCollageTemplate,
  XiaolinPyramidTemplate,
} from './templates/xiaolin';
import { YemanVideo } from './yeman/YemanVideo';
import { PRO_TOTAL_FRAMES, YemanProVideo } from './yeman/YemanProVideo';
import { FPS, TOTAL_FRAMES } from './yeman/script';
import { MeditationProof } from './meditation/MeditationProof';
import { MeditationProofV2 } from './meditation/MeditationProofV2';
import { MeditationFull } from './meditation/MeditationFull';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DemoVideo"
        component={DemoVideo}
        schema={demoVideoSchema}
        defaultProps={{
          badge: 'REMOTION PRO WORKSPACE',
          title: 'Remotion 工作区已就绪',
          subtitle: 'Tailwind v4 · 思源字体 · 物理动效 · 转场音效 · 全 Agent 共享',
        }}
        durationInFrames={90}
        fps={VIDEO_SPECS.landscape.fps}
        width={VIDEO_SPECS.landscape.width}
        height={VIDEO_SPECS.landscape.height}
      />

      <Composition
        id="YemanZen"
        component={YemanVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={VIDEO_SPECS.portrait.width}
        height={VIDEO_SPECS.portrait.height}
      />

      <Composition
        id="YemanProV2"
        component={YemanProVideo}
        durationInFrames={PRO_TOTAL_FRAMES}
        fps={FPS}
        width={VIDEO_SPECS.portrait.width}
        height={VIDEO_SPECS.portrait.height}
      />

      {/* 《打坐上》技术验证段 90s · 画幅C全屏底片 + 透明浮层叠加 */}
      <Composition
        id="MeditationProof"
        component={MeditationProof}
        durationInFrames={2700}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 《打坐上》模板版验证段 90s · 真正套用 skill 模板（4 个插入镜头 + LightTalk 全程包装） */}
      <Composition
        id="MeditationProofV2"
        component={MeditationProofV2}
        durationInFrames={2700}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 《打坐上》全片精剪版 32:27 · 真实台词驱动 + 章节导航 + 金句卡 */}
      <Composition
        id="MeditationFull"
        component={MeditationFull}
        durationInFrames={58427}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 模板 1：奶油质感 · 口播动态讲解板 */}
      <Composition
        id="TplCreamBoard"
        component={CreamBoardTemplate}
        defaultProps={{
          headerTitle: 'AI 提效前提：真能帮你省出自由时间',
          columns: [
            { tag: '第一层认知', lines: ['把重复劳动', '交给工具'], accentColor: '#3b82f6', appearAtFrame: 12 },
            { tag: '现实卡点', lines: ['省下时间', '又被派新活'], accentColor: '#3b82f6', appearAtFrame: 34 },
            { tag: '核心前提', lines: ['掌控节奏', '留给思考'], accentColor: '#8b5cf6', appearAtFrame: 56 },
          ],
          bubbleLines: ['先看前提', '省下时间了吗？'],
          bubbleAppearFrame: 66,
          footerNote: '知识口播结构化图解 | 奶油讲解板模板',
          subtitle: '把核心观点拆成三张逐项弹出的奶油卡片，观众一眼就能看懂重点',
          transparentBg: false,
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 模板 2：Dan Koe 极简哲学 · 思维模型流程图 */}
      <Composition
        id="TplMentalModel"
        component={MentalModelTemplate}
        defaultProps={{
          kicker: 'MENTAL MODEL · 认知升级路径',
          title: '从「被动执行」到「系统杠杆」',
          nodes: [
            { step: 'STEP 01', title: '看清本质', desc: '剥离表层噪音，锁定真正决定结果的 20% 关键变量', appearAtFrame: 10 },
            { step: 'STEP 02', title: '建立模型', desc: '把零散经验沉淀为可复用流程，告别每次从零试错', appearAtFrame: 32 },
            { step: 'STEP 03', title: '杠杆放大', desc: '用内容与 AI 工具把单次思考复利放大一百倍', appearAtFrame: 54 },
          ],
          takeaway: '真正拉开差距的不是努力时长，而是你所处的系统层级',
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 模板 3：Vox 杂志纪录片 · 原文荧光笔划重点 */}
      <Composition
        id="TplVoxHighlight"
        component={VoxHighlightTemplate}
        defaultProps={{
          sourceTitle: '经典原文摘录 · 深度拆解',
          sourceMeta: 'SECTION 03 · PAGE 142',
          beforeText: '大多数人误以为高产出意味着更密集的日程表。但在所有长期保持顶尖创造力的实践者身上，',
          highlightText: '决定成果上限的从来不是填满每一小时，而是敢于为深度思考留出整块空白。',
          afterText: '当你把精力从救火式忙碌中抽离出来，真正的复利才刚开始发生。',
          sweepStartFrame: 18,
          markerColor: '#fde047',
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 模板 4：Bento Grid 苹果发布会便当盒 */}
      <Composition
        id="TplBentoGrid"
        component={BentoGridTemplate}
        defaultProps={{
          badge: 'KNOWLEDGE OVERVIEW',
          headerTitle: '高完播率知识口播的核心结构',
          metricValue: 68,
          metricSuffix: '%',
          metricLabel: '视觉结构化后的平均完播率提升',
          metricTrend: '▲ 每 3～5 秒轻量视觉刷新，显著降低跳出率',
          pointsTitle: '三大核心抓手',
          points: [
            '开篇 3 秒抛出反常识悬念钩子',
            '用动态图解替代大段枯燥文字堆砌',
            '克制音效 + 章节进度条建立确定感',
          ],
          quoteTitle: '底层心法',
          quoteBody: '「视觉不是为了炫技，而是帮观众把抽象思考瞬间具象化。」',
          pipLabel: '主讲人画中画窗口（可嵌入实拍口播）',
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 模板 5：手绘破立对比（❌ 误区 vs ✅ 正解） */}
      <Composition
        id="TplMythVsTruth"
        component={MythVsTruthTemplate}
        defaultProps={{
          title: '破除误区：为什么你的知识输出没人看完？',
          mythLabel: '常见误区',
          mythPoints: [
            '一上来先自我介绍 20 秒，开场毫无悬念',
            '镜头一动不动讲 3 分钟，观众视觉疲劳',
            '屏幕塞满几百字长段，边听边读极度费力',
          ],
          truthLabel: '高完播正解',
          truthPoints: [
            '前 3 秒直接抛出痛点冲突或反常识结论',
            '每隔 5 秒做微推镜、要点弹出或空镜呼吸',
            '画面只放 4～12 字核心锚点，帮大脑减负',
          ],
          flipFrame: 30,
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 模板 6：Ali Abdaal 亲和力轻包装口播层 */}
      <Composition
        id="TplLightTalk"
        component={LightTalkTemplate}
        defaultProps={{
          chapters: ['破冰钩子', '底层逻辑', '实操步骤', '金句收尾'],
          activeChapterIdx: 1,
          sidePoints: [
            { text: '保持真人口播为主视觉，建立最高信任感', appearAtFrame: 12 },
            { text: '顶部章节进度条，让观众随时心里有数', appearAtFrame: 32 },
            { text: '左侧悬浮 3 条极简锚点，绝不遮挡人脸', appearAtFrame: 52 },
          ],
          subtitle: '亲和力轻包装流：克制而精致，最适合 3～10 分钟深度知识口播',
          transparentBg: false,
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 小Lin说模板 1：黄金冷开场 + 左下角圆形小窗 */}
      <Composition
        id="TplXiaolinColdOpen"
        component={XiaolinColdOpenTemplate}
        defaultProps={{
          newsTag: 'BREAKING · 深度故事开场',
          headline: '一夜蒸发三百亿的商业神话，背后竟然只差这一步？',
          subline: '全屏铺故事 + 左下角圆形小窗抛悬念，情绪高潮瞬间切回真人',
          subtitle: '咱们先别急着下结论，把时间倒回三年前那个下午……',
          speakerLabel: '主讲人圆形小窗',
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 小Lin说模板 2：金字塔层级图 */}
      <Composition
        id="TplXiaolinPyramid"
        component={XiaolinPyramidTemplate}
        defaultProps={{
          title: '拆解真实结构：四层价值金字塔',
          subtitle: '从下往上逐层弹入 · 中英双标 + 数据对照',
          levels: [
            {
              label: '顶层 · 规则制定',
              enLabel: 'SYSTEM DESIGN',
              desc: '掌握底层逻辑与分配机制，决定整个盘子的走向',
              metric: 'Top 1%',
              colorFrom: '#d97706',
              colorTo: '#b45309',
              appearAtFrame: 52,
            },
            {
              label: '二层 · 杠杆放大',
              enLabel: 'LEVERAGE & MEDIA',
              desc: '借力内容、产品与 AI 工具，让单次产出无限复利',
              metric: 'Top 9%',
              colorFrom: '#0284c7',
              colorTo: '#0369a1',
              appearAtFrame: 36,
            },
            {
              label: '三层 · 专业技能',
              enLabel: 'EXPERTISE',
              desc: '靠稀缺手艺与经验交付，单位时间回报稳步提升',
              metric: '30%',
              colorFrom: '#0d9488',
              colorTo: '#0f766e',
              appearAtFrame: 20,
            },
            {
              label: '底层 · 时间换钱',
              enLabel: 'TIME FOR MONEY',
              desc: '陷入高耗能重复劳动，停工即停薪，最容易内卷',
              metric: '60%',
              colorFrom: '#475569',
              colorTo: '#334155',
              appearAtFrame: 6,
            },
          ],
          footerTakeaway: '看清自己此刻站在哪一层，比盲目加速更重要',
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 小Lin说模板 3：报刊剪报拼贴风（Desk Research） */}
      <Composition
        id="TplXiaolinCollage"
        component={XiaolinCollageTemplate}
        defaultProps={{
          topicBadge: '行业深度档案 · 多源证据拼贴',
          cards: [
            {
              source: 'FINANCIAL BRIEF',
              date: '2025.08',
              headline: '头部公司纷纷砍掉中间流程，研发周期缩短一半',
              highlight: '流程重构比单点提效更致命',
              rotateDeg: -2.6,
              appearAtFrame: 8,
            },
            {
              source: 'ANNUAL REPORT',
              date: '2026.01',
              headline: '财报透露惊人拐点：单人产出突破历史峰值',
              highlight: '人均产值同比飙升 2.4 倍',
              rotateDeg: 1.8,
              appearAtFrame: 26,
            },
            {
              source: 'INDUSTRY MEMO',
              date: '2026.06',
              headline: '真正被淘汰的不是工具新手，而是拒绝换脑的人',
              highlight: '认知升级才是唯一护城河',
              rotateDeg: -1.5,
              appearAtFrame: 44,
            },
          ],
          bottomVerdict: '三份公开证据指向同一个真相：旧玩法已经彻底改写了',
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 小Lin说模板 4：左右分身「自我吐槽」双机位合成模板（预留） */}
      <Composition
        id="TplXiaolinCloneSplit"
        component={XiaolinCloneSplitTemplate}
        defaultProps={{
          leftRoleName: '理性分析本尊',
          leftLine: '从长期复利模型来看，只要每天坚持复盘三小时，一年后必然质变。',
          rightRoleName: '灵魂吐槽分身',
          rightLine: '说得轻巧！你昨天刷手机刷到凌晨两点是谁啊？！',
          roastAppearFrame: 32,
          seamlessBlend: false,
        }}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
