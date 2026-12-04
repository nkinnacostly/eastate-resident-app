"""
The five second bed under the Swing loop: two bars of 4/4 at 96 BPM, which is
exactly 5.000s, so the music turns over at the same instant the video does.

The arm reaches a turn every 1.25s, which is every second beat, and each turn
gets a hit: kick on the left turns, rim on the right ones. That is the whole
reason for the tempo. Change PERIOD in src/social/Swing.tsx and this file has
to move with it or the hits drift off the turns within one loop.

Written to loop, which is what makes it different from the tracks in
compose.py:

  * No fade in and no fade out. A fade is audible as a dip every five seconds
    on a platform that loops the clip, which all of them do.
  * Anything still ringing at 5.000s is wrapped back on to the start, so a
    decay carries across the join instead of being chopped at it. Render into
    a longer buffer, fold the overhang back, and the last sample leads into
    the first.

    python music/swing.py     ->  public/music/swing.m4a

Needs music/requirements.txt and ffmpeg. Seeded: every run writes the same file.
"""
import sys
from pathlib import Path

import numpy as np
import pyloudnorm

sys.path.insert(0, str(Path(__file__).resolve().parent))
from compose import SR, adsr, hz, kick, limit, marimba, pan, place, rim, round_bass, shaker, times, write  # noqa: E402

BPM = 96.0
BEAT = 60.0 / BPM          # 0.625s
BARS = 2
LOOP = BARS * 4 * BEAT     # 5.000s, the video's exact length
TAIL = 2.5                 # rendered past the loop, then folded back on to it


def pad(m, dur):
    """A soft sine stack: fundamental, fifth, octave. Sits under everything."""
    t = times(dur + 0.8)
    env = adsr(t, dur, a=0.09, r=0.45)
    f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) + 0.3 * np.sin(2 * np.pi * f * 2 * t)
    return x * env / 1.8


def build():
    buf = np.zeros((int((LOOP + TAIL) * SR), 2))

    # Am for the first bar, F for the second: one chord change per bar, so the
    # ear hears the loop as two halves the way the eye sees two swings.
    chords = [(57, 60, 64), (53, 57, 60)]
    roots = [33, 29]

    for bar in range(BARS):
        b0 = bar * 4 * BEAT
        chord, root = chords[bar], roots[bar]

        place(buf, pad(chord[0], 4 * BEAT - 0.1), b0, 0.16)
        place(buf, pad(chord[2], 4 * BEAT - 0.1), b0, 0.10)
        place(buf, round_bass(root, 2 * BEAT - 0.05), b0, 0.55)
        place(buf, round_bass(root + 12, BEAT), b0 + 2 * BEAT, 0.22)

        # The two turns in this bar. Beat 0 is a left turn, beat 2 a right one.
        place(buf, kick(), b0, 0.95)
        place(buf, rim(), b0 + 2 * BEAT, 0.6)

        # Marimba hook, off the beat so it does not fight the turns.
        for off, note in ((BEAT * 1.5, chord[2]), (BEAT * 2.5, chord[1]), (BEAT * 3.5, chord[2] + 5)):
            place(buf, pan(marimba(note), -0.25 + 0.5 * (off > 2 * BEAT)), b0 + off, 0.30)

        # Shaker on eighths, accented on the turns.
        for e in range(8):
            at = b0 + e * BEAT / 2
            place(buf, pan(shaker(), 0.3), at, 0.30 if e % 4 == 0 else 0.15)

    # Fold the overhang back on to the head: what is still ringing after
    # 5.000s is what should be ringing at 0.000s on the next pass.
    n = int(LOOP * SR)
    out = buf[:n].copy()
    out[: len(buf) - n] += buf[n:]
    return out


def master_loop(x, lufs=-15.0, ceiling=0.89):
    """As compose.master, but with no fades: a fade is a dip once per loop."""
    x = x / np.max(np.abs(x)) * 0.7
    meter = pyloudnorm.Meter(SR)
    for _ in range(3):
        x = pyloudnorm.normalize.loudness(x, meter.integrated_loudness(x), lufs)
        x = limit(x, ceiling)
    return x


if __name__ == '__main__':
    write(master_loop(build()), 'swing')
