#!/bin/bash
# Tindih klip produk (Mamz Oil) ke dalam .frame scene 7 & 10, selepas render biasa.
#   cd videos && node render.js 27-urut-perut-mamz 27-urut-perut-mamz/final.wav
#   mv output/27-urut-perut-mamz.mp4 /tmp/base27.mp4 && bash 27-urut-perut-mamz/tindih-klip.sh /tmp/base27.mp4
set -e
cd "$(dirname "$0")"
BASE="$1"; T=$(mktemp -d)
python3 -c "
from PIL import Image, ImageDraw
m=Image.new('L',(470,836),0); ImageDraw.Draw(m).rounded_rectangle([0,0,469,835],radius=40,fill=255); m.save('$T/mask.png')"
mk(){ ffmpeg -loglevel error -y -i "klip/$1" -loop 1 -i $T/mask.png -filter_complex "[0:v]scale=470:836,fps=30,format=rgba[v];[1:v]format=gray[m];[v][m]alphamerge,fade=in:st=0:d=0.3:alpha=1,fade=out:st=$2:d=0.3:alpha=1" -t $3 -an -c:v qtrle "$T/$4"; }
mk IMG_1323.mov 6.2 6.5 a.mov   # 42.95–49.45 s (scene 7)
mk IMG_1324.mov 2.2 2.5 b.mov   # 66.5–69.0 s (scene 10)
ffmpeg -loglevel error -y -i "$BASE" -itsoffset 42.95 -i $T/a.mov -itsoffset 66.5 -i $T/b.mov \
  -filter_complex "[0:v][1:v]overlay=267:390:eof_action=pass[a];[a][2:v]overlay=267:390:eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 0:a -c:v libx264 -crf 18 -preset medium -c:a copy -movflags +faststart ../output/27-urut-perut-mamz.mp4
rm -rf $T
