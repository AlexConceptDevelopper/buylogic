import type { Article } from "../../types/Article";

export const article: Article = {
  slug: "gestion-reliquats-pme-livraisons-partielles",
  title:
    "Gestion des reliquats en PME : comment éviter les oublis de livraison et les ruptures en chaîne ?",
  description:
    "Livraisons partielles, articles manquants, relances oubliées : méthode pratique pour suivre les reliquats fournisseurs et protéger vos stocks et marges en PME.",
  date: "28 Novembre 2026",
  category: "Logistique & Approvisionnements",
  readTime: "7 min de lecture",
  content: `
    <p class="text-lg text-slate-300 leading-relaxed font-medium">
      Vous avez passé une commande de 50 unités. Le camion arrive : 35 unités sont bien là, 15 manquent à l'appel. Le fournisseur vous dit que « le reste partira dès que possible ». Deux semaines plus tard, personne n'a relancé, le chantier ou la préparation est bloquée, et vous ne savez même plus si la facture porte sur 35 ou 50 unités.
    </p>

    <p>
      Bienvenue dans le quotidien classique des <strong>reliquats</strong> en PME. Pris un par un, un reliquat semble banal. Accumulés sur plusieurs semaines entre plusieurs fournisseurs, les reliquats deviennent un vrai trou noir opérationnel : oublis de livraison, ruptures en cascade, double commande par erreur ou litiges de facturation.
    </p>

    <p>
      Voyons comment structurer le suivi des reliquats simplement, sans y passer des heures ni transformer votre gestion en usine à gaz.
    </p>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">1. C'est quoi un reliquat (et pourquoi il fait tant de dégâts) ?</h2>

    <p>
      Un <strong>reliquat</strong> correspond à la fraction d'une commande qui n'a pas encore été livrée (ou exécutée) à l'issue d'une première livraison partielle.
    </p>

    <p>Le problème ne vient pas seulement du fait qu'un fournisseur livre en deux temps. Les vrais dégâts apparaissent quand l'information se perd entre les personnes et les outils :</p>

    <ul class="list-disc pl-6 space-y-2 text-slate-300">
      <li><strong>L'effet « commande soldée trop vite » :</strong> un bon de commande est classé comme traité alors qu'il reste 15 pièces à recevoir.</li>
      <li><strong>Le risque de doublon ou de rupture :</strong> sans visibilité claire sur le reste à livrer, on repasse parfois une nouvelle commande inutile ou, à l'inverse, on attend une livraison qui n'arrive jamais à temps, ce qui pèse sur votre <a href="/blog/calculer-stock-securite-fournisseur" style="color: #38bdf8; text-decoration: underline;">stock de sécurité fournisseur</a>.</li>
      <li><strong>Le flou sur la facturation :</strong> une facture est émise sur la totalité de la commande alors qu'une partie est encore en reliquat, ce qui nourrit les <a href="/blog/gestion-litiges-fournisseurs-factures-reliquats" style="color: #38bdf8; text-decoration: underline;">litiges fournisseurs et écarts de facturation</a>.</li>
      <li><strong>La baisse de fiabilité perçue :</strong> les livraisons partielles et retards de reliquats plombent directement l'<a href="/blog/mesurer-performance-fournisseur-indicateur-otif-pme" style="color: #38bdf8; text-decoration: underline;">indicateur OTIF (On-Time In-Full)</a> de vos fournisseurs.</li>
    </ul>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">2. Pourquoi les fichiers Excel et les e-mails s'essoufflent vite</h2>

    <p>
      Quand on gère quelques commandes par mois, un tableau Excel ou une boîte mail peut suffire. Dès que le volume grimpe ou que plusieurs personnes interviennent (achats, réception, atelier/chantier, compta), la méthode artisanale montre vite ses limites :
    </p>

    <ul class="list-disc pl-6 space-y-2 text-slate-300">
      <li>Les mises à jour se font à retardement ou dans des versions de fichiers différentes.</li>
      <li>Les promesses orales ou par e-mail (« on vous livre mardi prochain ») ne sont pas reliées à une date de relance claire.</li>
      <li>Personne n'a une vue synthétique des reliquats ouverts par fournisseur ou par urgence.</li>
    </ul>

    <p class="mt-4">
      Si vous sentez que ce suivi manuel devient une charge lourde, vous pouvez consulter notre page sur la <a href="/solutions/alternative-excel-gestion-stock" style="color: #38bdf8; text-decoration: underline;">gestion de stock et d'approvisionnement alternative à Excel</a> ainsi que notre retour sur <a href="/blog/digitalisation-achats-pme-peur-transition" style="color: #38bdf8; text-decoration: underline;">la peur de la digitalisation des achats en PME</a>.
    </p>

    <div class="my-8 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-6 text-slate-200">
      <div class="flex items-center gap-2 font-bold text-cyan-400 mb-2 text-lg">
        <span>💡</span> Réflexe clé à la réception :
      </div>
      <p class="text-base sm:text-lg leading-relaxed">
        Ne validez jamais une réception partielle comme « terminée » sans enregistrer explicitement la <strong>quantité reçue</strong> et la <strong>quantité restante en reliquat</strong>. C'est ce geste simple qui évite les oublis silencieux.
      </p>
    </div>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">3. Une méthode simple en 4 étapes pour maîtriser les reliquats</h2>

    <p>
      Pour garder la main sur vos livraisons partielles sans alourdir le quotidien, mettez en place un cadre clair :
    </p>

    <ol class="list-decimal pl-6 space-y-2 text-slate-300">
      <li><strong>Distinguer réception partielle et commande clôturée :</strong> à chaque arrivée de marchandise, enregistrez les quantités réellement livrées et gardez le reliquat visible tant qu'il n'est pas réceptionné ou annulé d'un commun accord.</li>
      <li><strong>Fixer une date prévisionnelle de reliquat :</strong> demandez systématiquement au fournisseur une date estimée pour le solde restant, plutôt qu'un vague « dès que possible ».</li>
      <li><strong>Planifier des relances courtes et régulières :</strong> passez en revue les reliquats ouverts chaque semaine (ou plus souvent sur les références critiques) pour relancer avant la rupture.</li>
      <li><strong>Croiser réception, reliquat et facture :</strong> avant de valider un règlement, vérifiez que la facture correspond bien aux quantités réellement livrées et non au reliquat non reçu — tout en gardant vos réflexes de contrôle face aux <a href="/blog/arnaques-fournisseurs-virements-pme-comment-proteger-achats" style="color: #38bdf8; text-decoration: underline;">fraudes aux faux fournisseurs et changements de RIB</a>.</li>
    </ol>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">4. Centraliser le suivi avec BuyLogic</h2>

    <p>
      L'objectif d'un outil de pilotage des achats comme <a href="/solutions/gestion-achats-pme" style="color: #38bdf8; text-decoration: underline;">BuyLogic</a> est justement d'éviter que les reliquats ne se perdent entre un e-mail, un bon de livraison et un tableur. En gardant une trace structurée de vos commandes et réceptions, vous voyez plus clairement ce qui est en attente, ce qui est en retard et ce qui impacte vos stocks.
    </p>

    <h2 class="text-2xl font-bold text-white mt-12 mb-6">Foire Aux Questions (FAQ)</h2>

    <div class="space-y-6 text-slate-200">
      <div class="rounded-xl border border-white/10 bg-slate-900/60 p-6">
        <h3 class="text-xl font-semibold text-white mb-3">Que faire si un reliquat traîne trop longtemps chez un fournisseur ?</h3>
        <p class="text-base text-slate-300 leading-relaxed">
          Demandez une date ferme de livraison. Si le délai devient incompatible avec vos besoins ou vos engagements clients, arbitrez entre maintenir le reliquat, accepter une livraison alternative ou annuler le solde non livré pour commander ailleurs.
        </p>
      </div>

      <div class="rounded-xl border border-white/10 bg-slate-900/60 p-6">
        <h3 class="text-xl font-semibold text-white mb-3">Faut-il suivre tous les reliquats avec la même rigueur ?</h3>
        <p class="text-base text-slate-300 leading-relaxed">
          Gardez une trace de tous les reliquats pour éviter les erreurs de facturation, mais concentrez vos relances prioritaires sur les articles à forte rotation, à risque de rupture ou liés à une commande client urgente.
        </p>
      </div>
    </div>

    <div class="mt-10 rounded-2xl border border-white/10 bg-slate-900 p-8 text-center">
      <h3 class="text-xl font-bold text-white mb-3">Ne laissez plus vos reliquats passer sous les radars</h3>
      <p class="text-base text-slate-300 mb-4">Centralisez vos commandes et réceptions en PME pour mieux anticiper les manques et sécuriser vos stocks avec BuyLogic.</p>
      <a href="/login" class="inline-block rounded-xl bg-cyan-400 px-6 py-3 text-base font-bold text-slate-950 transition hover:bg-cyan-300">
        Essayer BuyLogic &rarr;
      </a>
    </div>
  `,
};