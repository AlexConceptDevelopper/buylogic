import type { Article } from "../../types/Article";

export const article: Article = {
  slug: "gestion-litiges-fournisseurs-factures-reliquats",
  title:
    "Gestion des litiges fournisseurs : comment réagir face aux factures non conformes et aux reliquats de livraison",
  category: "Logistique & Comptabilité",
  readTime: "6 min de lecture",
  date: "24 Novembre 2026",
  description:
    "Marchandises abîmées, factures erronées, reliquats non livrés ou BL émargé : comment structurer le traitement des litiges fournisseurs et protéger votre trésorerie en PME.",
  content: `
    <p class="text-lg text-slate-300 leading-relaxed font-medium">
      Rien n'irrite plus un responsable d'exploitation ou un comptable qu'une facture reçue pour des marchandises non livrées, ou une livraison partielle laissant un reliquat oublié. En PME, faute de temps, ces écarts sont parfois laissés de côté — au détriment des marges et de la trésorerie.
    </p>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">1. Le contrôle à réception et le bon de livraison émargé</h2>
    <p>La prévention d'un litige commence dès la réception et la signature du bon de livraison (BL). Si le BL est émargé sans réserve alors qu'un carton est abîmé ou qu'il manque des pièces, le dossier devient plus difficile à défendre :</p>
    <ul class="list-disc pl-6 space-y-2 my-4">
      <li><strong>Colis ou marchandise endommagée :</strong> inscrivez des réserves précises et datées sur le bon de livraison / récépissé (ex. : « emballage déchiré, 2 pièces rayées »).</li>
      <li><strong>Reliquat ou quantité incomplète :</strong> notez clairement les quantités réellement reçues et identifiez le reliquat restant à livrer pour ne pas le perdre de vue.</li>
    </ul>

    <div class="my-8 rounded-2xl overflow-hidden border border-white/10 bg-slate-900/50 p-4">
      <img src="/illustrations/gestion-litige.jpg" alt="Contrôle des marchandises et gestion des litiges fournisseurs en entrepôt" class="w-full h-auto rounded-xl object-cover" />
      <p class="text-xs text-slate-400 text-center mt-3">Un contrôle rigoureux à la réception et un suivi clair des reliquats évitent les litiges coûteux.</p>
    </div>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">2. Bloquer ou vérifier l'écart avant validation de la facture</h2>
    <p>Les erreurs de saisie ou de facturation surviennent souvent lorsqu'une facture est rapprochée trop vite ou qu'elle porte sur la commande totale alors qu'une partie est en reliquat :</p>
    <ul class="list-disc pl-6 space-y-2 my-4">
      <li>Centralisez les écarts constatés à la réception (quantité manquante, reliquat, prix différent de la commande).</li>
      <li>Mettez la facture en attente de vérification ou d'avoir tant que l'écart n'est pas clarifié avec le fournisseur.</li>
    </ul>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">3. Formaliser la réclamation et suivre la performance</h2>
    <p>Pour traiter un litige ou un reliquat efficacement sans multiplier les relances floues, regroupez les éléments factuels :</p>
    <ul class="list-disc pl-6 space-y-2 my-4">
      <li>Le numéro de commande, la date de réception et la référence du bon de livraison.</li>
      <li>Le détail exact de l'écart ou du reliquat (et photos si marchandise abîmée).</li>
      <li>L'action attendue : livraison du reliquat sous délai, avoir ou facture rectificative.</li>
    </ul>

    <p class="mt-4">
      Ces écarts nourrissent directement le pilotage de vos fournisseurs : croisez-les avec l'<a href="/blog/mesurer-performance-fournisseur-indicateur-otif-pme" style="color: #38bdf8; text-decoration: underline;">indicateur OTIF</a>, le <a href="/blog/calculer-stock-securite-fournisseur" style="color: #38bdf8; text-decoration: underline;">calcul de votre stock de sécurité</a> et la <a href="/blog/arnaques-fournisseurs-virements-pme-comment-proteger-achats" style="color: #38bdf8; text-decoration: underline;">sécurisation des changements de coordonnées et achats</a>.
    </p>

    <h2 class="text-2xl font-bold text-white mt-12 mb-6">Foire Aux Questions (FAQ)</h2>

    <div class="space-y-6 text-slate-200">
      <div class="rounded-xl border border-white/10 bg-slate-900/60 p-6">
        <h3 class="text-xl font-semibold text-white mb-3">Comment gérer un reliquat quand le fournisseur facture toute la commande ?</h3>
        <p class="text-base text-slate-300 leading-relaxed">
          Signalez l'écart dès la réception en vous appuyant sur le bon de livraison et la commande initiale, puis demandez soit un avoir/facture rectificative sur le non-livré, soit une confirmation écrite de la date de livraison du reliquat.
        </p>
      </div>

      <div class="rounded-xl border border-white/10 bg-slate-900/60 p-6">
        <h3 class="text-xl font-semibold text-white mb-3">Pourquoi conserver une trace écrite du bon de livraison émargé ?</h3>
        <p class="text-base text-slate-300 leading-relaxed">
          Le BL émargé atteste de la remise des marchandises et permet d'objectiver tout écart de quantité, retard ou dommage lors du rapprochement avec la facture.
        </p>
      </div>
    </div>

    <div class="mt-10 rounded-2xl border border-white/10 bg-slate-900 p-8 text-center">
      <h3 class="text-xl font-bold text-white mb-3">Gardez la maîtrise de vos réceptions et reliquats</h3>
      <p class="text-base text-slate-300 mb-4">Centralisez vos commandes et réceptions pour limiter les écarts et litiges en PME avec BuyLogic.</p>
      <a href="/login" class="inline-block rounded-xl bg-cyan-400 px-6 py-3 text-base font-bold text-slate-950 transition hover:bg-cyan-300">
        Essayer BuyLogic &rarr;
      </a>
    </div>
  `,
};