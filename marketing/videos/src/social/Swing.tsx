/**
 * "Send a code / Open the gate" -- a five second loop for Reels, TikTok and
 * LinkedIn.
 *
 * The device is a pendulum whose arm doubles as a wipe. The headline sits in
 * two stacked layers, white underneath and lime on top, and the arm is the
 * boundary between them: everything to the left of the arm is the lime layer,
 * everything to the right is the white one. Swing the arm across the frame and
 * one line repaints into the other, letter by letter, with no cut. On this
 * product the arm also reads as a boom barrier, which is the whole point of
 * borrowing the device.
 *
 * Three things here are deliberate and easy to undo by accident.
 *
 * **The motion is a pure cosine, not a damped swing.** A real pendulum eases
 * into its extremes, and the extreme is exactly where the wipe has to be
 * moving fastest for the swap to read as a swap rather than a slow fade. A
 * cosine also makes the loop butt-join itself: PERIOD divides DURATION twice,
 * so frame 150 is frame 0 and the clip can run on repeat without a seam.
 *
 * **The wipe is the arm's line, widened by EDGE.** The clip is the straight
 * line through the pivot, so it slants exactly as the arm does and the two
 * never disagree where the eye can check them. EDGE opens that line a little
 * wider than the arm so an extreme always finishes the wipe and leaves the
 * headline one solid colour. The gap between arm and clip grows with the
 * angle, which puts it at its largest exactly where the arm is clear of the
 * letters and nothing is there to compare it against.
 *
 * **Both headlines must fit inside the arm's sweep at their own height.** The
 * sweep narrows towards the pivot, so the top line has less room than the
 * bottom one. A longer word than these will hang past the turn and keep a
 * sliver of the other colour at the extreme. `npm run check:swing` measures
 * that from the rendered frames rather than trusting the arithmetic.
 */
import { Audio } from '@remotion/media';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

import { C, FONT, KeyGlyph, Logo } from '../kit';

export const SWING_SECONDS = 5;

/** Frame geometry, in 1080x1920 pixels. The pivot sits above the top edge. */
const CX = 540;
const PIVOT_Y = -160;
const ROD = 1450;
const SWING_DEG = 13.4;
const BOB = 232;
const PERIOD = 2.5; // seconds for a full there-and-back; 5s holds exactly two

/** How much wider than the arm the wipe runs. See the note above. */
const EDGE = 1.22;

/**
 * The pair is chosen as much for its shape as its sense. Both lines are the
 * same length, so neither hangs past the turn into the arm; "A " is common to
 * both, so it sits still while the words either side of it change; and S and C
 * survive the swap, which makes the wipe look like one line rewriting itself
 * rather than two lines crossfading.
 *
 * It also has to stay true: the product does not drive a barrier. A resident
 * sends a code instead of ringing the gatehouse, and that is what this says.
 */
const HEADLINES = {
  /** Underneath, and so what is left once the arm has swung back to the left. */
  base: ['SEND', 'A CODE'],
  /** On top, clipped to the left of the arm: what the swing paints on. */
  wipe: ['SKIP', 'A CALL'],
};
const TAGLINE = 'ONE CODE. ONE VISITOR. SIX HOURS.';

const TYPE = {
  fontSize: 128,
  lineHeight: '142px',
  fontWeight: 800,
  letterSpacing: '-0.02em',
  textAlign: 'center',
  textShadow: '0 12px 0 #0a0b0d',
  whiteSpace: 'pre',
} as const;

/**
 * Flat ground, one cool lime wash low behind the arm, a grid fading out at the
 * edges. Nothing in it moves: the arm is the only motion in the frame, and a
 * drifting glow would compete with it over five seconds. Being still is also
 * what lets the wipe repaint it without the copy and the original disagreeing.
 */
function Backdrop() {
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

/** The headline block, as a flat line of text per row. Both layers share it. */
function Headline({ lines, color }: { lines: string[]; color: string }) {
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 780, ...TYPE, color }}>
      {lines.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
  );
}

