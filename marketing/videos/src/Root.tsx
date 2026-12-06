import { Composition } from 'remotion';

import { FORMATS, FPS, INTRO_TOTAL, TOTAL } from './kit';
import { ART, BROCHURE_ESTATE, FRAME } from './trustees/BrochureArt';
import { EstateName } from './trustees/screens';
import { Film, filmFrames } from './trustees/Film';
import { AGM_CARDS, AGMCard } from './social/AGM';
import { Avatar } from './social/Avatar';
import { FLYERS, FLYER_FRAME, FlyerCard } from './social/Flyers';
import { GateCall, GATE_CALL_SECONDS } from './social/GateCall';
import { GroupCode, GROUP_CODE_SECONDS } from './social/GroupCode';
import { Offline, OFFLINE_SECONDS } from './social/Offline';
import { Swing, SWING_SECONDS } from './social/Swing';
import { Intro } from './videos/Intro';
import { What } from './videos/What';
import { When } from './videos/When';
import { Where } from './videos/Where';
import { Who } from './videos/Who';
import { Why } from './videos/Why';

/** The 60-second intro, then the series in order at exactly 90 seconds each. */
const VIDEOS = [
  { id: 'Intro', component: Intro, frames: INTRO_TOTAL },
  { id: 'Who', component: Who, frames: TOTAL },
  { id: 'What', component: What, frames: TOTAL },
  { id: 'Why', component: Why, frames: TOTAL },
  { id: 'Where', component: Where, frames: TOTAL },
  { id: 'When', component: When, frames: TOTAL },
];

/** Each video in each format: `Who` is 9:16 (Reels, TikTok), `Who-4x5` the feed cut. */
export function Root() {
  return (
    <>
      {/* The square profile picture, rendered as a still. */}
      <Composition id="Avatar" component={Avatar} durationInFrames={1} fps={FPS} width={1080} height={1080} />
      {/* A five second loop for Reels, TikTok and LinkedIn: the arm wipes one
          headline into the other. Loops seamlessly, so it is posted on repeat. */}
      <Composition id="Swing" component={Swing} durationInFrames={SWING_SECONDS * FPS} fps={FPS} width={1080} height={1920} />
      {/* Instagram posts. Reels render without a music bed on purpose: trending
          audio is picked in the app at posting time, and a baked-in track
          blocks it. The carousel renders as stills at frame 0. */}
      <Composition id="GateCall" component={GateCall} durationInFrames={GATE_CALL_SECONDS * FPS} fps={FPS} width={1080} height={1920} />
      <Composition id="Offline" component={Offline} durationInFrames={OFFLINE_SECONDS * FPS} fps={FPS} width={1080} height={1920} />
      <Composition id="GroupCode" component={GroupCode} durationInFrames={GROUP_CODE_SECONDS * FPS} fps={FPS} width={1080} height={1920} />
      {/* The December and January flyer set, one still each. Rendered at
          FLYER_FRAME, not 0: the phone mockups spring in. */}
      {FLYERS.map((f, i) => (
        <Composition key={f.id} id={`Flyer-${i}`} component={FlyerCard} defaultProps={{ index: i }} durationInFrames={FLYER_FRAME + 1} fps={FPS} width={1080} height={1350} />
      ))}
      {AGM_CARDS.map((_, i) => (
        <Composition key={i} id={`AGM-${i}`} component={AGMCard} defaultProps={{ index: i }} durationInFrames={1} fps={FPS} width={1080} height={1350} />
      ))}
      {/* The trustees' walkthrough: 16:9, under ten minutes, captions and music. */}
      <Composition id="Trustees" component={Film} durationInFrames={filmFrames()} fps={FPS} width={1920} height={1080} />
      <Composition id="Trustees-9x16" component={Film} durationInFrames={filmFrames()} fps={FPS} width={1080} height={1920} />
      {/* Stills for the image-led brochure: transparent PNGs, rendered at FRAME. */}
      {ART.map((a) => (
        <Composition key={a.id} id={`Art-${a.id}`} component={() => <EstateName.Provider value={BROCHURE_ESTATE}>{a.el}</EstateName.Provider>} durationInFrames={FRAME + 1} fps={FPS} width={a.width} height={a.height} />
      ))}
      {VIDEOS.flatMap((v) =>
        Object.entries(FORMATS).map(([format, size]) => {
          const id = format === '9x16' ? v.id : `${v.id}-${format}`;
          return <Composition key={id} id={id} component={v.component} durationInFrames={v.frames} fps={FPS} {...size} />;
        }),
      )}
    </>
  );
}
