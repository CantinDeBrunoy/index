/**
 * Le voyage : l'accueil du site, une escale par projet, dont chacune mène à la suivante.
 * Ici le décor de chaque escale (sa scène, ses couleurs, le point à cliquer) et ses textes en
 * français et en anglais. Les liens (l'app, le code) et le numéro viennent de @index/projects.
 * Textes relus par Cantin le 10 octobre 2026 (accueil, accroches).
 */

import type { Project } from "@index/projects";
import { inWords, NBSP, type Lang } from "../i18n/voyage";

export type Palette = "night" | "day" | "dusk" | "kraft" | "lagon";

export interface Stop {
  /** Le projet de l'escale (slug de @index/projects). */
  slug: string;
  /** Son code, à la façon des aéroports : la carte d'embarquement de la fiche va d'Index (IDX) jusqu'à lui. */
  code: string;
  /** Le rendu : /voyage/<scene>.webp (ordinateur, 16:9) et /voyage/<scene>-mobile.webp (téléphone). */
  scene: string;
  bg: string;
  palette: Palette;
  /** Le point à cliquer, en % de l'image d'ordinateur, puis de l'image du téléphone. */
  spot: [number, number];
  spotMobile: [number, number];
}

export const STOPS: Stop[] = [
  { slug: "galactic-escape", code: "GLX", scene: "espace", bg: "#0b0c14", palette: "night", spot: [66.2, 21.7], spotMobile: [83.9, 34.6] },
  { slug: "magellan", code: "MGL", scene: "terre", bg: "#10131c", palette: "night", spot: [83, 43.8], spotMobile: [82.1, 46.4] },
  { slug: "hublot", code: "HBL", scene: "avion", bg: "#dce9f0", palette: "day", spot: [52.9, 56], spotMobile: [51, 56.4] },
  { slug: "ceionia", code: "CEI", scene: "ile", bg: "#75b8b1", palette: "lagon", spot: [49.7, 53.6], spotMobile: [50.9, 52.5] },
  { slug: "metro-pathfinder", code: "MTR", scene: "paris", bg: "#dce3ea", palette: "day", spot: [79.5, 55.7], spotMobile: [77.9, 52.2] },
  { slug: "visit-match", code: "VSM", scene: "monuments", bg: "#e0e8da", palette: "day", spot: [68.2, 57], spotMobile: [71.7, 56.2] },
  { slug: "gym-picker", code: "GYM", scene: "route", bg: "#f2dfd3", palette: "day", spot: [53.4, 70.3], spotMobile: [52.2, 59.3] },
  { slug: "api-rest-dotnet", code: "API", scene: "maison", bg: "#f1e7da", palette: "day", spot: [70.7, 42.7], spotMobile: [75.7, 45] },
  { slug: "cancionero", code: "CNC", scene: "salon", bg: "#f3d5b5", palette: "day", spot: [39.6, 34.8], spotMobile: [30.7, 37.7] },
  { slug: "tonalli", code: "TNL", scene: "calendrier", bg: "#d8c2c6", palette: "dusk", spot: [71.6, 72.8], spotMobile: [78.9, 67.6] },
  { slug: "index", code: "IDX", scene: "dossiers", bg: "#e6d5b8", palette: "kraft", spot: [65.8, 44.1], spotMobile: [71, 45.4] },
];

/** Le départ : l'espace, de nuit, avant le décollage (la scène de l'escale 1, sans la fusée du copilote). */
export const START = { scene: "depart", bg: "#0b0c14", palette: "night" as Palette };

/**
 * La sortie du voyage, par « Faire connaissance » à la dernière escale : le stylo se couche, le dossier se ferme,
 * puis « À propos » s'ouvre (scripts/voyage-sortie.ts). Sur ordinateur, le clip /voyage/sortie/<clip>(-av1).mp4
 * (scène « dossiers-ferme », FERME dans design/renders/voyage-scenes.js) : `starts` départs de `segment` images,
 * un par huitième de la boucle, dont `lift` de geste, puis la fermeture, commune à tous. Sur téléphone,
 * <clip>-mobile.mp4 (780 × 760, cadré comme la boucle) : la fermeture seule.
 */
