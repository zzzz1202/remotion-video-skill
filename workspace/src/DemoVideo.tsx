import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Audio } from '@remotion/media';
import { whoosh } from '@remotion/sfx';
import { Sparkles } from 'lucide-react';
import { z } from 'zod';
import { FONT_FAMILY, SPRING_PRESETS } from './styles/theme';

export const demoVideoSchema = z.object({
  badge: z.string(),
  title: z.string(),
  subtitle: z.string(),
});

export type DemoVideoProps = z.infer<typeof demoVideoSchema>;

export const DemoVideo: React.FC<DemoVideoProps> = ({
  badge,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.bouncy,
  });

  const titleProgress = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const subtitleProgress = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const titleY = interpolate(titleProgress, [0, 1], [48, 0]);
  const subtitleY = interpolate(subtitleProgress, [0, 1], [28, 0]);
  const glowScale = interpolate(frame, [0, 90], [0.92, 1.08], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      className="bg-slate-950 text-slate-50 flex items-center justify-center overflow-hidden"
      style={{ fontFamily: FONT_FAMILY.sans }}
    >
      {/* 柔和氛围光晕 */}
      <div
        className="absolute w-[900px] h-[900px] rounded-full bg-cyan-500/15 blur-3xl"
        style={{ transform: `scale(${glowScale})` }}
      />

      {/* 转场轻音效 */}
      <Sequence from={4} durationInFrames={35}>
        <Audio src={whoosh} volume={0.35} />
      </Sequence>

      <div className="relative z-10 flex flex-col items-center text-center px-16 gap-6">
        <div
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 text-2xl font-medium tracking-wide"
          style={{
            opacity: badgeProgress,
            transform: `scale(${interpolate(badgeProgress, [0, 1], [0.85, 1])})`,
          }}
        >
          <Sparkles className="w-6 h-6" />
          <span>{badge}</span>
        </div>

        <h1
          className="text-8xl font-bold tracking-tight text-white"
          style={{
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {title}
        </h1>

        <p
          className="text-3xl text-slate-300 font-normal max-w-4xl leading-relaxed"
          style={{
            opacity: subtitleProgress,
            transform: `translateY(${subtitleY}px)`,
          }}
        >
          {subtitle}
        </p>
      </div>
    </AbsoluteFill>
  );
};
