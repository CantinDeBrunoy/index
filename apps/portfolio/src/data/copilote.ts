/**
 * Le copilote du voyage, Adam : un petit bonhomme d'argile qui accueille le visiteur à la première escale,
 * puis se range au bout de la barre des escales. Dans l'espace, il porte la combinaison ; dès la Terre, il la
 * laisse et s'habille pour chaque escale (sans le dire : sa tenue se voit). Un clic sur lui rouvre le tuto :
 * les deux façons de visiter. Sur chaque fiche, il attend en bas à droite et ramène au voyage ; à la
 * première fiche ouverte, il y accueille et le dit (ses mots y sont dans data/fiches.ts). Ici, tout ce
 * qu'il dit au voyage, en français et en anglais.
 * Les boucles animées sont dans /voyage/copilote/ (design/renders/copilote-site.mjs).
 * Les textes sont des brouillons, à réécrire.
 */

import type { Lang } from "../i18n/voyage";

/** Les scènes d'escale (Stop.scene) pour lesquelles il a une tenue : /voyage/copilote/<scène>.webp. */
export const TENUES = ["espace", "terre", "avion", "ile", "paris", "monuments", "route", "maison", "salon", "calendrier", "dossiers"];

/**
 * Ce qu'il dit. L'accueil (hello) et le tuto qu'il rouvre en cours de route (again) partagent les deux
 * façons de visiter : le voyage (l'objet entouré d'or) et le détail (la fiche, « Les projets »).
 */
const fr = {
  who: "Adam, ton copilote",
  hello: "Salut, voyageur !",
  intro: "Je suis Adam. Ici, chaque escale est l'un des projets de Cantin. Deux façons de les visiter :",
  again: "Deux façons de visiter",
  againIntro: "Chaque escale est l'un des projets de Cantin.",
  voyage: "Le voyage.",
  voyageText: "Clique sur l'objet entouré d'or : il t'emmène au projet suivant.",
  voyageTextPhone: "Touche l'anneau doré ou le bouton du bas : il t'emmène au projet suivant.",
  detail: "Le détail.",
  detailText: "« La fiche du projet », sous le nom de chaque escale, le raconte en détail. « Les projets » les montre tous.",
  detailTextPhone: "Chaque projet a sa fiche, ouverte depuis son escale. Le menu les montre tous.",
  go: "Faire le voyage →",
  goOn: "Reprendre le voyage →",
  projects: "Voir les projets",
  lost: "Perdu en route ? Je me range dans le coin.",
  lostPhone: "Perdu ? Je me range en bas : touche-moi.",
  close: "Fermer",
  dock: "Adam, ton copilote : comment visiter ?",
  /** À l'escale 1, au bout du décollage, une petite bulle vers sa pastille (scripts/decollage.ts). */
  hint: "Bon voyage ! Si tu as besoin de moi en route, je suis juste là, en bas à droite de ton écran.",
  hintPhone: "Bon voyage ! Si tu as besoin de moi en route, je suis juste là, en bas de ton écran.",
  /**
   * Au clic sur « M'écrire », sur toutes les pages (scripts/mail.ts) : sans messagerie sur l'ordinateur, le lien
   * ne fait rien, alors il annonce l'adresse copiée. `mailShown` : si la copie n'a pas pu se faire.
   */
  mailCopied: "C'est copié ! L'adresse de Cantin est prête, tu n'as plus qu'à la coller dans ta messagerie.",
  mailShown: "Voici l'adresse de Cantin, à recopier dans ta messagerie.",
};

const en: { [K in keyof typeof fr]: string } = {
  who: "Adam, your co-pilot",
  hello: "Hi, traveller!",
  intro: "I'm Adam. Each stop here is one of Cantin's projects. Two ways to visit them:",
  again: "Two ways to visit",
  againIntro: "Each stop is one of Cantin's projects.",
  voyage: "The journey.",
  voyageText: "Click the object circled in gold: it takes you to the next project.",
  voyageTextPhone: "Tap the golden ring or the bottom button: it takes you to the next project.",
  detail: "The details.",
  detailText: "“Project page”, under each stop's name, tells its whole story. “Projects” shows them all.",
  detailTextPhone: "Each project has its own page, opened from its stop. The menu shows them all.",
  go: "Start the journey →",
  goOn: "Resume the journey →",
  projects: "See the projects",
  lost: "Lost along the way? I'll wait in the corner.",
  lostPhone: "Lost? I'll wait at the bottom: tap me.",
  close: "Close",
  dock: "Adam, your co-pilot: how to visit?",
  hint: "Have a good trip! If you need me along the way, I'm right here, at the bottom right of your screen.",
  hintPhone: "Have a good trip! If you need me along the way, I'm right here, at the bottom of your screen.",
  mailCopied: "Copied! Cantin's address is ready, just paste it into your email.",
  mailShown: "Here's Cantin's address, to copy into your email.",
};

export const COPILOTE: Record<Lang, typeof en> = { fr, en };

/**
 * Le décollage (components/voyage/Decollage.astro) : au premier « Décoller » (puis rejoué par « Le décollage », le
 * retour de l'escale 1), le copilote explique le voyage au pied de sa fusée, en deux bulles, puis y grimpe et décolle. La seconde bulle reprend les deux façons de visiter de son
 * tuto (voyage, voyageText, detail, detailText ci-dessus). {n} : le nombre de projets, en lettres.
 */
const decollageFr = {
  aria: "Le décollage : Adam, le copilote, explique le voyage",
  hello: "Salut, voyageur !",
  intro: "Je suis Adam. On part visiter les {n} projets de Cantin. Chacun est une escale, avec une scène en 3D, sa fiche, et son app quand elle est en ligne.",
  next: "Suivant →",
  how: "Comment on avance ?",
  howIntro: "À chaque escale, tu as le choix :",
  go: "Décoller →",
  skip: "Passer l'intro",
};

const decollageEn: { [K in keyof typeof decollageFr]: string } = {
  aria: "Take-off: Adam, the co-pilot, explains the journey",
  hello: "Hi, traveller!",
  intro: "I'm Adam. We're off to visit Cantin's {n} projects. Each one is a stop, with a 3D scene, its project page, and its app when it's live.",
  next: "Next →",
  how: "How do we move on?",
  howIntro: "At each stop, you get to choose:",
  go: "Take off →",
  skip: "Skip intro",
};

export const DECOLLAGE: Record<Lang, typeof decollageEn> = { fr: decollageFr, en: decollageEn };