export const EXIT = { clip: "dossiers-ferme", starts: 8, segment: 17, lift: 11, fps: 24 };

export interface StopText {
  /** Le lieu de l'escale. */
  place: string;
  /** Ce que montre la scène, pour les lecteurs d'écran. */
  alt: string;
  /** Type · année · statut. */
  kind: string;
  pitch: string;
  /** L'invitation à cliquer, qui mène à l'escale suivante. */
  cta: string;
  /** Remplace le lien vers l'app quand il n'y en a pas (INDEX : tu y es déjà). */
  noApp?: string;
}

export const STOP_TEXTS: Record<Lang, Record<string, StopText>> = {
  fr: {
    "galactic-escape": {
      place: "L'espace",
      alt: "L'espace : une planète à l'anneau de laiton et aux bandes lavande, ses lunes, la fusée du copilote Adam en route, et la Terre au loin parmi les étoiles.",
      kind: "Jeu 3D · 2022 · En ligne",
      pitch: "Un jeu de course en 3D inspiré de Temple Run. On fuit à travers l'espace en posant soi-même les cases de son chemin, entre les météores.",
      cta: "Descendre vers la Terre",
    },
    magellan: {
      place: "La Terre",
      alt: "La Terre tourne : les pays de la démo de Magellan en laiton, les voyages tracés en arcs depuis Paris ; à côté, un avion de ligne attend, incliné vers elle.",
      kind: "App web et mobile · 2026 · En ligne",
      pitch: "Un globe qui colore les pays que j'ai traversés et trace chacun de mes voyages.",
      cta: "Prendre l'avion",
    },
    hublot: {
      place: "Dans l'avion",
      alt: "Dans l'avion : par le hublot, sous son volet un peu baissé, l'aile, son réacteur et son winglet de laiton, au-dessus d'une mer de nuages.",
      kind: "Robot et page web · 2026 · En ligne",
      pitch: "Une alerte sur le prix des billets d'avion. Dès qu'un vol au départ de Paris passe sous le prix que j'ai fixé, mon téléphone me prévient.",
      cta: "Regarder par le hublot",
    },
    ceionia: {
      place: "L'île sous les nuages",
      alt: "L'île sous les nuages : sur la mer turquoise, les six âges du jeu côte à côte, des huttes autour du feu au pied du volcan jusqu'à la fusée sur son pas de tir, en passant par le temple, le château sur sa colline et son moulin, la ville du train avec son usine et sa gare, les tours et les éoliennes, la ville sous son dôme ; un train de laiton fait le tour de l'usine en crachant sa vapeur.",
      kind: "Jeu 3D · 2026 · En ligne",
      pitch: "Un jeu de gestion dans le navigateur. On fait grandir un village à travers six âges, de la Préhistoire jusqu'à la fusée qui part coloniser une autre planète.",
      cta: "Suivre le train",
    },
    "metro-pathfinder": {
      place: "Paris vu du ciel",
      alt: "Paris vu du ciel : la Seine, la tour Eiffel, les toits de zinc, les lignes de métro, et le plus court chemin en laiton qu'une rame parcourt jusqu'à sa station.",
      kind: "Algorithme · 2022 · Archive",
      pitch: "Le trajet le plus rapide entre deux stations du métro parisien, calculé sur un graphe. Un projet d'école, à quatre.",
      cta: "Descendre à la station",
    },
    "visit-match": {
      place: "Au pied des monuments",
      alt: "Au pied des monuments : la tour Eiffel et l'arc de triomphe, reliés par un arc de laiton sur lequel deux voyageurs se rejoignent ; la pelouse et les arbres vert sauge.",
      kind: "App mobile · 2023 · Archive",
      pitch: "Une app pour découvrir les lieux d'une ville. On garde ou on passe chacun d'un geste, et on range ses favoris dans un carnet de voyage.",
      cta: "Prendre la route",
    },
    "gym-picker": {
      place: "Sur la route",
      alt: "Sur la route : des voitures circulent dans les deux sens, quelques toits de tuile, quatre salles de sport ; une voiture de laiton suit le trajet le plus rapide, de la maison à la salle la moins embouteillée.",
      kind: "App web · 2026 · En ligne",
      pitch: "Mes quatre salles de sport, classées selon le temps de trajet en voiture, bouchons compris. Je touche la plus rapide, et Waze m'y emmène.",
      cta: "Rentrer à la maison",
    },
    "api-rest-dotnet": {
      place: "À la maison",
      alt: "À la maison : sur le bureau, la lampe et le portable, dont l'écran affiche une requête et sa réponse en JSON ; un câble mène au petit serveur, et une perle de laiton y fait l'aller-retour ; au-dessus, sur une étagère, une platine et sa pochette terre cuite ; une plante et un tapis vert sauge.",
      kind: "API REST · 2023 · Archive",
      pitch: "Shard, le serveur d'un jeu de stratégie dans l'espace. Écrit en C# à deux, il devait passer les tests du cours à chaque nouvelle version.",
      cta: "Mettre un disque",
    },
    cancionero: {
      place: "Le tourne-disque",
      alt: "Le tourne-disque : le vinyle tourne sous le bras de lecture, des notes de laiton s'envolent, certaines vers le calendrier punaisé au mur ; à côté, la pochette du disque, couleur terre cuite.",
      kind: "Application installable · 2026 · En ligne",
      pitch: "J'apprends l'espagnol en chantant. L'app affiche les paroles avec leur traduction, et chaque mot que je touche devient une carte à réviser.",
      cta: "Choisir la couleur du jour",
    },
    tonalli: {
      place: "Le calendrier",
      alt: "Le calendrier collé au mur : chaque jour d'octobre a sa couleur d'émotion, un jour manqué est hachuré, la case d'aujourd'hui se remplit d'une couleur après l'autre ; à gauche, les photos des journées affichées au mur ; à droite, sous le calendrier, une pile de dossiers ouverts sur un banc.",
      kind: "Application web · 2026 · En ligne",
      pitch: "Un calendrier où chaque jour prend la couleur de son émotion.",
      cta: "Ouvrir les dossiers",
    },
    index: {
      place: "Les dossiers",
      alt: "Les dossiers : celui du dessus est ouvert sur sa page de titre et sur le sommaire des onze projets, de 001 à 011 ; un stylo de laiton parcourt la liste ; dessous, les onglets des autres dossiers, aux couleurs des escales.",
      kind: "Portfolio et dépôt de code · 2026 · En cours",
      pitch: "Le site que tu visites, et le dépôt de code qui réunit mes projets en cours. Un robot vérifie toutes les heures qu'ils sont toujours en ligne.",
      cta: "Faire connaissance",
      noApp: "Tu y es déjà, c'est ce site",
    },
  },
  en: {
    "galactic-escape": {
      place: "Space",
      alt: "Space: a planet with a brass ring and lavender bands, its moons, co-pilot Adam's rocket on its way, and the Earth far off among the stars.",
      kind: "3D game · 2022 · Live",
      pitch: "A 3D running game inspired by Temple Run. You flee through space by laying the tiles of your own path, between the meteors.",
      cta: "Descend to Earth",
    },
    magellan: {
      place: "The Earth",
      alt: "The Earth turns: the countries of the Magellan demo in brass, trips drawn as arcs from Paris; nearby, an airliner waits, banking towards it.",
      kind: "Web and mobile app · 2026 · Live",
      pitch: "A globe that colours in the countries I've travelled through and traces each of my trips.",
      cta: "Board the plane",
    },
    hublot: {
      place: "On the plane",
      alt: "On the plane: through the window, under its partly lowered blind, the wing, its engine and brass winglet above a sea of clouds.",
      kind: "Bot and web page · 2026 · Live",
      pitch: "A price alert for plane tickets. As soon as a flight from Paris drops below the price I've set, my phone lets me know.",
      cta: "Look out of the window",
    },
    ceionia: {
      place: "The island below the clouds",
      alt: "The island below the clouds: on the turquoise sea, the game's six ages side by side, from the huts around the fire at the foot of the volcano to the rocket on its launch pad, by way of the temple, the castle on its hill and its windmill, the railway town with its factory and station, the towers and the wind turbines, the city under its dome; a brass train circles the factory, puffing steam.",
      kind: "3D game · 2026 · Live",
      pitch: "A management game in the browser. You grow a village through six ages, from prehistory to the rocket that leaves to settle another planet.",
      cta: "Follow the train",
    },
    "metro-pathfinder": {
      place: "Paris from above",
      alt: "Paris from above: the Seine, the Eiffel Tower, the zinc roofs, the metro lines, and the shortest route in brass, which a train follows to its station.",
      kind: "Algorithm · 2022 · Archive",
      pitch: "The fastest route between two Paris metro stations, computed on a graph. A school project, with four of us.",
      cta: "Get off at the station",
    },
    "visit-match": {
      place: "At the foot of the monuments",
      alt: "At the foot of the monuments: the Eiffel Tower and the Arc de Triomphe, joined by a brass arc on which two travellers meet; the lawn and the sage-green trees.",
      kind: "Mobile app · 2023 · Archive",
      pitch: "An app to discover a city's sights. You keep or skip each one with a swipe, and file your favourites in a travel notebook.",
      cta: "Hit the road",
    },
    "gym-picker": {
      place: "On the road",
      alt: "On the road: cars drive both ways, a few tiled roofs, four gyms; a brass car takes the fastest route, from home to the least congested gym.",
      kind: "Web app · 2026 · Live",
      pitch: "My four gyms, ranked by driving time, traffic included. I tap the quickest one, and Waze takes me there.",
      cta: "Head home",
    },
    "api-rest-dotnet": {
      place: "At home",
      alt: "At home: on the desk, the lamp and the laptop, whose screen shows a request and its JSON response; a cable runs to the small server, and a brass bead travels back and forth along it; above it, on a shelf, a record player and its terracotta sleeve; a plant and a sage-green rug.",
      kind: "REST API · 2023 · Archive",
      pitch: "Shard, the server for a strategy game set in space. Written in C# by two of us, it had to pass the course's tests with every new version.",
      cta: "Put on a record",
    },
    cancionero: {
      place: "The record player",
      alt: "The record player: the vinyl spins under the tonearm, brass notes float up, some towards the calendar pinned on the wall; beside it, the terracotta record sleeve.",
      kind: "Installable app · 2026 · Live",
      pitch: "I'm learning Spanish by singing. The app shows the lyrics with their translation, and every word I tap becomes a card to review.",
      cta: "Pick today's colour",
    },
    tonalli: {
      place: "The calendar",
      alt: "The calendar on the wall: each day of October has its emotion colour, a missed day is hatched, today's square fills with one colour after another; on the left, photos of the days pinned to the wall; on the right, below the calendar, a pile of open folders on a bench.",
      kind: "Web app · 2026 · Live",
      pitch: "A calendar where every day takes on the colour of its emotion.",
      cta: "Open the folders",
    },
    index: {
      place: "The folders",
      alt: "The folders: the top one lies open on its title page and on the contents of all eleven projects, from 001 to 011; a brass pen runs down the list; below, the tabs of the other folders, in the colours of the stops.",
      kind: "Portfolio and code repository · 2026 · In progress",
      pitch: "The site you're browsing, and the code repository that brings my current projects together. A bot checks every hour that they're still online.",
      cta: "Get to know me",
      noApp: "You're already on it, it's this site",
    },
  },
};