export function Swing() {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  // One signed lean drives both the arm and the wipe, so the two can never end
  // up mirrored: -1 is hard left, +1 hard right, and the loop opens hard left
  // on the plain white headline, which is what a feed shows as the thumbnail.
  const lean = -Math.cos((2 * Math.PI * t) / PERIOD);
  const deg = SWING_DEG * lean;
  const rad = (deg * Math.PI) / 180;

  // The arm's own line, widened by EDGE: x at any height, struck from the
  // pivot. CSS rotates clockwise for a positive angle in a y-down space, which
  // swings a hanging arm to the LEFT, so the transform below takes -deg while
  // this keeps the sign the geometry has.
  const cut = (y: number) => CX + (y - PIVOT_Y) * Math.tan(rad) * EDGE;

  // Scale the 1080x1920 design to whatever this composition is, so the same
  // file can render a square or 4:5 cut without a second set of numbers.
  const s = width / 1080;

  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, fontFamily: FONT, overflow: 'hidden' }}>
      <Backdrop />

      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: '0 0', width: 1080, height: height / s }}>
        <Headline lines={HEADLINES.base} color={C.white} />
        {/* The other headline, cut off at the arm. The polygon's two x values
            are the arm's line at the top and the bottom of the frame, so the
            boundary is a straight edge struck through the pivot rather than a
            vertical one: the wipe leans exactly as the arm leans.

            It repaints the backdrop as well as the headline, which is the
            difference between replacing the line underneath and merely lying
            on top of it. Without that, every white stroke that reaches past a
            lime one survives the turn and the swap never finishes. The copy
            is pixel-identical to the backdrop below it, so the seam is only
            where the letters change. */}
        <AbsoluteFill
          style={{
            clipPath: `polygon(0px 0px, ${cut(0)}px 0px, ${cut(1920)}px 1920px, 0px 1920px)`,
          }}
        >
          <Backdrop />
          <Headline lines={HEADLINES.wipe} color={C.lime} />
        </AbsoluteFill>

        <Ripples t={t} />

        <div
          style={{
            position: 'absolute',
            left: CX,
            top: PIVOT_Y,
            width: 0,
            height: 0,
            transform: `rotate(${-deg}deg)`,
            transformOrigin: '0 0',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: -9,
              top: 0,
              width: 18,
              height: ROD - BOB / 2 + 40,
              borderRadius: 9,
              background: `linear-gradient(180deg, ${C.ink2} 0%, #454b55 62%, #5d646e 100%)`,
              boxShadow: '0 0 40px rgba(0,0,0,0.6)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: -BOB / 2,
              top: ROD - BOB / 2,
              width: BOB,
              height: BOB,
              borderRadius: BOB * 0.28,
              background: C.lime,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
            }}
          >
            <KeyGlyph size={BOB * 0.66} color={C.ink} width={2.3} />
          </div>
        </div>

        <div style={{ position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center' }}>
          <Logo size={112} />
        </div>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 1500,
            textAlign: 'center',
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: '0.13em',
            color: C.muted2,
          }}
        >
          {TAGLINE}
        </div>
      </AbsoluteFill>

      <Audio src={staticFile('music/swing.m4a')} />
    </AbsoluteFill>
  );
}

/**
 * One ring per turn, pinned where the bob stopped rather than following it.
 * Pinning is what makes the turn read as an impact: a ring that travelled
 * with the bob would look like a glow attached to it.
 */
function Ripples({ t }: { t: number }) {
  const half = PERIOD / 2;
  const life = 0.95;
  const rad = (SWING_DEG * Math.PI) / 180;
  const dx = ROD * Math.sin(rad);
  const y = PIVOT_Y + ROD * Math.cos(rad);

  const rings = [];
  for (let k = 0; k * half <= t; k++) {
    const age = t - k * half;
    if (age > life) continue;
    const p = age / life;
    const r = 110 + p * 250;
    // k even is the left turn (t = 0, 2.5), k odd the right (t = 1.25, 3.75).
    const x = CX + (k % 2 === 0 ? -dx : dx);
    rings.push(
      <div
        key={k}
        style={{
          position: 'absolute',
          left: x - r,
          top: y - r,
          width: r * 2,
          height: r * 2,
          borderRadius: '50%',
          border: `3px solid ${C.lime}`,
          opacity: 0.55 * (1 - p) ** 1.6,
        }}
      />,
    );
  }
  return <>{rings}</>;
}
