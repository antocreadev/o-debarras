/** Contenu de départ des pages intérieures : copié dans la base à l'installation, et repli si la base ne répond pas. */
import type { PageDoc } from "@/lib/pages/types";
import services from "./services";
import particuliers from "./services-particuliers";
import professionnels from "./services-professionnels";
import diogene from "./services-diogene";
import successions from "./secteurs-successions-notaires";
import agences from "./secteurs-agences-immobilieres";
import administrateurs from "./secteurs-administrateurs-immeubles";
import mandataires from "./secteurs-mandataires-judiciaires";
import sinistres from "./secteurs-sinistres-assurances";
import collectivites from "./secteurs-collectivites-administrations";
import valeurs from "./valeurs";
import cgu from "./cgu";
import mentions from "./mentions-legales";

export const pagesDeDepart: PageDoc[] = [
  services,
  particuliers,
  professionnels,
  diogene,
  successions,
  agences,
  administrateurs,
  mandataires,
  sinistres,
  collectivites,
  valeurs,
  cgu,
  mentions,
];
