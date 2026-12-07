/**
 * The December and January flyer set: one still per scheduled post.
 *
 * Rendered, not designed in a canvas tool, for the same reason the feature
 * cards are: copy changes, and a flyer that cannot be re-rendered from the
 * words it contains goes stale the moment the argument moves on. Every flyer
 * here is a row in FLYERS, so a wording fix is a one-line edit and
 * `sh render-flyers.sh --publish` puts the new file where the old one was.
 *
 * 1080x1350, which is the tallest shape Instagram shows in the feed, and the
 * same shape as the AGM carousel so the grid stays even.
 *
 * Rendered at FLYER_FRAME, late enough that every spring in Phone has settled.
 * Do not render these at frame 0.
 *
 * Four templates, drawn from the poster references the brand was briefed on:
 *   poster   a type-led editorial poster: spine, giant headline, list, art
 *   card     a flat colour field holding a rounded card of copy
 *   layered  big sentence-case headline with tags overlapping it
 *   stat     one number doing all the work
 *   season   Christmas, New Year and new month greetings
 */
import { AbsoluteFill } from 'remotion';

import { C, FONT, Icon, KeyGlyph } from '../kit';
import { Phone } from '../phone';

/** Late enough for every spring to have settled. */
export const FLYER_FRAME = 230;

const M = 76;

type Tone = 'ink' | 'canvas' | 'lime' | 'coral';
type Art = 'code' | 'verdict' | 'log' | 'none';

export type Flyer = {
  /** The published file name, without extension. */
  id: string;
  tpl: 'poster' | 'card' | 'layered' | 'stat' | 'season';
  tone?: Tone;
  kicker?: string;
  /** Line breaks are deliberate: they are where the sense breaks, not where it wraps. */
  title: string;
  /** Lines from this index are drawn in the accent colour. */
  accent?: number;
  size?: number;
  body?: string;
  list?: string[];
  stat?: { n: string; label: string };
  tags?: { text: string; top: number; left: number; rot: number; tone?: 'lime' | 'coral' | 'white' }[];
  badge?: string;
  stores?: boolean;
  art?: Art;
  foot?: string;
};

// ─── Pieces ──────────────────────────────────────────────────────────────────

const paper = (t: Tone) => (t === 'canvas' ? C.canvas : t === 'lime' ? C.lime : t === 'coral' ? C.coral : C.ink);
const onPaper = (t: Tone) => (t === 'ink' ? C.white : C.ink);
/** The accent has to clear the paper it sits on, so it flips on light grounds. */
const accentOn = (t: Tone) => (t === 'ink' ? C.lime : t === 'lime' ? C.ink : t === 'coral' ? C.white : C.coral);

/** The rotated address down the left edge, as the poster reference runs it. */
function Spine({ tone }: { tone: Tone }) {
  const fg = tone === 'ink' ? C.muted2 : 'rgba(22,24,28,0.5)';
  return (
    <div style={{ position: 'absolute', left: 46, top: 560, transformOrigin: '0 0', transform: 'rotate(-90deg)', display: 'flex', alignItems: 'center', gap: 18 }}>
      <div style={{ width: 56, height: 3, background: fg }} />
      <span style={{ fontSize: 23, fontWeight: 700, letterSpacing: '0.2em', color: fg, whiteSpace: 'nowrap' }}>WWW.MYESTATEACCESS.COM</span>
    </div>
  );
}

/** The arch the product sits in front of, lifted from the poster reference. */
function Arch({ color, size = 460, style }: { color: string; size?: number; style?: React.CSSProperties }) {
  return <div style={{ position: 'absolute', width: size, height: size * 1.18, borderRadius: `${size / 2}px ${size / 2}px 26px 26px`, background: color, ...style }} />;
}

function Dots({ color }: { color: string }) {
  return (
    <div style={{ position: 'absolute', right: 52, top: 470, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ width: 13, height: 13, borderRadius: 7, background: i === 0 ? C.coral : color, opacity: i === 0 ? 1 : 0.55 }} />
      ))}
    </div>
  );
}

