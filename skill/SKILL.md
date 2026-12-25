---
name: remotion
description: 使用 Remotion（React 视频编程框架）剪辑视频、自动去气口、拼接转场、叠加动态字幕与音效、制作高质感图文/数据可视化视频，并渲染导出 MP4。当用户要求用 Remotion 剪辑、合成、加字幕或程序化生成视频时使用。
---

# Remotion 专业视频剪辑与生成工作流

本机已将 Remotion 高配工作区部署在 C 盘固态硬盘（`C:\Users\zhang\Documents\skills\remotion-workspace`），无需插 U 盘即可高速预览与渲染。本 Skill 通过目录联接共享给 Antigravity、Codex、WorkBuddy 及其他读取 `.agents/skills` 的 Agent。

## 1. 工作区结构与预装套件

- **工作区根目录**: `C:\Users\zhang\Documents\skills\remotion-workspace`
- **配置文件**: `C:\Users\zhang\Documents\skills\remotion-workspace\remotion.config.ts`（已启用 Tailwind CSS v4、JPEG 帧缓存、自动覆盖输出）
- **入口与注册**: `src/index.ts`、`src/Root.tsx`、`src/index.css`
- **主题与规范预设**: `src/styles/theme.ts`（内置本机思源字体栈、`SPRING_PRESETS` 物理动效预设、16:9 / 9:16 规格与短视频安全区）
- **素材与输出**: `public/`（放音视频图片，用 `staticFile('文件名')` 引用）→ `out/`（成品输出）
- **临时目录**: `C:\Users\zhang\Documents\skills\remotion-workspace\.tmp\`（强制用于 `TEMP`/`TMP`，防止占满 C 盘）
- **预装核心套件（Remotion 精确锁版本 `4.0.550`）**:
  - `remotion`、`@remotion/cli`、`@remotion/media`（新版 `<Video>` / `<Audio>`）
  - `@remotion/tailwind-v4` + `tailwindcss`（现代排版、玻璃拟态、渐变与布局）
  - `@remotion/transitions`（`<TransitionSeries>` 淡入/滑动/擦除转场）
  - `@remotion/captions`（逐字高亮/卡拉 OK 动态字幕）
  - `@remotion/media-utils`（读取本地音视频时长、宽高、音频波形）
  - `@remotion/sfx`（官方免版权转场/点击/提示音效）
  - `@remotion/shapes`（矢量几何图形）
  - `@remotion/lottie`（Lottie 矢量动态贴纸）
  - `@remotion/light-leaks`（WebGL 电影胶片漏光转场）
  - `@remotion/motion-blur`（运动模糊）
  - `@remotion/noise`、`@remotion/paths`（有机噪声微晃与 SVG 路径描边）
  - `lucide-react`（极简矢量图标）、`zod`（Schema 参数化与 Studio 调参/批量出片）
- **本地离线音效库（`public/assets/sfx/`，合计 334 个离线 WAV，通过 `staticFile('assets/sfx/<路径>')` 调用）**：
  - **知识口播黄金 25 强音效场景映射表（默认第一顺位，剪片优先直接选用）**：
    - **1. 柔和切镜 / B-roll 淡入 / 章节切换**
      - `assets/sfx/wyzowl/whooshes/whoosh-medium-soft.wav`（音量 `0.20~0.25`）：常规章节切换、B-roll 平滑切入
      - `assets/sfx/wyzowl/swipes/swipe-medium-soft.wav`（音量 `0.18~0.22`）：侧滑进场、观点列表切换
      - `assets/sfx/wyzowl/swishes-and-zips/swish-soft.wav`（音量 `0.18~0.22`）：轻快甩镜、画中画滑入
      - `assets/sfx/wyzowl/reverse-whooshes/reverse-whoosh-short-soft.wav`（音量 `0.20~0.25`）：吸气拉镜、引出核心结论前奏
    - **2. 卡片 / 奶油讲解板 / 气泡弹出**
      - `assets/sfx/wyzowl/pops/pop-medium-in.wav`（音量 `0.22~0.28`）：奶油讲解板要点卡、标签弹出
      - `assets/sfx/wyzowl/pops/pop-small-bubble.wav`（音量 `0.20~0.26`）：肩旁追问气泡、小图标冒出
      - `assets/sfx/wyzowl/interface/click-tap-soft.wav`（音量 `0.20~0.25`）：顶部进度条切换、选项点亮
      - `assets/sfx/wyzowl/appear-and-vanish/appear-materialise.wav`（音量 `0.18~0.24`）：思维模型节点/卡片优雅浮现
    - **3. Vox 划重点 / 报刊剪报 / 白板书页**
      - `assets/sfx/wyzowl/writing-and-drawing/writing-highlighter.wav`（音量 `0.22~0.28`）：Vox 荧光笔涂抹划重点
      - `assets/sfx/wyzowl/writing-and-drawing/writing-marker-write.wav`（音量 `0.20~0.26`）：手绘下划线、白板批注
      - `assets/sfx/wyzowl/foley/foley-paper-slide.wav`（音量 `0.22~0.28`）：报刊剪报拍落桌面、书页滑入
      - `assets/sfx/wyzowl/everyday-props/props-page-turn.wav`（音量 `0.22~0.28`）：拆书翻页、案例切换
    - **4. 拍案震屏 / 破立对比 / 金句砸入**
      - `assets/sfx/wyzowl/impacts/impact-deep-firm.wav`（音量 `0.25~0.32`）：金句砸屏、红章定论、定格特写
      - `assets/sfx/wyzowl/booms-and-bass/boom-hit-soft.wav`（音量 `0.22~0.30`）：破立对比重音、观点落地
      - `assets/sfx/wyzowl/cinematic-hits/cinematic-drum-big.wav`（音量 `0.24~0.30`）：大章节开篇、宏大背景引入
    - **5. Bento 数据跳动 / 商业谈钱**
      - `assets/sfx/wyzowl/data/data-countup-short.wav`（音量 `0.20~0.26`）：Bento 面板数字滚动跳动
      - `assets/sfx/wyzowl/data/data-number-land.wav`（音量 `0.22~0.28`）：最终数据定格落地
      - `assets/sfx/wyzowl/money/money-coin-drop.wav`（音量 `0.20~0.26`）：商业、成本、收益、估值提及
    - **6. 神转折 / 破除误区 / 幽默吐槽**
      - `assets/sfx/twist_record_scratch.wav`（音量 `0.24~0.30`）：自我吐槽急刹、反转打断
      - `assets/sfx/wyzowl/notifications/notification-error-soft.wav`（音量 `0.20~0.26`）：破立对比「❌常见误区」划掉
      - `assets/sfx/humor_bruh.wav`（音量 `0.22~0.28`）：轻松自嘲、反差梗（克制使用）
    - **7. 顿悟点亮 / 正解揭晓 / 结论升华**
      - `assets/sfx/wyzowl/notifications/notification-success-chime.wav`（音量 `0.20~0.26`）：「✅高完播正解」揭晓、顿悟时刻
      - `assets/sfx/wyzowl/shimmers/shimmer-short-soft.wav`（音量 `0.16~0.22`）：禅意/思想升华、金句微光浮现
    - **8. 悬念铺垫 / 紧迫感 / 倒计时**
      - `assets/sfx/wyzowl/risers-and-fallers/riser-2s-soft.wav`（音量 `0.18~0.24`）：黄金冷开场悬念拉升
      - `assets/sfx/wyzowl/time/time-countdown.wav`（音量 `0.18~0.24`）：提问留白、限时思考、紧迫感
  - **高频速查（14 个，根目录）**：
    - 转场：`transition_whoosh.wav`、`transition_whip.wav`、`transition_page_turn.wav`、`transition_shutter.wav`
    - 强调：`emphasis_ding.wav`、`emphasis_click.wav`、`emphasis_switch.wav`、`emphasis_boomer.wav`
    - 转折：`twist_record_scratch.wav`（黑胶急刹）、`twist_vine_boom.wav`（重音反转）
    - 幽默：`humor_anime_wow.wav`、`humor_bruh.wav`、`humor_quack.wav`、`humor_xp_error.wav`
  - **扩展精品库 Wyzowl SFX Kit（320 个 CC0 1.0 原创 WAV，位于 `public/assets/sfx/wyzowl/<分类>/`）**：
    - 完整文件名清单见 `public/assets/sfx/SFX_CATALOG.md`（共 28 分类：转场 `whooshes`/`reverse-whooshes`/`swishes-and-zips`/`swipes`，弹出与动效 `pops`/`appear-and-vanish`/`bounce-spin-zoom`/`shape-changes`，电影张力 `booms-and-bass`/`cinematic-hits`/`impacts`/`risers-and-fallers`，知识与商业 `data`/`money`/`keyboard`/`writing-and-drawing`/`interface`/`notifications`/`digital`/`time`，氛围与拟音 `shimmers`/`celebration`/`logo-stings`/`foley`/`everyday-props`/`mechanical`/`phone`/`tones`）。
  - **独立海量总库（`J:\Audio_SFX_Vault\`，共 8,430 个扩展音效，总索引见 `J:\Audio_SFX_Vault\MASTER_INDEX.md`）**：
    - 如需特殊拟音/环境音/国内口播梗音，从总库按关键词检索后按需复制到 `public/assets/sfx/` 使用（不直接全量放进 `public/` 以免拖慢打包）：
      - `free-sfx-library-main`（7,861 个 CC0，通过 `CATALOG.csv` 搜索）
      - `ChrisWu132-video-sound-effects`（286 个 CC0 轻量 MP3）
      - `weiyu-sfx-cue-main`（212 个国内剪映/抖音口播风，**禁商用**）
      - `bryllim-fun-sfx`（71 个梗类反应音，附 `references/CATALOG.md`，**仅个人测试**）
- **中文字体包（`public/assets/fonts/`，已全局注册到 `index.css` 与 `theme.ts`）**：
  - `FONT_FAMILY.display`：**得意黑（Smiley Sans）**（爆款口播花字、短视频大标题）
  - `FONT_FAMILY.kai`：**霞鹜文楷（LXGW WenKai）**（国风、书评、禅意金句）
  - `FONT_FAMILY.sans` / `FONT_FAMILY.serif`：本机思源黑体 / 思源宋体
- **本地离线精选 BGM 库（`public/assets/bgm/`，共 14 首纯音乐，已人工实听验收无人声，口播铺底建议 `volume={0.10~0.16}` + 人声闪避 Ducking，首尾 0.5~1.5s 淡入淡出）**：
  - **1. 禅意哲学 / 东方静心 / 传统文化（觉醒体系、拆书、叶曼类）**：
    - `assets/bgm/zen_guzheng_calm.mp3`（推荐 `0.10~0.14`）：纯古筝/琵琶拨弦+轻鼓，极度干净的东方禅意
    - `assets/bgm/zen_calm_pad.mp3`（推荐 `0.10~0.14`）：极简五声泛音氛围垫音（适合需要极致安静的段落）
  - **2. 知识干货 / AI 与效率 / 深度长口播**：
    - `assets/bgm/lofi_time_tunnel.mp3`（推荐 `0.10~0.14`）：纯正高级 Lo-Fi 爵士电钢+轻鼓点，读书笔记/AI 教程天花板铺底
    - `assets/bgm/tech_pulse_explain.mp3`（推荐 `0.10~0.14`）：现代科技感+稳定推进脉冲，适合逻辑拆解/思维模型
    - `assets/bgm/tech_focus_pad.mp3`（推荐 `0.10~0.14`）：极简科技纯氛围垫音
  - **3. 商业拆解 / 破立对比 / 小Lin说风节奏推进**：
    - `assets/bgm/modern_upbeat_talk.mp3`（推荐 `0.10~0.15`）：轻快愉悦现代钢琴+轻律动，让干货听着不困
    - `assets/bgm/growth_guitar_drive.mp3`（推荐 `0.11~0.15`）：温暖清脆吉他+轻鼓推进，个人成长/方法论拆解绝配
    - `assets/bgm/chill_lazy_relax.mp3`（推荐 `0.10~0.14`）：轻快木琴/钢琴，适合日常知识分享、家庭教育、轻松科普
  - **4. 深度成长 / 治愈共情 / 走心叙事**：
    - `assets/bgm/piano_bright_inspire.mp3`（推荐 `0.12~0.16`）：清澈透亮、带希望感的现代流水钢琴，思维启发/成长感悟
    - `assets/bgm/soft_piano_avec_soin.mp3`（推荐 `0.12~0.16`）：柔和治愈独奏钢琴
    - `assets/bgm/warm_piano_touching.mp3`（推荐 `0.12~0.16`）：温暖走心抒情钢琴
    - `assets/bgm/warm_story_pad.mp3`（推荐 `0.10~0.14`）：温暖叙事纯氛围垫音
  - **5. 高能金句 / 励志升华 / 结尾破局**：
    - `assets/bgm/uplifting_story_strings.mp3`（推荐 `0.14~0.18`）：大气恢弘的钢琴+弦乐渐强，结尾升华与破局宣言绝配
  - **6. 悬念引入 / 痛点直击 / 黄金冷开场（前 15 秒）**：
    - `assets/bgm/tension_deep_ambient.mp3`（推荐 `0.10~0.14`）：低沉克制、带深邃张力的慢弦乐+脉冲，前 15 秒抓人用
- **本地离线 Lottie 矢量动态贴纸（`public/assets/stickers/`，配合 `@remotion/lottie`）**：
  - `pulse_ring.json`（聚焦脉冲环）、`sparkle_star.json`（闪烁星光）、`bounce_arrow.json`（弹跳指引箭头）
- **6 套知识口播标准成品模板（`src/templates/`，均已注册到 `Root.tsx`，可独立使用或透明叠加在口播画面上）**：
  1. `CreamBoardTemplate`（`TplCreamBoard`）：**奶油质感 · 口播动态讲解板**（顶部标题 + 3 列逐项弹出要点卡 + 当前/已出现状态图例 + 肩旁追问气泡 + 底部出处条，支持 `transparentBg` 透明叠实拍）
  2. `MentalModelTemplate`（`TplMentalModel`）：**Dan Koe 极简哲学 · 思维模型流程图**（深炭黑网格 + 动态描边箭头 + 发光节点，适合底层逻辑/方法论）
  3. `VoxHighlightTemplate`（`TplVoxHighlight`）：**Vox 杂志纪录片 · 原文荧光笔划重点**（书页摘录 + 荧光笔实时涂抹 + 周围压暗，适合拆书/引用原文/数据报告）
  4. `BentoGridTemplate`（`TplBentoGrid`）：**Bento Grid 苹果便当盒面板**（滚动大数字 + 核心要点 + 金句卡 + 口播画中画窗，适合复盘/全景展示）
  5. `MythVsTruthTemplate`（`TplMythVsTruth`）：**手绘破立对比**（左栏「❌常见误区」动态红线划掉 → 右栏「✅高完播正解」高亮弹出，适合换脑/破除常识）
  6. `LightTalkTemplate`（`TplLightTalk`）：**Ali Abdaal 亲和力轻包装层**（顶部章节进度导航 + 左侧悬浮要点 + 清晰字幕，支持 `transparentBg` 叠真人口播）
- **4 套「小Lin说」经典爆款模板（`src/templates/xiaolin/`，均已注册到 `Root.tsx`）**：
  7. `XiaolinColdOpenTemplate`（`TplXiaolinColdOpen`）：**黄金冷开场 + 左下角圆形小窗**（全屏新闻/故事背景 + 悬念大标题 + 左下圆形主讲人小窗，传入 `speakerVideo` 与 `bgImage` 即刻生效）
  8. `XiaolinPyramidTemplate`（`TplXiaolinPyramid`）：**金字塔层级图**（从下往上逐层弹入 4 层渐变梯形 + 中英双标 + 右侧引导线数据对照）
  9. `XiaolinCollageTemplate`（`TplXiaolinCollage`）：**报刊剪报拼贴风 Desk Research**（3 张错落倾斜报刊卡片依次拍落桌面 + 荧光笔划重点 + 底部红章定论）
  10. `XiaolinCloneSplitTemplate`（`TplXiaolinCloneSplit`）：**左右分身「自我吐槽」双机位合成模板（预留）**（固定机位左坐正经讲 + 右坐吐槽，传入 `leftVideo` + `rightVideo` 与 `seamlessBlend=true` 即可中线无缝合进同一画面，内置吐槽气泡、微震与黑胶急刹音效）
- **可复用花字与高级影视剪辑组件（`src/components/effects/`）**：
  - `HighlightText`（荧光笔涂抹 / 手绘下划线）、`PopTitle`（弹性粗描边花字）、`StickerBadge`（吐槽/重点贴纸徽章）
  - `KenBurnsMedia`（电影级推拉摇移运镜 + 暗角 + 微尘容器）、`KineticCaptions`（安全区高亮字幕）、`QuoteCard`（国风/现代金句卡片）
  - `MaskReveal`（影视蒙版遮罩：圆形展开 / 横向擦除 / 卷轴对开 / 聚光灯局部聚焦）
  - `FreezeHighlight`（定格高光冻结 + 快门白闪音效 + 电影大字特写）
  - `CameraMove`（后期运镜：口播自动切景别 `1.0x↔1.08x` / 电影慢推 / 自然手持微晃 / 情绪震屏）
- **实拍 B-roll 自动检索与下载（Pexels & Pixabay API 已配置在 `.env`）**：
  - 搜索并下载高清实拍视频/图片到 `public/broll/`：
    ```powershell
    python scripts/fetch_broll.py "forest mist" --source pexels --type video --orientation portrait --limit 3 --download
    ```
  - 下载后直接在组件中用 `staticFile('broll/<文件名>')` 引入。
- **工业级自动化脚本（`scripts/`）**：
  - **素材一键降噪瘦身与智能修色调光**：
    - 收到用户实拍口播视频时，**先自动抽 1 帧诊断光线、对比度、色温与噪点**；若画面偏暗、发灰、偏黄或有噪点，主动选择最合适的 `-Grade` 档位（`clean` 去灰通透 / `bright` 暗光提亮救场 / `warm` 小Lin说暖润通透 / `cinematic` 电影冷暖质感 / `none` 保持原画）：
    - 先用 `-PreviewOnly` 1 秒生成「原片 vs 调色后」左右对比图确认效果：
      ```powershell
      .\scripts\prep_media.ps1 -InputFile "<原视频>" -OutName "<输出名>.mp4" -Grade warm -PreviewOnly
      ```
    - 确认后执行完整预处理（同步完成人声降噪 + `-16 LUFS` 响度均衡 + CRF 20 瘦身提速）：
      ```powershell
      .\scripts\prep_media.ps1 -InputFile "<原视频>" -OutName "<输出名>.mp4" -Grade warm
      ```
  - **长视频防中断分片续传渲染**：`.\scripts\render_chunked.ps1 -Composition "<Id>" -OutFile "out/<名>.mp4" -TotalFrames <总帧数>`（自动每 1000 帧切片落盘、断点续传、FFmpeg 无损拼接）
  - **虚拟提问者一键配音与声学分层（Fish Audio 免费 `s3-pro-free`）**：
    - 严禁未经明确授权调用付费 TTS；默认使用 `scripts/gen_question_voice.py` 调用 Fish Audio 免费模型 `s3-pro-free`（读取系统环境变量 `FISH_API_KEY`），自动叠加轻度「画外音/现场麦」EQ 与 `-3dB` 空间分层，输出精准时长。
    - **成长 / 教育 / 修行固定搭档矩阵**：
      - `--role podcast_female`（**主力搭档**，真人播客女 `923cea58c01545a497d4936a36c00214`）：个人成长、情绪觉察、日常口播
      - `--role warm_parent`（**家长/共情视角**，温柔动听女声 `faccba1a8ac54016bcfc02761285e67f`）：家庭教育、亲子关系、疗愈共情
      - `--role sharp_male`（**犀利追问/抬杠**，青年男声 `54bb123f256947d08eb184541793926d`）：破立对比、反常识观点、商业效率干货
      - `--role wukong` / `--role daiyu`（**趣味彩蛋**，孙悟空/林黛玉）：寓言故事、轻松自嘲（偶尔点缀）
    - **黄金参数**：单条提问控制在 **4~8 秒（15~35 字）**，句中用 `[break]` 制造停顿，提问结束到主讲人开口留 **0.35~0.5 秒** 黄金留白。
    - 示例：`python scripts/gen_question_voice.py "老师，可真看到孩子考砸了，[break] 我心里就是忍不住慌啊！" --role podcast_female -o public/assets/sfx/q1.mp3`

> **环境说明**：
> 1. 工作区已迁回 C 盘（`C:\Users\zhang\Documents\skills\remotion-workspace`），**无需插 U 盘**即可直接运行。
> 2. 终端命令建议先切到工作区根目录，并使用本地 `.tmp` 作为临时目录：
>    ```powershell
>    $env:TEMP = "C:\Users\zhang\Documents\skills\remotion-workspace\.tmp"; $env:TMP = "C:\Users\zhang\Documents\skills\remotion-workspace\.tmp"
>    Set-Location "C:\Users\zhang\Documents\skills\remotion-workspace"
>    ```
> 3. 额外安装 `@remotion/*` 包时，精确锁定当前版本号即可：
>    ```powershell
>    npm install --save-exact @remotion/<pkg>@4.0.550
>    ```

## 2. 顶尖出片质量的 6 条核心原则

1. **模块化分镜，拒绝巨石单文件**：将视频拆为独立场景组件（如 `src/scenes/Intro.tsx`、`SceneMain.tsx`、`Outro.tsx`），并在 `src/Root.tsx` 组合；迭代修改时只改对应场景。
2. **Audio-First + 动态时长**：剪辑现有视频或配音时，先将素材放入 `public/`，用 `@remotion/media-utils` / `calculateMetadata` 动态获取精准帧数与分辨率，所有字幕、转场、镜头切点均挂钩 `frame` / `fps`，绝不靠猜硬编码时长。
3. **绝对禁止 CSS 动画与 `Math.random()`**：
   - 可以自由使用 Tailwind 做布局、配色、圆角、阴影和渐变，但**严禁使用 `transition-*`、`animate-*` 等 CSS 动画类**。
   - 所有动效必须由 `useCurrentFrame()` + `spring()` / `interpolate()` 驱动，优先复用 `src/styles/theme.ts` 中的 `SPRING_PRESETS`。
   - 任何随机值必须使用 Remotion 内置的 `random(seed)`，禁止 `Math.random()`。
4. **高级感三件套：思源字体 + 交错入场 + 轻音效**：
   - 本机已预装可变字体 **思源黑体 (`Noto Sans SC`)** 与 **思源宋体 (`Noto Serif SC`)**，直接引用 `FONT_FAMILY.sans` / `FONT_FAMILY.serif`（零网络延迟、全字重清晰）。
   - 多元素入场采用 6~12 帧交错（Stagger）；转场或关键信息弹出时搭配 `@remotion/sfx`（如 `whoosh`、`ding`、`mouseClick`，音量 `0.25~0.4`）显著提升成片质感。
5. **短视频安全区与参数化**：
   - 竖屏 9:16（`1080x1920`）内容避开 `VIDEO_SPECS.portraitSafeArea`（底部留足 340px、右侧留足 140px 防平台 UI 遮挡）。
   - 为新模板编写 `zod` Schema 和 `defaultProps`，便于在 `npm run studio` 实时调参或通过 `--props` 批量渲染。
6. **先抽关键帧视觉自检，再跑全量 MP4 渲染**：
   - 写完代码先跑 `npm run typecheck`；
   - 再用 `npx remotion still <CompositionId> out/check_<frame>.png --frame=<N>` 抽取 2~3 张代表性关键帧，直接用读图工具检查排版、中文显示、安全区与文字溢出；确认视觉无误后再执行全量 MP4 渲染，避免长视频返工。

## 3. 常用命令

- **本地可视化预览（Remotion Studio）**：`npm run studio`
- **TypeScript 类型检查**：`npm run typecheck`
- **查看所有 Composition**：`npm run compositions`
- **关键帧截图自检**：`npx remotion still <Id> out/preview.png --frame=30`
- **渲染导出 MP4**：`npx remotion render <Id> out/<name>.mp4`（重素材可加 `--concurrency=4` 防 OOM）

## 4. 官方权威规则参考库（按需阅读，禁止凭记忆瞎编 API）

本 Skill 目录的 `references/` 已内置 Remotion 官方 `remotion-dev/skills` 的 43 份最新权威手册。遇到下列任务时，**务必先读取对应参考文档**再写代码：

- **影视剪辑大师语法（J/L-Cut、音频自动闪避、蒙版、运镜、定格、变速）**：`references/editing_craft.md`
- **视频剪辑与时间线**：`references/remotion-markup/video-editing.md`、`sequencing.md`、`multi-scene-video.md`、`embedding-videos.md`
- **自动剪气口/静音检测**：`references/remotion-markup/silence-detection.md`
- **动态元数据与音视频探测**：`references/remotion-markup/calculate-metadata.md`、`references/remotion-multimedia/get-video-duration.md`、`get-audio-duration.md`、`get-video-dimensions.md`
- **转场、动效与特效**：`references/remotion-markup/transitions.md`、`timing.md`、`effects.md`、`light-leaks.md`、`motion-blur.md`、`color-correction.md`
- **音频、音效与声波可视化**：`references/remotion-markup/audio.md`、`sfx.md`、`audio-visualization.md`
- **文字高亮、测量与字体**：`references/remotion-markup/text-highlights.md`、`measuring-text.md`、`local-fonts.md`、`google-fonts.md`
- **抠像、裁切与透明视频**：`references/remotion-markup/video-matting.md`、`cropping.md`、`references/remotion-render/transparent-videos.md`
- **参数化与渲染导出**：`references/remotion-markup/parameters.md`、`references/remotion-render/INDEX.md`、`opentimeline.md`
