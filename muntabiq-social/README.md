# MUNTABIQ social motion posts

Remotion project for MUNTABIQ (منطبق) social posts. Every video is registered twice with the same timeline:

- `<Id>-Reel`: 1080×1920 (9:16). The bottom 300 px stay clear of key text for the app UI.
- `<Id>-Square`: 1080×1080 (1:1) for X.

All videos run at 30 fps and keep text 90 px from each edge.

## Commands

```console
npm i
npm run dev                                   # Remotion Studio
npx remotion render Sample-Reel out/Sample-Reel.mp4
npx remotion render Sample-Square out/Sample-Square.mp4
```

If the renderer's browser can't reach Google Fonts, prefix the command with `REMOTION_LOCAL_FONTS=1`. This loads the same Almarai and Barlow files from `public/fonts`.

## Files to place in `public/`

| File | Used for | If missing |
| --- | --- | --- |
| `sx-mark-green.svg` | Corner mark, top-left on white scenes | "SX" text placeholder |
| `muntabiq-logo-white.png` | Centre of the end card | «منطبق / MUNTABIQ» text placeholder |
| `music/background.mp3` | Optional background music (volume 0.3, fades out at the end) | Silent |

## Where things live

- `src/texts.ts`: every on-screen string. Edit wording here only.
- `src/brand.ts`: Brand v3 colours, fonts and motion settings.
- `src/format.tsx`: Reel and Square sizes, safe areas and type scale.
- `src/components/`: shared pieces (end card, corner mark, pattern layer, music slot, white scene, reveal animation).
- `src/videos/<name>/`: one folder per video, one component per scene, plus the timeline.
- `src/Root.tsx`: add each new video to `VIDEOS`, and it registers as `<Id>-Reel` and `<Id>-Square`.

`Sample` is a placeholder video for previewing the system. Its text is in `SAMPLE` in `texts.ts`.
