/**
 * "5 things to have ready before the AGM" -- the exco carousel.
 *
 * Carousel rather than Reel on purpose. This is the one pillar aimed at the
 * people who sign the cheque, and a trustee reads at their own pace, often
 * screenshots a card, and forwards it into a committee group. A Reel cannot
 * be screenshotted usefully and cannot be read twice.
 *
 * Nothing here animates: every card is rendered as a still at frame 0, so the
 * file must not use the kit's spring helpers, which sit at zero on that frame.
 *
 * Four of the five are things the product already keeps, and the last card
 * says so without claiming the fifth. The two it does not keep (what the money
 * went on, and the ledger behind it) are the exco's own accounting, and
 * pretending otherwise is the fastest way to lose this audience.
 *
 * 1080x1350, which is the tallest Instagram will show in the feed.
 */
import { AbsoluteFill } from 'remotion';

import { C, FONT, KeyGlyph, Logo } from '../kit';
import { Backdrop } from './stage';

const M = 86;

type Card = { n?: string; title: string; body?: string; foot?: string; cta?: boolean };

export const AGM_CARDS: Card[] = [
  {
    title: '5 things to have\nready before\nthe AGM',
    foot: 'Swipe',
  },
  {
    n: '01',
    title: 'Service charge collected, house by house',
    body: 'Not a total. A list. Every house, what was due, what came in, and what is still outstanding. The argument at an AGM is almost never about the amount. It is about who paid.',
  },
  {
    n: '02',
    title: 'What the money actually went on',
    body: 'Diesel, salaries, repairs, waste, bank charges. Line by line, with dates. One figure labelled maintenance is what turns an AGM into a four hour meeting.',
  },
  {
    n: '03',
    title: 'Who is owing, and for how long',
    body: 'Three months owing and eighteen months owing are different problems and need different conversations. Bring the ageing, not just the names, or you will spend the evening relitigating last year.',
  },
  {
    n: '04',
    title: 'The gate log for the year',
    body: 'A log where every row carries the same shared code tells you nothing. You need who came, which house let them in, what time, and which entries were refused. If an incident is ever reviewed, this is the only thing that holds up.',
  },
  {
    n: '05',
    title: 'A handover file the next exco can open',
    body: 'Accounts, the resident list, the guard roster, the gate log, the bank mandate. If any of it lives in one person’s phone, it is already lost.',
  },
  {
    cta: true,
    title: 'Four of these five write themselves.',
    body: 'My Estate Access keeps the dues, the arrears, the gate log and the records as the estate runs, so the AGM pack is a download rather than three weekends of work.',
    foot: 'myestateaccess.com',
  },
];

export function AGMCard({ index }: { index: number }) {
  const c = AGM_CARDS[index];
  const cover = index === 0;

  return (
    <AbsoluteFill style={{ fontFamily: FONT, backgroundColor: C.ink, color: C.white }}>
      <Backdrop />

      {/* The mark sits in the same corner on every card, so a forwarded
          screenshot still says who wrote it. */}
      <div style={{ position: 'absolute', top: M, left: M }}>
        {cover || c.cta ? <Logo size={62} /> : <KeyGlyph size={62} color={C.lime} width={2.3} />}
      </div>

      {cover ? (
        <div style={{ position: 'absolute', left: M, right: M, top: 380 }}>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '0.18em', color: C.lime }}>FOR YOUR EXCO</div>
          <div style={{ marginTop: 34, fontSize: 104, lineHeight: '108px', fontWeight: 800, letterSpacing: '-0.035em' }}>
            {c.title.split('\n').map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        </div>
      ) : (
        /* Centred in the space the mark and the footer leave, so five cards of
           very different lengths sit in the same optical place in the swipe. */
        <div
          style={{
            position: 'absolute', left: M, right: M, top: 210, bottom: 200,
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
          }}
        >
          {c.n ? (
            <div style={{ fontSize: 150, lineHeight: '150px', fontWeight: 800, letterSpacing: '-0.05em', color: C.lime }}>{c.n}</div>
          ) : null}
          <div
            style={{
              marginTop: c.n ? 26 : 0,
              fontSize: c.cta ? 76 : 68,
              lineHeight: c.cta ? '82px' : '76px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: c.cta ? C.lime : C.white,
            }}
          >
            {c.title}
          </div>
          {c.body ? (
            <div style={{ marginTop: 34, fontSize: 38, lineHeight: 1.5, fontWeight: 500, color: c.cta ? C.white : C.muted2 }}>
              {c.body}
            </div>
          ) : null}
        </div>
      )}

      {/* The handle on every card: these get screenshotted out of the carousel
          and forwarded into committee groups on their own. */}
      {c.n ? (
        <div style={{ position: 'absolute', left: M, right: M, bottom: M, display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 700, letterSpacing: '0.1em', color: C.muted }}>
          <div>@MYESTATEACCESS</div>
          <div>{`${Number(c.n)} OF 5`}</div>
        </div>
      ) : null}

      {c.foot ? (
        <div
          style={{
            position: 'absolute', left: M, bottom: M,
            fontSize: 34, fontWeight: 700, letterSpacing: '0.12em',
            color: cover ? C.lime : C.white,
          }}
        >
          {cover ? `${c.foot.toUpperCase()}  →` : c.foot.toUpperCase()}
        </div>
      ) : null}
    </AbsoluteFill>
  );
}
