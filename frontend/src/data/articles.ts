import type { Article } from "../types/Article";
import { article as stockSecurite } from "./blog/calculer-stock-securite-fournisseur.ts";
import { article as digitalisationAchats } from "./blog/digitalisation-achats-pme-peur-transition.ts";
import { article as factureElectronique } from "./blog/facture-electronique-artisans-fin-paperasse.ts";
import { article as arnaquesFournisseurs } from "./blog/arnaques-fournisseurs-virements-pme-comment-proteger-achats.ts";
import { article as maverickBuying } from "./blog/stopper-maverick-buying-achats-sauvages-pme.ts";
import { article as otif } from "./blog/mesurer-performance-fournisseur-indicateur-otif-pme.ts";
import { article as gestionLitiges } from "./blog/gestion-litiges-fournisseurs-factures-reliquats.ts";
import { article as criseAchats } from "./blog/negoce-materiaux-crise-achats-sauvent-marge.ts";
import { article as gestionReliquats } from "./blog/gestion-reliquats-pme-livraisons-partielles.ts";
import { article as blEmarge } from "./blog/bon-de-livraison-emarge-preuve-reserves-pme.ts";
import { article as erreursFactures } from "./blog/erreurs-saisie-litiges-factures-fournisseurs-pme.ts";

export const articles: Article[] = [
  stockSecurite,
  digitalisationAchats,
  factureElectronique,
  arnaquesFournisseurs,
  maverickBuying,
  otif,
  gestionLitiges,
  criseAchats,
  gestionReliquats,
  blEmarge,
  erreursFactures,
];