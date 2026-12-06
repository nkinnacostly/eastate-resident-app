#!/bin/sh
# Render the intro and the five W's, 30fps, H.264.
#   sh render-all.sh               9:16 for Reels and TikTok -> out/9x16/
#   FORMAT=4x5 sh render-all.sh    4:5 for feed posts        -> out/4x5/
#   sh render-all.sh carousel      the AGM carousel stills   -> out/carousel/
# Pass composition ids to render only those, e.g. `sh render-all.sh Intro`.
set -e

# The carousel is stills, not video, so it takes its own path out of here.
if [ "$1" = carousel ]; then
  mkdir -p out/carousel
  for i in 0 1 2 3 4 5 6; do
    npx remotion still src/index.ts "AGM-$i" "out/carousel/agm-$i.png" --frame=0 --log=error --overwrite
  done
  exit 0
fi

format=${FORMAT:-9x16}
case $format in
  9x16) suffix= ;; 4x5) suffix=-4x5 ;;
  *) echo "unknown format: $format (9x16 or 4x5)" >&2; exit 1 ;;
esac
mkdir -p "out/$format"
for id in ${*:-Intro Who What Why Where When Swing GateCall Offline GroupCode}; do
  case $id in
    Intro) n=00 ;; Who) n=01 ;; What) n=02 ;; Why) n=03 ;; Where) n=04 ;; When) n=05 ;;
    # The five second loop. 9:16 only: it is built around a vertical arm.
    Swing) n=20; [ "$format" = 9x16 ] || { echo 'Swing is 9:16 only' >&2; exit 1; } ;;
    # Instagram Reels. 9:16 only, and silent: trending audio is chosen in the
    # app at posting time and a baked-in bed would block it.
    GateCall) n=21; [ "$format" = 9x16 ] || { echo 'GateCall is 9:16 only' >&2; exit 1; } ;;
    Offline) n=22; [ "$format" = 9x16 ] || { echo 'Offline is 9:16 only' >&2; exit 1; } ;;
    GroupCode) n=23; [ "$format" = 9x16 ] || { echo 'GroupCode is 9:16 only' >&2; exit 1; } ;;
    *) echo "unknown composition: $id" >&2; exit 1 ;;
  esac
  name=$(echo "$id" | tr '[:upper:]' '[:lower:]')
  npx remotion render src/index.ts "$id$suffix" "out/$format/$n-$name.mp4" --codec=h264 --crf=18 --log=error
done
