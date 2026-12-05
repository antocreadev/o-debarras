/**
 * Forme d'une page intérieure, identique dans la base (collection « pages ») et dans le contenu
 * de départ (`content/pages`). Les photos : `x` = photo envoyée dans l'admin (facultative),
 * `xRepli` = chemin de la photo actuelle du site, utilisée tant qu'aucune photo n'est envoyée.
 */
import type { CleIcone } from "./icones";

type Photo = unknown; // identifiant ou fiche média (Payload)
type Fond = "auto" | "clair" | "beige" | "nuit";
type L = { texte: string }[];

export type Element = { icone?: CleIcone | null; titre: string; texte?: string | null; lien?: string | null; engagement?: string | null };

type Base = { id?: string; fond?: Fond | null; surtitre?: string | null; titre?: string | null; texte?: string | null };

export type BlocIntro = Base & {
  blockType: "intro";
  accroche?: string | null;
  paragraphes?: L | null;
  encadreIcone?: CleIcone | null;
  encadreTitre?: string | null;
  encadre?: string | null;
  etiquettesTitre?: string | null;
  etiquettes?: L | null;
};
export type BlocCartes = Base & {
  blockType: "cartes";
  style: "rangees" | "atouts" | "grille" | "cases" | "locaux" | "garanties";
  colonnes?: "2" | "3" | "4" | null;
  elements?: Element[] | null;
  finTitre?: string | null;
  finTexte?: string | null;
  finLienTexte?: string | null;
  finLien?: string | null;
};
export type BlocEtapes = Base & {
  blockType: "etapes";
  style: "frise" | "processus";
  boutonTexte?: string | null;
  boutonLien?: string | null;
  elements?: Element[] | null;
};
export type BlocPhotoTexte = Base & {
  blockType: "photoTexte";
  image?: Photo;
  imageRepli?: string | null;
  imageAlt?: string | null;
  photoADroite?: boolean | null;
  paysage?: boolean | null;
  paragraphes?: L | null;
  styleElements?: "numeros" | "icones" | null;
  elements?: Element[] | null;
};
export type BlocTexteEncadre = Base & {
  blockType: "texteEncadre";
  paragraphes?: L | null;
  encadreTitre?: string | null;
  puces?: L | null;
  elements?: Element[] | null;
};
export type BlocPreuve = Base & {
  blockType: "preuve";
  avant?: Photo;
  avantRepli?: string | null;
  apres?: Photo;
  apresRepli?: string | null;
  alt?: string | null;
  lieu?: string | null;
  chiffres?: L | null;
  photoADroite?: boolean | null;
};
export type PhotoGalerie = { titre: string; paysage?: boolean | null; avant?: Photo; avantRepli?: string | null; apres?: Photo; apresRepli?: string | null; alt?: string | null };
export type BlocGalerie = Base & { blockType: "galerie"; boutonTexte?: string | null; boutonLien?: string | null; photos?: PhotoGalerie[] | null };
export type BlocFaq = Base & { blockType: "faq"; questions?: { question: string; reponse: string }[] | null };
export type ServiceArticle = {
  titre: string;
  lien: string;
  image?: Photo;
  imageRepli?: string | null;
  imageAlt?: string | null;
  paysage?: boolean | null;
  texte?: string | null;
  puces?: L | null;
};
export type BlocServices = Base & { blockType: "services"; boutonTexte?: string | null; services?: ServiceArticle[] | null };
export type BlocEngagement = Base & { blockType: "engagement"; elements?: Element[] | null };
export type BlocValeurs = Base & { blockType: "valeurs"; image?: Photo; imageRepli?: string | null; imageAlt?: string | null; elements?: Element[] | null };
export type BlocManifeste = Base & { blockType: "manifeste"; citation: string; image?: Photo; imageRepli?: string | null; imageAlt?: string | null; elements?: Element[] | null };
export type BlocEngagements = Base & {
  blockType: "engagements";
  avant?: Photo;
  avantRepli?: string | null;
  apres?: Photo;
  apresRepli?: string | null;
  lieu?: string | null;
  legende?: string | null;
  icone1?: CleIcone | null;
  titre1?: string | null;
  texte1?: string | null;
  puces1?: L | null;
  lienTexte1?: string | null;
  lien1?: string | null;
  image2?: Photo;
  image2Repli?: string | null;
  image2Alt?: string | null;
  icone2?: CleIcone | null;
  titre2?: string | null;
  texte2?: string | null;
  puces2?: L | null;
  cartes?: { icone?: CleIcone | null; titre: string; texte?: string | null; puces?: L | null }[] | null;
};
export type BlocAutresSecteurs = Base & { blockType: "autresSecteurs" };

export type Bloc =
  | BlocIntro
  | BlocCartes
  | BlocEtapes
  | BlocPhotoTexte
  | BlocTexteEncadre
  | BlocPreuve
  | BlocGalerie
  | BlocFaq
  | BlocServices
  | BlocEngagement
  | BlocValeurs
  | BlocManifeste
  | BlocEngagements
  | BlocAutresSecteurs;

export type Encadre = {
  type?: "aucun" | "liste" | "chiffre" | "urgence" | "telephone" | "services" | null;
  titre?: string | null;
  points?: L | null;
  valeur?: string | null;
  suffixe?: string | null;
  texte?: string | null;
};

export type PageDoc = {
  nom: string;
  chemin: string;
  modele: "page" | "secteur" | "legal";
  ordre?: number;
  surtitre?: string | null;
  titre: string;
  texte?: string | null;
  filAriane?: string | null;
  bouton?: string | null;
  majLe?: string | null;
  image?: Photo;
  imageRepli?: string | null;
  imageAlt?: string | null;
  encadre?: Encadre | null;
  sections?: Bloc[] | null;
  articles?: { titre: string; texte: string }[] | null;
  ctaTitre?: string | null;
  ctaTexte?: string | null;
  seoTitre?: string | null;
  seoDescription?: string | null;
};
