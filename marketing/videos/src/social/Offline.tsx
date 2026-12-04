/**
 * "No network" -- the proof Reel: a code checks at the gate with the phone in
 * aeroplane mode.
 *
 * This is the one claim in the product that nobody else in the category makes
 * and that no amount of copy will land on its own, so the post is built as a
 * demonstration rather than a statement: turn the network off on camera, then
 * do the thing anyway. The aeroplane banner is the evidence and everything
 * after it is the payoff.
 *
 * The handset does not re-enter between beats. One phone stays put for the
 * whole demonstration and only its screen changes, because a phone that
 * re-animates reads as three separate claims cut together rather than one
 * continuous take, which is exactly the doubt this post exists to remove.
 *
 * It renders what the guard app does, not a capture of it. When there is a
 * build on a real handset, shoot this again in one take with no edit: the
 * same beats, a real thumb, and the aeroplane toggle pulled down on camera.
 * A raw take will always out-perform this, and the copy is written so the two
 * are interchangeable.
 *
 * 12 seconds. No music bed, so trending audio can be added at posting time.
 */
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

import { C, FONT, Icon } from '../kit';
import { GuardCheck, Phone, Verdict } from '../phone';
import { Backdrop, Beat, EndCard, Headline } from './stage';

export const OFFLINE_SECONDS = 12;

const CODE = 'K7Q2MX';
/**
 * The phone is offline from the very first frame, not switched over partway.
 * The opening frame is the thumbnail and the hook, and a frame whose headline
 * reads NO NETWORK above a pill reading "Synced" is an argument against
 * itself. The banner drops a moment later to say why, which is the beat that
 * carries the proof.
 */
const BANNER_AT = 8;
const TYPE = { from: 86, to: 136 };
const VERDICT_AT = 162;
const END_AT = 268;
/** Clear of the Reels caption band, which eats the bottom ~380px of frame. */
const PHONE_TOP = 545;

/** The system banner that is the whole evidence of the post. */
function AeroplaneBanner({ at }: { at: number }) {
  const f = useCurrentFrame() - at;
  const y = interpolate(f, [0, 11, 52, 63], [-150, 0, 0, -150], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute', top: 58, left: 14, right: 14, transform: `translateY(${y}px)`,
        background: 'rgba(255,255,255,0.97)', borderRadius: 26, padding: '15px 18px',
        display: 'flex', gap: 13, alignItems: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.35)', zIndex: 30,
      }}
    >
      <div style={{ width: 46, height: 46, borderRadius: 13, background: '#ff9500', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name="plane" size={28} color={C.white} width={1.8} />
      </div>
      <div style={{ color: C.ink }}>
        <div style={{ fontSize: 17, fontWeight: 800 }}>Aeroplane Mode</div>
        <div style={{ fontSize: 15, color: C.muted, fontWeight: 600 }}>Mobile data and Wi-Fi are off</div>
      </div>
    </div>
  );
}

export function Offline() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const s = width / 1080;

  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, fontFamily: FONT, overflow: 'hidden' }}>
      <Backdrop />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: '0 0', width: 1080, height: height / s }}>
        {/* One phone for the whole demonstration; only the screen inside changes. */}
        <Beat from={0} to={END_AT}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: PHONE_TOP, display: 'flex', justifyContent: 'center' }}>
            <Phone scale={1.1} time="19:40" statusColor={frame < VERDICT_AT ? C.white : C.ink}>
              {frame < VERDICT_AT ? (
                <GuardCheck code={CODE} from={TYPE.from} to={TYPE.to} offline />
              ) : (
                <Verdict ok offline at={VERDICT_AT} />
              )}
              <AeroplaneBanner at={BANNER_AT} />
            </Phone>
          </div>
        </Beat>

        <Beat from={0} to={TYPE.from}>
          <Headline big="NO NETWORK" small="AEROPLANE MODE IS ON" top={300} />
        </Beat>
        <Beat from={TYPE.from} to={VERDICT_AT}>
          <Headline big={CODE} small="THE VISITOR READS IT OUT" top={300} at={TYPE.from} color={C.white} />
        </Beat>
        <Beat from={VERDICT_AT} to={END_AT}>
          <Headline big="LET THEM IN" small="CHECKED ON THE PHONE ITSELF" top={300} at={VERDICT_AT} />
        </Beat>

        <Beat from={END_AT} to={OFFLINE_SECONDS * 30}>
          <EndCard
            lines={['THE GATE', 'DOESN\u2019T NEED', 'THE INTERNET.']}
            note={'The entry uploads itself when signal returns.'}
            at={END_AT}
          />
        </Beat>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
