import type { AnimeScene, LyricLine } from "./types";

export const FPS = 30;
export const MUSIC_FILE = "anime-clip/audio/Young Girl A (Tradução + Letra_Legenda) - Gabii (youtube).mp3";
export const VIDEO_DURATION_SECONDS = 240;

// Character bible: paste this unchanged at the beginning of every AI prompt.
export const CHARACTER_BIBLE = `Recurring protagonist: Ren, 19-year-old Japanese man, slender athletic build, oval face, expressive amber-gold eyes, short tousled black hair with one silver fringe over the right eyebrow, small crescent scar beneath left eye, charcoal high-collar jacket with a thin cobalt-blue lining, black shirt, dark fitted trousers, weathered brown wristband on left wrist. Keep the exact same face, eyes, hair, age, body and outfit in every scene.`;
export const NEGATIVE_PROMPT = "text, letters, subtitles, watermark, logo, low resolution, blurry, deformed face, bad anatomy, malformed hands, extra fingers, misaligned eyes, different character, changed hair, inconsistent clothes, wrong proportions, cluttered composition, 3D render, photorealistic, generic art";

const scenes: Omit<AnimeScene, "start">[] = [
  { id:"01", title:"INTRO — THE LAST TRAIN", duration:20, lyricNote:"[Replace with opening/instrumental lyric]", visual:"A rain-washed coastal city at blue hour. Ren stands alone on an elevated train platform, holding a small pendant as a distant train light approaches.", prompt:"wide establishing shot of a rain-washed coastal Japanese city at blue hour, Ren on an elevated platform holding a small pendant, distant train headlights, mist, drifting rain, wind lifting his silver fringe, cinematic modern Japanese anime film, detailed architecture, cold cyan and violet light, 16:9", shot:"Plano aberto, câmera alta", camera:"Lento push-in de 8%", emotion:"Mistério e saudade", transition:"Dissolve through train light", asset:"anime-clip/scene-01/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"02", title:"VERSE I — THE PROMISE", duration:20, lyricNote:"[Replace with verse 1 line]", visual:"Ren remembers offering the pendant to a girl beneath a summer festival lantern arch; only her silhouette is shown, preserving a future reveal.", prompt:"medium two-shot, Ren offering a small silver pendant to a young woman seen in soft silhouette beneath summer festival lanterns, warm paper lantern glow against night sky, intimate emotional anime film frame, floating dust and wind, 16:9", shot:"Plano médio lateral", camera:"Travelling suave da esquerda", emotion:"Ternura e promessa", transition:"Match cut: pendant in hand", asset:"anime-clip/scene-02/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"03", title:"VERSE I — EMPTY STREETS", duration:20, lyricNote:"[Replace with verse 1 continuation]", visual:"Back in the present, Ren walks through an empty neon street, his reflection split by puddles, searching for a familiar light.", prompt:"rear tracking shot of Ren walking alone through an empty neon Tokyo side street after rain, fragmented reflection in puddles, cobalt and magenta signs, jacket moving in wind, melancholic modern anime cinematography, shallow depth of field, 16:9", shot:"Perspectiva por trás", camera:"Câmera acompanha Ren", emotion:"Solidão e busca", transition:"Rain wipe", asset:"anime-clip/scene-03/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"04", title:"PRE-CHORUS — THE SIGNAL", duration:20, lyricNote:"[Replace with pre-chorus]", visual:"The pendant begins to glow; wind and rain intensify around Ren as he raises his eyes toward the sea.", prompt:"emotional close-up of Ren's amber-gold eyes and left hand clutching a glowing silver pendant, rain suspended in the air, hair and cobalt-lined jacket swept by violent wind, strong contrast, luminous blue reflections, dramatic anime film, 16:9", shot:"Close-up / extreme close-up", camera:"Dolly-in acelerando", emotion:"Tensão e despertar", transition:"Flash of cobalt light", asset:"anime-clip/scene-04/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"05", title:"CHORUS — RUN TO THE HORIZON", duration:20, lyricNote:"[Replace with chorus]", visual:"Ren runs across a flooded railway bridge toward a glowing horizon; light breaks through storm clouds like a path.", prompt:"epic low-angle wide shot of Ren running across a flooded railway bridge toward a radiant ocean horizon, storm clouds opening with gold and cobalt rays, spray, flying coat, enormous scale, triumphant modern Japanese anime movie, dramatic cinematic lighting, 16:9", shot:"Plano aberto, câmera baixa", camera:"Travelling frontal rápido", emotion:"Determinação e libertação", transition:"White bloom", asset:"anime-clip/scene-05/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"06", title:"VERSE II — WHAT REMAINS", duration:20, lyricNote:"[Replace with verse 2]", visual:"At an abandoned seaside observatory, Ren finds a wall of faded photographs and one missing space where a memory should be.", prompt:"medium shot in an abandoned seaside observatory, Ren studying a wall of faded photographs with one empty torn space, moonlight through cracked glass, dust motes, textured melancholy, cinematic modern anime film, 16:9", shot:"Plano médio com cenário", camera:"Pan lento para o vazio", emotion:"Perda e revelação", transition:"Focus pull into photo", asset:"anime-clip/scene-06/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"07", title:"PRE-CHORUS II — CHOOSE", duration:20, lyricNote:"[Replace with pre-chorus 2]", visual:"Ren's hand hovers over the pendant. In its reflection, the girl reaches from a different time across the glass.", prompt:"symbolic extreme close-up of Ren's hand and glowing pendant reflected in cracked observatory glass, a young woman's hand reaching from the reflected world, rain trails, amber and blue light, intense anime cinematic detail, 16:9", shot:"Detalhe de mãos e olhos", camera:"Rack focus entre reflexo e Ren", emotion:"Conflito e esperança", transition:"Glass shimmer", asset:"anime-clip/scene-07/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"08", title:"CHORUS II — THE WORLD OPENS", duration:20, lyricNote:"[Replace with second chorus]", visual:"The observatory transforms into a field of luminous blue flowers above the city; Ren and the girl stand apart, connected by a stream of light.", prompt:"grand wide aerial shot, ruined seaside observatory transformed into a field of luminous cobalt flowers above a sleeping city, Ren and the same young woman standing apart connected by a ribbon of light, wind, starry sky, breathtaking modern Japanese anime movie, 16:9", shot:"Plano aberto aéreo", camera:"Orbit lento e ascendente", emotion:"Reencontro e expansão", transition:"Petals fill frame", asset:"anime-clip/scene-08/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"09", title:"BRIDGE — LETTING GO", duration:20, lyricNote:"[Replace with bridge]", visual:"At sunrise, the girl fades gently into drifting petals while Ren smiles through tears, accepting the goodbye.", prompt:"contemplative close medium shot at sunrise, Ren smiling through tears as the same young woman softly dissolves into glowing flower petals, warm peach sky, gentle wind, rain ending, deeply emotional anime film, cinematic shallow depth of field, 16:9", shot:"Plano médio íntimo", camera:"Quase estática, slow drift", emotion:"Aceitação e amor", transition:"Fade through petals", asset:"anime-clip/scene-09/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"10", title:"CLIMAX — LIGHT BEYOND THE STORM", duration:20, lyricNote:"[Replace with climax lyric]", visual:"Ren releases the pendant over the ocean; it becomes a vast column of dawn light that clears the storm and restores color to the city.", prompt:"ultimate epic anime movie composition, low angle of Ren at a cliff above the ocean releasing a silver pendant into a colossal column of dawn light, storm breaking apart, city below awakening in color, hair and jacket in fierce wind, emotional extreme expression, particles and cinematic rays, 16:9", shot:"Plano aberto épico, câmera baixa", camera:"Crane up grandioso", emotion:"Transformação e catarse", transition:"Golden flare", asset:"anime-clip/scene-10/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"11", title:"FINAL CHORUS — WALK FORWARD", duration:20, lyricNote:"[Replace with final chorus]", visual:"Ren crosses the now-sunlit bridge with quiet confidence. The pendant's blue lining remains as a memory, but his gaze is forward.", prompt:"cinematic wide shot of Ren walking confidently across the same railway bridge in clear golden morning, calm ocean, subtle cobalt light along his jacket, city alive in distance, wind and birds, resolved modern Japanese anime film, 16:9", shot:"Plano aberto lateral", camera:"Travelling paralelo sereno", emotion:"Vitória serena", transition:"Slow dissolve", asset:"anime-clip/scene-11/visual.png", assetKind:"image", hasVisualAsset:true },
  { id:"12", title:"OUTRO — THE HORIZON", duration:20, lyricNote:"[Replace with outro/instrumental lyric]", visual:"Ren becomes a small figure on a sunlit cliff as the camera pulls far back over the endless ocean; fade to black.", prompt:"final ultra wide anime film shot, Ren a small solitary figure on a sunlit coastal cliff facing an endless sparkling ocean, moving grass and birds, peaceful clouds, beautiful cinematic conclusion, clean lower-screen negative space for subtitles, 16:9", shot:"Plano aberto extremo", camera:"Pull-back lento até fade", emotion:"Conclusão e paz", transition:"Fade para preto", asset:"anime-clip/scene-12/visual.png", assetKind:"image", hasVisualAsset:true },
];

export const SCENES: AnimeScene[] = scenes.reduce<AnimeScene[]>((all, scene) => {
  const start = all.reduce((sum, item) => sum + item.duration, 0);
  all.push({ ...scene, start }); return all;
}, []);

// Timings derived from vocal-activity analysis of the audio
// (scripts/build_lyric_timing.py) plus gap-filling so subtitles run
// CONTINUOUSLY through the sung region (~20s-220s). Only the instrumental
// intro (0-20s) and outro (220-240s) are silent. The TEXT is original
// Portuguese narration written for this project — the real "Young Girl A"
// lyrics are copyrighted and were NOT transcribed. To use licensed lyrics,
// fill `original` (sung line) and `portuguese` (authorized translation).
export const LYRICS: LyricLine[] = [
  { start: 20.0, end: 22.61, original: "", portuguese: "A cidade chora em azul…" },
  { start: 22.61, end: 24.71, original: "", portuguese: "Sob as lanternas do verão" },
  { start: 24.71, end: 26.59, original: "", portuguese: "você sorriu e o mundo parou" },
  { start: 26.59, end: 30.21, original: "", portuguese: "um pingente de prata na minha mão" },
  { start: 30.21, end: 32.03, original: "", portuguese: "era tudo que eu tinha pra te dar" },
  { start: 32.03, end: 35.65, original: "", portuguese: "você prometeu voltar" },
  { start: 35.65, end: 37.61, original: "", portuguese: "quando a última lanterna apagasse" },
  { start: 37.61, end: 39.49, original: "", portuguese: "eu guardei suas palavras" },
  { start: 39.49, end: 44.97, original: "", portuguese: "como se guarda fogo no peito" },
  { start: 44.97, end: 46.79, original: "", portuguese: "Agora as ruas estão vazias" },
  { start: 46.79, end: 50.41, original: "", portuguese: "e os neons não te lembram" },
  { start: 50.41, end: 56.81, original: "", portuguese: "procuro em cada reflexo" },
  { start: 56.81, end: 65.45, original: "", portuguese: "a luz que era sua" },
  { start: 66.23, end: 67.61, original: "", portuguese: "O pingente desperta" },
  { start: 67.61, end: 70.41, original: "", portuguese: "e eu sigo te procurando" },
  { start: 70.41, end: 73.61, original: "", portuguese: "a chuva trava no ar" },
  { start: 73.61, end: 76.54, original: "", portuguese: "o silêncio cresce em mim" },
  { start: 76.54, end: 79.47, original: "", portuguese: "antes do céu se abrir" },
  { start: 79.47, end: 81.41, original: "", portuguese: "e o mundo inteiro escuta" },
  { start: 81.41, end: 83.23, original: "", portuguese: "Corre, atravessa a chuva" },
  { start: 83.23, end: 85.07, original: "", portuguese: "deixa o medo pra trás" },
  { start: 85.07, end: 86.61, original: "", portuguese: "a ponte invade o mar" },
  { start: 86.61, end: 88.95, original: "", portuguese: "e o céu se rasga em ouro" },
  { start: 88.95, end: 91.59, original: "", portuguese: "respira fundo comigo" },
  { start: 91.59, end: 94.23, original: "", portuguese: "o horizonte chama por nós" },
  { start: 94.23, end: 96.11, original: "", portuguese: "eu vou te encontrar" },
  { start: 96.11, end: 97.65, original: "", portuguese: "do outro lado da tempestade" },
  { start: 97.65, end: 99.45, original: "", portuguese: "nem que o mundo caia" },
  { start: 99.45, end: 101.73, original: "", portuguese: "eu corro até você" },
  { start: 101.73, end: 103.99, original: "", portuguese: "No observatório abandonado" },
  { start: 103.99, end: 105.95, original: "", portuguese: "retratos que o sal apagou" },
  { start: 105.95, end: 107.81, original: "", portuguese: "um espaço vazio na parede" },
  { start: 107.81, end: 111.43, original: "", portuguese: "onde a nossa história deveria estar" },
  { start: 111.43, end: 113.27, original: "", portuguese: "o que sobrou de nós?" },
  { start: 113.27, end: 116.85, original: "", portuguese: "luar, poeira e vidro" },
  { start: 116.85, end: 120.49, original: "", portuguese: "e o eco da sua voz" },
  { start: 120.49, end: 123.31, original: "", portuguese: "No reflexo do vidro quebrado" },
  { start: 123.31, end: 124.91, original: "", portuguese: "sua mão atravessa o tempo" },
  { start: 124.91, end: 129.55, original: "", portuguese: "eu poderia segurar você" },
  { start: 129.55, end: 133.01, original: "", portuguese: "e travar o tempo só pra mim" },
  { start: 133.01, end: 136.53, original: "", portuguese: "ou aprender a soltar" },
  { start: 136.53, end: 138.43, original: "", portuguese: "escolher também é perder" },
  { start: 138.43, end: 140.17, original: "", portuguese: "e eu já perdi demais" },
  { start: 140.17, end: 143.32, original: "", portuguese: "quando tudo parece perdido" },
  { start: 143.32, end: 146.47, original: "", portuguese: "a música recomeça" },
  { start: 146.47, end: 147.79, original: "", portuguese: "O mundo floresce em azul" },
  { start: 147.79, end: 150.77, original: "", portuguese: "uma ponte de luz nos une" },
  { start: 151.41, end: 152.87, original: "", portuguese: "se o tempo é uma parede" },
  { start: 152.87, end: 155.39, original: "", portuguese: "o amor é a passagem" },
  { start: 155.39, end: 158.04, original: "", portuguese: "não olhe para trás" },
  { start: 158.04, end: 160.69, original: "", portuguese: "o novo dia vem chegando" },
  { start: 160.69, end: 162.23, original: "", portuguese: "No amanhecer mais manso" },
  { start: 162.23, end: 164.39, original: "", portuguese: "o vento acalma a dor" },
  { start: 164.39, end: 166.03, original: "", portuguese: "você vira pétalas de luz" },
  { start: 166.03, end: 172.07, original: "", portuguese: "eu sorrio entre lágrimas" },
  { start: 172.07, end: 174.43, original: "", portuguese: "entre o que fui e o que serei" },
  { start: 174.43, end: 176.79, original: "", portuguese: "a ponte se ilumina" },
  { start: 176.79, end: 179.23, original: "", portuguese: "porque amar é libertar" },
  { start: 179.23, end: 180.85, original: "", portuguese: "adeus é só até logo" },
  { start: 180.85, end: 182.43, original: "", portuguese: "Solto o pingente no mar" },
  { start: 182.43, end: 184.15, original: "", portuguese: "e a luz explode em dourado" },
  { start: 184.15, end: 189.35, original: "", portuguese: "a tempestade se desfaz" },
  { start: 189.35, end: 191.65, original: "", portuguese: "um último suspiro de tempestade" },
  { start: 191.65, end: 193.95, original: "", portuguese: "e então — a luz" },
  { start: 193.95, end: 196.45, original: "", portuguese: "a cidade acorda em cor" },
  { start: 196.45, end: 198.93, original: "", portuguese: "tudo o que perdemos" },
  { start: 198.93, end: 201.17, original: "", portuguese: "vira o sol nascente" },
  { start: 201.17, end: 204.31, original: "", portuguese: "ainda posso te ouvir" },
  { start: 204.31, end: 207.45, original: "", portuguese: "no som das ondas voltando" },
  { start: 207.45, end: 210.58, original: "", portuguese: "levo você comigo" },
  { start: 210.58, end: 213.72, original: "", portuguese: "em cada passo pra frente" },
  { start: 213.72, end: 216.86, original: "", portuguese: "o horizonte é nosso" },
  { start: 216.86, end: 220.0, original: "", portuguese: "e finalmente — em paz" },
];

// Single background image for the whole video (user request: one photo,
// subtitle-focused). Swap this path to change the backdrop.
export const SINGLE_IMAGE = "anime-clip/character-reference.png";
