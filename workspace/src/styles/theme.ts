/**
 * 本机已安装高质量可变中文字体：Noto Sans SC（思源黑体）与 Noto Serif SC（思源宋体）
 * 直接使用系统本地字体，零网络等待、全字重支持。
 */
export const FONT_FAMILY = {
  sans: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif',
  serif: '"Noto Serif SC", "Songti SC", "SimSun", serif',
  /** 爆款花字/口播标题专用：得意黑 */
  display: '"Smiley Sans", "Noto Sans SC", sans-serif',
  /** 国风/书评/金句专用：霞鹜文楷 */
  kai: '"LXGW WenKai", "Noto Serif SC", serif',
  mono: '"Cascadia Code", "Consolas", monospace',
} as const;

/**
 * 经过实战验证的 Remotion spring 物理动效预设（替代生硬线性过渡）
 */
export const SPRING_PRESETS = {
  /** 利落干脆，适合标题/卡片入场 */
  snappy: { damping: 16, stiffness: 180, mass: 0.8 },
  /** 柔和高级，适合大图缩放/镜头推进 */
  smooth: { damping: 24, stiffness: 110, mass: 1 },
  /** 轻微回弹，适合标签/徽章/强调词 */
  bouncy: { damping: 10, stiffness: 160, mass: 0.9 },
} as const;

/**
 * 横屏 (16:9) 与竖屏短视频 (9:16) 通用规格与安全区（避开抖音/视频号/Shorts 底部和右侧 UI）
 */
export const VIDEO_SPECS = {
  landscape: { width: 1920, height: 1080, fps: 30 },
  portrait: { width: 1080, height: 1920, fps: 30 },
  portraitSafeArea: {
    top: 180,
    bottom: 340,
    left: 72,
    right: 140,
  },
} as const;
