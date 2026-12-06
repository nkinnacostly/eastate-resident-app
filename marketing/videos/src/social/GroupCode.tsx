/**
 * "One code. The whole estate has it." -- the lead Reel.
 *
 * This replaces the visitor book as the thing our marketing argues with. The
 * notebook at the gate was never what residents feel; a code sitting in a 200
 * person group chat is, and it is what most estates are actually running
 * today, so it is the pain and the competitor at once.
 *
 * The argument the Reel makes, in order: the code is shared, so it is already
 * out; it is shared, so the gate log cannot say who let anyone in; and
 * because it vouches for nobody, the visitor rings you anyway. The two
 * complaints residents actually voice, the group code and the phone call, are
 * one failure: the estate has no way for one resident to vouch for one
 * visitor. The last beat is the only place the product appears.
 *
 * The chat is drawn in our own colours and carries no third party wordmark or
 * interface. It needs to read as "the estate group", not as a replica of a
 * messaging app we do not own.
 *
 * One handset for all four problem beats, screen swapping underneath it. See
 * the note in Offline.tsx: a phone that re-enters reads as separate claims cut
 * together rather than one continuous look at the same gate.
 *
 * 15 seconds. Silent, so trending audio can be added at posting time.
 */
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

import { C, FONT, Icon } from '../kit';
import { Phone } from '../phone';
import { Backdrop, Beat, EndCard, Headline } from './stage';

export const GROUP_CODE_SECONDS = 15;

const GROUP = { from: 0, to: 95 };
const FORWARD = { from: 95, to: 180 };
const LOG = { from: 180, to: 275 };
const CALL = { from: 275, to: 350 };
const END_AT = 350;
/** Clear of the Reels caption band, which eats the bottom ~380px of frame. */
const PHONE_TOP = 545;

const SHARED = '4821';
const MESSAGE = `Good morning all. Today's gate code is ${SHARED}. Valid till midnight.`;

/**
 * The estate group, and the message every estate in Lagos recognises.
 *
 * The replies underneath are not set dressing. A screen holding one message
 * reads as a notice; a screen holding the thread it started reads as 247
 * people who have now all seen the code, which is the thing the beat has to
 * prove. One of them is a resident telling the group their plumber is coming,
 * which is the practice quietly admitting what it is used for.
 *
 * `forwarded` fans copies out behind the bubble and tags it. That tag is the
 * point of the beat: the code did not leak, it was shared, and sharing is the
 * feature the whole practice is built on.
 */
