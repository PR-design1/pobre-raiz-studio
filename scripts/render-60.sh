#!/usr/bin/env bash
# D25 — refaz episódios já prontos (montados a 30 qps) em 60 qps com desfoque de movimento.
# Uso: scripts/render-60.sh ID [ID...]   (ex.: EP003 CAUSOS001)
# Para cada ID: duas passadas da composição <ID>S60 (off 0 e off 0,5 quadro) em paralelo, intercaladas pelo
# ffmpeg em 60 qps; o áudio é copiado do final já masterizado (renders/ID/ID_final_*.mp4), sem mexer no som.
set -euo pipefail
export REMOTION_BROWSER_EXECUTABLE=${REMOTION_BROWSER_EXECUTABLE:-/opt/pw-browsers/chromium}
TMP=${TMP60:-/tmp/render60}; mkdir -p "$TMP"
BUNDLE="$TMP/bundle"
npx remotion bundle --out-dir="$BUNDLE" >/dev/null
for ID in "$@"; do
  SRC=""
  for c in renders/$ID/${ID}_final_vertical.mp4 renders/$ID/${ID}_final_horizontal.mp4; do [ -f "$c" ] && { SRC=$c; break; }; done
  [ -n "$SRC" ] || { echo "[$ID] sem final de 30 qps"; continue; }
  OUT="${SRC%.mp4}_60fps.mp4"
  echo "[$ID] início $(date +%H:%M:%S)"
  for o in 0 0.5; do
    npx remotion render "$BUNDLE" ${ID}S60 "$TMP/${ID}_$o.mp4" --props="{\"off\":$o}" --concurrency=1 --muted --crf=12 >"$TMP/${ID}_$o.log" 2>&1 &
  done
  wait
  ffmpeg -loglevel error -y -i "$TMP/${ID}_0.mp4" -i "$TMP/${ID}_0.5.mp4" -i "$SRC" \
    -filter_complex "[0:v]setpts=(2*N)/(60*TB)[a];[1:v]setpts=(2*N+1)/(60*TB)[b];[a][b]interleave[v]" \
    -map "[v]" -map 2:a -r 60 -fps_mode cfr -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUT"
  rm -f "$TMP/${ID}_0.mp4" "$TMP/${ID}_0.5.mp4"
  python3 - "$OUT" "$SRC" <<'PY'
import subprocess, sys, numpy as np
out, src = sys.argv[1], sys.argv[2]
dur = lambda f: float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
w, h = 96, 54
raw = subprocess.run(['ffmpeg','-loglevel','error','-i',out,'-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(float)
m = fr.mean(axis=(1, 2)); black = int((m < 8).sum())
d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
flick = int(sum(1 for i in range(1, len(d)) if d[i-1] > 25 and d[i] > 25 and abs(m[i+1] - m[i-1]) < 4))
print(f'QA {out}: {len(fr)} quadros, {dur(out):.2f}s (original {dur(src):.2f}s), pretos={black}, piscadas={flick}')
PY
  echo "[$ID] fim $(date +%H:%M:%S)"
done
