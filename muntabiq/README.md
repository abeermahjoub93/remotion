# MUNTABIQ (منطبق) social motion posts

Remotion 4 + TypeScript. Every video is registered once and becomes two
compositions with the same timeline: `<Id>-Reel` (1080×1920) and
`<Id>-Square` (1080×1080), 30 fps.

```bash
npm install
npm run dev            # Remotion Studio
npm run render:demo    # out/Demo-Reel.mp4, out/Demo-Square.mp4 + out/check/<CompositionId>/*.png
```

Renders are H.264, CRF 18, yuv420p (BT.709, limited range). Each render also
saves key-frame stills, plain and with safe-area guides (`*-guides.png`).

## Where things live

| Path | What |
| --- | --- |
| `src/theme.ts` | Brand colours, formats and safe areas, type scale, motion constants, asset file names |
| `src/texts.ts` | **All** on-screen strings, grouped per video |
| `src/fonts.ts` | Almarai 400/800 + Barlow 700 via `@remotion/google-fonts` (render waits for them) |
| `src/registerVideo.tsx` | `registerVideo(id, Component, durationInFrames)` → Reel + Square, optional `music` prop |
| `src/components/` | `EndCard`, `Pattern`, `CornerMark`, `SafeArea`/`SafeGuides`, `RevealWords`/`RevealLine`/`ArabicText`, `RtlWipe`/`AccentRule`, `useFormat`, `useEntrance` |
| `src/videos/<Id>/` | One component per scene, `meta.ts` (duration + key frames for stills) |
| `src/videos/registry.ts` | List of video metas used by the render script |
| `scripts/render.ts` | Renders both formats and the check stills |

## Adding a video

1. `src/texts.ts`: add a `<Id>: {...}` group.
2. `src/videos/<Id>/meta.ts` (duration, key frames), scenes, and `index.tsx` ending with
   `<Sequence from={duration - END_CARD_FRAMES}><EndCard line={texts.<Id>.endCardLine} /></Sequence>`.
3. Add the meta to `src/videos/registry.ts` and `registerVideo(...)` in `src/Root.tsx`.
4. Add `"render:<id>": "tsx scripts/render.ts <Id>"` to `package.json`.

## Arabic text

`ArabicText`, `RevealLine` and `RevealWords` set `direction: rtl`, never letter-space,
and animate whole words or whole lines only. English words and numbers are merged into
isolated `<bdi>` runs in Barlow 700, so mixed lines keep their order. The render fails if a
string has Arabic-Indic digits, tatweel, or «الامتثال».

## Music

Pass `--props='{"music":"track.mp3"}'` (a file in `/public` or an https URL). Played at volume 0.3.

## Missing brand files

Set in `theme.assets`. Until they are added, the component renders nothing:

- `sx-mark-green.svg`, the corner mark (`CornerMark`)
- the brand angular pattern (`Pattern`)

## Rendering behind a restricted network

If Chrome Headless Shell cannot be downloaded, point the script at a local Chrome:
`REMOTION_BROWSER_EXECUTABLE=/path/to/chrome npm run render:demo`.
