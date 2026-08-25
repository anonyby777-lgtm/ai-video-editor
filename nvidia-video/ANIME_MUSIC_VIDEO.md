# Anime Music Video — editable Remotion composition

`AnimeMusicVideo` is a 1920×1080 / 30 fps, 12-scene anime music-video scaffold. It is deliberately **asset- and lyric-neutral**: no unlicensed audio, lyrics, or generated visual material has been bundled.

## Execution status (2026-08-25)

### v3 — imagem única + legenda em foco (2026-08-25)
- **Uma única imagem** no vídeo inteiro (`SINGLE_IMAGE` em `storyboard.ts`, padrão: `character-reference.png`) com zoom contínuo lento e gradiente de legibilidade na base — trocar o fundo é uma linha.
- **Legenda maior** (Bebas ~78px, modo karaokê de linha única) com sombra reforçada e gradiente escuro atrás.
- **Sem buracos**: as lacunas da região cantada foram preenchidas — 73 linhas com cobertura contínua de ~20s a 220s. Só o intro instrumental (0–20s) e o outro (220–240s) ficam sem legenda (nada é cantado ali).

- ✅ All 12 scene visuals are in place, executed from the storyboard prompts (`CHARACTER_BIBLE` + scene prompt + `NEGATIVE_PROMPT`). Scenes 01–07, 09, 12 already had visuals; scenes **08, 10, 11 were generated** (using the character reference + related scenes as continuity references) and placed at their own `scene-XX/visual.png` paths — the storyboard `asset` entries were fixed accordingly.
- ✅ Offline render pipeline: Google Fonts is unreachable here, so `Cinzel`/`Bebas Neue` are now bundled locally via `@fontsource`, and the browser comes from `@sparticuz/chromium` (`npm run setup:browser`, then `npm run render:anime` → `video/anime_music_video.mp4`). `NvidiaHistoryV2/V3` no longer fetch `Noto Sans SC` at bundle-evaluation time.
- ✅ **Sincronização (v2)**: legendas agora seguem a análise de atividade vocal do áudio (`scripts/build_lyric_timing.py`): pyin em duas bandas (200-800Hz e 500-1600Hz, com band-pass que remove o baixo), segmentação com histerese, divisão em frases nos dips de respiração e fusão de fragmentos curtos. São **51 frases** (~137s cantados): as legendas aparecem **somente quando há canto** — nada no intro instrumental (0-18s), nos breakes (74-79s, 89-94s, 140-146s, 158-160s, 190-194s) nem no outro instrumental (220-240s).
- ⚠️ **Letra/tradução**: o TEXTO das legendas é narração original em português escrita para este projeto (uma linha por frase cantada, seguindo o arco das 12 cenas). A letra real de "Young Girl A" é protegida por direitos autorais e **não foi transcrita nem traduzida** — para usar a letra licenciada, preencha `original` (linha cantada) e `portuguese` (tradução autorizada) em `src/anime-clip/storyboard.ts`, mantendo os timings.
- ⚠️ **Lyrics**: the real "Young Girl A" lyrics are copyrighted and were **not** transcribed. `LYRICS` currently shows the scene title plus an original Portuguese narration line (written for this project — free to replace). To use the actual lyrics, obtain authorization and paste each licensed line + timestamps into `src/anime-clip/storyboard.ts`.
- ⚠️ The bundled audio is a copyrighted song (user-provided). Use the rendered video for personal use only.

## Quick start

```bash
cd nvidia-video
npm install
npm run studio:anime
# Select AnimeMusicVideo in Remotion Studio
npm run render:anime
```

## Edit in this order

1. The supplied audio is connected at `public/anime-clip/audio/Young Girl A (Tradução + Letra_Legenda) - Gabii (youtube).mp3` and `HAS_MUSIC_ASSET` is enabled in `src/anime-clip/AnimeMusicVideo.tsx`.
2. Generate one 16:9 visual per scene using the exact `CHARACTER_BIBLE`, scene prompt, and `NEGATIVE_PROMPT` in `src/anime-clip/storyboard.ts`. Put it at the scene's `asset` path.
3. Set that scene's `hasVisualAsset: true`. For motion clips use an `.mp4` path and `assetKind: "video"`.
4. Replace every entry in `LYRICS` with the authorized original lyric, Portuguese translation, and precise timestamps. Adjust each scene's `duration`; update `VIDEO_DURATION_SECONDS` and the config duration together if the song is not 240 seconds.

The scene folders contain `.gitkeep` files so the expected asset layout is visible. The composition uses an elegant separate subtitle overlay — images must never contain text.

## Continuity

The protagonist is **Ren**. Copy `CHARACTER_BIBLE` verbatim into every visual-generation prompt. The storyboard holds all twelve narrative beats, camera language, emotion, transition, and reserved lower-screen subtitle area. It is written as a safe initial interpretation until the actual licensed lyric/timecode is supplied.
