/**
 * Les pages annexes du voyage. La 404, « Bagage égaré », une escale hors itinéraire : de nuit, un tapis à
 * bagages tourne à vide sous le panneau du tapis 404 ; à côté, une valise attend seule. La valise ramène au
 * départ ; le cartel mène aux projets. Et les mentions légales.
 */

import { projects } from "@index/projects";
import { EMAIL, inWords, NBSP, type Lang } from "../i18n/voyage";
import { WEB_ANALYTICS_TOKEN } from "./stats";

/** La scène de la 404 : le fond du terminal de nuit et la valise à cliquer, en % de chaque rendu. */
export const NOT_FOUND_SCENE = {
  scene: "bagage",
  bg: "#121522",
  spot: [66.6, 54.8] as [number, number],
  spotMobile: [73.8, 50] as [number, number],
};

interface NotFoundStrings {
  pageTitle: string;
  description: string;
  label: string;
  caption: string;
  /** Le titre, en HTML (l'italique du mot clé). */
  title: string;
  text: string;
  spot: string;
  alt: string;
  projects: string;
  about: string;
}

export const NOT_FOUND: Record<Lang, NotFoundStrings> = {
  fr: {
    pageTitle: "Escale introuvable",
    description: "Cette page n'existe pas, ou plus. Le reste du voyage, lui, est bien arrivé.",
    label: "Escale 404 · Introuvable",
    caption: "Hors itinéraire",
    title: "Bagage <em>égaré</em>.",
    text: "Cette page n'existe pas, ou plus : elle a dû se perdre en correspondance. Le reste du voyage, lui, est bien arrivé.",
    spot: "Reprendre le voyage",
    alt: "Un tapis à bagages tourne à vide dans un terminal de nuit, sous le panneau du tapis 404 ; à côté, une valise couleur terre cuite attend seule, l'étiquette « 404 » pendue à sa poignée.",
    projects: `Voir les ${inWords("fr", projects.length)} projets →`,
    about: "À propos de moi →",
  },
  en: {
    pageTitle: "Stop not found",
    description: "This page doesn't exist, or no longer does. The rest of the journey arrived safely.",
    label: "Stop 404 · Not found",
    caption: "Off the route",
    title: "Lost <em>luggage</em>.",
    text: "This page doesn't exist, or no longer does: it must have gone astray on a connection. The rest of the journey arrived safely.",
    spot: "Resume the journey",
    alt: "A baggage carousel turns empty in a terminal at night, under the sign for belt 404; beside it, a terracotta suitcase waits alone, a “404” tag hanging from its handle.",
    projects: `See all ${inWords("en", projects.length)} projects →`,
    about: "About me →",
  },
};

/*
 * Les mentions légales. Depuis la loi SREN (2024), l'article 1-1 de la LCEN : un particulier qui publie à
 * titre non professionnel peut ne confier son identité qu'à l'hébergeur ; le site affiche alors le nom,
 * l'adresse et le téléphone de l'hébergeur. Cantin signe de son nom, avec son e-mail : ni adresse ni
 * téléphone à lui. L'hébergeur, d'après ses rapports à la SEC et cloudflare.com (octobre 2026).
 * Les affirmations sur les données restent vraies tant que le site ne dépose aucun cookie chez ses visiteurs
 * (seule la connexion du propriétaire en pose, @index/auth), ne garde rien dans leur navigateur que les accueils
 * du copilote déjà vus (localStorage : au voyage, scripts/copilote.ts et scripts/decollage.ts ; sur les fiches,
 * scripts/fiche-accueil.ts),
 * ne charge rien d'un autre site (les polices sont
 * auto-hébergées), sauf le script de mesure d'audience sans cookie quand il est actif (data/stats.ts), et n'a
 * aucun formulaire.
 * La rubrique « Les apps » suit le relevé du 19 octobre 2026 (comptes, stockage, services tiers de chaque app) :
 * la revoir quand une app change de service, et « Hublot » suppose que les visiteurs y voient la démo
 * (apps/hublot/docs/app.js, state.demo). Ceionia, ajouté le 4 décembre 2026, suit docs/mesure-audience.md de son
 * propre dépôt (le signal /api/ping, D1, 13 mois, refus dans Paramètres › Divers) : le revoir si la mesure change.
 */

const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const cf = `<a href="https://www.cloudflare.com" target="_blank" rel="noopener">cloudflare.com</a>`;
const cfPhone = ["+1", "888", "993", "5273"].join(NBSP);

