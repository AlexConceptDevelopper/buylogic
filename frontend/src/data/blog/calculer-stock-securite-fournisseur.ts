import type { Article } from "../../types/Article";

export const article: Article = {
  slug: "calculer-stock-securite-fournisseur",
  title:
    "Calculer son stock de sécurité fournisseur : la formule simple pour éviter la rupture en PME",
  description:
    "Guide pratique pas à pas pour intégrer le délai réel de livraison dans le calcul de votre seuil de réapprovisionnement et sécuriser votre trésorerie.",
  date: "26 Septembre 2026",
  category: "Optimisation",
  readTime: "5 min de lecture",
  content: `
    <p class="text-lg text-slate-300 leading-relaxed font-medium">
      Combien de fois vous êtes-vous retrouvé bloqué en plein milieu d'une commande ou face à un client dans l'impasse à cause d'une pièce ou d'une matière première manquante ?
    </p>

    <p>
      Dans la gestion quotidienne d'une PME, la rupture de stock est un poison silencieux. Elle entraîne des coûts cachés importants : frais de port express pour rattraper le retard, temps perdu en relances et clients déçus qui risquent d'aller voir ailleurs.
    </p>

    <p>
      Pourtant, beaucoup d'entreprises gèrent encore leurs approvisionnements « à l'œil » ou se fient uniquement au délai théorique promis par leur fournisseur. Résultat : dès qu'un transporteur accuse du retard ou qu'un fournisseur subit une tension de production, l'organisation est prise de court.
    </p>

    <p>
      Heureusement, il existe une méthode simple pour calculer un <strong>stock de sécurité</strong> efficace, sans avoir besoin de déployer un ERP lourd et coûteux.
    </p>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">1. C'est quoi exactement le stock de sécurité ?</h2>

    <p>
      Le stock de sécurité, ce n'est pas votre stock habituel de roulement. C'est votre <strong>coussin d'air</strong> : la quantité minimale de marchandises à conserver pour absorber les aléas opérationnels :
    </p>

    <ul class="list-disc pl-6 space-y-2 text-slate-300">
      <li>Un retard de livraison imprévu de la part du fournisseur ou du transporteur.</li>
      <li>Une hausse ponctuelle de la demande client supérieure aux prévisions habituelles.</li>
    </ul>

    <p class="mt-4">
      L'objectif est de trouver l'équilibre entre <strong>limiter le risque de rupture</strong> et <strong>ne pas immobiliser inutilement de trésorerie</strong> dans des références dormantes.
    </p>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">2. La formule simple pour le calculer</h2>

    <p>
      Inutile de partir sur des modèles statistiques complexes pour démarrer. En PME, une formule pragmatique consiste à croiser la variabilité des délais fournisseurs avec votre rythme de consommation :
    </p>

    <div class="my-6 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-5 text-center font-mono text-cyan-300 text-sm sm:text-base">
      Stock de Sécurité = (Délai max de livraison - Délai moyen) &times; Consommation journalière moyenne
    </div>

    <p>Décomposons chaque paramètre pour appliquer le calcul facilement :</p>

    <ol class="list-decimal pl-6 space-y-2 text-slate-300">
      <li><strong>La consommation journalière moyenne :</strong> le nombre moyen d'unités consommées ou vendues par jour sur une période représentative.</li>
      <li><strong>Le délai moyen fournisseur :</strong> le temps habituel entre la commande et la réception (par exemple 5 jours).</li>
      <li><strong>Le délai maximum fournisseur :</strong> le délai observé lors des retards notables (par exemple 9 jours).</li>
    </ol>

    <h3 class="text-xl font-semibold text-white mt-6 mb-3">Un exemple concret :</h3>

    <p>Imaginons une PME de négoce de pièces industrielles :</p>
    <ul class="list-disc pl-6 space-y-2 text-slate-300">
      <li>Consommation moyenne : <strong>10 pièces par jour</strong>.</li>
      <li>Délai moyen de livraison : <strong>5 jours</strong>.</li>
      <li>Délai maximum constaté : <strong>9 jours</strong>.</li>
    </ul>

    <p class="mt-4 font-semibold text-cyan-400">
      Calcul : (9 - 5) &times; 10 = 4 &times; 10 = 40 pièces.
    </p>

    <p class="mt-2">
      Le matelas de sécurité recommandé est donc de <strong>40 pièces</strong>. Dès que le stock disponible approche ou passe sous ce seuil, le réapprovisionnement doit être déclenché. Pour structurer l'ensemble de vos stocks, consultez notre <a href="/solutions/gestion-stock-pme" style="color: #38bdf8; text-decoration: underline;">guide de gestion de stock pour PME</a>.
    </p>

    <div class="my-10 rounded-2xl border border-cyan-500/30 bg-linear-to-r from-slate-900 via-slate-900 to-cyan-950 p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
      <div class="space-y-1 text-left">
        <span class="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">Outil Métier 100% Gratuit</span>
        <h4 class="text-lg font-bold text-white">Votre seuil d'alerte est atteint ?</h4>
        <p class="text-xs text-slate-300 leading-relaxed">
          Passez votre commande fournisseur sans perdre de temps. Utilisez notre générateur pour éditer, télécharger en PDF ou envoyer votre bon de commande par e-mail sans inscription.
        </p>
      </div>
      <a
        href="/outils/generateur-bon-de-commande-pdf-gratuit"
        class="shrink-0 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-xs font-bold text-slate-950 transition hover:bg-cyan-300 shadow-lg shadow-cyan-400/20 text-nowrap"
      >
        Générer un bon de commande gratuit &rarr;
      </a>
    </div>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">3. Pourquoi les tableurs Excel montrent vite leurs limites</h2>

    <p>
      Faire ce calcul ponctuellement sur un tableur est un bon point de départ. En revanche, dès que le catalogue compte des dizaines ou centaines de références, la mise à jour manuelle des moyennes et des délais devient chronophage et exposée aux erreurs de formule.
    </p>

    <p>
      Si vous souhaitez dépasser les limites des feuilles de calcul éparpillées, découvrez nos <a href="/solutions/alternative-excel-gestion-stock" style="color: #38bdf8; text-decoration: underline;">alternatives Excel pour la gestion de stock</a> et notre retour sur <a href="/blog/digitalisation-achats-pme-peur-transition" style="color: #38bdf8; text-decoration: underline;">la transition digitale des achats en PME</a>.
    </p>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">4. Passez d'une gestion réactive à une anticipation plus fiable</h2>

    <p>
      Anticiper les réapprovisionnements permet d'éviter les commandes urgentes coûteuses tout en gardant un œil sur la trésorerie immobilisée.
    </p>

    <p>
      <strong>BuyLogic</strong> a été pensé pour aider les PME à structurer leurs achats et leurs stocks avec un outil clair, sans la complexité des grands ERP.
    </p>

    <h2 class="text-2xl font-bold text-white mt-12 mb-6">Foire Aux Questions (FAQ)</h2>

    <div class="space-y-6 text-slate-200">
      <div class="rounded-xl border border-white/10 bg-slate-900/60 p-6">
        <h3 class="text-xl font-semibold text-white mb-3">Quelle période choisir pour calculer la consommation moyenne et les délais ?</h3>
        <p class="text-base text-slate-300 leading-relaxed">
          Appuyez-vous de préférence sur les 3 à 6 derniers mois d'historique, en tenant compte de la saisonnalité éventuelle de votre activité afin d'éviter de fausser les moyennes.
        </p>
      </div>

      <div class="rounded-xl border border-white/10 bg-slate-900/60 p-6">
        <h3 class="text-xl font-semibold text-white mb-3">Faut-il appliquer le même stock de sécurité à toutes les références ?</h3>
        <p class="text-base text-slate-300 leading-relaxed">
          Non. Concentrez la précision sur vos références clés (forte rotation, marge importante ou fournisseur peu fiable) et gardez des règles plus simples pour les articles à faible impact.
        </p>
      </div>
    </div>

    <div class="mt-10 rounded-2xl border border-white/10 bg-slate-900 p-8 text-center">
      <h3 class="text-lg font-bold text-white mb-2">Envie de limiter les ruptures de stock ?</h3>
      <p class="text-sm text-slate-400 mb-4">Découvrez comment BuyLogic aide les PME à piloter leurs achats et leurs approvisionnements au quotidien.</p>
      <a href="/login" class="inline-block rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">
        Essayer BuyLogic &rarr;
      </a>
    </div>
  `,
};