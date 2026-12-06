#!/bin/sh
# Re-cut every feature card in apps/site/social from the films they are stills
# of, using the map in cards.json. Run this after ANY copy change to a film:
# the cards do not re-render themselves, and twice now they have been left
# showing words the films no longer say.
#
#   sh render-cards.sh            render to out/cards/
#   sh render-cards.sh --publish  render, then copy over apps/site/social/
set -e
mkdir -p out/cards
node -e '
  const m = require("./cards.json");
  for (const [name, c] of Object.entries(m.cards)) {
    console.log(`${c.composition}-${m.format} ${c.frame} ${name}`);
  }
' | while read -r comp frame name; do
  npx remotion still src/index.ts "$comp" "out/cards/$name" --frame="$frame" --log=error --overwrite
  echo "  $name  <- $comp @ $frame"
done
if [ "$1" = --publish ]; then
  cp out/cards/*.png ../../apps/site/social/
  echo "published to apps/site/social/"
fi