interface LegalStrings {
  pageTitle: string;
  description: string;
  label: string;
  /** Le titre, en HTML (l'italique du mot clé). */
  title: string;
  intro: string;
  /** [rubrique, paragraphes en HTML] */
  sections: [string, string[]][];
  creditsLabel: string;
  repainted: string;
  updated: string;
}

export const LEGAL: Record<Lang, LegalStrings> = {
  fr: {
    pageTitle: "Mentions légales",
    description: "Les mentions légales d'INDEX, le site de Cantin Roquier : qui le publie, qui l'héberge, vos données et les crédits.",
    label: "Index · le site",
    title: "Mentions <em>légales</em>",
    intro: "Qui publie ce site, qui l'héberge, et ce qu'il fait de vos données : rien, ou presque.",
    sections: [
      ["Éditeur", ["Ce site est édité à titre personnel par Cantin Roquier, qui en est aussi le directeur de la publication.", `Pour me joindre : ${mail}.`]],
      [
        "Hébergement",
        [
          `<strong>Cloudflare, Inc.</strong><br>101 Townsend St, San Francisco, CA 94107, États-Unis<br>${cfPhone} · ${cf}`,
          "Chaque app a son propre hébergeur, indiqué sur le billet de sa fiche.",
        ],
      ],
      [
        "Vos données",
        [
          WEB_ANALYTICS_TOKEN
            ? "Ce site ne dépose aucun cookie chez ses visiteurs et n'a aucun formulaire. Il compte ses visites avec Cloudflare Web Analytics, sans cookie ni identifiant : seulement des chiffres d'ensemble (pages vues, pays, navigateur). Si vous m'écrivez, votre adresse sert seulement à vous répondre."
            : "Ce site ne dépose aucun cookie chez ses visiteurs, ne mesure pas l'audience et n'a aucun formulaire. Si vous m'écrivez, votre adresse sert seulement à vous répondre.",
          "Seule exception, le lien « Connexion » en bas des pages, qui ne sert qu'à moi : il passe par GitHub et dépose des cookies strictement nécessaires à la connexion, pour ouvrir mes propres données dans Magellan, Hublot et gym-picker.",
          "Sinon, votre navigateur ne garde qu'une chose : que vous avez déjà vu les accueils d'Adam, le copilote, au voyage et sur les fiches, pour ne pas vous les remontrer. Rien n'en est envoyé.",
          "Comme tout hébergeur, Cloudflare tient des journaux techniques, dont l'adresse IP, pour faire fonctionner et protéger le service.",
          `Une question sur vos données ? Écrivez-moi. Vous pouvez aussi vous adresser à la <a href="https://www.cnil.fr" target="_blank" rel="noopener">CNIL</a>.`,
        ],
      ],
      [
        "Les apps",
        [
          "Ces mentions valent pour ce site. Chaque app qu'il ouvre est un site à part. Voici ce que chacune fait de vos données.",
          "<strong>Tonalli</strong> demande un compte, avec votre e-mail, un mot de passe et un prénom. Vos journées, vos notes et vos photos sont gardées chez Supabase, et seule la personne à qui vous êtes lié peut les voir. Ses polices viennent de Google Fonts, qui voit donc votre adresse IP. La suppression proposée dans ses réglages efface vos journées et vos photos, mais pas encore le compte lui-même. Pour le supprimer aussi, écrivez-moi.",
          "<strong>Magellan</strong>, <strong>Cancionero</strong> et <strong>Galactic Escape</strong> n'ont pas de compte. Ce que vous y faites reste dans votre navigateur. Quelques demandes partent quand même vers d'autres sites. Magellan cherche les villes chez Open-Meteo et charge son globe et ses drapeaux depuis d'autres serveurs. Cancionero envoie le mot à traduire à MyMemory et la chanson recherchée à LRCLIB. Galactic Escape charge sa police chez Google Fonts.",
          "<strong>gym-picker</strong> ne montre qu'une démo dans le navigateur, avec des salles et une position inventées, et rien n'en est envoyé. Une fois installée comme une app, elle envoie la position à son serveur, qui la transmet à TomTom pour calculer les temps de trajet. Le serveur ne la garde pas.",
          "<strong>Hublot</strong> ne montre qu'une démo aux visiteurs, et rien n'en est envoyé.",
          "<strong>Ceionia</strong> n'a pas de compte, et votre partie reste dans votre navigateur. Pendant que vous jouez, le jeu envoie à son propre serveur un signal anonyme : un identifiant tiré au hasard, le temps de jeu, l'âge atteint, la langue et la version du jeu. Ni nom, ni contenu de la partie, ni adresse IP n'y sont gardés, et ces chiffres sont effacés au bout de 13 mois. Vous pouvez refuser cette mesure dans les paramètres du jeu. Ses polices sont servies par le jeu lui-même.",
        ],
      ],
      [
        "Propriété intellectuelle",
        [
          "Les textes, les scènes 3D et le code de ce site sont de Cantin Roquier, sauf ce qui est crédité ci-dessous.",
          "Le code de mes projets est public sur GitHub : sauf licence indiquée dans le dépôt, tous droits réservés. Pour en reprendre un morceau, demandez-moi.",
        ],
      ],
    ],
    creditsLabel: "Crédits",
    repainted: "Tous les modèles sont repeints dans la matière du voyage.",
    updated: "Mise à jour le 4 décembre 2026",
  },
  en: {
    pageTitle: "Legal notice",
    description: "The legal notice of INDEX, Cantin Roquier's site: who publishes it, who hosts it, your data and the credits.",
    label: "Index · the site",
    title: "Legal <em>notice</em>",
    intro: "Who publishes this site, who hosts it, and what it does with your data: nothing, or nearly.",
    sections: [
      ["Publisher", ["This site is published in a personal capacity by Cantin Roquier, who is also its publication director.", `To reach me: ${mail}.`]],
      [
        "Hosting",
        [
          `<strong>Cloudflare, Inc.</strong><br>101 Townsend St, San Francisco, CA 94107, United States<br>${cfPhone} · ${cf}`,
          "Each app has its own host, listed on the ticket of its project page.",
        ],
      ],
      [
        "Your data",
        [
          WEB_ANALYTICS_TOKEN
            ? "This site sets no cookies on its visitors and has no forms. It counts its visits with Cloudflare Web Analytics, with no cookies and no identifiers: only overall figures (page views, countries, browsers). If you write to me, your address is only used to reply."
            : "This site sets no cookies on its visitors, runs no analytics and has no forms. If you write to me, your address is only used to reply.",
          "The one exception is the “Sign in” link at the bottom of the pages, which is for me only: it goes through GitHub and sets cookies strictly needed to sign in, to open my own data in Magellan, Hublot and gym-picker.",
          "Otherwise, your browser keeps just one thing: that you have already seen the welcomes from Adam, the co-pilot, on the journey and on the project pages, so they aren't shown again. None of it is sent anywhere.",
          "Like any host, Cloudflare keeps technical logs, including IP addresses, to run and protect the service.",
          `A question about your data? Write to me. You can also contact the <a href="https://www.cnil.fr/en" target="_blank" rel="noopener">CNIL</a>, the French data protection authority.`,
        ],
      ],
      [
        "The apps",
        [
          "This notice covers this site. Each app it opens is a separate site. Here is what each one does with your data.",
          "<strong>Tonalli</strong> needs an account, with your email, a password and a first name. Your days, notes and photos are stored with Supabase, and only the person you are paired with can see them. Its fonts come from Google Fonts, which therefore sees your IP address. The deletion offered in its settings erases your days and photos, but not yet the account itself. To delete that too, write to me.",
          "<strong>Magellan</strong>, <strong>Cancionero</strong> and <strong>Galactic Escape</strong> have no accounts. What you do there stays in your browser. A few requests still go to other sites. Magellan looks up cities with Open-Meteo and loads its globe and flags from other servers. Cancionero sends the word to translate to MyMemory and the song you search for to LRCLIB. Galactic Escape loads its font from Google Fonts.",
          "<strong>gym-picker</strong> only shows a demo in the browser, with made-up gyms and a made-up position, and nothing is sent from it. Once installed as an app, it sends the position to its server, which passes it to TomTom to work out travel times. The server doesn't keep it.",
          "<strong>Hublot</strong> only shows visitors a demo, and nothing is sent from it.",
          "<strong>Ceionia</strong> has no accounts, and your game stays in your browser. While you play, the game sends its own server an anonymous signal: an identifier drawn at random, the playing time, the age reached, the language and the game version. No name, no game content and no IP address are kept, and these figures are deleted after 13 months. You can turn this measurement off in the game's settings. Its fonts are served by the game itself.",
        ],
      ],
      [
        "Intellectual property",
        [
          "The texts, 3D scenes and code of this site are by Cantin Roquier, except what is credited below.",
          "My projects' code is public on GitHub: unless a licence is stated in the repository, all rights are reserved. To reuse a piece, ask me.",
        ],
      ],
    ],
    creditsLabel: "Credits",
    repainted: "Every model is repainted in the journey's own materials.",
    updated: "Updated on 4 December 2026",
  },
};