function GroupScreen({ at, forwarded }: { at: number; forwarded: boolean }) {
  const f = useCurrentFrame() - at;
  const p = interpolate(f, [4, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fan = forwarded ? interpolate(f, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;

  const replies = [
    ['Mrs Adeleke', 'Noted, thank you sir', '7:04 AM'],
    ['House 14', 'Please my plumber is coming by 10', '7:11 AM'],
    ['Tunde B.', 'Received', '7:19 AM'],
    ['House 31', 'Thank you chairman', '7:26 AM'],
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0d0f12', color: C.white }}>
      <div style={{ padding: '72px 20px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 46, height: 46, borderRadius: 23, background: '#1b1f25', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="building" size={25} color={C.muted2} width={1.8} />
        </div>
        <div>
          <div style={{ fontSize: 19, fontWeight: 700 }}>Palm Court Residents</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.4)' }}>247 members</div>
        </div>
      </div>

      <div style={{ position: 'relative', padding: '22px 18px' }}>
        {/* The copies that left the group, fanning out from behind the original.
            They need real contrast against the chat: a ghost a shade off the
            background is invisible at the size a feed plays this. */}
        {[1, 2, 3].map((k) => (
          <div
            key={k}
            style={{
              position: 'absolute', left: 18, top: 22, width: 318, height: 150,
              borderRadius: '6px 22px 22px 22px', background: '#2b3741',
              border: '1px solid rgba(255,255,255,0.16)',
              opacity: fan * (0.85 - k * 0.22),
              transform: `translate(${fan * k * 26}px, ${fan * k * -13}px) rotate(${fan * k * 1.7}deg)`,
            }}
          />
        ))}
        <div style={{ position: 'relative', opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
          <div style={{ background: '#202830', borderRadius: '6px 22px 22px 22px', padding: '14px 16px 10px', width: 318, boxSizing: 'border-box' }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.lime }}>Chairman</div>
            {forwarded ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5, fontSize: 13, fontWeight: 600, fontStyle: 'italic', color: 'rgba(255,255,255,0.45)' }}>
                <Icon name="link" size={14} color="rgba(255,255,255,0.45)" width={2} /> Forwarded
              </div>
            ) : null}
            <div style={{ marginTop: 7, fontSize: 19, lineHeight: 1.4, fontWeight: 600 }}>{MESSAGE}</div>
            <div style={{ marginTop: 6, textAlign: 'right', fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.35)' }}>7:02 AM</div>
          </div>
        </div>

        {replies.map(([who, text, time], i) => {
          const q = interpolate(f, [22 + i * 8, 34 + i * 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={who} style={{ marginTop: 10, opacity: q * 0.72, transform: `translateY(${(1 - q) * 10}px)` }}>
              <div style={{ background: '#1a2026', borderRadius: '6px 20px 20px 20px', padding: '10px 14px 8px', maxWidth: 266 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: C.muted2 }}>{who}</div>
                <div style={{ marginTop: 3, fontSize: 16, lineHeight: 1.35, fontWeight: 600 }}>{text}</div>
                <div style={{ marginTop: 3, textAlign: 'right', fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.3)' }}>{time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * The gate log the shared code produces: one code, all day, and a house column
 * that cannot be filled in. This is the frame the whole Reel is built to reach.
 */
function LogScreen({ at }: { at: number }) {
  const f = useCurrentFrame() - at;
  const rows = [
    ['06:12', SHARED], ['08:40', SHARED], ['11:05', SHARED],
    ['13:22', SHARED], ['17:58', SHARED], ['21:44', SHARED],
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0d0f12', color: C.white, padding: '76px 20px 0' }}>
      <div style={{ fontSize: 26, fontWeight: 800 }}>Gate log</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: C.muted2, marginTop: 4 }}>Today, 6 entries</div>
      <div style={{ display: 'flex', marginTop: 22, paddingBottom: 9, borderBottom: '1px solid rgba(255,255,255,0.1)', fontSize: 13, fontWeight: 800, letterSpacing: '0.08em', color: C.muted }}>
        <div style={{ width: 86 }}>TIME</div>
        <div style={{ width: 96 }}>CODE</div>
        <div>HOUSE</div>
      </div>
      {rows.map(([time, code], i) => {
        const p = interpolate(f, [8 + i * 7, 20 + i * 7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div key={time} style={{ display: 'flex', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: 19, fontWeight: 700, opacity: p }}>
            <div style={{ width: 86, color: C.muted2 }}>{time}</div>
            <div style={{ width: 96 }}>{code}</div>
            <div style={{ color: C.coral, fontWeight: 800 }}>Unknown</div>
          </div>
        );
      })}
    </div>
  );
}

/** The fallback the shared code never removed: the visitor rings you anyway. */
function MissedCallScreen({ at }: { at: number }) {
  const f = useCurrentFrame() - at;
  const p = interpolate(f, [2, 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0d0f12', color: C.white, padding: '110px 20px 0' }}>
      {[['11:04 PM', 'Tunde (plumber)', true], ['10:58 PM', 'Estate Gate', true], ['10:51 PM', 'Tunde (plumber)', true]].map(
        ([time, who], i) => {
          const q = interpolate(f, [2 + i * 9, 16 + i * 9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={time as string} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '17px 0', borderBottom: '1px solid rgba(255,255,255,0.07)', opacity: q }}>
              <div style={{ width: 42, height: 42, borderRadius: 21, background: 'rgba(255,107,87,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name="phone" size={22} color={C.coral} width={2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 19, fontWeight: 700, color: C.coral }}>{who as string}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.4)' }}>Missed call</div>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.4)' }}>{time as string}</div>
            </div>
          );
        },
      )}
      <div style={{ marginTop: 26, fontSize: 16, fontWeight: 600, color: C.muted2, opacity: p }}>
        The code changed at midnight. Nobody told them.
      </div>
    </div>
  );
}

export function GroupCode() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const s = width / 1080;

  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, fontFamily: FONT, overflow: 'hidden' }}>
      <Backdrop />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: '0 0', width: 1080, height: height / s }}>
        <Beat from={0} to={END_AT}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: PHONE_TOP, display: 'flex', justifyContent: 'center' }}>
            <Phone scale={1.1} time="7:02" statusColor={C.white}>
              {frame < FORWARD.to ? (
                <GroupScreen at={GROUP.from} forwarded={frame >= FORWARD.from} />
              ) : frame < LOG.to ? (
                <LogScreen at={LOG.from} />
              ) : (
                <MissedCallScreen at={CALL.from} />
              )}
            </Phone>
          </div>
        </Beat>

        <Beat from={GROUP.from} to={GROUP.to}>
          <Headline big="ONE CODE" small="THE WHOLE ESTATE HAS IT, ALL DAY" top={300} />
        </Beat>
        <Beat from={FORWARD.from} to={FORWARD.to}>
          <Headline big="247 PEOPLE" small="AND WHOEVER THEY FORWARD IT TO" top={300} at={FORWARD.from} />
        </Beat>
        <Beat from={LOG.from} to={LOG.to}>
          <Headline big="WHO LET THEM IN?" small="THE LOG CANNOT SAY" top={300} at={LOG.from} color={C.coral} size={92} />
        </Beat>
        <Beat from={CALL.from} to={CALL.to}>
          <Headline big="SO THEY CALL YOU" small="AT 11:04 PM" top={300} at={CALL.from} color={C.coral} size={92} />
        </Beat>

        <Beat from={END_AT} to={GROUP_CODE_SECONDS * 30}>
          <EndCard
            lines={['ONE CODE.', 'ONE VISITOR.', 'ONE ENTRY.']}
            note={'Tied to the house that sent it. Gone in six hours.'}
            at={END_AT}
          />
        </Beat>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
