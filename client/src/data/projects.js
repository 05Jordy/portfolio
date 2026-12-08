// Fiches projets — renseignées avec vos réalisations réelles.
// Aucune donnée inventée : complétez ou ajoutez des projets ici.
// Champs : name, goal, features[], stack[], role, limits[], demo, repo, featured

export const projects = [
  {
    name: "Patwari Distribution",
    goal: "Boutique en ligne complète pour Patwari Distribution (épicerie africaine, produits frais et surgelés, cosmétiques naturels) livrés en Suisse : catalogue de 1 202 articles, commande sur facture et back-office de gestion.",
    features: [
      "Catalogue de 1 202 articles avec recherche instantanée, filtres par catégorie, marque et disponibilité, fiches produit avec variantes",
      "Panier persistant et tunnel de commande invité ou connecté, commande sur facture envoyée par e-mail",
      "Suivi de commande par numéro et e-mail, espace client (commandes, adresses, profil, mot de passe)",
      "Back-office complet : tableau de bord, produits, stocks, commandes, clients, devis professionnels, promotions, pages éditables et réglages",
      "Pages de contact et demandes de devis professionnel qui arrivent directement dans le back-office",
    ],
    stack: ["React 18", "React Router 7", "Vite 6", "Node.js", "Express", "PostgreSQL", "JWT httpOnly", "bcrypt"],
    role: "Développeur solo — conception, développement frontend et backend, base de données, back-office et mise en production.",
    limits: ["Aucun paiement en ligne : commande sur facture (moteur Stripe/mock conservé dans le code pour usage futur)"],
    demo: "https://www.uniontradesuisse.tech",
    featured: true,
  },
  {
    name: "Cabinet SpiritVie",
    goal: "Site complet d'un cabinet de bien-être et de soins énergétiques : présenter les prestations et permettre aux clients de réserver et payer leurs consultations en ligne, dont les séances à distance.",
    features: [
      "Prise de rendez-vous en ligne, avec séances à distance en visioconférence via Google Meet",
      "Intégration du paiement en ligne avec Stripe",
      "Présentation des prestations, tarifs et coordonnées du cabinet",
      "Accompagnement proposé en visioconférence, en cabinet ou à domicile",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Stripe"],
    role: "Développeur solo — conception, développement frontend et backend, base de données et mise en ligne.",
    limits: [],
    demo: "https://www.cabinetspiritvie.com",
    featured: true,
  },
];
