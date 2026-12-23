#!/bin/bash
# 사용: sheet.sh 영상.mp4 저장.png — 1.6초마다 한 장씩 모아 봄
ffmpeg -v error -y -i "$1" -vf "fps=1/1.6,scale=300:-1,tile=8x2" -frames:v 1 "$2"
