#!/bin/bash
# Tindih klip produk (Double-Lact) ke dalam .frame scene 6 & 9, selepas render biasa.
#   cd videos && node render.js 30-tambah-susu-double-lact 30-tambah-susu-double-lact/final.wav
#   mv output/30-tambah-susu-double-lact.mp4 /tmp/base30.mp4 && bash 30-tambah-susu-double-lact/tindih-klip.sh /tmp/base30.mp4
set -e
cd "$(dirname "$0")"
BASE="$1"; T=$(mktemp -d)
python3 -c "
from PIL import Image, ImageDraw
m=Image.new('L',(470,836),0); ImageDraw.Draw(m).rounded_rectangle([0,0,469,835],radius=40,fill=255); m.save('$T/mask.png')"
# scene 6 (32.4–44.4): kotak depan (0–4.45) + buka sachet (10.5–15.0) + belakang kotak/label (IMG_1329 0.3–3.4)
ffmpeg -loglevel error -y -i klip/IMG_1328.mov -i klip/IMG_1329.mov -loop 1 -i $T/mask.png -filter_complex "
 [0:v]trim=0:4.45,setpts=PTS-STARTPTS,scale=470:836,fps=30,format=rgba[a1];
 [0:v]trim=10.5:15.0,setpts=PTS-STARTPTS,scale=470:836,fps=30,format=rgba[a2];
 [1:v]trim=0.3:3.4,setpts=PTS-STARTPTS,scale=470:836,fps=30,format=rgba[a3];
 [a1][a2][a3]concat=n=3:v=1:a=0[c];[2:v]format=gray[m];
 [c][m]alphamerge,fade=in:st=0:d=0.3:alpha=1,fade=out:st=11.7:d=0.3:alpha=1" -t 12.0 -an -c:v qtrle $T/a.mov
# scene 9 (58.9–61.75): kotak depan
ffmpeg -loglevel error -y -ss 0.5 -i klip/IMG_1328.mov -loop 1 -i $T/mask.png -filter_complex "[0:v]scale=470:836,fps=30,format=rgba[v];[1:v]format=gray[m];[v][m]alphamerge,fade=in:st=0:d=0.3:alpha=1,fade=out:st=2.55:d=0.3:alpha=1" -t 2.85 -an -c:v qtrle $T/b.mov
ffmpeg -loglevel error -y -i "$BASE" -itsoffset 32.4 -i $T/a.mov -itsoffset 58.9 -i $T/b.mov \
  -filter_complex "[0:v][1:v]overlay=267:390:eof_action=pass[a];[a][2:v]overlay=267:390:eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 0:a -c:v libx264 -crf 18 -preset medium -c:a copy -movflags +faststart ../output/30-tambah-susu-double-lact.mp4
rm -rf $T
