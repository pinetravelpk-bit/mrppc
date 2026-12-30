#!/bin/bash
# Voice, then every video, one at a time. Finished files are skipped, so it is safe to run again.
cd "$(dirname "$0")"; export STUDIO_WORK=${STUDIO_WORK:-$PWD/work}; export TMP=$STUDIO_WORK/tmp TEMP=$STUDIO_WORK/tmp; mkdir -p "$TMP"
IDS=$(node -e "import('./tiktok.mjs').then(m=>console.log(m.ORDER.join(' ')))")
for p in 1 2 3; do node speak.mjs 2>&1 | tail -1 | cut -c1-200 && [ "${PIPESTATUS[0]}" = 0 ] && break; done
for p in 1 2 3; do for i in $IDS; do for v in web tiktok; do [ -f "$STUDIO_WORK/dist/$v/$i.mp4" ] && continue
  timeout 900 node render.mjs film $i $v 2>&1 | grep -E "MB in|Error|ENOSPC" | cut -c1-200; rm -rf "$STUDIO_WORK"/chrome-* 2>/dev/null; done; done; done
echo "web $(ls $STUDIO_WORK/dist/web/*.mp4 | wc -l) tiktok $(ls $STUDIO_WORK/dist/tiktok/*.mp4 | wc -l)"