/** The contact strip every flyer closes on, so a screenshot still carries it. */
function FooterRow({ tone }: { tone: Tone }) {
  const fg = onPaper(tone);
  const rule = tone === 'ink' ? C.ink3 : 'rgba(22,24,28,0.16)';
  const items: [string, string, string][] = [
    ['globe', 'VISIT', 'myestateaccess.com'],
    ['msg', 'WHATSAPP', '+234 812 220 4698'],
  ];
  return (
    <div style={{ position: 'absolute', left: M, right: M, bottom: M }}>
      <div style={{ height: 2, background: rule, marginBottom: 26 }} />
      <div style={{ display: 'flex', gap: 54, alignItems: 'center' }}>
        {items.map(([icon, label, value]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 46, height: 46, borderRadius: 23, border: `2px solid ${rule}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={icon} size={24} color={fg} width={1.9} />
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '0.16em', color: tone === 'ink' ? C.muted : 'rgba(22,24,28,0.5)' }}>{label}</div>
              <div style={{ fontSize: 25, fontWeight: 700, color: fg, marginTop: 1 }}>{value}</div>
            </div>
          </div>
        ))}
        <div style={{ marginLeft: 'auto', textAlign: 'right', fontSize: 19, fontWeight: 800, letterSpacing: '0.14em', color: accentOn(tone), lineHeight: '26px' }}>
          ONE CODE.
          <br />
          ONE VISITOR.
          <br />
          ONE ENTRY.
        </div>
      </div>
    </div>
  );
}

/** Both apps are live, so the badges are a fact rather than a promise. */
function StorePills({ tone }: { tone: Tone }) {
  const dark = tone === 'lime' || tone === 'canvas' || tone === 'coral';
  const bg = dark ? C.ink : C.white;
  const fg = dark ? C.white : C.ink;
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      {['App Store', 'Google Play'].map((s) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12, background: bg, borderRadius: 999, padding: '15px 28px' }}>
          <Icon name="store" size={26} color={fg} width={1.9} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.12em', color: fg, opacity: 0.6 }}>GET IT ON</div>
            <div style={{ fontSize: 23, fontWeight: 800, color: fg, marginTop: -1 }}>{s}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** The round stamp the colour-field reference puts in a bottom corner. */
function Stamp({ text, tone }: { text: string; tone: Tone }) {
  const bg = tone === 'lime' ? C.ink : C.lime;
  const fg = tone === 'lime' ? C.lime : C.ink;
  return (
    <div style={{ width: 186, height: 186, borderRadius: 93, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: '0.06em', color: fg, lineHeight: '31px' }}>
        {text.split('\n').map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  );
}

// ─── Phone screens, drawn flat ───────────────────────────────────────────────

function ScreenCode() {
  return (
    <div style={{ height: '100%', background: C.canvas, padding: '96px 30px 0' }}>
      <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '0.14em', color: C.muted }}>YOUR VISITOR CODE</div>
      <div style={{ marginTop: 22, display: 'flex', gap: 9 }}>
        {'K7Q2MX'.split('').map((ch, i) => (
          <div key={i} style={{ width: 54, height: 72, borderRadius: 14, background: C.ink, color: C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 800 }}>
            {ch}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 26, display: 'inline-block', padding: '10px 20px', borderRadius: 999, background: C.limeSoft, color: C.limeInk, fontSize: 19, fontWeight: 800 }}>
        Expires 18:40
      </div>
      <div style={{ marginTop: 34, background: C.white, borderRadius: 24, padding: 24, border: `2px solid ${C.line}` }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: C.muted }}>For</div>
        <div style={{ fontSize: 27, fontWeight: 800, marginTop: 4 }}>One visitor, one entry</div>
        <div style={{ fontSize: 19, fontWeight: 600, color: C.muted, marginTop: 10, lineHeight: 1.45 }}>House 12. Sent by WhatsApp. Spent the moment it is used.</div>
      </div>
      <div style={{ marginTop: 26, height: 62, borderRadius: 31, background: C.ink, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 23, fontWeight: 800 }}>
        Send to visitor
      </div>
    </div>
  );
}

function ScreenVerdict() {
  return (
    <div style={{ height: '100%', background: C.ink, padding: '150px 30px 0', textAlign: 'center' }}>
      <div style={{ width: 150, height: 150, borderRadius: 75, background: C.lime, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="check" size={82} color={C.ink} width={2.8} />
      </div>
      <div style={{ marginTop: 40, fontSize: 46, fontWeight: 800, color: C.white, letterSpacing: '-0.02em' }}>Let them in</div>
      <div style={{ marginTop: 14, fontSize: 23, fontWeight: 600, color: C.muted2, lineHeight: 1.45 }}>
        House 12 invited this visitor.
        <br />
        Code spent at 18:04.
      </div>
      <div style={{ marginTop: 34, display: 'inline-flex', alignItems: 'center', gap: 10, padding: '11px 22px', borderRadius: 999, background: C.ink3 }}>
        <Icon name="wifiOff" size={21} color={C.coral} width={2.1} />
        <span style={{ fontSize: 19, fontWeight: 800, color: C.coral }}>Checked offline</span>
      </div>
    </div>
  );
}

function ScreenLog() {
  const rows: [string, string, string][] = [
    ['18:04', 'House 12', 'Allowed'],
    ['17:41', 'House 07', 'Allowed'],
    ['17:12', 'Unknown', 'Refused'],
    ['16:58', 'House 21', 'Allowed'],
    ['16:30', 'House 04', 'Allowed'],
  ];
  return (
    <div style={{ height: '100%', background: C.canvas, padding: '96px 26px 0' }}>
      <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '0.14em', color: C.muted }}>GATE LOG, TODAY</div>
      <div style={{ marginTop: 20, background: C.white, borderRadius: 24, border: `2px solid ${C.line}`, overflow: 'hidden' }}>
        {rows.map(([t, h, v], i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '19px 20px', borderTop: i ? `2px solid ${C.field}` : undefined }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.muted, width: 62 }}>{t}</div>
            <div style={{ fontSize: 22, fontWeight: 700, flex: 1 }}>{h}</div>
            <div style={{ fontSize: 17, fontWeight: 800, padding: '6px 13px', borderRadius: 999, background: v === 'Refused' ? C.coralSoft : C.limeSoft, color: v === 'Refused' ? C.coralInk : C.limeInk }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 22, fontSize: 19, fontWeight: 600, color: C.muted, lineHeight: 1.45 }}>Every attempt, refusals included, with the house that vouched.</div>
      <div style={{ marginTop: 26, height: 60, borderRadius: 30, background: C.ink, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 22, fontWeight: 800 }}>
        <Icon name="list" size={22} color={C.lime} width={2.1} />
        Export the year
      </div>
    </div>
  );
}

function ArtPhone({ art, scale = 0.62, style }: { art: Art; scale?: number; style?: React.CSSProperties }) {
  if (art === 'none') return null;
  return (
    <Phone scale={scale} style={style} statusColor={art === 'verdict' ? C.white : undefined}>
      {art === 'code' ? <ScreenCode /> : art === 'verdict' ? <ScreenVerdict /> : <ScreenLog />}
    </Phone>
  );
}

// ─── Seasonal ornaments ──────────────────────────────────────────────────────

function Ornament({ kind }: { kind: 'wreath' | 'burst' | 'rule' }) {
  if (kind === 'rule') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 120, height: 4, background: C.coral }} />
        <div style={{ width: 86, height: 86, borderRadius: 26, background: C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <KeyGlyph size={56} color={C.ink} width={2.3} />
        </div>
        <div style={{ width: 120, height: 4, background: C.coral }} />
      </div>
    );
  }
  if (kind === 'burst') {
    return (
      <div style={{ position: 'relative', width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {Array.from({ length: 18 }, (_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute', width: 9, height: i % 2 ? 42 : 66, borderRadius: 5,
              background: i % 2 ? C.coral : C.lime,
              transform: `rotate(${i * 20}deg) translateY(-${i % 2 ? 118 : 106}px)`,
            }}
          />
        ))}
        <div style={{ width: 150, height: 150, borderRadius: 75, background: C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <KeyGlyph size={94} color={C.ink} width={2.3} />
        </div>
      </div>
    );
  }
  return (
    <div style={{ position: 'relative', width: 320, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 160, border: `20px solid ${C.lime}` }} />
      {Array.from({ length: 10 }, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute', width: 26, height: 26, borderRadius: 13, background: i % 2 ? C.coral : C.white,
            transform: `rotate(${i * 36}deg) translateY(-160px)`,
          }}
        />
      ))}
      <div style={{ width: 128, height: 128, borderRadius: 40, background: C.coral, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <KeyGlyph size={78} color={C.white} width={2.3} />
      </div>
    </div>
  );
}

// ─── Templates ───────────────────────────────────────────────────────────────

/** kit's Logo paints a lime chip, which disappears on a lime or canvas ground. */
function Mark({ tone }: { tone: Tone }) {
  const onLight = tone !== 'ink';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
      <div style={{ width: 44, height: 44, borderRadius: 13, background: onLight ? C.ink : C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <KeyGlyph size={29} color={onLight ? C.lime : C.ink} width={2.2} />
      </div>
      <span style={{ fontWeight: 800, fontSize: 23, letterSpacing: '-0.02em', color: onPaper(tone) }}>myestateaccess</span>
    </div>
  );
}

function Head({ f, tone, size, upper }: { f: Flyer; tone: Tone; size: number; upper: boolean }) {
  const lines = f.title.split('\n');
  const from = f.accent ?? lines.length;
  return (
    <div style={{ fontSize: size, lineHeight: `${Math.round(size * 1.01)}px`, fontWeight: 800, letterSpacing: upper ? '-0.04em' : '-0.035em' }}>
      {lines.map((l, i) => (
        <div key={`${l}${i}`} style={{ color: i >= from ? accentOn(tone) : onPaper(tone) }}>
          {upper ? l.toUpperCase() : l}
        </div>
      ))}
    </div>
  );
}

function Kicker({ text, tone }: { text: string; tone: Tone }) {
  return <div style={{ fontSize: 23, fontWeight: 800, letterSpacing: '0.2em', color: accentOn(tone), textAlign: 'right' }}>{text.toUpperCase()}</div>;
}

function Masthead({ f, tone, left = M }: { f: Flyer; tone: Tone; left?: number }) {
  return (
    <div style={{ position: 'absolute', left, top: 64, right: M, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40 }}>
      <Mark tone={tone} />
      {f.kicker ? <Kicker text={f.kicker} tone={tone} /> : null}
    </div>
  );
}

function Poster({ f }: { f: Flyer }) {
  const tone = f.tone ?? 'ink';
  const fg = onPaper(tone);
  const n = f.title.split('\n').length;
  // Headlines are set as large as the longest line allows, not at one size:
  // a five line title at 110 overflows the measure and silently wraps.
  const size = f.size ?? (n >= 5 ? 86 : n === 4 ? 98 : 110);
  const hasArt = !!f.art && f.art !== 'none';
  const col = hasArt ? 470 : 660;
  return (
    <>
      <Spine tone={tone} />
      <Dots color={tone === 'ink' ? C.white : C.ink} />
      <Masthead f={f} tone={tone} left={160} />

      {hasArt ? (
        <>
          <Arch color={tone === 'lime' ? C.ink : C.lime} size={330} style={{ right: 56, bottom: 238 }} />
          <ArtPhone art={f.art as Art} scale={0.52} style={{ position: 'absolute', right: 92, bottom: 220 }} />
        </>
      ) : null}

      {/* Flow, not absolute placement: a headline that runs long pushes the
          body and the list down instead of printing on top of them. */}
      <div style={{ position: 'absolute', left: 160, right: M, top: 198, bottom: 246, display: 'flex', flexDirection: 'column' }}>
        <Head f={f} tone={tone} size={size} upper />
        {f.body ? (
          <div style={{ marginTop: 34, width: col, fontSize: 29, lineHeight: 1.5, fontWeight: 600, color: tone === 'ink' ? C.muted2 : 'rgba(22,24,28,0.66)' }}>{f.body}</div>
        ) : null}
        {f.list ? (
          <div style={{ marginTop: 'auto', paddingTop: 34, width: col }}>
            <div style={{ width: 44, height: 4, background: accentOn(tone), marginBottom: 20 }} />
            {f.list.map((l) => (
              <div key={l} style={{ fontSize: hasArt ? 21 : 23, lineHeight: 1.25, fontWeight: 800, letterSpacing: '0.1em', color: fg, marginTop: 13 }}>
                {l.toUpperCase()}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <FooterRow tone={tone} />
    </>
  );
}

function CardTpl({ f }: { f: Flyer }) {
  const tone = f.tone ?? 'lime';
  const fg = onPaper(tone);
  // White on canvas (#fff on #f7f9fb) left the card with no visible edge.
  const card = tone === 'canvas' ? C.field : 'rgba(255,255,255,0.46)';
  const edge = tone === 'canvas' ? `2px solid ${C.line}` : undefined;
  return (
    <>
      <Masthead f={f} tone={tone} />

      <div style={{ position: 'absolute', left: M, right: M, top: 184, bottom: 318, background: card, border: edge, borderRadius: 54, padding: '56px 54px' }}>
        <Head f={f} tone={tone} size={f.size ?? 70} upper={false} />
        {f.body ? <div style={{ marginTop: 24, fontSize: 29, lineHeight: 1.5, fontWeight: 600, color: 'rgba(22,24,28,0.72)' }}>{f.body}</div> : null}
        {f.list ? (
          <div style={{ marginTop: 28 }}>
            {f.list.map((l) => (
              <div key={l} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginTop: 16 }}>
                <div style={{ width: 31, height: 31, borderRadius: 16, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 3 }}>
                  <Icon name="check" size={17} color={C.lime} width={3} />
                </div>
                <div style={{ fontSize: 27, lineHeight: 1.36, fontWeight: 700, color: fg }}>{l}</div>
              </div>
            ))}
          </div>
        ) : null}
        {f.stores ? <div style={{ marginTop: 32 }}><StorePills tone={tone} /></div> : null}
      </div>

      {f.badge ? <div style={{ position: 'absolute', right: 108, bottom: 236 }}><Stamp text={f.badge} tone={tone} /></div> : null}
      {f.art && f.art !== 'none' ? <ArtPhone art={f.art} scale={0.42} style={{ position: 'absolute', left: 120, bottom: 196 }} /> : null}
      <FooterRow tone={tone} />
    </>
  );
}

function Layered({ f }: { f: Flyer }) {
  const tone: Tone = 'ink';
  const tags = f.tags ?? [];
  return (
    <>
      <AbsoluteFill style={{ background: `linear-gradient(168deg, ${C.ink} 0%, #1b2430 58%, ${C.ink} 100%)` }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 62% 32% at 50% 64%, rgba(205,242,74,0.1) 0%, transparent 82%)' }} />

      <Masthead f={f} tone={tone} />

      {/* The tag chips sit *behind* the headline, as the reference poster runs
          them: the chip peeks past the end of the word and the word stays
          readable. In front, they delete whatever they land on. */}
      <div style={{ position: 'absolute', left: M, right: M, top: 190 }}>
        {tags.map((t) => (
          <div
            key={t.text}
            style={{
              position: 'absolute', zIndex: 1, top: t.top, left: t.left,
              transform: `rotate(${t.rot}deg)`,
              background: t.tone === 'coral' ? C.coral : t.tone === 'white' ? C.white : C.lime,
              color: t.tone === 'coral' ? C.white : C.ink,
              borderRadius: 14, padding: '9px 22px',
              fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
              boxShadow: '0 16px 36px rgba(0,0,0,0.42)',
            }}
          >
            {t.text}
          </div>
        ))}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Head f={f} tone={tone} size={f.size ?? 84} upper={false} />
        </div>
      </div>

      <ArtPhone art={f.art ?? 'verdict'} scale={0.47} style={{ position: 'absolute', right: 74, bottom: 256 }} />

      {f.body ? (
        <div style={{ position: 'absolute', left: M, top: 508, width: 580, fontSize: 28, lineHeight: 1.54, fontWeight: 600, color: C.muted2 }}>{f.body}</div>
      ) : null}

      <div
        style={{
          position: 'absolute', left: M, bottom: 258,
          width: 476, height: 86, borderRadius: 43,
          background: `linear-gradient(94deg, ${C.lime} 0%, #a8e02f 100%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
          boxShadow: '0 22px 46px rgba(0,0,0,0.42)',
        }}
      >
        <Icon name="key" size={29} color={C.ink} width={2.3} />
        <span style={{ fontSize: 32, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em' }}>{f.foot ?? 'Get the app'}</span>
      </div>

      <FooterRow tone={tone} />
    </>
  );
}

function Stat({ f }: { f: Flyer }) {
  const tone: Tone = 'ink';
  // The arch lives in the dead space under the copy, not behind it: at the top
  // right it printed through the stat label and ate the contrast.
  return (
    <>
      <Arch color={C.coral} size={318} style={{ right: -88, bottom: 238, opacity: 0.92 }} />
      <Spine tone={tone} />
      <Masthead f={f} tone={tone} left={160} />

      <div style={{ position: 'absolute', left: 160, right: M, top: 196, bottom: 248, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontSize: (f.stat?.n.length ?? 2) > 4 ? 182 : 268, lineHeight: '0.86em', fontWeight: 800, letterSpacing: '-0.06em', color: C.lime }}>{f.stat?.n}</div>
        <div style={{ marginTop: 24, width: 600, fontSize: 27, lineHeight: 1.36, fontWeight: 800, letterSpacing: '0.13em', color: C.white }}>{f.stat?.label.toUpperCase()}</div>
        <div style={{ marginTop: 52 }}>
          <Head f={f} tone={tone} size={f.size ?? 78} upper />
        </div>
        {f.body ? <div style={{ marginTop: 32, width: 620, fontSize: 28, lineHeight: 1.52, fontWeight: 600, color: C.muted2 }}>{f.body}</div> : null}
      </div>

      <FooterRow tone={tone} />
    </>
  );
}

function Season({ f }: { f: Flyer }) {
  const tone = f.tone ?? 'ink';
  const kind = f.art === 'code' ? 'burst' : f.art === 'log' ? 'rule' : 'wreath';
  return (
    <>
      <AbsoluteFill style={{ background: tone === 'ink' ? `radial-gradient(ellipse 80% 50% at 50% 42%, #1e2731 0%, ${C.ink} 76%)` : paper(tone) }} />
      <div style={{ position: 'absolute', left: M, top: 64, right: M, display: 'flex', justifyContent: 'center' }}>
        <Mark tone={tone} />
      </div>

      <div style={{ position: 'absolute', left: M, right: M, top: 190, bottom: 252, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <Ornament kind={kind as 'wreath' | 'burst' | 'rule'} />
        {f.kicker ? <div style={{ marginTop: 44 }}><Kicker text={f.kicker} tone={tone} /></div> : null}
        <div style={{ marginTop: 22 }}>
          <Head f={f} tone={tone} size={f.size ?? 118} upper />
        </div>
        {f.body ? (
          <div style={{ marginTop: 32, maxWidth: 760, fontSize: 28, lineHeight: 1.52, fontWeight: 600, color: tone === 'ink' ? C.muted2 : 'rgba(22,24,28,0.7)' }}>{f.body}</div>
        ) : null}
      </div>

      <FooterRow tone={tone} />
    </>
  );
}

// ─── The set ─────────────────────────────────────────────────────────────────

export function FlyerCard({ index }: { index: number }) {
  const f = FLYERS[index];
  const tone = f.tone ?? (f.tpl === 'card' ? 'lime' : 'ink');
  return (
    <AbsoluteFill style={{ fontFamily: FONT, backgroundColor: paper(tone), color: onPaper(tone) }}>
      {f.tpl === 'poster' ? <Poster f={f} /> : null}
      {f.tpl === 'card' ? <CardTpl f={f} /> : null}
      {f.tpl === 'layered' ? <Layered f={f} /> : null}
      {f.tpl === 'stat' ? <Stat f={f} /> : null}
      {f.tpl === 'season' ? <Season f={f} /> : null}
    </AbsoluteFill>
  );
}

/**
 * December and January, in posting order. Each row is one scheduled post;
 * the copy that goes in the caption lives in marketing/dec-jan-calendar.md.
 *
 * The brief every one of these is written against: say something a resident
 * or an exco can use even if they never buy anything. The product is the
 * answer to the post, never the subject of it.
 */
export const FLYERS: Flyer[] = [
  // ── December: the month the gate is busiest ──
  {
    id: 'mea-dec-01-busiest-month',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'December at the gate',
    title: 'THE BUSIEST\nMONTH OF\nTHE YEAR\nAT YOUR GATE.',
    accent: 3,
    body: 'Lagos State alone has run more than thirty public events between 1 December and New Year’s Day. Every one of them ends with somebody arriving at a barrier.',
    list: ['More visitors', 'More deliveries', 'More short lets', 'Same one shared code'],
    art: 'log',
  },
  {
    id: 'mea-dec-02-five-questions',
    tpl: 'card',
    tone: 'lime',
    kicker: 'Before the parties start',
    title: 'Five questions to\nask your estate\nthis month.',
    body: 'If the gate cannot answer these, December is going to be a long month.',
    list: [
      'Who is allowed to approve a visitor?',
      'How long does a code stay valid?',
      'What happens when the network drops?',
      'Who is on duty on the 25th and the 1st?',
      'Can the log say which house let someone in?',
    ],
    badge: 'SAVE\nTHIS',
  },
  {
    id: 'mea-dec-03-short-lets',
    tpl: 'layered',
    kicker: 'Short lets',
    title: 'Your neighbour’s\nguest is your\ngate’s problem.',
    accent: 2,
    tags: [
      { text: 'Nightly', top: -16, left: 622, rot: -7 },
      { text: 'Unknown', top: 178, left: 604, rot: 6, tone: 'coral' },
    ],
    body: 'Lagos consumer protection warned in November about fake listings and deceptive short let adverts this season. The estate does not have to police the booking. It does have to know who is at the barrier and which house vouched for them.',
    art: 'log',
    foot: 'See how it works',
  },
  {
    id: 'mea-dec-04-locking-up',
    tpl: 'poster',
    tone: 'canvas',
    kicker: 'Travelling for Christmas',
    title: 'TELL THE\nGATE BEFORE\nYOU LOCK UP.',
    accent: 2,
    body: 'The US Mission’s holiday advisory names home burglary as a December risk, because the houses worth watching are the ones whose owners have travelled.',
    list: ['The dates you are away', 'Who may enter, who may not', 'Any artisan or cleaner due', 'A second number that answers', 'Nothing in the group chat'],
    art: 'verdict',
  },
  {
    id: 'mea-dec-05-eleven-pm',
    tpl: 'stat',
    kicker: 'The December call',
    stat: { n: '11:04', label: 'The call you should not be getting' },
    title: 'THE GATE IS\nRINGING YOU\nAGAIN.',
    accent: 2,
    body: 'A phone call is not security. It is the estate asking a resident to do the security themselves, from bed, at 11pm. Every call is a decision made on a guess about a voice.',
  },
  {
    id: 'mea-dec-06-deliveries',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'December traffic',
    title: 'IT IS NOT\nTHE GUESTS.\nIT IS THE\nDELIVERIES.',
    accent: 2,
    body: 'Riders, artisans, hampers and the man who came to fix the generator. They arrive all day, they are expected by one house, and almost no estate gives them anything to show at the gate.',
    list: ['One code per delivery', 'Spent on arrival', 'Tied to the house'],
    art: 'code',
  },
  {
    id: 'mea-dec-07-guard-christmas',
    tpl: 'card',
    tone: 'coral',
    kicker: 'The 25th',
    title: 'Somebody is\nworking Christmas\nDay at your gate.',
    body: 'Three things worth doing before the day, none of which cost anything.',
    list: [
      'Put the roster in writing, not in one person’s head',
      'Make sure whoever is on duty can reach a committee member',
      'Say thank you properly, in person, on the day',
    ],
    badge: 'FOR\nTHE\nEXCO',
  },
  {
    id: 'mea-dec-08-christmas',
    tpl: 'season',
    tone: 'ink',
    kicker: 'From all of us',
    title: 'MERRY\nCHRISTMAS',
    accent: 1,
    body: 'To every resident expecting people today, every exco that spent the year chasing things nobody thanked them for, and every guard standing at a barrier while the rest of us eat. May your gate be quiet and your visitors expected.',
  },
  {
    id: 'mea-dec-09-between-the-years',
    tpl: 'layered',
    kicker: '26 to 31 December',
    title: 'The week nobody\nknows who is\non duty.',
    accent: 2,
    tags: [{ text: 'Who?', top: 104, left: 566, rot: -8, tone: 'coral' }],
    body: 'Shifts get swapped, somebody travels, a cousin stands in. It is the one week of the year when the person at your gate may not be the person on the roster, and the handover is usually a sentence said out loud and never written down.',
    art: 'verdict',
    foot: 'Fix the handover',
  },
  {
    id: 'mea-dec-10-the-log',
    tpl: 'stat',
    kicker: 'What December leaves behind',
    stat: { n: 'JAN', label: 'When somebody asks for the log' },
    title: 'EVERY ROW\nSAYS THE\nSAME CODE.',
    accent: 2,
    body: 'If anything happens this month, the question in January is who was let in and by whom. A log of one shared code repeated four hundred times cannot answer it, and that is the moment the exco finds out.',
  },
  {
    id: 'mea-dec-11-new-year-eve',
    tpl: 'season',
    tone: 'ink',
    kicker: '31 December',
    title: 'ONE LAST\nCODE FOR\n2026.',
    accent: 2,
    art: 'code',
    body: 'Thank you for a year of letting us argue with the way estate gates work. Whatever tonight looks like at your barrier, we hope everyone who turns up was invited.',
  },

  // ── January: the month the estate resets ──
  {
    id: 'mea-jan-01-new-year',
    tpl: 'season',
    tone: 'ink',
    kicker: '1 January 2027',
    title: 'HAPPY\nNEW YEAR',
    accent: 1,
    art: 'code',
    body: 'A new year of dues, a new exco in a lot of estates, and the same gate. One resolution worth making: by December, your estate should be able to say who came in, when, and which house let them in.',
  },
  {
    id: 'mea-jan-02-reset',
    tpl: 'card',
    tone: 'lime',
    kicker: 'The January reset',
    title: 'Seven things to\nfix at your gate\nbefore February.',
    body: 'None of these need a budget. Most need one meeting.',
    list: [
      'Write the visitor policy down, on one page',
      'Stop posting a daily code to the group',
      'Put the guard roster in writing',
      'Agree who may approve a visitor',
      'Decide what happens when the network drops',
      'Start a log that records refusals too',
      'Set the date of the AGM now, not in March',
    ],
    badge: 'SAVE\nTHIS',
  },
  {
    id: 'mea-jan-03-service-charge',
    tpl: 'poster',
    tone: 'canvas',
    kicker: 'Service charge season',
    title: 'ESTATES DO\nNOT COLLECT\nLATE BECAUSE\nPEOPLE ARE\nBROKE.',
    accent: 3,
    size: 92,
    body: 'They collect late because a resident cannot see what they owe, cannot see what last year paid for, and has to ask a neighbour for an account number.',
    art: 'code',
  },
  {
    id: 'mea-jan-04-four-questions',
    tpl: 'layered',
    kicker: 'Your 2026 gate log',
    title: 'Four questions\na gate log\nmust answer.',
    accent: 2,
    tags: [{ text: 'Who?', top: -12, left: 626, rot: -8 }],
    body: 'Who came in. What time. Which house vouched for them. And which entries were refused, with the reason. A log that cannot answer all four is a list, not a record, and it will not hold up the day it matters.',
    art: 'log',
    foot: 'See a real log',
  },
  {
    id: 'mea-jan-05-agm',
    tpl: 'card',
    tone: 'coral',
    kicker: 'AGM season',
    title: 'The AGM is won\nin the weeks\nbefore it.',
    body: 'Most AGMs do not go badly because the exco did a bad job. They go badly because the exco cannot prove it did a good one. Have these ready before you stand up.',
    list: [
      'Service charge collected, house by house',
      'What the money actually went on',
      'Who is owing, and for how long',
      'The gate log for the year',
      'A handover file the next exco can open',
    ],
  },
  {
    id: 'mea-jan-06-new-exco',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'New exco',
    title: 'FIVE THINGS\nTO ASK FOR\nON DAY ONE.',
    accent: 2,
    body: 'If any of it lives in one person’s phone, it is already lost. Ask for it in the first week, while the goodwill of the handover is still there.',
    list: ['The bank mandate', 'The resident list', 'The arrears ageing', 'The guard roster', 'The gate log'],
    art: 'log',
  },
  {
    id: 'mea-jan-07-arrears',
    tpl: 'stat',
    kicker: 'Arrears',
    stat: { n: '18', label: 'Months owing is not three months owing' },
    title: 'BRING THE\nAGEING, NOT\nJUST THE NAMES.',
    accent: 2,
    size: 74,
    body: 'Three months behind is a reminder. Eighteen months behind is a conversation, and possibly a legal one. Reading out a single list of debtors turns both into the same argument, and the AGM into a four hour meeting.',
  },
  {
    id: 'mea-jan-08-what-for',
    tpl: 'card',
    tone: 'canvas',
    kicker: 'Why people pay late',
    title: 'Residents do not\nhate paying dues.\nThey hate not\nknowing what for.',
    body: 'Three things that move collection more than any threat ever has.',
    list: [
      'A bill that says what the money buys',
      'A reminder that arrives before the date, not after',
      'A receipt the resident can keep',
    ],
    stores: true,
  },
  {
    id: 'mea-jan-09-december-gaps',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'January',
    title: 'JANUARY IS\nWHEN DECEMBER’S\nGAPS SHOW UP.',
    accent: 2,
    size: 86,
    body: 'The incident is reported in January. The insurance question comes in January. The resident who wants to know how somebody got in asks in January. All of it is answered from a record that was either kept last month or was not.',
    art: 'log',
  },
  {
    id: 'mea-jan-10-offline',
    tpl: 'layered',
    kicker: 'No network',
    title: 'A network outage\nshould never be\na gate outage.',
    accent: 2,
    tags: [{ text: 'Offline', top: 180, left: 652, rot: 7, tone: 'coral' }],
    body: 'When the data goes, most gates fall back to a phone call, which is to say they fall back to nothing. The guard’s phone should already hold the estate’s live codes, check them on the device, and upload the entry when signal returns.',
    art: 'verdict',
    foot: 'Watch it work',
  },
  {
    id: 'mea-jan-11-visitor-policy',
    tpl: 'card',
    tone: 'lime',
    kicker: 'One page',
    title: 'Write your estate’s\nvisitor policy\nin one page.',
    body: 'Six clauses. Nothing else is needed, and anything longer will not be read.',
    list: [
      'Only a resident may invite a visitor',
      'An invitation is for one visitor, one entry',
      'Access expires on its own, within hours',
      'The guard records every attempt, refusals included',
      'No code is ever posted to a group chat',
      'The committee may cancel any invitation',
    ],
    badge: 'ONE\nPAGE',
  },
  {
    id: 'mea-jan-12-diaspora',
    tpl: 'poster',
    tone: 'canvas',
    kicker: 'If you own a house you do not live in',
    title: 'YOUR TENANT\nIS NOT YOUR\nSECURITY\nPOLICY.',
    accent: 2,
    body: 'You are billed for the service charge, you carry the risk if something happens, and you hear about the gate last. The estate’s record should be something you can read from anywhere, not something you ring someone to ask about.',
    art: 'code',
  },
  {
    id: 'mea-jan-13-shift-change',
    tpl: 'stat',
    kicker: 'Shift change',
    stat: { n: '10 min', label: 'The riskiest ten minutes at any gate' },
    title: 'THE HANDOVER\nIS WHERE IT\nGOES WRONG.',
    accent: 2,
    size: 74,
    body: 'One guard leaves, another arrives, and everything the first one knew walks out with him. Who was expected. Who was turned away and why. Who said they would be back. If that lives in a conversation, it does not survive the shift.',
  },
  {
    id: 'mea-jan-14-new-month',
    tpl: 'season',
    tone: 'ink',
    kicker: 'New month',
    title: 'FEBRUARY.\nSAME GATE.\nBETTER YEAR.',
    accent: 2,
    size: 96,
    art: 'log',
    body: 'January was for deciding. February is for the boring part: the policy on one page, the roster in writing, the log that records refusals. Pick one and do it before the month is out.',
  },
  // ── The second pass: a flyer for every lead post that had only words ──
  // These fill the 19:30 slots the first set left bare, so every evening post
  // in the run is an image and every 08:00 post stays plain text.
  //
  // Each one is checked against the flyer either side of it in the calendar,
  // not just against the post it illustrates: the first drafts of
  // jan-18-handover-file, jan-22-collection, jan-26 and dec-15 each repeated a
  // neighbour almost line for line, because the captions they were drawn from
  // already did. Where the words had to overlap, the cut does not.
  {
    id: 'mea-dec-12-group-chat',
    tpl: 'layered',
    kicker: 'The group chat code',
    title: 'Two hundred people\nalready have\nyour gate code.',
    accent: 2,
    tags: [{ text: 'Forwarded', top: 100, left: 574, rot: -7, tone: 'coral' }],
    body: 'Some of them moved out. Some are tenants’ relatives. One forwarded it to a driver who stopped working here in March. It is not a secret. It was never a secret.',
    art: 'log',
    foot: 'One code, one visitor',
  },
  {
    id: 'mea-dec-13-ten-seconds',
    tpl: 'stat',
    kicker: 'Ten seconds at the barrier',
    stat: { n: '10s', label: 'To answer the only three questions that matter' },
    title: 'EXPECTED?\nBY WHICH HOUSE?\nSTILL VALID?',
    accent: 2,
    body: 'Most gates cannot answer any of the three without a phone call, and the phone call is the part that fails. The visitor waits at the barrier while a resident in a meeting decides whether to pick up.',
  },
  {
    id: 'mea-dec-14-christmas-week',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'Christmas week',
    title: 'MORE GUESTS\nTHAN ANY\nWEEK OF\nTHE YEAR.',
    accent: 3,
    body: 'More deliveries. More drivers who have never been here. More artisans finishing jobs before the holiday. And the same one code everybody has had since Monday.',
    list: ['GUESTS WHO NEVER VISIT', 'RIDERS ALL DAY', 'ARTISANS FINISHING UP', 'ONE CODE SINCE MONDAY'],
    art: 'code',
  },
  {
    // Not the travel checklist: mea-dec-04-locking-up runs that list the next
    // day. This takes the one line of it that estates always skip.
    id: 'mea-dec-15-second-number',
    tpl: 'stat',
    kicker: 'Before you travel',
    stat: { n: '1 MIN', label: 'The difference between an empty house and an open one' },
    title: 'WHO ANSWERS\nWHEN THE GATE\nCALLS YOU?',
    accent: 2,
    body: 'Three lines to the gate before you lock up, and the one that gets left out is a second number that actually picks up. A number that rings out at 11pm is the same as no number at all.',
  },
  {
    id: 'mea-dec-16-network-goes',
    tpl: 'layered',
    kicker: 'When the network goes',
    title: 'The network goes.\nDoes your gate\nkeep working?',
    accent: 2,
    tags: [{ text: 'Offline', top: 182, left: 598, rot: 6 }],
    body: 'If the guard’s only tool is a phone call, an outage at the barrier is an outage at the barrier. Visitors wait, residents get rung at midnight, and that night’s log is blank.',
    art: 'verdict',
    foot: 'See the offline check',
  },
  {
    id: 'mea-dec-17-christmas-eve',
    tpl: 'stat',
    kicker: 'Christmas Eve',
    stat: { n: '5 MIN', label: 'To share the roster before the busiest day of the year' },
    title: 'TOMORROW THE\nGUARD MAY NOT\nBE THE USUAL ONE.',
    accent: 2,
    body: 'If there is a roster, share it today. If there is a committee number, make sure whoever stands at the barrier tomorrow has it. Both take five minutes and neither costs anything.',
  },
  {
    id: 'mea-dec-18-boxing-day',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'The day after',
    title: 'YESTERDAY’S\nVISITORS\nCOME BACK.',
    accent: 2,
    body: 'Some of them bring people. Thursday’s code is still circulating, and it still works. One entry per invitation sounds strict until the week you need it.',
    list: ['ONE CODE, ONE VISITOR', 'SPENT ON FIRST USE', 'DEAD AFTER SIX HOURS'],
    art: 'code',
  },
  {
    id: 'mea-dec-19-memory',
    tpl: 'poster',
    tone: 'canvas',
    kicker: 'What the gate keeps',
    title: 'MEMORY IS\nNOT A\nRECORD.',
    accent: 2,
    body: 'Everything an estate learns at the gate gets learned twice. Once by the guard who was there, and once by whoever asks about it in January. If the second has to ask the first, there is no record, only a recollection.',
    list: ['WHO CAME IN', 'WHO LET THEM IN', 'WHO WAS TURNED AWAY', 'AND WHAT TIME IT WAS'],
    art: 'log',
  },
  {
    id: 'mea-jan-15-publish-the-money',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'Before the new bill',
    title: 'PUBLISH LAST\nYEAR’S MONEY\nBEFORE YOU ASK\nFOR MORE.',
    accent: 3,
    size: 92,
    body: 'The first thing to fix in January is not the gate. It is the thing residents ask about at the gate. A statement does more for collection than three reminders.',
    list: ['WHAT CAME IN', 'WHAT WENT OUT', 'WHAT IS STILL OWED', 'WHAT IT BUYS THIS YEAR'],
  },
  {
    id: 'mea-jan-16-four-roles',
    tpl: 'stat',
    kicker: 'Name them in writing',
    stat: { n: '4', label: 'Roles every estate should name this month' },
    title: 'WHOEVER IS\nAROUND IS\nNOT A ROLE.',
    accent: 2,
    body: 'Who may approve a visitor. Who may cancel one. Who the guard calls at 2am. Who keeps the log. If any of the four answers is whoever is around, that is the gap, and it shows up at the worst hour.',
  },
  {
    id: 'mea-jan-17-arrears-order',
    tpl: 'card',
    tone: 'coral',
    kicker: 'Arrears',
    title: 'Three kinds of\narrears. One\nletter for all.',
    body: 'One letter for all of them is why AGMs run to four hours. Three letters, each written once and reused every year, is why they do not.',
    list: [
      'The resident who forgot',
      'The resident who disputes the figure',
      'The resident who has not paid since 2024',
      'The one who moved out still owing',
    ],
    badge: 'THREE\nLETTERS',
  },
  {
    // The outgoing side of the handover. mea-jan-06-new-exco, four days later,
    // is the incoming exco asking for the same six things.
    id: 'mea-jan-18-handover-file',
    tpl: 'card',
    tone: 'canvas',
    kicker: 'Before you hand over',
    title: 'The handover file\nis the job you do\non the way out.',
    body: 'An exco is judged on what the next one can open. Six items, assembled once, and the goodwill of the handover survives the year.',
    list: [
      'Accounts, closed and signed off',
      'Resident list, current',
      'Arrears ageing, not just names',
      'Guard roster and gate log',
      'Bank mandate, and who signs',
      'The passwords, written down once',
    ],
    badge: 'SIX\nITEMS',
  },
  {
    id: 'mea-jan-19-arithmetic',
    tpl: 'stat',
    kicker: 'Service charge',
    stat: { n: '1', label: 'Sheet of arithmetic nobody has ever been shown' },
    title: 'THEY ARGUE\nBECAUSE NOBODY\nSHOWED THEM.',
    accent: 2,
    body: 'Service charge is an estimate of what the estate will spend running itself for the year. Residents almost never argue with the arithmetic. They argue because the arithmetic was never put in front of them.',
  },
  {
    id: 'mea-jan-20-agm-backwards',
    tpl: 'poster',
    tone: 'canvas',
    kicker: 'The AGM',
    // 110 wraps "NOW AND WORK" onto two lines in an 844px measure.
    size: 96,
    title: 'SET THE DATE\nNOW AND WORK\nBACKWARDS.',
    accent: 2,
    body: 'Six weeks is not a long time, and the pack is the part that always slips. An AGM called in a hurry becomes a meeting about the hurry, and the hurry is the only thing anybody remembers.',
    list: ['SIX WEEKS OUT, CLOSE THE ACCOUNTS', 'FOUR WEEKS OUT, CIRCULATE THE PACK', 'TWO WEEKS OUT, CONFIRM THE QUORUM'],
  },
  {
    id: 'mea-jan-21-one-phone',
    tpl: 'layered',
    kicker: 'One phone',
    title: 'If it lives in\none phone, it\nis already lost.',
    accent: 2,
    tags: [
      { text: 'Gate log', top: 14, left: 586, rot: -7 },
      { text: 'Bank details', top: 100, left: 582, rot: 6, tone: 'coral' },
    ],
    body: 'The resident list. The guard roster. The gate log. The bank details. Admin rights to the group. Every estate has at least one of these in exactly one place, and that place answers to one person.',
    art: 'log',
    foot: 'Get it out of the phone',
  },
  {
    // mea-jan-08-what-for lists the same three things two days later, so this
    // one argues the point instead of listing it.
    id: 'mea-jan-22-collection',
    tpl: 'card',
    tone: 'lime',
    kicker: 'Collection',
    title: 'Nobody pays faster\nbecause the letter\ngot angrier.',
    body: 'Three things move collection more than any threat ever has, and not one of them is software. All of them are just showing your work.',
    list: [
      'Show the arithmetic before the bill goes out',
      'Remind before the date, not after it',
      'Send a receipt the resident can file',
      'Say what last year’s money actually bought',
    ],
    badge: 'SHOW\nYOUR\nWORK',
  },
  {
    id: 'mea-jan-23-landlord-last',
    tpl: 'poster',
    tone: 'coral',
    kicker: 'Non resident landlords',
    title: 'LAST TO KNOW.\nFIRST TO BE\nBILLED.',
    accent: 2,
    size: 100,
    body: 'The tenant hears the gate. The exco hears the tenant. You hear about it when the service charge arrives. That order is backwards, and it is why owners find out about their own estate last.',
    list: ['THE GATE LOG, WHEREVER YOU ARE', 'WHAT THE SERVICE CHARGE PAID FOR', 'WHO YOUR TENANT LET IN'],
  },
  {
    // mea-jan-10-offline is the layered, phone-led offline flyer three days
    // later. This one is the test, not the demonstration.
    id: 'mea-jan-24-turn-off-the-data',
    tpl: 'stat',
    kicker: 'The honest test',
    stat: { n: '0', label: 'Bars of signal, and the gate still has to work' },
    title: 'THE HONEST TEST\nOF AN ACCESS\nSYSTEM.',
    accent: 2,
    body: 'Turn off the data. Now let a visitor in. If the answer involves ringing a resident who may not pick up, the system was never the system. The phone was.',
  },
  {
    id: 'mea-jan-25-count-them',
    tpl: 'stat',
    kicker: 'Your real number',
    stat: { n: '200+', label: 'People who can open your gate this evening' },
    title: 'THAT IS YOUR\nSECURITY\nPOSTURE.',
    accent: 2,
    body: 'Residents. Tenants. Their drivers. Everybody in the group chat, and everybody they forwarded it to. The guard who left in October. Count them honestly and the number is never the one the exco quotes.',
  },
  {
    // mea-jan-11-visitor-policy writes the policy two days later. This one is
    // about the estates that have none at all.
    id: 'mea-jan-26-no-policy',
    tpl: 'poster',
    tone: 'coral',
    kicker: 'The usual arrangement',
    title: 'NO POLICY.\nJUST A CODE\nIN THE GROUP.',
    accent: 2,
    size: 98,
    body: 'A visitor policy on one page beats a visitor policy in somebody’s head, and both beat the usual arrangement. Six clauses is enough, and your estate’s name at the top is what makes it real.',
    list: ['WHO MAY APPROVE A VISITOR', 'HOW LONG A CODE LASTS', 'WHAT HAPPENS OFFLINE', 'WHAT THE LOG MUST RECORD'],
  },
  {
    id: 'mea-jan-27-refusals',
    tpl: 'poster',
    tone: 'canvas',
    kicker: 'The missing row',
    title: 'NOBODY ASKS\nTHE GUARD WHO\nHE TURNED\nAWAY.',
    accent: 3,
    body: 'Refusals are where the gate actually did its job, and they are the first thing left out of every log. A record of successes tells you nothing about the night it mattered.',
    list: ['EVERY ATTEMPT', 'THE REFUSED ONES TOO', 'WITH THE REASON', 'AND THE TIME'],
    art: 'log',
  },
  {
    id: 'mea-jan-28-two-questions',
    tpl: 'card',
    tone: 'canvas',
    kicker: 'Landlords',
    title: 'Two questions\nfor your estate\nthis week.',
    body: 'You are entitled to both answers, and most estates have never been asked for either. The asking is what turns a service charge into an account.',
    list: [
      'Can I see the gate log?',
      'Can I see what the service charge paid for?',
      'Who approved the visitors to my house?',
      'What is still owed, and by how many houses?',
    ],
    badge: 'ASK\nTHIS\nWEEK',
  },
  {
    // mea-jan-13-shift-change has the ten minutes the next day. This one has
    // what those minutes lose.
    id: 'mea-jan-29-shift-change-minutes',
    tpl: 'layered',
    kicker: 'Twice a day',
    title: 'Twice a day,\nthe gate forgets\neverything.',
    accent: 2,
    tags: [{ text: '122 hours a year', top: 186, left: 476, rot: 6 }],
    body: 'Ten minutes at each shift change, every day of the year. Who was expected, who was turned away and why, who said they would be back. All of it walks out with the guard who just left.',
    art: 'log',
    foot: 'Write the handover down',
  },
  {
    id: 'mea-jan-30-one-thing-a-month',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'The year ahead',
    title: 'ONE THING\nA MONTH.\nTWELVE BY\nDECEMBER.',
    accent: 2,
    body: 'An estate that fixes one thing a month is unrecognisable by December. None of it needs a budget. All of it needs somebody to start, and the starting is the only hard part.',
    list: ['PICK THE SMALLEST ONE', 'PUT A NAME AGAINST IT', 'GIVE IT A DATE', 'DO IT BEFORE THE NEXT MEETING'],
  },
  {
    id: 'mea-jan-31-decided-and-done',
    tpl: 'card',
    tone: 'lime',
    kicker: 'Last day of January',
    title: 'What did we decide,\nand what is\nactually done?',
    size: 62,
    body: 'The gap between those two answers is the whole job, and it is the only thing worth reading out at the next meeting.',
    list: [
      'The decisions, written down',
      'The ones that are done',
      'The ones that moved to February',
      'A name against each',
      'A date against each',
    ],
    badge: 'END OF\nMONTH',
  },

  // ── The four days before the run starts: 8, 10, 11 and 12 December ──
  // The calendar opened on the 13th because 7, 9 and 14 December were already
  // taken by the Reels sitting in Buffer. That left four bare evenings in the
  // week the season actually starts. Each of these is checked against the
  // nineteen December flyers either side of it: standing access is not
  // mea-dec-06-deliveries (that is one-off riders, this is the people who
  // stopped being checked at all), the refusal flyer is about whether the
  // guard may say no rather than mea-jan-27-refusals' record that he did, and
  // the full-house flyer is the household count, not mea-jan-25-count-them's
  // count of who holds the code.
  {
    id: 'mea-dec-20-standing-access',
    tpl: 'poster',
    tone: 'ink',
    kicker: 'Standing access',
    title: 'THE PEOPLE\nYOUR GATE\nSTOPPED\nCHECKING.',
    accent: 3,
    body: 'Every estate has a handful of people who stopped being checked because the guard recognises them. Recognition is not a record, and it leaves with the guard who recognised them.',
    list: ['The cleaner who comes Tuesdays', 'The rider you wave straight in', 'The artisan who left in March', 'The driver who changed jobs'],
    art: 'log',
  },
  {
    id: 'mea-dec-21-your-own-gate',
    tpl: 'layered',
    kicker: 'At your own gate',
    title: 'Nobody should\nhave to argue\nto come in.',
    accent: 2,
    tags: [
      { text: 'Engine on', top: 16, left: 706, rot: -7 },
      { text: 'Four minutes', top: 146, left: 648, rot: 6, tone: 'coral' },
    ],
    body: 'Your friend is at the barrier explaining who they are to a man who does not know you either, and you are on the phone asking a favour at your own front door. It is too small to complain about and too embarrassing to forget.',
    art: 'verdict',
    foot: 'Send a code instead',
  },
  {
    id: 'mea-dec-22-can-he-say-no',
    tpl: 'poster',
    tone: 'coral',
    kicker: 'Authority at the barrier',
    title: 'CAN YOUR\nGUARD\nACTUALLY\nSAY NO?',
    accent: 3,
    body: 'Logging a refusal is the easy half. The hard half is whether the man at the barrier is allowed to refuse at all, and who stands behind him at 9pm when the person he turned away is a resident\u2019s brother.',
    list: ['Who may he refuse?', 'Who does he call first?', 'Who backs him afterwards?', 'Where is any of it written?'],
    // 'verdict' draws a green “Let them in”, which argues the opposite of the
    // headline. The log art carries a refused row, so it argues with it.
    art: 'log',
  },
  {
    id: 'mea-dec-23-fuller-than-the-list',
    tpl: 'stat',
    kicker: 'December arithmetic',
    stat: { n: '+6', label: 'Extra people, on no list' },
    title: 'THE HOUSE IS\nFULLER THAN\nTHE LIST.',
    accent: 2,
    body: 'Children home from school, relatives staying a fortnight, a cousin on the sofa. The estate\u2019s record still holds one household and one phone number, so every one of them arrives at the barrier as a stranger.',
  },
];
