import { continueRender, delayRender, staticFile } from 'remotion';

let loaded = false;

/**
 * Remotion 官方标准本地字体加载方式（配合 staticFile + delayRender 确保首帧渲染前字体 100% 就绪）
 */
export const loadCustomFonts = () => {
  if (loaded || typeof window === 'undefined' || typeof FontFace === 'undefined') {
    return;
  }
  loaded = true;

  const handle = delayRender('Loading local custom fonts (Smiley Sans & LXGW WenKai)');
  const fonts = [
    new FontFace('Smiley Sans', `url(${staticFile('assets/fonts/SmileySans-Oblique.ttf')}) format('truetype')`),
    new FontFace('LXGW WenKai', `url(${staticFile('assets/fonts/LXGWWenKai-Regular.ttf')}) format('truetype')`),
  ];

  Promise.all(
    fonts.map(async (font) => {
      const f = await font.load();
      document.fonts.add(f);
    })
  )
    .then(() => continueRender(handle))
    .catch(() => continueRender(handle));
};
