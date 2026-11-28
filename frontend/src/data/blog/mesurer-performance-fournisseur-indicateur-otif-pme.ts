import type { Article } from "../../types/Article";

export const article: Article = {
  slug: "mesurer-performance-fournisseur-indicateur-otif-pme",
  title: "Votre fournisseur est-il vraiment fiable ? L'indicateur OTIF expliqué aux PME",
  description:
    "Fini les retards masqués et les reliquats manquants. Apprenez à calculer simplement le taux OTIF pour piloter vos fournisseurs avec des données concrètes.",
  date: "20 Octobre 2026",
  category: "Performance & Négociation",
  readTime: "7 min de lecture",
  content: `
    <p class="text-lg text-slate-300 leading-relaxed font-medium">
      « Tout sera livré mardi sans faute ! » C'est une promesse fréquente, mais sur le terrain, des manquants ou des retards viennent parfois perturber la production ou les chantiers. Comment passer du ressenti à une mesure factuelle ?
    </p>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">1. Qu'est-ce que l'indicateur OTIF (On-Time In-Full) ?</h2>

    <p>
      L'<strong>OTIF</strong> (<em>On-Time In-Full</em>) est un indicateur clé pour évaluer la fiabilité logistique d'un fournisseur :
    </p>

    <div class="my-6 rounded-xl border-l-4 border-cyan-400 bg-slate-900/80 p-5 italic text-slate-200">
      « La commande a-t-elle été livrée complète (In-Full) ET à la date prévue (On-Time) ? »
    </div>

    <p>Contrairement à une simple moyenne de délais, l'OTIF met en lumière les livraisons partielles et les retards :</p>

    <ul class="list-disc pl-6 space-y-2 text-slate-300">
      <li><strong>Exemple incomplet / reliquat :</strong> vous commandez 100 pièces pour mardi ; 90 arrivent mardi et 10 le jeudi. La livraison n'était pas complète le jour J.</li>
      <li><strong>Exemple conforme :</strong> les 100 pièces arrivent dans les délais et quantités convenus.</li>
    </ul>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">2. La formule de calcul accessible aux PME</h2>

    <p>Pas besoin d'un outil complexe pour suivre l'OTIF de manière régulière :</p>

    <div class="my-8 rounded-2xl border border-cyan-500/20 bg-slate-900 p-6 text-center">
      <div class="text-xs text-cyan-400 font-mono mb-2">// FORMULE CLÉ</div>
      <div class="text-lg sm:text-xl font-bold text-white">
        Taux OTIF (%) = ( Commandes Conformes &amp; À l'Heure / Total Commandes Passées ) &times; 100
      </div>
    </div>

    <p>
      Selon votre secteur et votre tolérance aux aléas, ce suivi permet d'identifier rapidement les fournisseurs réguliers et ceux qui génèrent des reliquats ou des urgences.
    </p>

    <h2 class="text-2xl font-bold text-white mt-8 mb-4">3. Exploiter l'OTIF dans vos stocks et vos échanges fournisseurs</h2>

    <p>
      Disposer d'un historique de livraisons et de réceptions aide à prendre de meilleures décisions :
    </p>

    <ol class="list-decimal pl-6 space-y-2 text-slate-300">
      <li><strong>Objectiver les discussions :</strong> appuyez-vous sur des dates de commande et de réception concrètes plutôt que sur des impressions.</li>
      <li><strong>Ajuster vos seuils :</strong> reliez la fiabilité de livraison au <a href="/blog/calculer-stock-securite-fournisseur" style="color: #38bdf8; text-decoration: underline;">calcul du stock de sécurité fournisseur</a> pour éviter les ruptures.</li>
      <li><strong>Mieux traiter les écarts :</strong> formalisez rapidement les manquants et anomalies via notre guide sur la <a href="/blog/gestion-litiges-fournisseurs-factures-reliquats" style="color: #38bdf8; text-decoration: underline;">gestion des litiges fournisseurs, factures et reliquats</a>.</li>
    </ol>

    <h2 class="text-2xl font-bold text-white mt-12 mb-6">Foire Aux Questions (FAQ)</h2>

    <div class="space-y-6 text-slate-200">
      <div class="rounded-xl border border-white/10 bg-slate-900/60 p-6">
        <h3 class="text-xl font-semibold text-white mb-3">Faut-il suivre l'OTIF sur tous les fournisseurs ?</h3>
        <p class="text-base text-slate-300 leading-relaxed">
          Commencez par vos fournisseurs stratégiques ou ceux qui pèsent le plus sur vos délais et votre stock, avant d'étendre le suivi si nécessaire.
        </p>
      </div>

      <div class="rounded-xl border border-white/10 bg-slate-900/60 p-6">
        <h3 class="text-xl font-semibold text-white mb-3">Comment suivre facilement les réceptions face aux commandes ?</h3>
        <p class="text-base text-slate-300 leading-relaxed">
          En centralisant vos bons de commande et vos réceptions (y compris les livraisons partielles) dans un outil dédié comme BuyLogic, vous gardez une trace claire de ce qui est livré ou en attente.
        </p>
      </div>
    </div>

    <div class="mt-10 rounded-2xl border border-white/10 bg-slate-900 p-8 text-center">
      <h3 class="text-xl font-bold text-white mb-3">Pilotez vos achats et vos réceptions avec plus de clarté</h3>
      <p class="text-base text-slate-300 mb-4">Suivez vos commandes et anticipez les ruptures en PME avec BuyLogic.</p>
      <a href="/login" class="inline-block rounded-xl bg-cyan-400 px-6 py-3 text-base font-bold text-slate-950 transition hover:bg-cyan-300">
        Essayer BuyLogic &rarr;
      </a>
    </div>
  `,
};