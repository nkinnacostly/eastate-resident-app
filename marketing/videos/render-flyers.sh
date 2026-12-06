#!/bin/sh
# Render every December/January flyer in src/social/Flyers.tsx.
#
#   sh render-flyers.sh            render to out/flyers/
#   sh render-flyers.sh --publish  render, then copy into apps/site/social/
#
# Two things here are not optional:
#
#  - Stills are taken at FLYER_FRAME, never frame 0. The phone mockups spring
#    in, and a frame-0 render catches them mid-flight.
#  - Every PNG is quantised to a 256 colour palette afterwards. Remotion writes
#    24-bit PNGs, which run to about 1MB each for a flat poster with one
#    gradient: 25 of those is 10MB of repository for no visible gain, since
#    Instagram re-encodes to JPEG on upload anyway. The palette pass takes them
#    to roughly 280KB with no banding you can see at feed size.
set -e
mkdir -p out/flyers
FRAME=$(node -e 'console.log(require("fs").readFileSync("src/social/Flyers.tsx","utf8").match(/FLYER_FRAME = (\d+)/)[1])')
node -e '
  const s = require("fs").readFileSync("src/social/Flyers.tsx", "utf8");
  const ids = [...s.matchAll(/^    id: .(mea-[a-z0-9-]+).,$/gm)].map((m) => m[1]);
  ids.forEach((id, i) => console.log(`${i} ${id}`));
' | while read -r i id; do
  png="out/flyers/$id.png"
  npx remotion still src/index.ts "Flyer-$i" "$png" --frame="$FRAME" --log=error --overwrite
  ffmpeg -y -loglevel error -i "$png" -vf "palettegen=max_colors=256:stats_mode=single" "out/flyers/.pal.png"
  ffmpeg -y -loglevel error -i "$png" -i "out/flyers/.pal.png" -lavfi "paletteuse=dither=sierra2_4a" "out/flyers/.q.png"
  mv "out/flyers/.q.png" "$png"
  echo "  $id  $(du -h "$png" | cut -f1)"
done
rm -f out/flyers/.pal.png
if [ "$1" = --publish ]; then
  cp out/flyers/*.png ../../apps/site/social/
  echo "published to apps/site/social/"
fi
