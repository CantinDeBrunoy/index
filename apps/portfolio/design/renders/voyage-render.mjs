// Rendu des scènes du voyage, servi en http local (l'avion .glb et la carte du monde
// se chargent par fetch, interdit en file://).
//   MODE=shot   → une image fixe par scène dans check/<scène>-shot.png (+ position du point cliquable)
//   MODE=encode → la boucle animée dans anim/<scène>-light-laiton.webp
// Scènes en arguments ; FRAME (shot), FRAMES / LOOP_MS (encode, sinon réglage par scène).
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, extname, normalize } from "node:path";
import { pathToFileURL } from "node:url";
import { fixAv1 } from "./av1c.mjs";

const dir = process.env.RENDER_DIR;
// sharp et playwright-core viennent du monorepo : le script tourne depuis le dossier de travail.
const sharp = createRequire(pathToFileURL(join(process.env.REPO_DIR, "apps/portfolio/package.json")))("sharp");
const { chromium } = createRequire(pathToFileURL(join(process.env.REPO_DIR, "package.json")))("playwright-core");
const MODE = process.env.MODE ?? "shot";
const ACCENT = 0xb08a4f;
const BG = {
  espace: "#0B0C14", depart: "#0B0C14", terre: "#10131C", avion: "#DCE9F0", ile: "#75B8B1", paris: "#DCE3EA", monuments: "#E0E8DA",
  route: "#F2DFD3", maison: "#F1E7DA", salon: "#F3D5B5", tonalliA: "#D8C2C6", tonalliB: "#D8C2C6", calendrier: "#D8C2C6",
  passeport: "#0E1018", dossiers: "#E6D5B8", bagage: "#121522", astronaute: "#0B0C14",
  "dossiers-ferme": "#E6D5B8",
  // « Au travail », sur la page À propos : le magasin, sur le rosé de la tournée.
  magasin: "#F0E2DA",
  "decollage-pied": "#0B0C14", "decollage-echelle": "#0B0C14", "decollage-trappe": "#0B0C14", "decollage-envol": "#0B0C14",
};
// Boucles plus longues là où un tour complet doit rester lent (le globe) : [images, durée, qualité].
// La carte du monde est riche en détails : 9 images/s et une qualité plus basse la gardent légère (2,1 Mo).
// Le passeport : le tampon s'encre, traverse, tamponne et revient ; 6 s pour que le geste reste posé.
// L'espace, l'avion et la route : 8 s plutôt que 4, pour que tout y bouge deux fois moins vite (2026-10-09).
// Le décollage (decollage-scenes.js) : deux boucles d'une seconde (le salut), la montée de 2,5 s, l'envol de 13,5 s
// (avec le tour de la planète).
// La Terre de l'espace et du globe : un tour en 24 s (EARTH_LAPS, voyage-scenes.js), trois cycles de 8 s du reste.
// Le globe passe à 6 images/s en WebP (un pas de 2,5°, la moitié d'avant) pour rester léger sur téléphone.
const LOOPS = {
  // Le magasin : 8 s, comme la route ; le caddie y fait un aller-retour.
  magasin: [96, 8000, 76],
  terre: [144, 24000, 45], passeport: [120, 6000, 72], espace: [360, 24000], avion: [120, 8000], route: [120, 8000],
  // L'île de Ceionia : 8 s, pour que le train, le moulin et les nuages restent lents.
  ile: [120, 8000],
  // Le départ : l'espace d'avant le décollage, sans la fusée (decollage-scenes.js).
  depart: [360, 24000],
  "decollage-pied": [24, 1000], "decollage-echelle": [60, 2500], "decollage-trappe": [24, 1000], "decollage-envol": [324, 13500],
};
// Les boucles de 24 s de la Terre, en vidéo : [AV1, H.264] en débit variable (bit/s). Au quantizer 32, l'espace
// pesait 6,9 Mo en AV1 ; ainsi, chaque fichier reste autour de 3 Mo. RATE / BITRATE / QP gardent la main.
const RATES = { terre: [1e6, 1.2e6], espace: [1e6, 1.2e6], depart: [1e6, 1.2e6] };

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".glb": "model/gltf-binary", ".geojson": "application/json" };
const server = createServer(async (req, res) => {
  try {
    const rel = normalize(decodeURIComponent(new URL(req.url, "http://local").pathname)).replace(/^[\\/]+/, "");
    if (rel.startsWith("..")) throw new Error("hors du dossier");
    const body = await readFile(join(dir, rel));
    res.writeHead(200, { "content-type": TYPES[extname(rel)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ channel: "msedge", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1300, height: 820 } });
page.on("pageerror", (e) => console.error("page error:", e.message));
page.on("console", (m) => m.type() === "error" && console.error("console:", m.text()));
await page.goto(`${base}/voyage.html`);
await page.waitForFunction(() => window.ready === true, null, { timeout: 120_000 });

const names = process.argv.slice(2);
await mkdir(join(dir, "check"), { recursive: true });
await mkdir(join(dir, "anim"), { recursive: true });
// Réglage à la volée de la position de l'avion vu du hublot : AV="x,y,z".
if (process.env.AV) {
  const [x, y, z, s] = process.env.AV.split(",").map(Number);
  await page.evaluate((av) => (window.AV = av), { x, y, z, s });
}
// MOBILE=1 : rendus pour le voyage sur téléphone (scène de 390 × 380, rendue au double), cadrés par BOXES :
// la zone de l'image d'ordinateur (fractions x0, y0, x1, y1) qui doit rester visible.
// SIZE=LxH et SUFFIX : un autre format cadré de la même façon (l'image d'aperçu des partages, par exemple).
// En vidéo (MODE=video), SIZE change seulement la définition : le cadrage reste celui de l'ordinateur.
const MOBILE = !!process.env.MOBILE || (!!process.env.SIZE && MODE !== "video");
const [MW, MH] = process.env.SIZE ? process.env.SIZE.split("x").map(Number) : [780, 760];
const BOXES = {
  espace: [0.06, 0.1, 0.76, 0.66],
  depart: [0.06, 0.1, 0.76, 0.66],
  terre: [0.22, 0.06, 0.94, 0.92],
  avion: [0.24, -0.04, 0.8, 1.02],
  // L'île : ses six âges, de la côte gauche à la côte droite.
  ile: [0.06, 0.16, 0.92, 0.84],
  paris: [0.12, 0.1, 0.96, 0.94],
  // Visit Match : plus de marge autour de la tour et de l'arc (Cantin trouvait l'escale encore trop serrée).
  monuments: [0.09, -0.04, 0.91, 1.0],
  route: [0.08, 0.12, 0.94, 0.96],
  // La maison : la platine n'est plus par terre au premier plan mais sur l'étagère du mur ; moins de sol.
  maison: [0.16, 0.14, 0.88, 0.84],
  salon: [0.18, 0.04, 0.9, 0.96],
  calendrier: [0.14, 0.02, 0.86, 0.98],
  dossiers: [0.14, 0.08, 0.86, 0.92],
  "dossiers-ferme": [0.14, 0.08, 0.86, 0.92],
  // La 404 : tout le socle, le panneau du tapis compris.
  bagage: [0.14, 0.12, 0.84, 0.96],
  // Le magasin : tout le sol.
  magasin: [0.04, 0.02, 0.98, 0.98],
};
if (process.env.BOX) BOXES[names[0]] = process.env.BOX.split(",").map(Number);
// Les passages (passage-scenes.js) : le cadrage et le fond de leur escale.
for (const name of names) {
  const m = /^(.+)-passage$/.exec(name);
  if (m) {
    BOXES[name] ??= BOXES[m[1]];
    BG[name] ??= BG[m[1]];
  }
}
const suffix = process.env.SUFFIX ?? (MOBILE ? "-mobile" : "");
for (const name of names) {
  const t0 = Date.now();
  // Le format : téléphone (cadré par BOXES), vidéo d'ordinateur (2560 × 1440 par défaut, sans recadrage)
  // ou l'image d'ordinateur habituelle (1280 × 720).
  const size = MOBILE ? [MW, MH] : MODE === "video" ? (process.env.SIZE ? [MW, MH] : [2560, 1440]) : null;
  await page.evaluate(
    ([n, a, s, box]) => (s ? window.setupScene(n, "light", a, s[0], s[1], box) : window.setupScene(n, "light", a)),
    [name, ACCENT, size, MOBILE ? (BOXES[name] ?? null) : null],
  );
  // Caméra de mise au point : CAM="x,y,z,cx,cy,cz[,fov]".
  if (process.env.CAM) {
    const [x, y, z, cx, cy, cz, fov] = process.env.CAM.split(",").map(Number);
    await page.evaluate(([x, y, z, cx, cy, cz, fov]) => {
      const cam = window.__current.camera;
      cam.position.set(x, y, z);
      if (fov) cam.fov = fov;
      cam.updateProjectionMatrix();
      cam.lookAt(cx, cy, cz);
    }, [x, y, z, cx, cy, cz, fov]);
  }
  if (MODE === "bounds") {
    for (const prefix of (process.env.PREFIX ?? "Group_").split(",")) console.log(prefix, JSON.stringify(await page.evaluate((p) => window.bounds(p), prefix)));
  } else if (MODE === "video") {
    // MP4 pour l'ordinateur : 2560 × 1440 par défaut (SIZE), 24 images/s, fond opaque de l'escale.
    // QP (quantizer) : plus bas, plus net et plus lourd. CODEC : avc1.640034 (H.264) ou av01.0.12M.08 (AV1).
    // Un clip (la sortie du voyage) donne lui-même son nombre d'images : userData.frames. FROM : n'en garder que
    // la fin, à partir de cette image (le téléphone ne joue que la fermeture). TO : s'arrêter avant celle-là (le
    // téléphone ne joue que le premier départ d'un passage).
    const [, LOOP] = LOOPS[name] ?? [96, 4000];
    const fps = Number(process.env.FPS ?? 24);
    const own = await page.evaluate(() => window.__current.obj.userData.frames ?? null);
    const frames = Number(process.env.FRAMES ?? own ?? Math.round((Number(process.env.LOOP_MS ?? LOOP) / 1000) * fps));
    const codec = process.env.CODEC ?? "avc1.640034";
    const av1 = codec.startsWith("av01");
    const [rate, bitrate] = av1 && RATES[name] ? ["variable", RATES[name][0]] : [undefined, RATES[name]?.[1] ?? 3e6];
    await page.evaluate((hex) => window.setBackground(hex), BG[name] ?? "#888888");
    const b64 = await page.evaluate((o) => window.encodeVideo(o), { frames, from: Number(process.env.FROM ?? 0), to: Number(process.env.TO ?? frames), fps, codec, quantizer: Number(process.env.QP ?? 32), bitrate: Number(process.env.BITRATE ?? bitrate), rate: process.env.RATE ?? rate });
    const out = `${name}${process.env.SUFFIX ?? ""}${codec.startsWith("av01") ? "-av1" : ""}.mp4`;
    // L'AV1 de mp4-muxer porte une boîte av1C vide, que Safari ne sait pas lire : av1c.mjs la remplit.
    const mp4 = Buffer.from(b64, "base64");
    await writeFile(join(dir, "anim", out), av1 ? fixAv1(mp4) : mp4);
    console.log(`✓ ${out}  ${frames} images  ${Math.round(Buffer.byteLength(b64, "base64") / 1024)} Ko  ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  } else if (MODE === "shot") {
    const [n] = LOOPS[name] ?? [96];
    const f = Number(process.env.FRAME ?? 0);
    const url = await page.evaluate(([i, k]) => window.renderFrame(i, k), [f, n]);
    const spot = await page.evaluate(() => window.hotspot());
    const spots = await page.evaluate(() => window.hotspots?.());
    if (spots) console.log(JSON.stringify(spots));
    await sharp(Buffer.from(url.split(",")[1], "base64")).flatten({ background: BG[name] ?? BG[name.replace(/^tenue-/, "")] ?? "#888888" }).png().toFile(join(dir, "check", `${name}${suffix}-shot.png`));
    // Ordinateur : position sur l'artboard 1440 × 900 (rendu 1440 × 810 posé à 45 px du haut).
    // Mobile : position dans l'image elle-même, qui remplit toute la zone de la scène.
    const board = spot && (MOBILE ? { x: +spot.x.toFixed(1), y: +spot.y.toFixed(1) } : { x: +spot.x.toFixed(1), y: +((45 + (spot.y / 100) * 810) / 9).toFixed(1) });
    console.log(`✓ ${name}${suffix}  ${((Date.now() - t0) / 1000).toFixed(1)} s  point cliquable : ${board ? `${board.x} % / ${board.y} %` : "—"}`);
  } else {
    const [N, LOOP, Q = 74] = process.env.FRAMES ? [Number(process.env.FRAMES), Number(process.env.LOOP_MS ?? 4000), Number(process.env.Q ?? 74)] : (LOOPS[name] ?? [96, 4000]);
    const frames = [];
    const laps = await page.evaluate(() => window.__current.obj.userData.laps ?? 1);
    for (let i = 0; i < N; i++) {
      const url = await page.evaluate(([i, n]) => window.renderFrame(i, n), [i * laps, N]);
      frames.push(Buffer.from(url.split(",")[1], "base64"));
    }
    const out = MOBILE ? `${name}${suffix}.webp` : `${name}-light-laiton.webp`;
    const info = await sharp(frames, { join: { animated: true } })
      .webp({ quality: Q, alphaQuality: 85, effort: 5, loop: 0, delay: Math.round(LOOP / N) })
      .toFile(join(dir, "anim", out));
    console.log(`✓ ${out}  ${Math.round(info.size / 1024)} Ko  ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  }
}
await browser.close();
server.close();