/** Les textes du voyage. Le nombre d'escales et de projets suit les listes ; {i}, {k}, {place}, {name} : remplacés à l'affichage. */
export const VOYAGE: Record<Lang, Record<string, string>> = {
  fr: {
    introLabel: "Le portfolio de Cantin Roquier",
    introTitle: `Un voyage en ${inWords("fr", STOPS.length)} <em>escales</em>.`,
    introText: `Je suis développeur full-stack et mobile, et voici mes ${inWords("fr", STOPS.length)} projets. Chacun est une escale : une scène en 3D, sa fiche et son app quand elle est en ligne. À chaque escale, tu auras le choix : découvrir la fiche projet ou passer au suivant.`,
    takeOff: "Décoller →",
    /** À côté de « Décoller » : le CV (son fichier est dans data/apropos.ts) et l'adresse, sans passer par le voyage. */
    cv: "Mon CV",
    write: "M'écrire",
    start: "Le départ",
    /** Le retour de l'escale 1 : il rejoue le décollage (scripts/decollage.ts). */
    relaunch: "Le décollage",
    announce: "Escale {i} : {place}, {name}",
    dotsAria: "Les escales du voyage",
    fiche: "La fiche du projet →",
    ficheShort: "La fiche →",
    /** Au voyage, le nom de la fiche posée sous l'escale (scripts/voyage-fiche.ts). */
    ficheTab: "La fiche du projet",
    app: "Ouvrir l'app ↗",
    appShort: "L'app ↗",
    download: "Télécharger ↓",
    code: "Le code ↗",
    noApp: "Archive · pas d'app en ligne",
    soon: "App bientôt en ligne",
    statusSoon: "Bientôt en ligne",
    statusDownload: "À télécharger",
    backTo: "Revenir : {place}",
    /** Au milieu de la barre des escales : {i} l'escale, {n} leur nombre, {place} son lieu. */
    where: "Escale {i} / {n} · {place}",
  },
  en: {
    introLabel: "Cantin Roquier's portfolio",
    introTitle: `A journey in ${inWords("en", STOPS.length)} <em>stops</em>.`,
    introText: `I'm a full-stack and mobile developer, and these are my ${inWords("en", STOPS.length)} projects. Each one is a stop: a 3D scene, its project page and its app when it's live. At each stop, you'll have a choice: discover the project page or move on to the next one.`,
    takeOff: "Take off →",
    cv: "My résumé",
    write: "Email me",
    start: "Departure",
    relaunch: "Take-off",
    announce: "Stop {i}: {place}, {name}",
    dotsAria: "The journey's stops",
    fiche: "Project page →",
    ficheShort: "Project page →",
    ficheTab: "Project page",
    app: "Open the app ↗",
    appShort: "The app ↗",
    download: "Download ↓",
    code: "Source code ↗",
    noApp: "Archive · no live app",
    soon: "App coming soon",
    statusSoon: "Coming soon",
    statusDownload: "Download",
    backTo: "Back: {place}",
    where: "Stop {i} / {n} · {place}",
  },
};

