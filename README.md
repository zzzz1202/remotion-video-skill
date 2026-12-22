# Remotion AI Video Skill & Knowledge Studio

一套开箱即用、可跨机一键部署的 **AI Agent + Remotion 知识型口播视频剪辑与制作全栈技能包**。

专为 **Antigravity / Claude Code / Codex** 等 AI Agent 打造：内置 Remotion 官方 43 份权威手册 + 影视剪辑大师规范、**10 套高完播率知识口播标准模板（含奶油讲解板 & 小Lin说经典 4 件套）**、9 个可复用影视特效组件、中文字体包、14 个离线分类音效、3 首零版权氛围底乐、Lottie 动态贴纸，以及一键调色预处理与防中断分片渲染脚本。

---

## 核心能力一览

| 模块 | 包含内容 |
| :--- | :--- |
| **Agent 全局技能 (`skill/`)** | `SKILL.md` + 43 份 Remotion 官方规则手册 + `editing_craft.md`（J/L-Cut、音频闪避、蒙版、运镜、定格、变速规范） |
| **10 套知识口播标准模板 (`workspace/src/templates/`)** | 1. 奶油动态讲解板 (`TplCreamBoard`)<br>2. Dan Koe 极简思维模型 (`TplMentalModel`)<br>3. Vox 杂志荧光笔划重点 (`TplVoxHighlight`)<br>4. Bento Grid 苹果便当盒 (`TplBentoGrid`)<br>5. 手绘破立对比 (`TplMythVsTruth`)<br>6. Ali Abdaal 亲和力轻包装 (`TplLightTalk`)<br>7. 小Lin说黄金冷开场圆窗 (`TplXiaolinColdOpen`)<br>8. 小Lin说四层价值金字塔 (`TplXiaolinPyramid`)<br>9. 小Lin说报刊剪报拼贴 (`TplXiaolinCollage`)<br>10. 小Lin说左右分身自我吐槽 (`TplXiaolinCloneSplit`) |
| **9 个影视级特效组件 (`workspace/src/components/effects/`)** | `HighlightText`（荧光笔/下划线）、`PopTitle`（爆款花字）、`StickerBadge`（吐槽贴纸）、`KenBurnsMedia`（推拉摇移运镜）、`KineticCaptions`（短视频安全区字幕）、`QuoteCard`（国风/现代金句卡）、`MaskReveal`（蒙版遮罩与聚光灯）、`FreezeHighlight`（定格高光+快门音效）、`CameraMove`（单机位自动切景别/手持/震屏） |
| **本地离线精品素材 (`workspace/public/assets/`)** | • **字体**：得意黑 (`Smiley Sans`) + 霞鹜文楷 (`LXGW WenKai`)<br>• **音效**：14 个分类 WAV（转场 / 强调 / 转折 / 幽默）<br>• **氛围 BGM**：3 首零版权 60s 可循环底乐（禅意 / 温暖叙事 / 极简科技）<br>• **动态贴纸**：3 个标准 Lottie 矢量 JSON 贴纸 |
| **自动化工程脚本 (`workspace/scripts/`)** | • `prep_media.ps1`：人声降噪 + `-16 LUFS` 响度均衡 + CRF 20 瘦身 + **4 档智能画质修复调色**（支持 `-PreviewOnly` 秒出对比图）<br>• `fetch_broll.py`：对接 Pexels / Pixabay 免费 API 自动检索下载实拍高清 B-roll<br>• `render_chunked.ps1`：长视频自动切片、断点续传渲染 + FFmpeg 无损拼接 |
| **协作文档 (`docs/`)** | [Remotion Studio 导演级互动协作完全教程](docs/Remotion_Studio_导演级互动协作完全教程.md) |

---

## 10 套知识口播模板效果图预览

| 1. 奶油动态讲解板 | 2. 极简思维模型 |
| :---: | :---: |
| ![奶油讲解板](docs/previews/01_cream_board.png) | ![思维模型](docs/previews/02_mental_model.png) |

| 3. Vox 原文荧光笔划重点 | 4. Bento Grid 便当盒 |
| :---: | :---: |
| ![Vox划重点](docs/previews/03_vox_highlight.png) | ![BentoGrid](docs/previews/04_bento_grid.png) |

| 5. 手绘破立对比 | 6. 亲和力轻包装口播层 |
| :---: | :---: |
| ![破立对比](docs/previews/05_myth_vs_truth.png) | ![轻包装口播](docs/previews/06_light_talk.png) |

| 7. 小Lin说·黄金冷开场圆窗 | 8. 小Lin说·四层金字塔 |
| :---: | :---: |
| ![冷开场](docs/previews/07_xiaolin_cold_open.png) | ![金字塔](docs/previews/08_xiaolin_pyramid.png) |

| 9. 小Lin说·报刊剪报拼贴 | 10. 小Lin说·左右分身吐槽 |
| :---: | :---: |
| ![剪报拼贴](docs/previews/09_xiaolin_collage.png) | ![左右分身](docs/previews/10_xiaolin_clone_split.png) |

---

## 换电脑 / 分享给他人：3 步一键复现

### 前置依赖
- **Node.js 18+**（推荐 v22）
- **FFmpeg**（确保 `ffmpeg` 和 `ffprobe` 在系统 `PATH` 中）
- **Python 3.10+**（仅用于 `fetch_broll.py` 自动下载实拍 B-roll）

### 第 1 步：克隆仓库
```powershell
git clone https://github.com/zzzz1202/remotion-video-skill.git
cd remotion-video-skill
```

### 第 2 步：一键安装部署（支持指定任意盘符或 U 盘，不占 C 盘）
```powershell
.\install.ps1 -WorkspaceDir "D:\remotion-workspace"
# 或部署到 U 盘：
# .\install.ps1 -WorkspaceDir "J:\remotion-workspace"
```
脚本会自动完成：
1. 复制完整工程、模板、脚本与离线素材到目标目录；
2. 安装 Skill 到 `~/.agents/skills/remotion/`，并自动将 `SKILL.md` 中的工作区路径更新为你指定的路径；
3. 自动创建目录联接同步给 **Claude Code**（`~/.claude/skills/remotion`）和 **Codex**（`~/.codex/skills/remotion`）（Antigravity 直接读取 `~/.agents/skills/remotion`）；
4. 使用工作区 `.tmp\npm-cache` 自动安装精确锁版本的全部 Remotion 依赖。

### 第 3 步：（可选）配置免费实拍 B-roll API Key
编辑部署目录下的 `.env` 文件（由 `.env.example` 自动生成），填入免费申请的 Key 即可启用 AI 自动搜下载 1080p/4K 实拍空镜：
- Pexels API Key：https://www.pexels.com/api/
- Pixabay API Key：https://pixabay.com/api/docs/

---

## 启动实时预览与协作
双击部署目录中的 **`一键打开Remotion预览窗口.bat`**，浏览器会自动打开 `http://localhost:3321`。
- 左侧栏可直接预览全部 10 套模板（`Tpl*`）和 `DemoVideo`；
- `YemanZen` / `YemanProV2` 为完整实战参考源码（因未上传个人测试视频原片，如需运行需自备 `public/yeman/` 下的视频素材）。
- 详细互动剪辑技巧请阅读：[Remotion Studio 导演级互动协作完全教程](docs/Remotion_Studio_导演级互动协作完全教程.md)。
