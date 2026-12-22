export type ActId = 1 | 2 | 3 | 4;

export interface SubtitleItem {
  /** 相对于原视频起点（秒） */
  start: number;
  end: number;
  speaker?: '叶曼' | '主持';
  text: string;
  /** 需情绪高亮的关键词 */
  highlight?: string;
  highlightColor?: string;
}

export interface ActInfo {
  id: ActId;
  numeral: string;
  title: string;
  start: number;
  end: number;
  accent: string;
}

export const FPS = 30;
export const INTRO_SEC = 2.5;
export const MAIN_VIDEO_SEC = 136.98;
export const OUTRO_SEC = 3.0;
export const INTRO_FRAMES = Math.round(INTRO_SEC * FPS); // 75
export const MAIN_FRAMES = Math.round(MAIN_VIDEO_SEC * FPS); // 4109
export const OUTRO_FRAMES = Math.round(OUTRO_SEC * FPS); // 90
export const TOTAL_FRAMES = INTRO_FRAMES + MAIN_FRAMES + OUTRO_FRAMES; // 4274

export const ACTS: ActInfo[] = [
  { id: 1, numeral: '壹', title: '寒潭冷月', start: 0, end: 19.8, accent: '#7dd3fc' },
  { id: 2, numeral: '贰', title: '棒喝破执', start: 19.8, end: 36.8, accent: '#f87171' },
  { id: 3, numeral: '叁', title: '红灯朝日', start: 36.8, end: 65.5, accent: '#fb923c' },
  { id: 4, numeral: '肆', title: '满院杜鹃', start: 65.5, end: 137.5, accent: '#fbbf24' },
];

export const getActAtTime = (sec: number): ActInfo => {
  for (let i = ACTS.length - 1; i >= 0; i--) {
    if (sec >= ACTS[i].start) return ACTS[i];
  }
  return ACTS[0];
};

