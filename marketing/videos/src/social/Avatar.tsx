/**
 * The profile picture, 1080x1080, for Instagram and anywhere else that wants a
 * square avatar.
 *
 * Full bleed lime with the ink key, which is the app icon's own mark rather
 * than a logo shrunk down. Every platform crops an avatar to a circle, so
 * there is no rounded square here: the square's corners would be cut off and
 * the mark would sit smaller than it needs to.
 *
 * The two numbers below are not arbitrary. KeyGlyph draws into a 24 unit box
 * but only occupies x 3.75 to 22.25 and y 6.75 to 17.25 of it, so the drawing
 * is wide, short, and centred on x=13 rather than x=12. Sizing it by the box
 * leaves it looking small and sitting right of centre. SIZE is therefore set
 * from the drawing's width, not the box's, and NUDGE shifts it back by that
 * one unit. Change the glyph and both have to be measured again.
 */
import { AbsoluteFill } from 'remotion';

import { C, KeyGlyph } from '../kit';

const SIZE = 1080 * 0.78;

export function Avatar() {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.lime,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ transform: `translateX(${-SIZE / 24}px)` }}>
        <KeyGlyph size={SIZE} color={C.ink} width={2.5} />
      </div>
    </AbsoluteFill>
  );
}
