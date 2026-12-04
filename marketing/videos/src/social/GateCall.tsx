/**
 * "11:04 PM" -- the estate wahala Reel about the gate ringing you at night.
 *
 * The whole post is one substitution shown twice: the same phone, the same
 * visitor, two different evenings. At 11:04pm it is an incoming call from the
 * gatehouse. At 6:12pm it was a message the resident had already sent, which
 * is why the call never came. Nothing is narrated; the two timestamps do it.
 *
 * Why the timestamp is the headline rather than a sentence: a Reel is watched
 * muted and side on, and the only thing the eye reliably reads at that size is
 * a number. Keeping both headlines in the same slot, same size, same colour
 * means the cut changes one value and the viewer does the subtraction.
 *
 * 11 seconds, which is inside the 7 to 15 the plan calls for. No music track
 * is baked in: trending audio is chosen in the app at posting time, and a
 * render with its own bed cannot take one.
 */
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

import { C, FONT, Icon } from '../kit';
import { Phone } from '../phone';
import { Backdrop, Beat, EndCard, Headline } from './stage';

export const GATE_CALL_SECONDS = 11;

const CALL = { from: 0, to: 115 };
const CODE = { from: 115, to: 205 };
const END = { from: 205, to: GATE_CALL_SECONDS * 30 };
/** Clear of the Reels caption band, which eats the bottom ~380px of frame. */
const PHONE_TOP = 545;

/** The visitor. A plumber at 11pm is the version of this everyone has lived. */
const VISITOR = 'Tunde · plumber';
const CODE_TEXT = 'Gate code K7Q2MX. One entry, good till 11pm.';

/**
 * The phone's own incoming-call screen, not one of our app's.
 *
 * It lives here rather than in phone.tsx because that file is a recreation of
 * the product's screens, and the point of this one is that it belongs to the
 * problem, not to us.
 */
function CallScreen({ ringAt }: { ringAt: number[] }) {
  const frame = useCurrentFrame();
  // A ring is 0 -> 1 -> 0 over 14 frames, starting at each entry in ringAt.
  const ring = Math.max(
    0,
    ...ringAt.map((r) => interpolate(frame, [r, r + 7, r + 14], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })),
  );
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0d0f12', color: C.white, textAlign: 'center' }}>
      <div style={{ paddingTop: 108, fontSize: 17, fontWeight: 600, color: 'rgba(255,255,255,0.55)' }}>Incoming call</div>
      <div style={{ marginTop: 10, fontSize: 42, fontWeight: 700, letterSpacing: '-0.02em' }}>Estate Gate</div>
      <div style={{ marginTop: 6, fontSize: 19, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>mobile</div>

      <div style={{ position: 'relative', height: 230, marginTop: 56 }}>
        <div
          style={{
            position: 'absolute', left: '50%', top: 20, marginLeft: -(75 + ring * 36), marginTop: -(ring * 36),
            width: 150 + ring * 72, height: 150 + ring * 72, borderRadius: '50%',
            border: `2px solid ${C.lime}`, opacity: 0.5 * (1 - ring),
          }}
        />
        <div
          style={{
            position: 'absolute', left: '50%', top: 20, marginLeft: -75, width: 150, height: 150,
            borderRadius: '50%', background: '#1b1f25', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 ${20 + ring * 50}px rgba(205,242,74,${0.1 + ring * 0.3})`,
          }}
        >
          <Icon name="gate" size={78} color={C.lime} width={1.7} />
        </div>
      </div>

      <div style={{ position: 'absolute', left: 48, right: 48, bottom: 74, display: 'flex', justifyContent: 'space-between' }}>
        {[['x', '#ff3b30', 'Decline'], ['phone', '#34c759', 'Accept']].map(([icon, bg, label]) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 84, height: 84, borderRadius: 42, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={icon} size={40} color={C.white} width={2.4} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The same phone, hours earlier: one outgoing message and no reply needed. */
function ThreadScreen({ at }: { at: number }) {
  const p = interpolate(useCurrentFrame() - at, [6, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0d0f12', color: C.white }}>
      <div style={{ padding: '72px 22px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 13 }}>
        <div style={{ width: 46, height: 46, borderRadius: 23, background: '#1b1f25', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, fontWeight: 800, color: C.lime }}>T</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{VISITOR}</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.4)' }}>WhatsApp</div>
        </div>
      </div>
      <div style={{ padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
        <div
          style={{
            maxWidth: 300, background: '#1f3a22', color: '#eafbe2', borderRadius: '22px 22px 6px 22px',
            padding: '16px 18px', fontSize: 19, lineHeight: 1.4, fontWeight: 600,
            opacity: p, transform: `translateY(${(1 - p) * 16}px)`,
          }}
        >
          {CODE_TEXT}
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.35)', opacity: p }}>6:12 PM · delivered</div>
      </div>
    </div>
  );
}

export function GateCall() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const s = width / 1080;
  // The handset jolts on each ring. Small: a phone on a table, not an earthquake.
  const rings = [18, 52, 86];
  const jolt = Math.max(
    0,
    ...rings.map((r) => interpolate(frame, [r, r + 4, r + 12], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })),
  );

  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, fontFamily: FONT, overflow: 'hidden' }}>
      <Backdrop />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: '0 0', width: 1080, height: height / s }}>
        <Beat from={CALL.from} to={CALL.to}>
          <Headline big="11:04 PM" small="THE GATE IS CALLING YOU" top={300} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: PHONE_TOP, display: 'flex', justifyContent: 'center' }}>
            <div style={{ transform: `translateX(${Math.sin(jolt * Math.PI * 3) * 9}px) rotate(${Math.sin(jolt * Math.PI * 3) * 0.5}deg)` }}>
              <Phone scale={1.1} time="23:04" statusColor={C.white}>
                <CallScreen ringAt={rings} />
              </Phone>
            </div>
          </div>
        </Beat>

        <Beat from={CODE.from} to={CODE.to}>
          <Headline big="6:12 PM" small="YOU ALREADY SENT THE CODE" top={300} at={CODE.from} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: PHONE_TOP, display: 'flex', justifyContent: 'center' }}>
            <Phone scale={1.1} time="18:12" statusColor={C.white} delay={CODE.from}>
              <ThreadScreen at={CODE.from} />
            </Phone>
          </div>
        </Beat>

        <Beat from={END.from} to={END.to}>
          <EndCard lines={['SEND A CODE.', 'SKIP THE CALL.']} note={'One code. One visitor. Six hours.'} at={END.from} />
        </Beat>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