/** 精校逐句简体字幕（与原视频音轨 00:00 ~ 02:17 严格对齐） */
export const SUBTITLES: SubtitleItem[] = [
  { start: 0.2, end: 4.4, speaker: '叶曼', text: '南老师就说，寒山有个偈子：' },
  { start: 4.5, end: 6.4, speaker: '叶曼', text: '「我心如明月，', highlight: '明月', highlightColor: '#bae6fd' },
  { start: 6.4, end: 8.2, speaker: '叶曼', text: '寒潭清皎洁。', highlight: '寒潭清皎洁', highlightColor: '#7dd3fc' },
  { start: 8.2, end: 9.8, speaker: '叶曼', text: '无物可比拟，' },
  { start: 9.8, end: 11.6, speaker: '叶曼', text: '教我如何说。」' },
  { start: 11.8, end: 15.6, speaker: '叶曼', text: '我当时心里头很高兴，我说我这三年……' },
  { start: 15.6, end: 19.6, speaker: '叶曼', text: '对，我这三年正好就是这个样子、这种心情！' },

  { start: 19.9, end: 22.8, speaker: '叶曼', text: '结果南老师把板子「啪！」一扔——', highlight: '「啪！」', highlightColor: '#f87171' },
  { start: 22.8, end: 24.4, speaker: '叶曼', text: '「错了！」', highlight: '错了', highlightColor: '#ef4444' },
  { start: 24.4, end: 26.8, speaker: '叶曼', text: '说你错了——「太冷！」', highlight: '太冷', highlightColor: '#93c5fd' },
  { start: 26.8, end: 29.8, speaker: '叶曼', text: '哎哟，我说修了三年白修了！' },
  { start: 30.2, end: 34.4, speaker: '主持', text: '像寒潭寒月那样，太冷了，', highlight: '太冷了', highlightColor: '#7dd3fc' },
  { start: 34.4, end: 36.6, speaker: '主持', text: '太清凉了。' },

  { start: 36.8, end: 39.8, speaker: '叶曼', text: '对，他说应该是「热的」！', highlight: '热的', highlightColor: '#fb923c' },
  { start: 40.0, end: 42.1, speaker: '叶曼', text: '他说：「我心如灯笼，', highlight: '灯笼', highlightColor: '#f87171' },
  { start: 42.1, end: 44.3, speaker: '叶曼', text: '点火内外红。', highlight: '内外红', highlightColor: '#fb7185' },
  { start: 44.3, end: 48.2, speaker: '叶曼', text: '有物可比拟——那不是无物可比，是有物可比拟：' },
  { start: 48.2, end: 50.6, speaker: '叶曼', text: '明朝日出东！」', highlight: '明朝日出东', highlightColor: '#fbbf24' },
  { start: 50.6, end: 56.4, speaker: '主持', text: '明天早起看到初升的太阳，就是那个状态的比拟。', highlight: '初升的太阳', highlightColor: '#fcd34d' },
  { start: 56.6, end: 60.4, speaker: '叶曼', text: '对！我这一整个就是一个「大开发」！', highlight: '大开发', highlightColor: '#fbbf24' },
  { start: 60.8, end: 65.4, speaker: '主持', text: '太阳的境界，比月亮的境界还是大一些。', highlight: '太阳的境界', highlightColor: '#fdba74' },

  { start: 65.5, end: 68.4, speaker: '叶曼', text: '大开发呢，我记得那时候……' },
  { start: 68.4, end: 71.8, speaker: '叶曼', text: '我也顾不及了，心里头那种高兴啊、那欢喜啊，' },
  { start: 71.8, end: 74.2, speaker: '叶曼', text: '我就往外头跑。' },
  { start: 74.4, end: 78.6, speaker: '叶曼', text: '他那院子里，不是牡丹，是台湾那个杜鹃花——' },
  { start: 78.6, end: 84.0, speaker: '叶曼', text: '满院子杜鹃全开了！', highlight: '满院子杜鹃', highlightColor: '#fb7185' },
  { start: 84.2, end: 88.4, speaker: '主持', text: '正好这景和您的心也都完全契合了。', highlight: '景和您的心', highlightColor: '#fcd34d' },
  { start: 88.6, end: 91.2, speaker: '叶曼', text: '对，我这禅坐没停下来。' },
  { start: 91.5, end: 95.8, speaker: '叶曼', text: '南老师就追出来——没有学生正上座时，' },
  { start: 95.8, end: 98.4, speaker: '叶曼', text: '突然一个人跑出去了。' },
  { start: 98.4, end: 101.0, speaker: '叶曼', text: '他说：「回去上座！你怎么了？」' },
  { start: 101.2, end: 104.2, speaker: '叶曼', text: '我说：「老师啊……」我那时候就说，' },
  { start: 106.2, end: 108.4, speaker: '叶曼', text: '我就指着那院子说：' },
  { start: 108.4, end: 111.6, speaker: '叶曼', text: '「却原来姹紫嫣红开遍，', highlight: '姹紫嫣红开遍', highlightColor: '#fb7185' },
  { start: 111.6, end: 115.2, speaker: '叶曼', text: '似这般都付与断井颓垣。', highlight: '断井颓垣', highlightColor: '#d6d3d1' },
  { start: 115.2, end: 117.8, speaker: '叶曼', text: '良辰美景奈何天，', highlight: '良辰美景', highlightColor: '#fcd34d' },
  { start: 117.8, end: 120.2, speaker: '叶曼', text: '赏心乐事谁家院！」', highlight: '赏心乐事', highlightColor: '#fdba74' },
  { start: 120.2, end: 122.4, speaker: '叶曼', text: '我说我现在就是这个心情！' },
  { start: 122.4, end: 125.0, speaker: '叶曼', text: '我说我这三年啊，' },
  { start: 125.0, end: 128.4, speaker: '叶曼', text: '现在我才知道什么是良辰美景——', highlight: '良辰美景', highlightColor: '#fbbf24' },
  { start: 128.4, end: 131.6, speaker: '叶曼', text: '过去这三年，都付与断井颓垣了！', highlight: '断井颓垣', highlightColor: '#fca5a5' },
  { start: 131.6, end: 136.6, speaker: '叶曼', text: '自己还很得意，以为了不起，其实都付与断井颓垣。' },
];
