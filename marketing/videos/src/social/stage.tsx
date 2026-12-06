/**
 * The social stage: the look every Instagram post shares.
 *
 * The feed posts and the five W's films are deliberately not the same thing.
 * A film has 90 seconds and can afford the drifting glows and the slow grid of
 * `Stage` in kit.tsx. A Reel has about eight, is watched muted at arm's
 * length, and is usually the second thing on a screen that is already moving.
 * So this backdrop does not move at all: the one thing animating in frame is
 * whatever the post is actually about. It is also what lets `Swing` repaint
 * the background inside its wipe, because a still backdrop drawn twice is
 * pixel-identical and the seam only shows where the copy changes.
 */
import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

import { C, FONT, KeyGlyph } from '../kit';

/** Flat ground, one cool lime wash low in frame, a grid fading out at the edges. */
export function Backdrop() {
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <AbsoluteFill
        style={{ background: 'radial-gradient(ellipse 70% 38% at 50% 72%, rgba(205,242,74,0.06) 0%, transparent 85%)' }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.3,
          backgroundImage: `linear-gradient(${C.ink2} 1px, transparent 1px), linear-gradient(90deg, ${C.ink2} 1px, transparent 1px)`,
          backgroundSize: '90px 90px',
          maskImage: 'radial-gradient(circle at 50% 50%, black 15%, transparent 72%)',
        }}
      />
    </AbsoluteFill>
  );
}

/**
 * A hard cut between beats, with no transition of any kind.
 *
 * Crossfades cost roughly a third of a second each and a Reel this short has
 * none to spend. A cut also survives the feed's own scrubbing, where a fade
 * caught halfway reads as a rendering fault rather than a choice.
 */
export function Beat({ from, to, children }: { from: number; to: number; children: ReactNode }) {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  return <>{children}</>;
}

/** Frames since this beat started, for animating inside one. */
export function useBeat(from: number): number {
  return useCurrentFrame() - from;
}

/**
 * The overline and the big lime number that carry the copy in a muted feed.
 *
 * Reels are watched without sound far more often than with it, so the type is
 * the voice track. It sits at a fixed y in every beat: only the words change,
 * which keeps the eye still while the picture underneath cuts.
 */
export function Headline({
  big,
  small,
  top = 300,
  at = 0,
  color = C.lime,
  size = 112,
}: {
  big: string;
  small?: string;
  top?: number;
  at?: number;
  color?: string;
  /** Drop this for a line long enough to wrap; the block must clear the phone. */
  size?: number;
}) {
  const p = interpolate(useCurrentFrame() - at, [0, 9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top,
        textAlign: 'center',
        opacity: p,
        transform: `translateY(${(1 - p) * 18}px)`,
      }}
    >
      <div style={{ fontSize: size, fontWeight: 800, letterSpacing: '-0.03em', color, lineHeight: `${Math.round(size * 1.04)}px` }}>{big}</div>
      {small ? (
        <div style={{ marginTop: 22, fontSize: 36, fontWeight: 700, letterSpacing: '0.1em', color: C.white, lineHeight: 1.3 }}>
          {small}
        </div>
      ) : null}
    </div>
  );
}

/** The last beat of every Reel: the one line to remember, then where to find us. */
export function EndCard({ lines, note, at = 0 }: { lines: string[]; note?: string; at?: number }) {
  const f = useCurrentFrame() - at;
  const p = interpolate(f, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: p }}>
      <div style={{ transform: `scale(${0.88 + 0.12 * p})`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 190, height: 190, borderRadius: 58, background: C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <KeyGlyph size={126} color={C.ink} width={2.3} />
        </div>
        <div style={{ marginTop: 64, textAlign: 'center' }}>
          {lines.map((l, i) => (
            <div key={l} style={{ fontSize: 92, lineHeight: '100px', fontWeight: 800, letterSpacing: '-0.03em', color: i === lines.length - 1 ? C.lime : C.white }}>
              {l}
            </div>
          ))}
        </div>
        {note ? <div style={{ marginTop: 40, fontSize: 34, fontWeight: 600, color: C.muted2, textAlign: 'center' }}>{note}</div> : null}
        <div style={{ marginTop: 58, fontSize: 36, fontWeight: 700, letterSpacing: '0.12em', color: C.white }}>MYESTATEACCESS.COM</div>
      </div>
    </AbsoluteFill>
  );
}

/** Everything in a Reel is laid out at 1080x1920 and scaled to the composition. */
export function Design({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <AbsoluteFill style={{ fontFamily: FONT, ...style }}>{children}</AbsoluteFill>
  );
}
