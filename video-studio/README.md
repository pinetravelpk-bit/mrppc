# MrPPC.pk video studio

Makes the explainer videos on free, offline tools: canvas drawing in Chrome, Kokoro voice (Apache-2.0), our own generated music, ffmpeg.

- `topics.mjs`, `blogs.mjs`: scripts. `web` is the website version (1920x1080), `tt` the TikTok version (1080x1920).
- `engine.js`, `sigs.js`: layout and animated drawings. `voice.mjs`, `music.mjs`: sound. `render.mjs`: output.

```
npm install
STUDIO_WORK=./work node speak.mjs google-ads                 # voice (cached)
STUDIO_WORK=./work node render.mjs film google-ads both      # both videos
STUDIO_WORK=./work node publish.mjs                          # posters and lib/videos.json
scp work/dist/web/*.{mp4,webp,vtt} VPS:/var/www/mrppc/media/ # then deploy the site
```

On Windows keep STUDIO_WORK and STUDIO_CACHE paths short: the voice model cannot load from paths over 260 characters.
Set FORCE=1 to render again. New voice text is generated automatically; add odd pronunciations to `SAY` in `voice.mjs`.