export const fill = (s: string, values: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));

/**
 * Le lien vers l'app d'une escale, ou la note qui le remplace : une archive, INDEX, une app pas encore en ligne.
 * Une app web s'ouvre dans un nouvel onglet (`target`), pour que le voyage reste là ; un téléchargement, sur place.
 */
export function appOf(
  project: Project,
  text: StopText,
  lang: Lang,
): { href: string; label: string; short: string; target?: "_blank"; rel?: "noopener" } | { note: string } {
  const v = VOYAGE[lang];
  const { kind, links } = project;
  if (text.noApp) return { note: text.noApp };
  if (kind === "desktop" && links.download) return { href: links.download, label: v.download, short: v.download };
  if (kind === "web" && links.demo) return { href: links.demo, label: v.app, short: v.appShort, target: "_blank", rel: "noopener" };
  return { note: kind === "archive" ? v.noApp : v.soon };
}

/**
 * Le type, l'année et le statut d'une escale, d'après son « Type · année · statut ». Une app dont
 * l'adresse n'est pas encore connue est « bientôt en ligne » ; un logiciel, sans statut, « à télécharger ».
 * `line` : la ligne du cartel, de la fiche et du carnet, sans numéro de projet ; elle ne se coupe qu'entre ses
 * éléments.
 */
export function kindOf(project: Project, text: StopText, lang: Lang) {
  const v = VOYAGE[lang];
  const [type = "", year = String(project.year), status] = text.kind.split(" · ");
  const soon = project.kind === "web" && !project.links.demo && !text.noApp;
  const shown = status && soon ? v.statusSoon : status;
  const join = (parts: string[]) => parts.map((part) => part.replaceAll(" ", NBSP)).join(`${NBSP}· `);
  const meta = [type, year, ...(shown ? [shown] : [])];
  return {
    type,
    year,
    status: shown ?? v.statusDownload,
    line: join(meta),
  };
}
