// =====================================================
//  SOUABNI DELIVERY — CONFIGURATION, RESTAURANTS ET MENUS
//  Pour ajouter un produit : copie une ligne et change-la.
//  Les prix sont en dinars (DT).
// =====================================================

const CONFIG = {
  nom: "Souabni Delivery",
  whatsapp: "21625925541",         // <-- numéro WhatsApp (indicatif + numéro, sans + ni espace)
  telephone: "25 925 541",          // <-- numéro affiché sur le site
  horaires: "Tous les jours · 10h00 – 01h00",

  // ----- Horaires d'ouverture -----
  //  Format : "HH:MM-HH:MM", plusieurs créneaux séparés par une virgule.
  //  Après minuit, c'est accepté : "18:00-01:00".
  //  « tous » = tous les jours ; un jour précis (dim lun mar mer jeu ven sam) remplace « tous ».
  //  "fermé" = fermé ce jour-là.
  //  Ces horaires servent pour Souabni (boissons, livraison spéciale) et pour les
  //  restaurants qui n'ont pas leurs propres « horaires ».
  ouverture: { tous: "10:00-01:00" },
  bientotMinutes: 60,   // « ouvre bientôt » si l'ouverture est dans moins de 60 min

  // ----- Frais de livraison selon la distance -----
  //  Exemples :  0,8 km → 3.000 · 1,4 km → 3.500 · 2 km → 4.000
  //              3,2 km → 5.500 · 5 km → 7.000
  livraison: {
    prixDeBase: 3.000,   // prix jusqu'à « kmInclus »
    kmInclus: 1,         // le 1er km est compris dans le prix de base
    prixParKm: 1.000,    // chaque km en plus
    arrondi: 0.500,      // arrondi au 500 millimes supérieur (mettre 1.000 pour arrondir au dinar)
    distanceMax: 20,    // au-delà : « hors zone de livraison »
    facteurRoute: 1.3,   // la route est ~30 % plus longue que la ligne droite
  },

  // Point de départ des livreurs (utilisé si un restaurant n'a pas sa propre position).
  // ⚠️ À REMPLIR : sur Google Maps, clic droit sur l'endroit → cliquer sur les chiffres pour les copier.
  depart: { lat: 33.809494, lng: 10.990832 },   // Rond-point du Lotophage, Midoun (Djerba)
};

// =====================================================
//  MENU — PIZZERIA EL BOSTENE (بيتزاريا البستان)
//  Recopié de la carte papier. Les boissons de la carte ne sont pas reprises :
//  on utilise « Boissons Souabni ».
//  null = taille non disponible.
// =====================================================
const MENU_ELBOSTENE = [
  {
    id: "pizzas",
    titre: "Les Pizzas",
    titreAr: "البيتزا",
    icone: "🍕",
    tailles: ["Complet", "Mini"],
    produits: [
      { nom: "Pizza Bousten", ar: "بيتزا البستان", desc: "S.Tomate · Fromage · Poivron · Oignon · Câpre · Fruits de mer · Thon · Oeuf · Champignons", prix: [18, 13] },
      { nom: "Pizza Neptune", ar: "نبتون", desc: "S.Tomate · Fromage · Thon", prix: [13, 9.5] },
      { nom: "Pizza Regina", ar: "ريجينا", desc: "S.Tomate · Fromage · Champignons · Câpre · Salami", prix: [13, 9.5] },
      { nom: "Pizza Stromboli", ar: "سترومبولي", desc: "S.Tomate · Fromage · Câpre · Olive · Anchois · Oeuf", prix: [14, 10] },
      { nom: "Pizza 4 Saisons", ar: "الفصول الأربعة", desc: "S.Tomate · Fromage · Champignons · Poivrons · Oignon · Salami · Thon · Oeuf", prix: [16, 12] },
      { nom: "Pizza Margherita", ar: "مارغريتا", desc: "S.Tomate · Fromage", prix: [12, 9] },
      { nom: "Pizza Orientale", ar: "شرقية", desc: "S.Tomate · Fromage · Poivron · Oignon · Merguez", prix: [16, 12] },
      { nom: "Pizza Napolitaine", ar: "نابوليتان", desc: "S.Tomate · Fromage · Câpre · Anchois", prix: [13.5, 9.5] },
      { nom: "Pizza Calzone", ar: "كالزوني", desc: "S.Tomate · Fromage · Salami · Champignons · Oeuf", prix: [13, 10] },
      { nom: "Pizza Saumon", ar: "سلمون", desc: "S.Tomate · Fromage · Saumon", prix: [16, 12] },
      { nom: "Pizza 4 Fromages", ar: "4 أجبان", desc: "S.Tomate · 4 Fromages", prix: [18, 14] },
      { nom: "Pizza Turque", ar: "تركية", desc: "S.Tomate · Fromage · Poivron · Oignon · Viande hachée", prix: [17, 14] },
      { nom: "Pizza Fruits de Mer", ar: "ثمار البحر", desc: "S.Tomate · Fromage · Fruits de mer", prix: [15, 12] },
      { nom: "Pizza Reine", ar: "رين", desc: "S.Tomate · Fromage · Poivron · Aubergine · Champignons · Courgette · Olive · Oignon", prix: [14, 10.5] },
      { nom: "Pizza Galette Thon", ar: "قالات تن", desc: "Double pâte · S.Tomate · Fromage · Thon", prix: [16, 12] },
      { nom: "Pizza Galette Escalope / Chawarma", ar: "قالات إسكالوب / شاورما", desc: "Double pâte · S.Tomate · Fromage · Escalope ou Chawarma (précisez en remarque)", prix: [17, 13] },
      { nom: "Pizza Pepperoni", ar: "بيبيروني", desc: "S.Tomate · Fromage · Pepperoni", prix: [15, 11] },
      { nom: "Pizza Végétarienne", ar: "نباتية", desc: "S.Tomate · Fromage · Tomate fraîche · Oignon · Poivron", prix: [13, 10] },
      { nom: "Pizza Djerbienne", ar: "جربية", desc: "S.Tomate · Fromage · Poivron · Oignon · Oeuf · Thon", prix: [14, 10] },
      { nom: "Pizza Jambon", ar: "جمبون", desc: "S.Tomate · Fromage · Jambon", prix: [15, 11] },
      { nom: "Pizza Escalope", ar: "إسكالوب", desc: "S.Tomate · Fromage · Poivron · Oignon · Escalope", prix: [16, 12] },
      { nom: "Pizza Chawarma", ar: "شاورما", desc: "S.Tomate · Fromage · Poivron · Oignon · Chawarma", prix: [16, 12] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Nos Sandwichs",
    titreAr: "الصندويتشات",
    icone: "🥙",
    tailles: ["Libanais", "Sandwich", "Makloub"],
    produits: [
      { nom: "Escalope", ar: "إسكالوب", prix: [9, 7, 9] },
      { nom: "Chawarma", ar: "شاورما", prix: [9, 7, 9] },
      { nom: "Merguez", ar: "مرقاز", prix: [9, 7.5, 9] },
      { nom: "Thon", ar: "تن", prix: [8.5, 6.5, 8.5] },
      { nom: "Salami", ar: "صلامي", prix: [8.5, 6.5, 8.5] },
      { nom: "Steak", ar: "ستاك", prix: [9, 7.5, 9] },
      { nom: "Kwika", ar: "كويكة", prix: [8, 6.5, 8] },
      { nom: "Fromage", ar: "فرماج", prix: [7.5, 6, 7.5] },
      { nom: "Oeuf", ar: "عظم", prix: [null, 4, null] },
      { nom: "Kebda", ar: "كبدة", prix: [10, 8, 10] },
      { nom: "Escalope Panée", ar: "إسكالوب باني", prix: [10, 8.5, 10] },
      { nom: "Cordon Bleu", ar: "كوردون بلو", prix: [10, 8.5, 10] },
    ],
  },
  {
    id: "baguettes",
    titre: "Baguettes Farcies",
    titreAr: "باقات فارسي",
    icone: "🥖",
    produits: [
      { nom: "Baguette Farcie Thon", ar: "باقات فارسي تن", prix: [11] },
      { nom: "Baguette Farcie Escalope / Chawarma", ar: "باقات فارسي إسكالوب / شاورما", desc: "Escalope ou Chawarma (précisez en remarque)", prix: [12] },
      { nom: "Baguette Farcie Kebda", ar: "باقات فارسي كبدة", prix: [13] },
      { nom: "Baguette Escalope Panée / Cordon Bleu", ar: "باقات إسكالوب باني / كوردون بلو", desc: "Escalope panée ou Cordon bleu (précisez en remarque)", prix: [14] },
    ],
  },
  {
    id: "plats",
    titre: "Nos Plats",
    titreAr: "الأطباق",
    icone: "🍽️",
    tailles: ["Complet", "Mini"],
    produits: [
      { nom: "Plat Escalope", ar: "طبق إسكالوب", prix: [16, 12] },
      { nom: "Plat Chawarma", ar: "طبق شاورما", prix: [17, 13] },
      { nom: "Plat Mixte", ar: "طبق مشكل", desc: "Escalope · Chawarma · Merguez", prix: [21, 16] },
      { nom: "Plat Kebda", ar: "طبق كبدة", prix: [17, 14] },
      { nom: "Escalope Panée", ar: "إسكالوب باني", prix: [17, 14] },
      { nom: "Cordon Bleu", ar: "كوردون بلو", desc: "Complet : 4 pièces · Mini : 3 pièces", prix: [18, 15] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Salami", ar: "صلامي", prix: [2] },
      { nom: "Thon", ar: "تن", prix: [3] },
      { nom: "Champignons", ar: "شامبينيون", prix: [2.5] },
      { nom: "Oeuf / Fromage tranche", ar: "عظم / فرماج", prix: [0.5] },
      { nom: "Escalope / Chawarma", ar: "إسكالوب / شاورما", prix: [3] },
      { nom: "Fromage Becha", ar: "فرماج بيشا", prix: [4] },
      { nom: "4 Fromages", ar: "4 أجبان", prix: [5] },
      { nom: "Frites", ar: "فريت", prix: [3] },
      { nom: "Frites sur pizza", ar: "فريت على البيتزا", prix: [1] },
    ],
  },
];

// =====================================================
//  MENU — PIZZERIA LE PARADIS (Midoun · pizzeria artisanale napolitaine, au feu de bois)
//  Recopié de la carte papier, sans les boissons.
// =====================================================
const MENU_PARADIS = [
  {
    id: "pizzas",
    titre: "Les Pizzas",
    titreAr: "البيتزا",
    icone: "🍕",
    tailles: ["26 cm", "29 cm", "40 cm"],
    produits: [
      { nom: "Neptune", ar: "نبتون", desc: "S.Tomate · Fromage · Thon · Olive", prix: [9, 13, 23] },
      { nom: "Margherita", ar: "مارغريتا", desc: "S.Tomate · Fromage", prix: [8, 12, 22] },
      { nom: "4 Saisons", ar: "الفصول الأربعة", desc: "S.Tomate · Fromage · Thon · Salami · Oeuf · Oignon · Piment · Champignon", prix: [11, 15, 27] },
      { nom: "Djerbienne", ar: "جربية", desc: "S.Tomate · Fromage · Thon · Oeuf · Oignon · Piment", prix: [10, 14, 26] },
      { nom: "Regina", ar: "ريجينا", desc: "S.Tomate · Fromage · Champignons · Salami · Câpre", prix: [9, 12.5, 25] },
      { nom: "4 Fromages", ar: "4 أجبان", desc: "S.Tomate · 4 Fromages", prix: [13, 18, 30] },
      { nom: "Escalope", ar: "إسكالوب", desc: "S.Tomate · Fromage · Escalope · Olive", prix: [11, 16, 28.5] },
      { nom: "Chawarma", ar: "شاورما", desc: "S.Tomate · Fromage · Chawarma", prix: [12, 17, 28] },
      { nom: "Galette Escalope", ar: "قالات إسكالوب", desc: "S.Tomate · Fromage · Escalope", prix: [12.5, 17, 29.5] },
      { nom: "Galette Chawarma", ar: "قالات شاورما", desc: "S.Tomate · Fromage · Chawarma", prix: [13, 18, 29] },
      { nom: "Galette Thon", ar: "قالات تن", desc: "S.Tomate · Fromage · Double pâte · Thon", prix: [11.5, 16, 27] },
      { nom: "Oriental", ar: "شرقية", desc: "S.Tomate · Fromage · Merguez · Olive", prix: [11, 13.5, 26.5] },
      { nom: "Viande Hachée", ar: "لحم مفروم", desc: "S.Tomate · Fromage · Viande hachée", prix: [12, 16, 29] },
      { nom: "Pepperoni", ar: "بيبيروني", desc: "S.Tomate · Fromage · Pepperoni", prix: [9.5, 13.5, 25] },
      { nom: "Végétarienne", ar: "نباتية", desc: "S.Tomate · Fromage · Légumes", prix: [9, 12, 21] },
      { nom: "Jambon", ar: "جمبون", desc: "S.Tomate · Fromage · Jambon", prix: [8.5, 12.5, 21] },
      { nom: "Galette Mixte", ar: "قالات ميكس", desc: "S.Tomate · Escalope · Chawarma", prix: [14, 19, 30] },
      { nom: "Paradis", ar: "براديس", desc: "S.Tomate · Fromage · Thon · Escalope · Légumes · Champignons", prix: [16, 20, 30] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Les Sandwichs",
    titreAr: "الصندويتشات",
    icone: "🥙",
    tailles: ["Tabouna", "Libanais", "Makloub"],
    produits: [
      { nom: "Escalope", ar: "إسكالوب", prix: [7, 9, 9] },
      { nom: "Chawarma", ar: "شاورما", prix: [7, 9, 9] },
      { nom: "Merguez", ar: "مرقاز", prix: [8, 9, 9] },
      { nom: "Thon", ar: "تن", prix: [6.5, 8.5, 8.5] },
      { nom: "Salami", ar: "صلامي", prix: [5.5, 7.5, 7.5] },
      { nom: "Oeuf", ar: "عظمة", prix: [4, null, null] },
      { nom: "Steak", ar: "ستاك", prix: [8.5, 9.5, 9.5] },
      { nom: "Kwika", ar: "كويكة", prix: [6, 8, 8] },
      { nom: "Foie", ar: "كبدة", prix: [8, 9, 9] },
      { nom: "Escalope Panée", ar: "إسكالوب باني", prix: [9.5, 9.5, 9.5] },
      { nom: "Cordon Bleu", ar: "كوردن بلو", prix: [7.5, 9, 9] },
      { nom: "Chikh Mix", ar: "الشيخ ميكس", desc: "Escalope · Chawarma · Merguez · Oeuf · Fromage", prix: [10, 12, 12] },
    ],
  },
  {
    id: "tacos",
    titre: "Tacos",
    titreAr: "طاكوس",
    icone: "🌯",
    produits: [
      { nom: "Tacos Escalope", ar: "طاكوس إسكالوب", prix: [11] },
      { nom: "Tacos Chawarma", ar: "طاكوس شاورما", prix: [12] },
      { nom: "Tacos Thon", ar: "طاكوس تن", prix: [10] },
      { nom: "Tacos Escalope Panée", ar: "طاكوس إسكالوب مبطن", prix: [12] },
      { nom: "Tacos Cordon Bleu", ar: "طاكوس كوردون بلو", prix: [13] },
    ],
  },
  {
    id: "baguettes",
    titre: "Baguettes Farcies",
    titreAr: "باقات فارسي",
    icone: "🥖",
    produits: [
      { nom: "B. farcie Thon", ar: "باقات فارسي تن", prix: [10] },
      { nom: "B. farcie Escalope", ar: "باقات فارسي إسكالوب", prix: [11] },
      { nom: "B. farcie Chawarma", ar: "باقات فارسي شاورما", prix: [11] },
      { nom: "B. farcie Mixte", ar: "باقات فارسي مشكلة", desc: "Escalope · Chawarma", prix: [13] },
      { nom: "B. farcie Escalope Panée", ar: "باقات فارسي إسكالوب باني", prix: [12] },
      { nom: "B. farcie Foie", ar: "باقات فارسي كبدة", prix: [12] },
      { nom: "B. farcie Cordon Bleu", ar: "باقات فارسي كوردن بلو", prix: [12] },
    ],
  },
  {
    id: "plats",
    titre: "Les Plats",
    titreAr: "الأطباق",
    icone: "🍽️",
    tailles: ["Complet", "Mini"],
    produits: [
      { nom: "Plat Escalope", ar: "طبق إسكالوب", prix: [15, 11] },
      { nom: "Plat Chawarma", ar: "طبق شاورما", prix: [16, 12] },
      { nom: "Plat Mixte", ar: "طبق مشكل", desc: "Escalope · Chawarma · Foie · Merguez", prix: [20, 16] },
      { nom: "Plat Foie", ar: "طبق كبدة", prix: [15, 12] },
      { nom: "Plat Escalope Panée", ar: "طبق إسكالوب مبطن", prix: [16, 13] },
      { nom: "Plat Merguez", ar: "طبق مرقاز", prix: [15, null] },
      { nom: "Plat Cordon Bleu", ar: "كوردون بلو", prix: [14, null] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Oeuf", ar: "عظم", prix: [0.7] },
      { nom: "Fromage", ar: "جبن", prix: [0.7] },
      { nom: "Thon", ar: "تن", prix: [3] },
      { nom: "Escalope", ar: "إسكالوب", prix: [3.5] },
      { nom: "Foie", ar: "كبدة", prix: [3.5] },
      { nom: "Chawarma", ar: "شاورما", prix: [3.5] },
      { nom: "Fromage Arabe", ar: "جبن عربي", prix: [4] },
      { nom: "Frites", ar: "فريت", prix: [3] },
      { nom: "Champignons", ar: "فطر", prix: [2.5] },
      { nom: "Salami", ar: "صلامي", prix: [1.5] },
    ],
  },
];

// =====================================================
//  MENU — RESTAURANT EL AHBEB (cuisine tunisienne)
//  Recopié de la carte papier, sans les boissons.
// =====================================================
const MENU_ELAHBEB = [
  {
    id: "entrees",
    titre: "Entrées",
    titreAr: "المقبلات",
    icone: "🥗",
    produits: [
      { nom: "Salade Tunisienne", ar: "سلطة تونسية", desc: "Entrée froide", prix: [3] },
      { nom: "Salade Mechouia", ar: "سلطة مشوية", desc: "Entrée froide", prix: [4] },
      { nom: "Soupe Tunisienne", ar: "شربة تونسية", desc: "Entrée chaude", prix: [3] },
    ],
  },
  {
    id: "traditionnels",
    titre: "Plats Traditionnels",
    titreAr: "أطباق تقليدية",
    icone: "🍲",
    produits: [
      { nom: "Mloukhiya", ar: "ملوخية", prix: [12] },
      { nom: "Kamounia à la viande", ar: "كمونية باللحم", prix: [18.5] },
      { nom: "Mermez", ar: "مرمز", prix: [15] },
      { nom: "Couscous au Poulet", ar: "كسكسي بالدجاج", prix: [10] },
      { nom: "Couscous à l'agneau", ar: "كسكسي بالعلوش", prix: [15] },
      { nom: "Spaghetti au Poulet", ar: "مقرونة سباقيتي بالدجاج", prix: [10] },
      { nom: "Spaghetti à l'agneau", ar: "مقرونة سباقيتي بالعلوش", prix: [15] },
      { nom: "Macaroni au Poulet", ar: "مقرونة بالدجاج", prix: [10] },
      { nom: "Haricot à l'agneau", ar: "لوبيا بالعلوش", prix: [15] },
      { nom: "Haricot au Poulet", ar: "لوبيا بالدجاج", prix: [10] },
      { nom: "Petit Pois", ar: "جلبانة", prix: [15] },
      { nom: "Riz Djerbien", ar: "روز جربي", prix: [7] },
    ],
  },
  {
    id: "grillades",
    titre: "Grillades & Plats",
    titreAr: "مشاوي و أطباق",
    icone: "🍖",
    produits: [
      { nom: "Escalope de dinde", ar: "إسكالوب دندي", prix: [13] },
      { nom: "Poulet Rôti", ar: "دجاج محمر", prix: [11] },
      { nom: "Côtelettes d'agneau", ar: "كوتليت علوش", prix: [20] },
      { nom: "Grillade Mixte", ar: "مشوي مشكل", prix: [18] },
      { nom: "Poisson du jour", ar: "حوت اليوم", prix: [15] },
      { nom: "Poulet Grillé", ar: "دجاج مشوي", prix: [12] },
      { nom: "Plat Merguez", ar: "طبق مرقاز", prix: [14] },
      { nom: "Plat Foie", ar: "طبق كبدة", prix: [18] },
      { nom: "Plat Kaftaji", ar: "كفتاجي", prix: [5] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Sandwichs",
    titreAr: "صندويتشات",
    icone: "🥖",
    produits: [
      { nom: "Sandwich Poulet", ar: "صندويتش دجاج", prix: [5] },
      { nom: "Sandwich Escalope", ar: "صندويتش إسكالوب", prix: [7] },
      { nom: "Sandwich Merguez", ar: "صندويتش مرقاز", prix: [6] },
    ],
  },
];

// =====================================================
//  MENU — RESTAURANT PIZZERIA EL HOUCH (مطعم بيتزاريا الحوش)
//  Avenue Salah Ben Youssef, Midoun · Tél. 99 115 013 · 75 731 534
//  Recopié de la carte papier, sans les boissons (ni café / thé).
// =====================================================
const MENU_ELHOUCH = [
  {
    id: "salades",
    titre: "Salades & Soupes",
    titreAr: "السلطات",
    icone: "🥗",
    produits: [
      { nom: "Salade tunisienne", ar: "سلطة تونسية", prix: [10] },
      { nom: "Salade mechouia", ar: "سلطة مشوية", prix: [12] },
      { nom: "Salade césar", ar: "سلطة سيزار", prix: [22] },
      { nom: "Salade composée", ar: "سلطة مشكلة", prix: [24] },
      { nom: "Salade poulpe El Houch", ar: "سلطة الأخطبوط الحوش", prix: [29] },
      { nom: "Oeufs de seiche sautés", ar: "بيض الحبار المحمص", prix: [34] },
      { nom: "Soupe de poisson", ar: "حساء السمك", prix: [10] },
      { nom: "Soupe de légumes", ar: "حساء خضروات", prix: [10] },
      { nom: "Salade du pêcheur", ar: "سلطة الصياد", prix: [36] },
    ],
  },
  {
    id: "bricks-ojja",
    titre: "Bricks & Ojja",
    titreAr: "بريك و عجة",
    icone: "🥟",
    produits: [
      { nom: "Brick au thon", ar: "بريك بالتن", prix: [10] },
      { nom: "Brick aux chevrettes", ar: "بريك بصغير الجمبري", prix: [12] },
      { nom: "Brick les doigts de Fatma", ar: "بريك صوابع فاطمة", prix: [12] },
      { nom: "Ojja aux merguez", ar: "عجة بالمرقاز", prix: [22] },
      { nom: "Ojja aux crevettes", ar: "عجة بالجمبري", prix: [26] },
      { nom: "Ojja à la viande séchée (Kadid)", ar: "عجة بالقديد", prix: [26] },
    ],
  },
  {
    id: "poulet",
    titre: "Grillade de poulets",
    titreAr: "دجاج مشوي",
    icone: "🍗",
    produits: [
      { nom: "Escalope panée", ar: "إسكالوب المخبوز", prix: [25.9] },
      { nom: "Escalope grillée", ar: "إسكالوب مشوي", prix: [24.9] },
      { nom: "Escalope à la sauce blanche", ar: "إسكالوب مع صلصة بيضاء", prix: [28.9] },
      { nom: "Poulet grillé", ar: "دجاج مشوي", prix: [26.9] },
      { nom: "Demi poulet rôti", ar: "نصف دجاج روتي", prix: [23.9] },
      { nom: "Grillade mixte (poulet)", ar: "مشاوي مشكلة", prix: [35.9] },
      { nom: "Cordon bleu", ar: "كوردون بلو", prix: [23.9] },
    ],
  },
  {
    id: "viandes",
    titre: "Grillade de viandes",
    titreAr: "لحم مشوي",
    icone: "🥩",
    produits: [
      { nom: "Entrecôte grillée", ar: "لحم ستيك مشوي ريب آي", desc: "Sauce poivre ou champignon (précisez en remarque)", prix: [54] },
      { nom: "Grillade mixte (viandes)", ar: "مشاوي مشكلة", prix: [52] },
      { nom: "Foie grillé", ar: "كبدة مشوية", prix: [38] },
      { nom: "Côtelette d'agneau", ar: "كتلات خروف", prix: [48] },
      { nom: "Chateaubriand (filet de boeuf)", ar: "شاتوبريان (فيليه لحم البقر)", prix: [69] },
      { nom: "Côte à l'os de boeuf", ar: "كوتا لوس بقري", prix: [59] },
    ],
  },
  {
    id: "poissons",
    titre: "Grillade de poissons",
    titreAr: "سمك مشوي",
    icone: "🐟",
    produits: [
      { nom: "Daurade", ar: "وراطة", prix: [30] },
      { nom: "Loup", ar: "قاروس", prix: [30] },
      { nom: "Brochette de crevettes", ar: "بروشات قمبري", prix: [48] },
      { nom: "Calamars panés", ar: "الحبار المخبوز", prix: [38] },
      { nom: "Crevettes panées", ar: "جمبري المخبوز", prix: [46] },
      { nom: "Poissons de l'île de Djerba", ar: "أسماك جزيرة جربة", desc: "Prix pour 100 g — le total dépend du poids du poisson", prix: [16] },
      { nom: "Filet de poisson pané", ar: "شرائح سمك مبطن", prix: [38] },
      { nom: "Chevrettes sautées à l'ail", ar: "صغير الجمبري مقلي بالثوم", prix: [36] },
      { nom: "Planche du Pêcheur", ar: "لوحة الصياد", desc: "Morceau de poisson + fruits de mer", prix: [79] },
      { nom: "Moules frites", ar: "بلح البحر المقلي", prix: [46] },
      { nom: "Grillade mixte (poissons)", ar: "مشاوي مشكلة", prix: [69] },
      { nom: "Saumon grillé", ar: "سلمون مشوي", desc: "Prix pour 100 g — le total dépend du poids", prix: [24] },
      { nom: "Mérou grillé", ar: "حوت المناني مشوي", desc: "Prix pour 100 g — le total dépend du poids", prix: [22] },
    ],
  },
  {
    id: "pates",
    titre: "Pâtes",
    titreAr: "معكرونة",
    icone: "🍝",
    produits: [
      { nom: "Spaghetti aux fruits de mer", ar: "سباقتي بغلال البحر", prix: [44.9] },
      { nom: "Spaghetti bolognaise", ar: "سباقتي بولونيز", prix: [28.9] },
      { nom: "Spaghetti carbonara", ar: "سباقتي كاربونارا", prix: [28.9] },
      { nom: "Lasagne", ar: "لازانيا", prix: [24.9] },
      { nom: "Paella", ar: "بايلا", desc: "Riz · Fruits de mer · Poulet", prix: [56] },
      { nom: "Spaghetti El Houch", ar: "سباقتي الحوش", desc: "Viande séchée (kaddid) · Fruits de mer", prix: [48] },
      { nom: "Spaghetti viande d'agneau", ar: "سباقتي بلحم خروف", prix: [30] },
    ],
  },
  {
    id: "couscous",
    titre: "Couscous",
    titreAr: "كسكسي",
    icone: "🍲",
    produits: [
      { nom: "Couscous djerbien viande séchée", ar: "كسكسي جربي بالقديد", prix: [38] },
      { nom: "Couscous poulpe", ar: "كسكسي بالأخطبوط", prix: [46] },
      { nom: "Couscous royale", ar: "كسكسي رويال", desc: "Viande · Poulet · Merguez", prix: [38] },
      { nom: "Couscous djerbien au poisson", ar: "كسكسي جربي بالسمك", prix: [38] },
      { nom: "Couscous calamars farcis", ar: "كسكسي بالحبار المحشي", prix: [48] },
      { nom: "Masfouf El Houch", ar: "مسفوف الحوش", desc: "Viande séchée (kaddid) · Seiche", prix: [42] },
      { nom: "Couscous viande d'agneau", ar: "كسكسي بلحم خروف", prix: [30] },
    ],
  },
  {
    id: "tajines",
    titre: "Tajines sur bois & Zire",
    titreAr: "طاجين على الفحم و زير الحوش",
    icone: "🏺",
    produits: [
      { nom: "Tajine au poulet", ar: "طاجين دجاج", prix: [35] },
      { nom: "Tajine d'agneau", ar: "طاجين لحم خروف", prix: [46] },
      { nom: "Tajine souris d'agneau", ar: "طاجين عرقوب خروف", prix: [49] },
      { nom: "Tajine gleya viande", ar: "قلاية لحم", prix: [38] },
      { nom: "Zire de fruits de mer", ar: "زير بغلال البحر", desc: "Fruits de mer · Macaroni", prix: [56] },
      { nom: "Zire de viande d'agneau", ar: "زير لحم خروف", desc: "Mixte d'agneau · Macaroni", prix: [54] },
      { nom: "Gargoulette de viande d'agneau", ar: "لحم خروف فالجرة", prix: [62] },
    ],
  },
  {
    id: "pizzas",
    titre: "Pizzas",
    titreAr: "بيتزا",
    icone: "🍕",
    produits: [
      { nom: "Pizza margherita", ar: "بيتزا مارغريتا", prix: [16] },
      { nom: "Pizza thon", ar: "بيتزا تونة", prix: [19] },
      { nom: "Pizza escalope", ar: "بيتزا إسكالوب", prix: [22] },
      { nom: "Pizza quatre saisons", ar: "بيتزا الفصول الأربعة", prix: [24] },
      { nom: "Pizza quatre fromages", ar: "بيتزا أربع أجبان", prix: [27] },
      { nom: "Pizza fruits de mer", ar: "بيتزا بغلال البحر", prix: [30] },
      { nom: "Pizza galette", ar: "بيتزا قالات", prix: [25] },
      { nom: "Pizza chorizo", ar: "بيتزا شوريزو", prix: [23] },
      { nom: "Pizza orientale", ar: "بيتزا اورينتال", prix: [26] },
      { nom: "Pizza campione (viande hachée)", ar: "بيتزا كامبيوني (لحم مفروم)", prix: [29] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Sandwichs",
    titreAr: "ساندويتش",
    icone: "🥙",
    produits: [
      { nom: "Sandwich escalope", ar: "ساندوتش إسكالوب", prix: [10.9] },
      { nom: "Sandwich chawarma", ar: "ساندوتش شاورما", prix: [10.9] },
      { nom: "Makloub escalope", ar: "مقلوب إسكالوب", prix: [12.9] },
      { nom: "Makloub chawarma", ar: "مقلوب شاورما", prix: [12.9] },
      { nom: "Makloub cordon bleu", ar: "مقلوب كوردون بلو", prix: [13.9] },
      { nom: "Libanais escalope", ar: "لبناني إسكالوب", prix: [11.9] },
      { nom: "Libanais chawarma", ar: "لبناني شاورما", prix: [11.9] },
      { nom: "Baguette farcie", ar: "خبز محشي", prix: [14.9] },
    ],
  },
  {
    id: "enfants",
    titre: "Menu enfants",
    titreAr: "أطباق الأطفال",
    icone: "🧒",
    produits: [
      { nom: "Nuggets 2 sauces avec frites", ar: "نوغتس مع بطاطا مقلية + 2 صلصة", prix: [18] },
      { nom: "Spaghetti piccata", ar: "سباقتي بيكاتا", prix: [18] },
      { nom: "Frites + 2 sauces", ar: "بطاطا مقلية + 2 صلصة", prix: [8] },
      { nom: "Omelette au fromage", ar: "عجة البيض مع الجبنة", prix: [12] },
      { nom: "Donuts au fromage", ar: "دونات الجبن", prix: [24] },
    ],
  },
  {
    id: "desserts",
    titre: "Desserts",
    titreAr: "حلويات",
    icone: "🍨",
    produits: [
      { nom: "Fruits de saison", ar: "فواكه الموسم", prix: [12] },
      { nom: "Crèmes glacées et sorbets", ar: "مثلجات", prix: [6] },
    ],
  },
];

// =====================================================
//  MENU — RESTAURANT ESMERALDA (pizzeria)
//  Tél. 98 816 118 · 56 216 299
//  Recopié de la carte papier, sans les boissons.
// =====================================================
const MENU_ESMERALDA = [
  {
    id: "pizzas",
    titre: "Les Pizzas",
    titreAr: "بيتزا",
    icone: "🍕",
    // « Spéciale 100 % fromage » = taille Moyen, version 100 % fromage
    tailles: ["Mini", "Moyen", "Spéciale 100% fromage"],
    produits: [
      { nom: "Pizza Margherita", ar: "بيتزا مارقريتا", desc: "S.Tomate · Fromage", prix: [11, 13.5, 16.5] },
      { nom: "Pizza Pepperoni", ar: "بيتزا بيبروني", desc: "S.Tomate · Fromage · Pepperoni", prix: [12.5, 15, 18] },
      { nom: "Pizza Thon", ar: "بيتزا تن", desc: "S.Tomate · Fromage · Thon · Olive", prix: [12.5, 15, 18] },
      { nom: "Pizza Régina", ar: "بيتزا ريجينا", desc: "Salami · Champignons", prix: [13, 15.5, 18.5] },
      { nom: "Pizza Galette", ar: "بيتزا قالات", desc: "S.Tomate · Fromage · Double pâte · Thon", prix: [14, 16.5, 19.5] },
      { nom: "Pizza Hawaï", ar: "بيتزا هاواي", desc: "S.Tomate · Fromage · Ananas", prix: [13, 15.5, 18.5] },
      { nom: "Pizza Végétarienne", ar: "بيتزا نباتية", desc: "S.Tomate · Fromage · Tomate fraîche · Oignon · Poivron", prix: [11.5, 14, 17] },
      { nom: "Pizza Merguez", ar: "بيتزا مرقاز", desc: "S.Tomate · Fromage · Merguez · Câpre", prix: [13.5, 16, 18] },
      { nom: "Pizza Napolitaine", ar: "بيتزا نابوليتان", desc: "S.Tomate · Fromage · Anchois · Câpre", prix: [11.5, 14, 17] },
      { nom: "Pizza 4 Saisons", ar: "بيتزا الفصول الأربعة", desc: "S.Tomate · Fromage · Oignon · Poivron · Champignons · Oeuf · Thon", prix: [14, 16.5, 19.5] },
      { nom: "Pizza 4 Fromages", ar: "بيتزا 4 أجبان", desc: "Crème fraîche · Roquefort · Numidia · Camembert", prix: [17.5, 20, 23] },
      { nom: "Pizza Chef", ar: "بيتزا الشيف", desc: "S.Tomate · Fromage · Oignon · Poivron · Viande · Frite", prix: [15.5, 18, 21] },
      { nom: "Pizza Reine", ar: "بيتزا الملكة", desc: "S.Tomate · Fromage · Champignons · Poivron · Aubergine · Courgette", prix: [13, 15.5, 18.5] },
      { nom: "Pizza Calzone", ar: "بيتزا كالازون", desc: "S.Tomate · Fromage · Champignons · Salami · Oeuf", prix: [12.5, 15, 18] },
      { nom: "Pizza Escalope", ar: "بيتزا إسكالوب", desc: "S.Tomate · Escalope · Fromage", prix: [14.5, 17, 20] },
      { nom: "Pizza Galette Escalope", ar: "بيتزا قالات إسكالوب", desc: "S.Tomate · Escalope · Fromage", prix: [16.5, 19, 21] },
      { nom: "Pizza Galette Chawarma", ar: "بيتزا قالات شاورما", desc: "S.Tomate · Chawarma · Fromage", prix: [17.5, 20, 23] },
      { nom: "Pizza Galette Viande Hachée", ar: "بيتزا قالات لحم مفروم", desc: "S.Tomate · Viande hachée · Fromage", prix: [18.5, 21, 24] },
      { nom: "Pizza Chawarma", ar: "بيتزا شاورما", desc: "S.Tomate · Chawarma · Fromage", prix: [15.5, 18, 21] },
      { nom: "Pizza Ricotta & Épinards", ar: "بيتزا ريقوتا و سبناخ", desc: "Crème fraîche · Ricotta · Tomate cerise · Épinard", prix: [13, 15.5, 18.5] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Sandwichs · Makloub · Libanais · Baguettes",
    titreAr: "سندويتش · مقلوب · ليباني · باقات فارسي",
    icone: "🥙",
    tailles: ["Sandwich", "Makloub", "Libanais", "Baguette farcie"],
    produits: [
      { nom: "Thon", ar: "تن", prix: [6.5, 9, 8, 10.5] },
      { nom: "Escalope", ar: "إسكالوب", prix: [7, 10, 9, 12] },
      { nom: "Chawarma", ar: "شاورما", prix: [7.5, 10.5, 10, 12.5] },
      { nom: "Panée", ar: "باني", prix: [8, 11, 10, 13] },
      { nom: "Kwika", ar: "كويكة", prix: [7, 8.5, 8, 10] },
      { nom: "Merguez", ar: "مرقاز", prix: [9, 10.5, 9.5, 13] },
      { nom: "Viande Hachée", ar: "لحم مفروم", prix: [null, 11, null, 15] },
      { nom: "Mixte", ar: "ميكس", prix: [8, null, null, 13] },
      { nom: "Hamburger", ar: "همبرقر", prix: [9, null, null, null] },
      { nom: "Salami - Fromage", ar: "صلامي - جبن", prix: [6.5, null, null, null] },
    ],
  },
  {
    id: "plats",
    titre: "Plats",
    titreAr: "أطباق",
    icone: "🍽️",
    produits: [
      { nom: "Plat Poulet Grillé", ar: "طبق دجاج مشوي", prix: [14.5] },
      { nom: "Plat Escalope Panée", ar: "طبق إسكالوب باني", prix: [18] },
      { nom: "Plat Escalope", ar: "طبق إسكالوب", prix: [16] },
      { nom: "Plat Chawarma", ar: "طبق شاورما", prix: [17] },
      { nom: "Plat Merguez", ar: "طبق مرقاز", prix: [17] },
      { nom: "Plat Mixte", ar: "طبق مزدوج", prix: [20] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "الإضافات",
    icone: "➕",
    produits: [
      { nom: "Oeuf ou Fromage", ar: "عظم أو جبن", prix: [0.5] },
      { nom: "Supplément El Bacha", ar: "إضافة الباشا", prix: [4] },
      { nom: "Escalope", ar: "إسكالوب", prix: [6] },
      { nom: "Chawarma", ar: "شاورما", prix: [6] },
      { nom: "Frites", ar: "بطاطا", prix: [3.5] },
      { nom: "Champignon", ar: "فطر", prix: [3] },
      { nom: "Thon", ar: "تن", prix: [2] },
      { nom: "Salami", ar: "صلامي", prix: [1.5] },
      { nom: "Salade", ar: "سلاطة", prix: [4] },
    ],
  },
];

// =====================================================
//  MENU — RESTAURANT CHAHRAZED (cuisine tunisienne populaire)
//  Recopié de la carte, sans les boissons.
//  ⚠️ Sandwich Merguez et 1/2 Sandwich Merguez : prix absents sur la carte → pas ajoutés.
// =====================================================
const MENU_CHAHRAZED = [
  {
    id: "plats",
    titre: "Plats",
    titreAr: "أطباق",
    icone: "🍲",
    produits: [
      { nom: "Plat Tunisien", ar: "صحن تونسي", prix: [6] },
      { nom: "Plat Kefteji", ar: "صحن كفتاجي", prix: [5] },
      { nom: "Brik", ar: "بريكة", prix: [2] },
      { nom: "Brik sauce", ar: "بريكة صوص", prix: [5] },
      { nom: "Plat avec viande", ar: "وجبة باللحم", prix: [15] },
      { nom: "Plat sans viande", ar: "وجبة من غير لحم", prix: [5] },
      { nom: "Riz Djerbien", ar: "روز جربي", prix: [6] },
      { nom: "Couscous agneau", ar: "كسكسي علوش", prix: [15] },
      { nom: "Plat escalope", ar: "صحن إسكالوب", prix: [11] },
      { nom: "Poisson grillé", ar: "حوت مشوي", prix: [17] },
      { nom: "Ojja", ar: "عجة", prix: [5] },
      { nom: "Ojja Merguez", ar: "عجة مرقاز", prix: [9.5] },
      { nom: "1/2 tête d'agneau", ar: "1/2 راس مصلي", prix: [17] },
    ],
  },
  {
    id: "poulet",
    titre: "Poulet",
    titreAr: "دجاج",
    icone: "🍗",
    produits: [
      { nom: "Poulet grillé", ar: "دجاج مشوي", prix: [9.5] },
      { nom: "1/4 poulet", ar: "1/4 دجاج", prix: [9.5] },
      { nom: "Poulet importé sec", ar: "دجاجة محمولة ساك", prix: [18.9] },
      { nom: "Poulet importé + garniture", ar: "دجاجة محمولة كاملة", prix: [24.9] },
      { nom: "1/2 poulet importé + garniture", ar: "1/2 دجاجة كاملة", prix: [16] },
      { nom: "1/2 poulet sec", ar: "1/2 دجاجة ساك", prix: [11] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Sandwichs (Kaskrout)",
    titreAr: "كسكروت",
    icone: "🥖",
    tailles: ["Entier", "1/2"],
    produits: [
      { nom: "Sandwich Thon", ar: "كسكروت تن", prix: [4.8, 3.5] },
      { nom: "Sandwich Kefteji", ar: "كسكروت كفتاجي", prix: [4, 3.3] },
      { nom: "Sandwich Escalope", ar: "كسكروت إسكالوب", prix: [6, null] },
      { nom: "Sandwich Poulet", ar: "كسكروت دجاج", prix: [5.5, null] },
    ],
  },
];

// =====================================================
//  MENU — PIZZERIA MARRAKECH (بيتزاريا مراكش)
//  Recopié de la carte papier, sans les boissons.
// =====================================================
const MENU_MARRAKECH = [
  {
    id: "pizzas",
    titre: "Pizzas",
    titreAr: "بيتزا",
    icone: "🍕",
    tailles: ["Complet", "Mini"],
    produits: [
      { nom: "Pizza Marrakech", ar: "بيتزا مراكش", desc: "S.Tomate · Fromage · Oignon · Courgette · Aubergine · Champignon · Merguez", prix: [17, 12] },
      { nom: "Pizza Neptune", ar: "نبتون", desc: "S.Tomate · Fromage · Thon", prix: [12.5, 9] },
      { nom: "Pizza 4 Saisons", ar: "الفصول الأربعة", desc: "S.Tomate · Fromage · Champignon · Poivron · Oignon · Salami · Thon · Oeuf", prix: [14.5, 10.5] },
      { nom: "Pizza Margherita", ar: "مارغريتا", desc: "S.Tomate · Fromage", prix: [11.5, 8.5] },
      { nom: "Pizza Orientale", ar: "شرقية", desc: "S.Tomate · Fromage · Poivrons · Oignon · Merguez", prix: [12.5, 9.5] },
      { nom: "Pizza Napoletana", ar: "نابوليتانا", desc: "S.Tomate · Fromage · Câpre · Anchois", prix: [13, 9] },
      { nom: "Pizza Calzone", ar: "كالزوني", desc: "S.Tomate · Fromage · Salami · Champignon · Oeuf", prix: [12.5, 9.5] },
      { nom: "Pizza 4 Fromages", ar: "4 أجبان", desc: "S.Tomate · 4 Fromages", prix: [17, 13] },
      { nom: "Pizza Turque", ar: "تركية", desc: "S.Tomate · Fromage · Poivron · Oignon · Viande hachée", prix: [14.5, 11.5] },
      { nom: "Pizza Fruits de Mer", ar: "ثمار البحر", desc: "S.Tomate · Fromage · Fruits de mer", prix: [15, 12] },
      { nom: "Pizza Galette Thon", ar: "قالات تن", desc: "Double pâte · S.Tomate · Fromage · Thon", prix: [15, 12] },
      { nom: "Pizza Galette Escalope / Chawarma", ar: "قالات إسكالوب / شاورما", desc: "Double pâte · S.Tomate · Fromage · Escalope ou Chawarma (précisez en remarque)", prix: [16, 13] },
      { nom: "Pizza Pepperoni", ar: "بيبيروني", desc: "S.Tomate · Fromage · Pepperoni", prix: [13.5, 10] },
      { nom: "Pizza Végétarienne", ar: "نباتية", desc: "S.Tomate · Fromage · Tomate fraîche · Oignon · Poivron", prix: [12, 9] },
      { nom: "Pizza Jambon", ar: "جمبون", desc: "S.Tomate · Fromage · Jambon", prix: [13.5, 10] },
      { nom: "Pizza Escalope", ar: "إسكالوب", desc: "S.Tomate · Fromage · Poivron · Oignon · Escalope", prix: [14, 10] },
      { nom: "Pizza Chawarma", ar: "شاورما", desc: "S.Tomate · Fromage · Poivron · Oignon · Chawarma", prix: [14, 10] },
      { nom: "Pizza Sauce Blanche", ar: "بيتزا صلصة بيضاء", prix: [15, 11] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Sandwichs",
    titreAr: "صندويتشات",
    icone: "🥙",
    tailles: ["Libanais", "Sandwich", "Makloub"],
    produits: [
      { nom: "Escalope", ar: "إسكالوب", prix: [8, 6, 8] },
      { nom: "Chawarma", ar: "شاورما", prix: [8, 6, 8] },
      { nom: "Merguez", ar: "مرقاز", prix: [8, 6.5, 8] },
      { nom: "Thon", ar: "تن", prix: [7.5, 5.5, 7.5] },
      { nom: "Salami", ar: "صلامي", prix: [7.5, 5.5, 7.5] },
      { nom: "Kwika", ar: "كويكة", prix: [7, 5.5, 7] },
      { nom: "Fromage", ar: "فرماج", prix: [6.5, 5, 6.5] },
      { nom: "Oeuf", ar: "عظم", prix: [null, 3.5, null] },
      { nom: "Kebda", ar: "كبدة", prix: [9, 7, 9] },
      { nom: "Escalope Panée", ar: "إسكالوب باني", prix: [9, 7.5, 9] },
    ],
  },
  {
    id: "baguettes",
    titre: "Baguettes Farcies",
    titreAr: "باقات فارسي",
    icone: "🥖",
    produits: [
      { nom: "Baguette Farcie Thon / Salami / Champignon", ar: "باقات فارسي تن / صلامي / فطر", desc: "Précisez votre choix en remarque", prix: [10] },
      { nom: "Baguette Farcie Escalope / Chawarma", ar: "باقات فارسي إسكالوب / شاورما", desc: "Précisez votre choix en remarque", prix: [10] },
      { nom: "Baguette Farcie Kebda", ar: "باقات فارسي كبدة", prix: [11] },
    ],
  },
  {
    id: "plats",
    titre: "Plats",
    titreAr: "أطباق",
    icone: "🍽️",
    tailles: ["Complet", "Mini"],
    produits: [
      { nom: "Plat Escalope", ar: "طبق إسكالوب", prix: [14, 10] },
      { nom: "Plat Chawarma", ar: "طبق شاورما", prix: [15, 11] },
      { nom: "Plat Mixte", ar: "طبق مشكل", desc: "Escalope · Chawarma · Merguez", prix: [20, 15] },
      { nom: "Plat Kebda", ar: "طبق كبدة", prix: [15, 12] },
      { nom: "Plat Escalope Panée", ar: "طبق إسكالوب باني", prix: [15, 12] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Salami", ar: "صلامي", prix: [2] },
      { nom: "Thon / Champignon", ar: "تن / فطر", prix: [3] },
      { nom: "Oeuf / Fromage carré", ar: "عظم / فرماج", prix: [0.75] },
      { nom: "Escalope / Chawarma", ar: "إسكالوب / شاورما", prix: [3] },
      { nom: "Fromage Becha", ar: "فرماج بيشا", prix: [4] },
      { nom: "4 Fromages", ar: "4 أجبان", prix: [4] },
      { nom: "Frites", ar: "فريت", prix: [3] },
    ],
  },
];

// =====================================================
//  MENU — L'OLIVERAIE (restaurant méditerranéen)
//  Recopié de la carte papier, sans les boissons.
// =====================================================
const MENU_OLIVERAIE = [
  {
    id: "salades",
    titre: "Salades",
    titreAr: "سلطات",
    icone: "🥗",
    produits: [
      { nom: "Salade César", ar: "سلطة سيزار", desc: "Laitue romaine · Poulet grillé · Croûtons · Parmesan · Sauce césar", prix: [16] },
      { nom: "Salade Tomate Mozzarella", ar: "سلطة طماطم موزاريلا", desc: "Tomate fraîche · Mozzarella · Basilic · Huile d'olive", prix: [15] },
      { nom: "Hors d'œuvre Tunisien", ar: "مقبلات تونسية", desc: "Variété de salade tunisienne du jour", prix: [9] },
    ],
  },
  {
    id: "briks-ojja",
    titre: "Briks · Ojja & Chakchouka",
    titreAr: "بريك · عجة و شكشوكة",
    icone: "🥟",
    produits: [
      { nom: "Brik Tunisien au Thon", ar: "بريك بالتن", desc: "Feuille de brick croustillante · Thon · Œuf · Câpres · Persil", prix: [8.5] },
      { nom: "Brik Tunisien à l'Œuf", ar: "بريك بالعظم", desc: "Feuille de brick croustillante · Œuf · Câpres · Persil", prix: [8] },
      { nom: "Brik Tunisien aux Crevettes", ar: "بريك بالجمبري", desc: "Feuille de brick croustillante · Crevettes · Œuf · Câpres · Persil", prix: [12] },
      { nom: "Ojja Thon", ar: "عجة بالتن", desc: "Œufs · Thon · Tomate · Poivron · Harissa · Cumin", prix: [16] },
      { nom: "Ojja Merguez", ar: "عجة بالمرقاز", desc: "Œufs · Merguez · Tomate · Poivron · Harissa", prix: [17.5] },
      { nom: "Ojja Fruits de Mer", ar: "عجة بغلال البحر", desc: "Œufs · Crevettes · Seiche · Tomate · Ail · Piment", prix: [25] },
      { nom: "Chakchouka Végétarienne", ar: "شكشوكة نباتية", desc: "Courgette · Tomate · Poivron · Oignon · Épices", prix: [8] },
    ],
  },
  {
    id: "pates",
    titre: "Les Pâtes",
    titreAr: "معكرونة",
    icone: "🍝",
    produits: [
      { nom: "Pasta Pesto", ar: "باستا بيستو", desc: "Pâte au choix · Parmesan · Crème fraîche · Ail · Basilic", prix: [15] },
      { nom: "Spaghetti Bolognaise", ar: "سباقتي بولونيز", desc: "Spaghetti · Sauce bolognaise maison · Parmesan râpé", prix: [20] },
      { nom: "Pasta Alfredo aux Crevettes", ar: "باستا ألفريدو بالجمبري", desc: "Fettuccine · Sauce crème alfredo · Crevettes sautées · Parmesan", prix: [20] },
      { nom: "Spaghetti Fruits de Mer L'Oliveraie", ar: "سباقتي بغلال البحر", desc: "Crevettes · Moules · Seiche · Poulpe · Tomate fraîche · Ail · Basilic · Parmesan · Pain à l'ail — sauce tomate ou blanche (précisez en remarque)", prix: [35] },
      { nom: "Pasta Tunisienne au Thon", ar: "مقرونة تونسية بالتن", desc: "Harissa · Olives vertes et noires · Piment de cayenne · Thon à l'huile d'olive · Ail · Persil · Basilic", prix: [18.5] },
    ],
  },
  {
    id: "volaille-viande",
    titre: "Volaille & Viande",
    titreAr: "دجاج و لحوم",
    icone: "🍗",
    produits: [
      { nom: "Filet de Poulet aux Sept Épices du Sud", ar: "فيليه دجاج بالبهارات السبعة", desc: "Filet de poulet grillé relevé de sept épices méditerranéennes et orientales", prix: [20] },
      { nom: "Escalope de poulet à la crème forestière", ar: "إسكالوب بصلصة الكريمة و الفطر", desc: "Sauce onctueuse à la crème et aux champignons des bois", prix: [25] },
      { nom: "Curry de Poulet Signature, Biryani Riz", ar: "كاري دجاج مع رز برياني", desc: "Émincés de poulet au curry et lait de coco, servis avec un riz biryani", prix: [25] },
      { nom: "Suprême de poulet pané à la Milanaise", ar: "دجاج مبطن ميلانيز بالبارميزان", desc: "Pané façon milanaise, doré et croustillant, garni de parmesan fondant", prix: [25] },
      { nom: "Grillade Mixte", ar: "مشاوي مشكلة", desc: "Merguez épicées · Côtelettes d'agneau · Escalope de poulet · Légumes grillés", prix: [38] },
    ],
  },
  {
    id: "pizzas",
    titre: "Les Pizzas",
    titreAr: "بيتزا",
    icone: "🍕",
    tailles: ["Mini", "Moyen"],
    produits: [
      { nom: "Margherita", ar: "مارغريتا", desc: "Sauce tomate · Mozzarella · Basilic frais", prix: [7.5, 12] },
      { nom: "Neptune", ar: "نبتون", desc: "Sauce tomate · Thon · Câpres · Oignon · Olive", prix: [8, 14] },
      { nom: "Végétarienne", ar: "نباتية", desc: "Sauce tomate · Légumes grillés · Mozzarella · Olive", prix: [8, 12.5] },
      { nom: "Fruits de Mer", ar: "ثمار البحر", desc: "Sauce tomate · Crevettes · Moules · Calamars", prix: [16, 20] },
      { nom: "4 Saisons", ar: "الفصول الأربعة", desc: "Sauce tomate · Jambon ou thon · Champignons · Légumes sautés · Olive", prix: [11, 15] },
      { nom: "Pepperoni", ar: "بيبيروني", desc: "Sauce tomate · Pepperoni · Mozzarella", prix: [10, 14] },
      { nom: "Escalope", ar: "إسكالوب", desc: "Sauce tomate · Mozzarella · Escalope de volaille", prix: [11, 16] },
      { nom: "Reine", ar: "رين", desc: "Sauce tomate · Jambon · Champignons · Mozzarella", prix: [10, 14] },
      { nom: "Quatre Fromages", ar: "4 أجبان", desc: "Mozzarella · Gorgonzola · Chèvre · Parmesan", prix: [16, 22] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Sandwichs",
    titreAr: "صندويتشات",
    icone: "🥖",
    produits: [
      { nom: "Baguette farcie Thon", ar: "باقات فارسي تن", desc: "Thon · Salade · Tomate · Harissa · Olive", prix: [9] },
      { nom: "Baguette farcie Escalope", ar: "باقات فارسي إسكالوب", desc: "Escalope · Salade · Fromage · Sauce", prix: [10] },
      { nom: "Baguette farcie Merguez", ar: "باقات فارسي مرقاز", desc: "Merguez · Salade · Fromage · Sauce", prix: [11] },
      { nom: "Baguette farcie Escalope Panée", ar: "باقات فارسي إسكالوب باني", desc: "Escalope panée · Salade · Fromage · Sauce", prix: [12] },
      { nom: "Makloub Chawarma", ar: "مقلوب شاورما", desc: "Pain makloub · Chawarma · Salade · Frites · Sauce", prix: [8.5] },
      { nom: "Makloub Escalope", ar: "مقلوب إسكالوب", desc: "Pain makloub · Escalope · Salade · Frites · Sauce", prix: [8] },
      { nom: "Makloub Merguez", ar: "مقلوب مرقاز", desc: "Pain makloub · Merguez · Salade · Harissa · Frites", prix: [10] },
      { nom: "Tabouna Merguez", ar: "طابونة مرقاز", desc: "Pain tabouna · Merguez · Salade · Harissa · Frites", prix: [7.5] },
      { nom: "Tabouna Escalope", ar: "طابونة إسكالوب", desc: "Pain tabouna · Escalope · Salade · Harissa · Frites", prix: [6.5] },
      { nom: "Tabouna Thon", ar: "طابونة تن", desc: "Pain tabouna · Thon · Salade · Harissa · Frites", prix: [6] },
      { nom: "Supplément Œuf", ar: "إضافة عظم", prix: [1] },
      { nom: "Supplément Fromage", ar: "إضافة جبن", prix: [5] },
      { nom: "Supplément Thon", ar: "إضافة تن", prix: [2] },
    ],
  },
  {
    id: "vegetarien-omelettes",
    titre: "Végétarien & Omelettes",
    titreAr: "أطباق نباتية و عجة",
    icone: "🥬",
    produits: [
      { nom: "Mixed Veggie Masala", ar: "ماسالا خضار", desc: "Légumes variés mijotés aux épices indiennes · Riz basmati", prix: [14] },
      { nom: "Tajine de Légumes", ar: "طاجين خضار", desc: "Légumes de saison · Olives · Citron confit · Épices douces", prix: [13] },
      { nom: "Pasta Pronto aux Légumes", ar: "باستا بالخضار", desc: "Pâtes fraîches · Légumes grillés · Sauce tomate basilic", prix: [12] },
      { nom: "Omelette Nature", ar: "أومليت", desc: "Œufs frais · Beurre · Sel · Poivre", prix: [7.5] },
      { nom: "Omelette aux Herbes", ar: "أومليت بالأعشاب", desc: "Œufs · Persil · Ciboulette · Coriandre", prix: [8.5] },
      { nom: "Omelette au Thon", ar: "أومليت بالتن", desc: "Œufs · Thon · Tomate · Oignon · Persil", prix: [10] },
      { nom: "Omelette aux Champignons", ar: "أومليت بالفطر", desc: "Œufs · Champignons de Paris · Fromage · Persil", prix: [12] },
    ],
  },
  {
    id: "enfants",
    titre: "Kids Club",
    titreAr: "أطباق الأطفال",
    icone: "🧒",
    produits: [
      { nom: "Spaghetti Napolitaine", ar: "سباقتي نابوليتان", desc: "Spaghetti · Sauce tomate maison", prix: [6.5] },
      { nom: "Nuggets de Poulet", ar: "ناغتس دجاج", desc: "Nuggets panés maison · Frites", prix: [10] },
      { nom: "Portion Frites", ar: "فريت", desc: "Frites dorées maison", prix: [5] },
      { nom: "Spaghetti Bolognaise (enfant)", ar: "سباقتي بولونيز", desc: "Spaghetti · Sauce bolognaise maison", prix: [10] },
      { nom: "Spaghetti Sauce Blanche", ar: "سباقتي صلصة بيضاء", desc: "Spaghetti · Sauce crème blanche", prix: [9] },
    ],
  },
];

// =====================================================
//  MENU — ONE PIECE (bar à desserts : jwajem, crêpes, pancakes, smoothies…)
//  ⚠️ Nom de la boutique déduit des « Spécial ONEPIECE » de la carte : à confirmer.
//  La partie « Boissons » simple (jus, eau, gazeuse…) n'est pas reprise (Boissons Souabni).
// =====================================================
const MENU_ONEPIECE = [
  {
    id: "jwajem",
    titre: "Jwajem",
    titreAr: "جواجم",
    icone: "🍨",
    produits: [
      { nom: "Jwajem Mini", ar: "جواجم ميني", prix: [7.5] },
      { nom: "Jwajem Normal", ar: "جواجم", prix: [9.5] },
      { nom: "Jwajem au Glace", ar: "جواجم بالقلاس", prix: [12.5] },
      { nom: "Jwajem Nutella", ar: "جواجم نوتيلا", prix: [12.5] },
      { nom: "Jwajem Spéculoos", ar: "جواجم سبيكولوس", prix: [13] },
      { nom: "Jwajem Danette", ar: "جواجم دانات", prix: [13.5] },
      { nom: "Jwajem Morjen", ar: "جواجم مورجان", prix: [12.5] },
      { nom: "Jwajem Snickers", ar: "جواجم سنيكرز", prix: [13.5] },
      { nom: "Jwajem Ferrero", ar: "جواجم فيريرو", prix: [14] },
      { nom: "Jwajem Raffaello", ar: "جواجم رافاييلو", prix: [14] },
      { nom: "Jwajem Kinder", ar: "جواجم كيندر", prix: [14] },
      { nom: "Jwajem Overdose", ar: "جواجم أوفردوز", prix: [14.5] },
      { nom: "Jwajem Caramel Chocolat Blanc", ar: "جواجم كراميل شوكولا بيضاء", prix: [12.5] },
      { nom: "Jwajem Caramel Noisette", ar: "جواجم كراميل بندق", prix: [13] },
      { nom: "Jwajem Pistache", ar: "جواجم فستق", prix: [17] },
      { nom: "Jwajem Pistache Nutella Spéculoos", ar: "جواجم فستق نوتيلا سبيكولوس", prix: [17.5] },
      { nom: "Jwajem Spéciale ONEPIECE", ar: "جواجم وان بيس", prix: [21.5] },
      { nom: "Jwajem Purée Chocolat Blanc Myrtille", ar: "جواجم شوكولا بيضاء و ميرتيل", desc: "Nouveauté", prix: [12] },
      { nom: "Jwajem Chocolat Blanc Purée Framboise", ar: "جواجم شوكولا بيضاء و فرامبواز", desc: "Nouveauté", prix: [12] },
      { nom: "Jwajem Purée Pistache Framboise", ar: "جواجم فستق و فرامبواز", desc: "Nouveauté", prix: [13.5] },
    ],
  },
  {
    id: "crepes",
    titre: "Crêpes & Gourmets",
    titreAr: "كريب",
    icone: "🥞",
    produits: [
      { nom: "Crêpe Nutella", ar: "كريب نوتيلا", prix: [11] },
      { nom: "Crêpe Nutella Banane", ar: "كريب نوتيلا موز", prix: [12] },
      { nom: "Crêpe Spéculoos", ar: "كريب سبيكولوس", prix: [12] },
      { nom: "Crêpe Pistache", ar: "كريب فستق", prix: [14] },
      { nom: "Crêpe Cheesecake", ar: "كريب تشيز كيك", prix: [15] },
      { nom: "Crêpe ONEPIECE", ar: "كريب وان بيس", desc: "Nutella · Spéculoos · Fruits secs · Boule de glace · Banane", prix: [15] },
      { nom: "Cheeso", ar: "تشيزو", desc: "Au choix (précisez en remarque) : Nutella · Spéculoos · Raffaello · Oreo · Ferrero · Snickers · Kinder · Morjen · Pistache", prix: [13] },
    ],
  },
  {
    id: "pancakes",
    titre: "Mini Pancakes & Boule à Boule",
    titreAr: "ميني بانكيك",
    icone: "🥞",
    produits: [
      { nom: "Mini Pancake 10 pièces", ar: "ميني بانكيك 10 قطع", desc: "2 sauces au choix (précisez en remarque)", prix: [11] },
      { nom: "Mini Pancake 15 pièces", ar: "ميني بانكيك 15 قطعة", desc: "2 sauces au choix (précisez en remarque)", prix: [13.5] },
      { nom: "Mini Pancake 20 pièces", ar: "ميني بانكيك 20 قطعة", desc: "4 sauces au choix · Fruits secs · Fruits de saison · Chocolat Lion · Chocolat Bounty", prix: [22] },
      { nom: "Boule à Boule 7 pièces", ar: "بول آ بول 7 قطع", desc: "3 sauces au choix (précisez en remarque)", prix: [11.5] },
      { nom: "Boule à Boule 14 pièces", ar: "بول آ بول 14 قطعة", desc: "3 sauces au choix (précisez en remarque)", prix: [14] },
      { nom: "Boule à Boule 21 pièces Spécial ONEPIECE", ar: "بول آ بول 21 قطعة", desc: "Nutella · Spéculoos · Pistache · Mars · Snickers · Fruits secs · Fruits de saison", prix: [22] },
    ],
  },
  {
    id: "smoothies-shakes",
    titre: "Smoothies · Milkshakes · Frappuccino",
    titreAr: "سموذي و ميلك شيك",
    icone: "🥤",
    produits: [
      { nom: "Smoothie Fraise", ar: "سموذي فراولة", prix: [10] },
      { nom: "Smoothie Banane", ar: "سموذي موز", prix: [10] },
      { nom: "Smoothie Dattes", ar: "سموذي تمر", prix: [10] },
      { nom: "Smoothie Fruits Secs", ar: "سموذي فواكه جافة", prix: [12] },
      { nom: "Smoothie Butter Passion", ar: "سموذي باتر باشن", prix: [10.5] },
      { nom: "Smoothie Green Lantern", ar: "سموذي غرين لانترن", prix: [11] },
      { nom: "Milkshake Nutella", ar: "ميلك شيك نوتيلا", prix: [10] },
      { nom: "Milkshake Spéculoos", ar: "ميلك شيك سبيكولوس", prix: [10] },
      { nom: "Milkshake Kinder", ar: "ميلك شيك كيندر", prix: [12] },
      { nom: "Milkshake Pistache", ar: "ميلك شيك فستق", prix: [13] },
      { nom: "Milkshake Canette Bischoff Caramel", ar: "ميلك شيك بيسكوف كراميل", prix: [10] },
      { nom: "Milkshake Canette Pistachio Framboise", ar: "ميلك شيك فستق فرامبواز", prix: [12] },
      { nom: "Frappuccino Classique", ar: "فرابتشينو", prix: [6] },
      { nom: "Frappuccino Caramel", ar: "فرابتشينو كراميل", prix: [9] },
      { nom: "Frappuccino Chocolat Noir", ar: "فرابتشينو شوكولا", prix: [10] },
      { nom: "Mojito Canette Pastèque", ar: "موخيتو دلاع", desc: "Sans alcool", prix: [8.5] },
      { nom: "Mojito Nutella Mango", ar: "موخيتو نوتيلا مانقو", desc: "Sans alcool", prix: [9] },
    ],
  },
  {
    id: "bubble",
    titre: "Bubble Milk",
    titreAr: "بابل ميلك",
    icone: "🧋",
    tailles: ["Small", "Big"],
    produits: [
      { nom: "Bubble Milk", ar: "بابل ميلك", desc: "Parfum au choix (précisez en remarque) : Café · Chocolat · Caramel · Pêche · Ananas · Fraise · Framboise · Lime · Mangue · Myrtille", prix: [10, 12.5] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Praliné Pistache", ar: "برالين فستق", prix: [4.5] },
      { nom: "Praliné Noisette", ar: "برالين بندق", prix: [4] },
      { nom: "Pistache", ar: "فستق", prix: [3.5] },
      { nom: "Barre de chocolat", ar: "شوكولا", prix: [3.5] },
      { nom: "Fruits secs", ar: "فواكه جافة", prix: [3.5] },
      { nom: "Fruits de saison", ar: "فواكه الموسم", prix: [3] },
      { nom: "Boule de glace", ar: "بولة قلاس", prix: [2.5] },
    ],
  },
];

// =====================================================
//  MENU — RESTO PIZZERIA 86 (Djerba)
//  Recopié de la carte papier, sans canettes ni eau.
// =====================================================
const MENU_86 = [
  {
    id: "pizzas",
    titre: "Nos Pizzas",
    titreAr: "بيتزا",
    icone: "🍕",
    tailles: ["Mini", "Moyenne"],
    produits: [
      { nom: "Pizza Margarita", ar: "بيتزا مرقاريتا", desc: "S.Tomate · Mozzarella · Origan", prix: [6, 10] },
      { nom: "Pizza Neptune", ar: "بيتزا نابتين", desc: "S.Tomate · Mozzarella · Thon", prix: [8, 13] },
      { nom: "Pizza 4 Saisons", ar: "بيتزا الفصول الأربعة", desc: "S.Tomate · Mozzarella · Champignon · Légumes · Thon · Jambon", prix: [9, 15] },
      { nom: "Pizza 4 Fromages", ar: "بيتزا 4 أجبان", desc: "S.Tomate · Mozzarella · 4 Fromages", prix: [10, 18] },
      { nom: "Pizza Végétarienne", ar: "بيتزا نباتية", desc: "S.Tomate · Mozzarella · Légumes · Champignon", prix: [8, 13] },
      { nom: "Pizza Pousini", ar: "بيتزا بوسيني", desc: "S.Tomate · Mozzarella · Jambon · Champignon · Artichaut", prix: [8, 13] },
      { nom: "Pizza Escalope", ar: "بيتزا اسكالوب", desc: "S.Tomate · Mozzarella · Escalope", prix: [9, 15] },
      { nom: "Pizza Pepperoni", ar: "بيتزا بيبروني", desc: "S.Tomate · Mozzarella · Pepperoni", prix: [8, 13] },
      { nom: "Pizza Jambon", ar: "بيتزا جمبون", desc: "S.Tomate · Mozzarella · Jambon", prix: [8, 13] },
      { nom: "Pizza Calzone", ar: "بيتزا كالزون", desc: "S.Tomate · Mozzarella · Champignon · Thon", prix: [null, 14] },
      { nom: "Pizza Galette Escalope", ar: "بيتزا قالات اسكالوب", desc: "S.Tomate · Mozzarella · Escalope", prix: [null, 18] },
      { nom: "Pizza Galette Thon", ar: "بيتزا قالات تن", desc: "S.Tomate · Mozzarella · Thon", prix: [null, 18] },
      { nom: "Pizza Galette Mexicaine", ar: "بيتزا قالات مكسيك", desc: "S.Tomate · Mozzarella · Légumes · Viande hachée", prix: [null, 19.5] },
      { nom: "Pizza 86", ar: "بيتزا 86", desc: "S.Tomate · Mozzarella · Champignon · Escalope · Légumes · Jambon", prix: [null, 19.5] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Nos Sandwichs",
    titreAr: "سندويتش",
    icone: "🥙",
    produits: [
      { nom: "Sandwich Escalope", ar: "سندويش اسكالوب", prix: [6.5] },
      { nom: "Sandwich Escalope Panée", ar: "سندويش اسكالوب باني", prix: [7.5] },
      { nom: "Sandwich Chawarma", ar: "سندويش شاورما", prix: [6.5] },
      { nom: "Sandwich Thon", ar: "سندويش تن", prix: [6.5] },
      { nom: "Sandwich Kwika", ar: "سندويش كويكة", prix: [6] },
      { nom: "Sandwich Salami", ar: "سندويش صلامي", prix: [6] },
      { nom: "Sandwich Oeuf", ar: "سندويش عظام", prix: [5] },
    ],
  },
  {
    id: "makloub",
    titre: "Makloub / Libanais",
    titreAr: "مقلوب + ليباني",
    icone: "🌯",
    tailles: ["Makloub", "Libanais"],
    produits: [
      { nom: "Escalope", ar: "اسكالوب", prix: [9, 9] },
      { nom: "Escalope Panée", ar: "اسكالوب باني", prix: [10, 10] },
      { nom: "Chawarma", ar: "شاورما", prix: [9, 9] },
      { nom: "Thon", ar: "تن", prix: [9, 9] },
      { nom: "Jambon", ar: "جمبون", prix: [9, 9] },
    ],
  },
  {
    id: "malfouf",
    titre: "Nos Malfoufs",
    titreAr: "ملفوف",
    icone: "🌯",
    produits: [
      { nom: "Malfouf Escalope", ar: "ملفوف إسكالوب", prix: [6.5] },
      { nom: "Malfouf Chawarma", ar: "ملفوف شاورما", prix: [6.5] },
      { nom: "Malfouf Thon", ar: "ملفوف تن", prix: [6] },
      { nom: "Malfouf Kwika", ar: "ملفوف كويكة", prix: [5.5] },
      { nom: "Malfouf Salami", ar: "ملفوف صلامي", prix: [5.5] },
    ],
  },
  {
    id: "baguettes",
    titre: "Baguettes Farcies",
    titreAr: "باقات فارسي",
    icone: "🥖",
    produits: [
      { nom: "Baguette Escalope", ar: "باقات اسكالوب", prix: [11] },
      { nom: "Baguette Escalope Panée", ar: "باقات اسكالوب باني", prix: [12] },
      { nom: "Baguette Chawarma", ar: "باقات شاورما", prix: [11] },
      { nom: "Baguette Thon", ar: "باقات تن", prix: [11] },
      { nom: "Baguette Jambon et Champignon", ar: "باقات جمبون و فطر", prix: [11] },
    ],
  },
  {
    id: "plats",
    titre: "Nos Plats",
    titreAr: "أطباق",
    icone: "🍽️",
    produits: [
      { nom: "Plat Escalope", ar: "طبق اسكالوب", prix: [15] },
      { nom: "Plat Escalope Panée", ar: "طبق اسكالوب باني", prix: [16] },
      { nom: "Plat Chawarma", ar: "طبق شاورما", prix: [15] },
      { nom: "Plat Mixte", ar: "طبق مشكل", prix: [18] },
      { nom: "Plat Merguez", ar: "طبق مرقاز", prix: [15] },
      { nom: "Plat Frites", ar: "طبق بطاطا مقلية", prix: [5] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "الإضافات",
    icone: "➕",
    produits: [
      { nom: "Oeuf", ar: "عظم", prix: [0.7] },
      { nom: "Fromage", ar: "جبن", prix: [0.7] },
      { nom: "Thon", ar: "تن", prix: [3] },
      { nom: "Escalope", ar: "إسكالوب", prix: [6] },
      { nom: "Chawarma", ar: "شاورما", prix: [6] },
    ],
  },
  {
    id: "jus",
    titre: "Nos Jus",
    titreAr: "العصائر",
    icone: "🧃",
    produits: [
      { nom: "Jus Kiwi", ar: "كيوي", prix: [6] },
      { nom: "Jus Fraise", ar: "فراولة", prix: [6] },
      { nom: "Jus Citron", ar: "ليمون", prix: [3] },
      { nom: "Jus d'Orange", ar: "عصير برتقال", prix: [3] },
    ],
  },
];

// =====================================================
//  MENU — PIZZERIA CHEZ DALI
//  Recopié de la carte papier, sans canettes ni eau.
// =====================================================
const MENU_CHEZDALI = [
  {
    id: "pizzas",
    titre: "Pizza",
    titreAr: "بيتزا",
    icone: "🍕",
    tailles: ["Mini", "Grand"],
    produits: [
      { nom: "Pizza Marguerite", ar: "مارغريتا", desc: "Sauce tomate · Fromage · Olives", prix: [7.5, 12] },
      { nom: "Pizza Neptune", ar: "نبتون", desc: "Sauce tomate · Fromage · Thon · Olives", prix: [9, 14] },
      { nom: "Pizza Jambon", ar: "جمبون", desc: "Sauce tomate · Fromage · Salami ou Jambon", prix: [9, 14] },
      { nom: "Pizza 4 Saisons", ar: "الفصول الأربعة", desc: "Sauce tomate · Fromage · Légumes · Champignons · Thon · Olives · Oeuf", prix: [10, 16] },
      { nom: "Pizza Escalope", ar: "إسكالوب", desc: "Sauce tomate ou crème fraîche · Fromage · Escalope · Olives", prix: [11, 16.5] },
      { nom: "Pizza Chawarma", ar: "شاورما", desc: "Sauce tomate · Crème fraîche · Chawarma · Fromage · Olives", prix: [11, 16.5] },
      { nom: "Pizza Volcano", ar: "فولكانو", desc: "Sauce tomate · Viande hachée · Fromage · Olives", prix: [12, 19] },
      { nom: "Pizza Jerba", ar: "جربة", desc: "Sauce tomate · Fromages · Légumes · Merguez · Oeuf · Thon", prix: [11, 18.5] },
      { nom: "Pizza 4 Fromages", ar: "4 أجبان", desc: "Crème fraîche ou sauce tomate · Mozzarella · Gorgonzola · Roquefort", prix: [11, 19] },
      { nom: "Pizza Royale", ar: "رويال", desc: "Sauce tomate · Fromage · Escalope · Légumes · Thon · Olive", prix: [12.5, 19] },
      { nom: "Pizza Chez Dali", ar: "شي دالي", desc: "Sauce tomate · Fromage · Champignons · Escalope · Chawarma · Jambon", prix: [12, 20] },
    ],
  },
  {
    id: "galettes",
    titre: "Nos Galettes",
    titreAr: "قالات",
    icone: "🍕",
    tailles: ["Mini", "Grande"],
    produits: [
      { nom: "Pizza Galette Thon", ar: "قالات تن", prix: [11, 16] },
      { nom: "Pizza Galette Escalope", ar: "قالات إسكالوب", prix: [12, 18.5] },
      { nom: "Pizza Galette Chawarma", ar: "قالات شاورما", prix: [12, 18.5] },
      { nom: "Pizza Galette Chez Dali", ar: "قالات شي دالي", prix: [14, 20] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Tabouna · Libanais · Makloub",
    titreAr: "طابونة · ليباني · مقلوب",
    icone: "🥙",
    tailles: ["Tabouna", "Libanais", "Makloub"],
    produits: [
      { nom: "Escalope", ar: "إسكالوب", prix: [7, 9.5, 9.5] },
      { nom: "Chawarma", ar: "شاورما", prix: [7, 9.5, 9.5] },
      { nom: "Merguez", ar: "مرقاز", prix: [8, 10, 10] },
      { nom: "Thon", ar: "تن", prix: [6.5, 9, 9] },
      { nom: "Salami", ar: "صلامي", prix: [5.5, 7.5, 7.5] },
      { nom: "Foie", ar: "كبدة", prix: [8, 10, 10] },
      { nom: "Escalope Panée", ar: "إسكالوب باني", prix: [9, 11.5, 11.5] },
      { nom: "Cordon Bleu", ar: "كوردون بلو", prix: [9, 11.5, 11.5] },
      { nom: "Kwika", ar: "كويكة", prix: [6, null, null] },
      { nom: "Oeuf", ar: "عظمة", prix: [5, null, null] },
      { nom: "Hamburger", ar: "هامبرغر", prix: [9, null, null] },
    ],
  },
  {
    id: "baguettes",
    titre: "Baguettes Farcies",
    titreAr: "باقات فارسي",
    icone: "🥖",
    produits: [
      { nom: "Baguette Salami", ar: "باقات صلامي", prix: [10] },
      { nom: "Baguette Jambon", ar: "باقات جمبون", prix: [10] },
      { nom: "Baguette Thon", ar: "باقات تن", prix: [10] },
      { nom: "Baguette Escalope", ar: "باقات إسكالوب", prix: [12] },
      { nom: "Baguette Chawarma", ar: "باقات شاورما", prix: [12] },
      { nom: "Baguette Spéciale Chez Dali", ar: "باقات سبيسيال شي دالي", prix: [14] },
      { nom: "Baguette Farcie Escalope Panée", ar: "باقات إسكالوب باني", prix: [14] },
      { nom: "Baguette Cordon Bleu", ar: "باقات كوردون بلو", prix: [14] },
    ],
  },
  {
    id: "tacos",
    titre: "Tacos",
    titreAr: "تاكوس",
    icone: "🌮",
    produits: [
      { nom: "Tacos Escalope", ar: "تاكوس إسكالوب", prix: [12] },
      { nom: "Tacos Chawarma", ar: "تاكوس شاورما", prix: [12] },
      { nom: "Tacos Cordon Bleu", ar: "تاكوس كوردون بلو", prix: [14] },
      { nom: "Tacos Escalope Panée", ar: "تاكوس إسكالوب باني", prix: [14] },
      { nom: "Tacos Viande Hachée", ar: "تاكوس لحم مفروم", prix: [15] },
    ],
  },
  {
    id: "plats",
    titre: "Nos Plats",
    titreAr: "الأطباق",
    icone: "🍽️",
    produits: [
      { nom: "Plat Escalope", ar: "طبق إسكالوب", prix: [15] },
      { nom: "Plat Chawarma", ar: "طبق شاورما", prix: [15] },
      { nom: "Plat au Foie", ar: "طبق كبدة", prix: [17] },
      { nom: "Plat Escalope Panée", ar: "طبق إسكالوب باني", prix: [17] },
      { nom: "Plat Cordon Bleu", ar: "طبق كوردون بلو", prix: [17] },
      { nom: "Plat Mixte", ar: "طبق مشكل", desc: "Merguez · Escalope · Chawarma · Fromage carré · Oeuf", prix: [20] },
      { nom: "Plat Royal", ar: "طبق رويال", desc: "Escalope panée · Escalope grillée · Chawarma · Cordon bleu", prix: [24] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Fromage", ar: "فرماج", prix: [0.5] },
      { nom: "Oeuf", ar: "عظمة", prix: [1] },
      { nom: "Fromages râpés", ar: "فرماج مرحي", prix: [2.5] },
      { nom: "Assiette Frites", ar: "صحن فريت", prix: [5] },
    ],
  },
];

// =====================================================
//  MENU — MIMOZA FAST FOOD (four à bois · fromage 100 % lait)
//  Recopié de la carte papier + présentoir des crêpes. Sans canettes ni eau.
//  ⚠️ À ne pas confondre avec Mimoza Mlewi.
// =====================================================
const MENU_MIMOZA_FF = [
  {
    id: "pizzas",
    titre: "Pizza",
    titreAr: "بيتزا",
    icone: "🍕",
    tailles: ["Mini", "Moyenne"],
    produits: [
      { nom: "Pizza Margherita", ar: "مارقاريتا", desc: "Sauce tomate · Fromage · Olive", prix: [10, 12] },
      { nom: "Pizza Pepperoni", ar: "بيبروني", desc: "Sauce tomate · Fromage · Pepperoni · Olive", prix: [9, 13] },
      { nom: "Pizza Régina", ar: "ريجينا", desc: "Sauce tomate · Fromage · Champignons · Jambon · Olive", prix: [10, 13] },
      { nom: "Pizza Neptune", ar: "نبتون", desc: "Sauce tomate · Fromage · Thon · Olive", prix: [12, 15] },
      { nom: "Pizza Végétarienne", ar: "نباتية", desc: "Sauce tomate · Fromage · Tomate fraîche · Oignon · Poivron · Olive · Champignons", prix: [11, 14] },
      { nom: "Pizza 4 Saisons", ar: "الفصول الأربعة", desc: "Sauce tomate · Fromage · Oignon · Poivron · Champignons · Oeuf · Thon · Olive", prix: [13, 15] },
      { nom: "Pizza Royale", ar: "رويال", desc: "Sauce tomate · Fromage · Merguez · Viande hachée · Olive", prix: [13, 16] },
      { nom: "Pizza 4 Fromages", ar: "4 أجبان", prix: [16, 20] },
      { nom: "Pizza Galette Thon", ar: "قالات تن", desc: "Sauce tomate · Fromage · Double pâte · Thon · Olive", prix: [15, 18] },
      { nom: "Pizza Galette Escalope ou Chawarma", ar: "قالات إسكالوب أو شاورما", desc: "Sauce tomate · Fromage · Double pâte · Escalope ou Chawarma (précisez en remarque) · Olive", prix: [16, 19] },
      { nom: "Pizza Escalope", ar: "إسكالوب", desc: "Sauce tomate ou crème fraîche · Fromage · Escalope · Champignon · Poivron · Olive", prix: [16, 18] },
      { nom: "Pizza Mexicaine", ar: "مكسيكان", desc: "Sauce tomate · Fromage · Double pâte · Viande hachée · Olive", prix: [17, 20] },
      { nom: "Pizza Mimoza", ar: "ميموزا", desc: "Escalope · Merguez · Viande hachée · Olive", prix: [22, 24] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Sandwich · Makloub · Libanais",
    titreAr: "سندويتش · مقلوب · ليباني",
    icone: "🥙",
    tailles: ["Sandwich", "Makloub", "Libanais"],
    produits: [
      { nom: "Escalope", ar: "إسكالوب", prix: [8, 10, 10] },
      { nom: "Chawarma", ar: "شاورما", prix: [8, 10, 10] },
      { nom: "Thon", ar: "تن", prix: [7, 9, 9] },
      { nom: "Kwika + Oeufs", ar: "كويكة + عظم", prix: [6.5, 8.5, 8.5] },
      { nom: "Escalope Panée", ar: "إسكالوب باني", prix: [10, 12, 12] },
      { nom: "Mimoza", ar: "ميموزا", desc: "Escalope · Oeufs · Jambon · Fromage cheddar", prix: [13, 15, 15] },
    ],
  },
  {
    id: "cornet",
    titre: "Cornet",
    titreAr: "كورني",
    icone: "🌯",
    produits: [
      { nom: "Cornet Thon", ar: "كورني تن", prix: [11] },
      { nom: "Cornet Escalope", ar: "كورني إسكالوب", prix: [13] },
      { nom: "Cornet Chawarma", ar: "كورني شاورما", prix: [13] },
      { nom: "Cornet Escalope Panée", ar: "كورني إسكالوب باني", prix: [16] },
      { nom: "Cornet Mimoza", ar: "كورني ميموزا", desc: "Escalope · Oeufs · Jambon · Fromage cheddar", prix: [18] },
    ],
  },
  {
    id: "burgers",
    titre: "Burguer",
    titreAr: "برقر",
    icone: "🍔",
    produits: [
      { nom: "Chicken Burger", ar: "برقر دجاج", desc: "Escalope panée · Fromage cheddar", prix: [12] },
      { nom: "Cheese Burger", ar: "برقر ستيك", desc: "Steak · Fromage cheddar", prix: [13] },
      { nom: "Mimoza Burger", ar: "برقر ميموزا", desc: "Steak · Oeuf · Jambon · Fromage cheddar", prix: [15] },
    ],
  },
  {
    id: "malfouf",
    titre: "Malfouf",
    titreAr: "ملفوف",
    icone: "🌯",
    produits: [
      { nom: "Malfouf Omelette Salami", ar: "أملات + صلامي", prix: [4.5] },
      { nom: "Malfouf Omelette Kwika", ar: "أملات + كويكة", prix: [5] },
      { nom: "Malfouf Omelette Thon", ar: "أملات + تن", prix: [5] },
      { nom: "Malfouf Omelette Jambon", ar: "أملات + جمبون", prix: [6] },
      { nom: "Malfouf Omelette Thon Salami", ar: "أملات + تن + صلامي", prix: [6] },
      { nom: "Malfouf Omelette Escalope", ar: "أملات + إسكالوب", prix: [7.5] },
      { nom: "Malfouf Omelette Chawarma", ar: "أملات + شاورما", prix: [7.5] },
    ],
  },
  {
    id: "petit-pain",
    titre: "Petit pain",
    titreAr: "خبز صغير",
    icone: "🥖",
    produits: [
      { nom: "Petit pain Salami", ar: "صلامي", prix: [4.5] },
      { nom: "Petit pain Kwika", ar: "كويكة", prix: [5] },
      { nom: "Petit pain Thon", ar: "تن", prix: [5.5] },
      { nom: "Petit pain Escalope", ar: "إسكالوب", prix: [7.5] },
      { nom: "Petit pain Chawarma", ar: "شاورما", prix: [7.5] },
    ],
  },
  {
    id: "plats",
    titre: "Plat",
    titreAr: "أطباق",
    icone: "🍽️",
    produits: [
      { nom: "Plat Escalope", ar: "إسكالوب", prix: [15] },
      { nom: "Plat Chawarma", ar: "شاورما", prix: [15] },
      { nom: "Plat Escalope Panée", ar: "إسكالوب باني", prix: [17] },
      { nom: "Plat Mixte", ar: "مشكل", desc: "Escalope ou Escalope panée · Chawarma · Merguez", prix: [19] },
    ],
  },
  {
    id: "enfants",
    titre: "Menu Kids",
    titreAr: "منيو أطفال",
    icone: "🧒",
    produits: [
      { nom: "Menu Kids Nuggets", ar: "قطع دجاج", prix: [10] },
      { nom: "Menu Kids Fingers", ar: "أصابع اللحم المحشية", prix: [10] },
      { nom: "Menu Kids Cordon Bleu", ar: "كوردون بلو + فريت + صلصة", desc: "Cordon bleu · Frites · Sauce", prix: [12] },
    ],
  },
  {
    id: "crepes-sucrees",
    titre: "Crêpes Sucrées",
    titreAr: "كريب حلو",
    icone: "🥞",
    produits: [
      { nom: "Crêpe Miel ou Sucre", ar: "كريب عسل أو سكر", prix: [4] },
      { nom: "Crêpe Chocolat Saïd", ar: "كريب شوكولا سعيد", prix: [5] },
      { nom: "Crêpe El Mordjene", ar: "كريب المرجان", prix: [6] },
      { nom: "Crêpe Chocolat Saïd + Banane", ar: "كريب شوكولا + موز", prix: [7] },
      { nom: "Crêpe Chocolat Saïd + Fruits secs", ar: "كريب شوكولا + فواكه جافة", prix: [7.5] },
      { nom: "Crêpe El Mordjene + Banane", ar: "كريب المرجان + موز", prix: [8] },
      { nom: "Crêpe El Mordjene + Fruits secs", ar: "كريب المرجان + فواكه جافة", prix: [8.5] },
      { nom: "Crêpe Chocolat Saïd + Fruits secs + Banane", ar: "كريب شوكولا + فواكه جافة + موز", prix: [9.5] },
      { nom: "Crêpe El Mordjene + Banane + Fruits secs", ar: "كريب المرجان + موز + فواكه جافة", prix: [10.5] },
    ],
  },
  {
    id: "crepes-salees",
    titre: "Crêpes Salées",
    titreAr: "كريب مالح",
    icone: "🥞",
    produits: [
      { nom: "Crêpe Fromage + Oeuf", ar: "كريب فرماج + عظم", prix: [4.5] },
      { nom: "Crêpe Salami + Fromage + Oeuf", ar: "كريب صلامي", prix: [5] },
      { nom: "Crêpe Thon + Fromage + Oeuf", ar: "كريب تن", prix: [5.5] },
      { nom: "Crêpe Salami + Thon + Fromage + Oeuf", ar: "كريب صلامي + تن", prix: [6] },
      { nom: "Crêpe Jambon + Fromage + Oeuf", ar: "كريب جمبون", prix: [6] },
      { nom: "Crêpe Escalope + Fromage + Oeuf", ar: "كريب إسكالوب", prix: [8.5] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Oeuf ou Fromage", ar: "عظم أو جبن", prix: [1] },
      { nom: "Salami", ar: "صلامي", prix: [2] },
      { nom: "Jambon", ar: "جمبون", prix: [2] },
      { nom: "Thon", ar: "تن", prix: [3] },
      { nom: "Fromage rapé", ar: "جبن مرحي", prix: [3.5] },
      { nom: "Champignons", ar: "فطر", prix: [3.5] },
      { nom: "Escalope ou Chawarma", ar: "إسكالوب أو شاورما", prix: [5] },
      { nom: "Frites", ar: "بطاطا", prix: [5] },
    ],
  },
  {
    id: "jus",
    titre: "Jus",
    titreAr: "عصير",
    icone: "🧃",
    produits: [
      { nom: "Jus", ar: "عصير", prix: [3.5] },
    ],
  },
];

// =====================================================
//  MENU — MIMOZA MLEWI (à ne pas confondre avec Mimoza Fast Food)
//  Mlawi & Chappati. Sans canettes ni eau.
// =====================================================
const MENU_MIMOZA = [
  {
    id: "mlawi",
    titre: "Mlawi & Chappati",
    titreAr: "ملاوي و شباتي",
    icone: "🫓",
    tailles: ["Mlawi", "Chappati"],
    produits: [
      { nom: "Omelette Salami", ar: "عجة صلامي", prix: [4, 3.5] },
      { nom: "Omelette Fromage", ar: "عجة فرماج", prix: [4, 3.5] },
      { nom: "Omelette Thon", ar: "عجة تن", prix: [4.3, 3.8] },
      { nom: "Omelette Salami + Fromage", ar: "عجة صلامي + فرماج", prix: [4.3, 3.8] },
      { nom: "Omelette Salami + Thon", ar: "عجة صلامي + تن", prix: [4.5, 4] },
      { nom: "Omelette Fromage + Thon", ar: "عجة فرماج + تن", prix: [4.5, 4] },
      { nom: "Omelette Fromage + Thon + Salami", ar: "عجة فرماج + تن + صلامي", prix: [5, 4.5] },
      { nom: "Omelette Fromage + Escalope", ar: "عجة فرماج + إسكالوب", prix: [7.5, 7] },
      { nom: "Omelette Fromage + Kwika", ar: "عجة فرماج + كويكة", prix: [4.5, 4] },
      { nom: "Spéciale Mimoza", ar: "سبيسيال ميموزا", desc: "Omelette · Salami · Fromage · Thon · Escalope", prix: [8.5, 8.5] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Thon", ar: "تن", prix: [1] },
      { nom: "Fromage râpé", ar: "فرماج مرحي", prix: [1.5] },
      { nom: "Fromage", ar: "فرماج", prix: [0.6] },
      { nom: "Salami", ar: "صلامي", prix: [0.6] },
      { nom: "Omelette", ar: "عجة", prix: [0.8] },
      { nom: "Kwika", ar: "كويكة", prix: [1] },
      { nom: "Patte", ar: "باط", prix: [1] },
    ],
  },
  {
    id: "jus",
    titre: "Jus & Cocktails",
    titreAr: "عصائر و كوكتال",
    icone: "🧃",
    produits: [
      { nom: "Lait de poule", ar: "حليب بالعظم", prix: [5] },
      { nom: "Cocktail fruits secs", ar: "كوكتال فواكه جافة", prix: [6.5] },
      { nom: "Cocktail fruits", ar: "كوكتال فواكه", prix: [5] },
      { nom: "Jus de citron", ar: "عصير ليمون", prix: [2] },
    ],
  },
];

// =====================================================
//  MENU — 38 FOOD (Makrouna & Ojja). Sans boissons.
// =====================================================
const MENU_38FOOD = [
  {
    id: "makrouna",
    titre: "Makrouna",
    titreAr: "مقرونة",
    icone: "🍝",
    produits: [
      { nom: "Makrouna Normal", ar: "مقرونة عادية", prix: [4] },
      { nom: "Makrouna Thon", ar: "مقرونة تن", prix: [6.5] },
      { nom: "Makrouna Bolognaise", ar: "مقرونة بولونيز", prix: [6.5] },
      { nom: "Makrouna Escalope", ar: "مقرونة إسكالوب", prix: [7.5] },
      { nom: "Makrouna Mix", ar: "مقرونة ميكس", prix: [10] },
      { nom: "Makrouna Chevrette", ar: "مقرونة قمبري", prix: [15] },
      { nom: "Makrouna Royale", ar: "مقرونة رويال", prix: [22] },
    ],
  },
  {
    id: "ojja",
    titre: "Ojja",
    titreAr: "عجة",
    icone: "🍳",
    produits: [
      { nom: "Ojja Normal", ar: "عجة عادية", prix: [4] },
      { nom: "Ojja Spéciale", ar: "عجة سبيسيال", prix: [6.5] },
      { nom: "Ojja Thon", ar: "عجة تن", prix: [6.5] },
      { nom: "Ojja Escalope", ar: "عجة إسكالوب", prix: [7.5] },
      { nom: "Ojja Merguez", ar: "عجة مرقاز", prix: [7.5] },
      { nom: "Ojja Mixte", ar: "عجة مشكلة", prix: [10] },
      { nom: "Ojja Chevrette", ar: "عجة قمبري", prix: [15] },
      { nom: "Ojja Royale", ar: "عجة رويال", prix: [22] },
    ],
  },
];

// =====================================================
//  MENU — LE KUGÉ (Pizza & Panuozzo)
//  Recopié de la borne de commande, sans les boissons.
// =====================================================
const MENU_KUGE = [
  {
    id: "pizzas",
    titre: "Pizza Classique",
    titreAr: "بيتزا كلاسيك",
    icone: "🍕",
    produits: [
      { nom: "Margherita", ar: "مارغريتا", desc: "Sauce tomate · Mozzarella · Origan · Basilic (selon disponibilité)", prix: [18] },
      { nom: "Regina", ar: "ريجينا", desc: "Sauce tomate ou crème fraîche · Mozzarella · Jambon", prix: [20] },
      { nom: "Tonno", ar: "تونو", desc: "Sauce tomate · Mozzarella · Thon", prix: [20.5] },
      { nom: "Pepperoni", ar: "بيبيروني", desc: "Sauce tomate ou crème fraîche · Pepperoni", prix: [21] },
      { nom: "Pollo", ar: "بولو", desc: "Sauce tomate ou crème fraîche · Mozzarella · Poulet fumé", prix: [22] },
      { nom: "Macinata", ar: "ماتشيناتا", desc: "Sauce tomate ou crème fraîche · Viande hachée · Champignons", prix: [23.5] },
    ],
  },
  {
    id: "pizzas-originale",
    titre: "Pizza Originale",
    titreAr: "بيتزا أوريجينال",
    icone: "🍕",
    produits: [
      { nom: "Pizza Vegetariana", ar: "فيجيتاريانا", desc: "Sauce tomate · Mozzarella · Mixte de légumes", prix: [22.5] },
      { nom: "Pizza Pavarotti", ar: "بافاروتي", desc: "Crème fraîche · Mozzarella · Fromage de chèvre · Miel · Noix", prix: [27.5] },
      { nom: "Pizza Tunisina", ar: "تونيسينا", desc: "Sauce tomate · Mozzarella · Thon · Oeuf de caille · Poivrons · Oignons · Tomates", prix: [28.9] },
      { nom: "Pizza Formaggissima", ar: "فورماجيسيما", desc: "Sauce tomate ou crème fraîche · Mélange des fromages", prix: [29.5] },
      { nom: "Pizza Boccola", ar: "بوكولا", desc: "Sauce tomate · Mozzarella · Anchois · Poivrons · Olives · Oignons · Tomates cerises", prix: [29.5] },
      { nom: "Pizza Buffalo", ar: "بوفالو", desc: "Sauce tomate, crème fraîche ou barbecue · Mozzarella · Viande hachée · Merguez de veau · Oignons · Poivrons", prix: [30.5] },
      { nom: "Pizza Cremoza", ar: "كريموزا", desc: "Sauce tomate ou crème fraîche · Mozzarella · Jambon fumé · Poulet · Champignons", prix: [30.5] },
      { nom: "Pizza Quattro Staggioni", ar: "كواترو ستاجوني", desc: "Sauce tomate · Mozzarella · Poulet fumé · Artichauts · Poivrons · Tomates cerises · Champignons", prix: [32.5] },
    ],
  },
  {
    id: "pizzas-signature",
    titre: "Pizza Signature",
    titreAr: "بيتزا سينياتور",
    icone: "⭐",
    produits: [
      { nom: "Pizza Di Carne", ar: "دي كارني", desc: "Sauce tomate ou sauce blanche · Mozzarella · Poulet mariné · Jambon · Viande hachée · Aubergine", prix: [35.9] },
      { nom: "Pizza Tartufo", ar: "تارتوفو", desc: "Crème de truffe · Jambon de poulet fumé · Champignons frais", prix: [37.9] },
      { nom: "Pizza El Salmone", ar: "السالموني", desc: "Sauce tomate ou sauce blanche · Saumon · Ricotta · Citron · Olives noires · Roquette (selon disponibilité)", prix: [41.9] },
      { nom: "Pizza Pistacchio", ar: "بيستاكيو", desc: "Sauce crème et pistache · Mozzarella · Poulet mariné · Courgette · Tomate cerise · Ricotta · Pignons · Basilic (selon disponibilité)", prix: [42.5] },
      { nom: "Pizza Sampatica", ar: "سامباتيكا", desc: "Sauce tomate · Mozzarella · Burrata · Bresaola ou pastrami · Noix · Vinaigre balsamique · Pesto", prix: [45.9] },
    ],
  },
  {
    id: "pizzas-limitee",
    titre: "Édition Limitée",
    titreAr: "إصدار محدود",
    icone: "🔥",
    produits: [
      { nom: "Pizza La Boisée", ar: "لا بوازي", desc: "Sauce crème · Poulet mariné · Pomme de terre · Poivron · Sauce fromagère", prix: [31.5] },
      { nom: "Pizza La Burgerina", ar: "لا برجرينا", desc: "Sauce crème/burger · Viande hachée · Oignons caramélisés · Cheddar · Cornichon · Sauce burger", prix: [32.5] },
      { nom: "Pizza La Vulcano Piccante", ar: "فولكانو بيكانتي", desc: "Sauce barbecue / tabasco ou sauce tomate / harissa · Viande hachée · Chorizo · Jalapeños · Oignons", prix: [34.5] },
      { nom: "Pizza Montanara", ar: "مونتانارا", desc: "Sauce crème · Poulet fumé · Pomme de terre · Raclette fumé · Oignons · Origan · Roquette (selon disponibilité)", prix: [34.9] },
      { nom: "Pizza Le Kugé", ar: "لو كوجي", desc: "Crème pesto rosso · Poulet fumé · Tomates séchées · Tomates cerises · Champignons · Roquette · Billes de mozzarella + sauce maison", prix: [37.5] },
    ],
  },
  {
    id: "panuozzo",
    titre: "Panuozzo",
    titreAr: "بانوزو",
    icone: "🥪",
    produits: [
      { nom: "Panuozzo Jambon", ar: "بانوزو جمبون", desc: "Sauce maison · Mozzarella · Jambon · Légumes sautés + frites", prix: [19] },
      { nom: "Panuozzo Thon", ar: "بانوزو تن", desc: "Sauce maison · Mozzarella · Thon · Légumes sautés + frites", prix: [20] },
      { nom: "Panuozzo Poulet", ar: "بانوزو دجاج", desc: "Sauce maison · Mozzarella · Poulet · Légumes sautés + frites", prix: [21] },
      { nom: "Panuozzo Steak", ar: "بانوزو ستيك", desc: "Sauce maison · Mozzarella · Steak haché · Légumes sautés + frites", prix: [22] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Frites", ar: "فريت", prix: [4.5] },
      { nom: "+ Burrata", ar: "بوراتا", prix: [12.5] },
      { nom: "+ Chèvre", ar: "جبن ماعز", prix: [5] },
      { nom: "+ Volailles fumée", ar: "دجاج مدخن", prix: [5] },
      { nom: "+ Poulet au four", ar: "دجاج في الفرن", prix: [5] },
      { nom: "+ Viande hachée", ar: "لحم مفروم", prix: [8] },
      { nom: "+ Merguez", ar: "مرقاز", prix: [8] },
      { nom: "+ Bacon", ar: "بيكون", prix: [16] },
      { nom: "+ Thon", ar: "تن", prix: [4] },
      { nom: "+ Saumon fumé", ar: "سلمون مدخن", prix: [10] },
      { nom: "+ Fruits de mer", ar: "ثمار البحر", prix: [15] },
      { nom: "+ Crevettes", ar: "قمبري", prix: [8] },
      { nom: "+ Anchois", ar: "أنشوا", prix: [4] },
      { nom: "+ Champignons", ar: "فطر", prix: [4] },
      { nom: "+ Tomates séchées", ar: "طماطم مجففة", prix: [4] },
      { nom: "+ Artichauts", ar: "قنارية", prix: [4] },
      { nom: "+ Emmental", ar: "إمنتال", prix: [4] },
      { nom: "+ Poivrons", ar: "فلفل", prix: [2] },
      { nom: "+ Tomates cerises", ar: "طماطم كرزية", prix: [2] },
      { nom: "+ Oignons", ar: "بصل", prix: [2] },
      { nom: "+ Olives", ar: "زيتون", prix: [2] },
    ],
  },
  {
    id: "desserts",
    titre: "Desserts",
    titreAr: "تحلية",
    icone: "🍨",
    produits: [
      { nom: "Pizza Nutella", ar: "بيتزا نوتيلا", desc: "Nutella · Banane · Fruits secs", prix: [19.9] },
      { nom: "Tiramisu Speculoos", ar: "تيراميسو سبيكولوس", prix: [15] },
      { nom: "Tiramisu Citron", ar: "تيراميسو ليمون", prix: [15] },
      { nom: "Sundae Caramel", ar: "سانداي كراميل", prix: [9] },
      { nom: "Sundae Fraise", ar: "سانداي فراولة", prix: [9] },
      { nom: "Sundae El Morjene", ar: "سانداي المرجان", prix: [9] },
      { nom: "Fondant à la glace", ar: "فوندان بالمثلجات", prix: [12] },
      { nom: "Café Gourmand", ar: "كافي غورمان", prix: [15] },
      { nom: "Café Capsule", ar: "قهوة كبسولة", prix: [4] },
    ],
  },
];

// =====================================================
//  MENU — KING STEAK
//  Recopié de la borne de commande, sans les boissons.
// =====================================================
const MENU_KINGSTEAK = [
  {
    id: "pizzas",
    titre: "Pizzas",
    titreAr: "بيتزا",
    icone: "🍕",
    produits: [
      { nom: "Pizza Margherita", ar: "مارغريتا", desc: "Sauce tomate · Mozzarella", prix: [12] },
      { nom: "Pizza Calzone", ar: "كالزوني", desc: "Sauce tomate · Mozzarella · Thon · Câpre · Harissa · Oeuf", prix: [13] },
      { nom: "Pizza Regina", ar: "ريجينا", desc: "Sauce tomate · Champignons · Jambon · Mozzarella", prix: [15] },
      { nom: "Pizza Neptune", ar: "نبتون", desc: "Sauce tomate · Mozzarella · Thon · Pomme de terre · Olives · Oignons", prix: [16] },
      { nom: "Pizza 4 Saisons", ar: "الفصول الأربعة", desc: "Sauce tomate · Mozzarella · Légumes · Thon", prix: [17] },
      { nom: "Pizza Chicken", ar: "تشيكن", desc: "Crème fraîche · Mozzarella · Poulet · Pomme de terre · Oignons", prix: [17] },
      { nom: "Pizza Chorizo", ar: "شوريزو", desc: "Sauce tomate · Mozzarella · Chorizo", prix: [17] },
      { nom: "Pizza Campione", ar: "كامبيوني", desc: "Sauce tomate · Mozzarella · Viande hachée · Champignons", prix: [18] },
      { nom: "Pizza Cannibal", ar: "كانيبال", desc: "Sauce tomate · Mozzarella · 3 viandes", prix: [22] },
      { nom: "Pizza 4 Fromages", ar: "4 أجبان", desc: "Sauce tomate · Mozzarella · Gorgonzola · Provolone · Brie", prix: [22] },
    ],
  },
  {
    id: "burgers",
    titre: "Burgers (avec frites)",
    titreAr: "برغر",
    icone: "🍔",
    produits: [
      { nom: "Chicken Burger", ar: "تشيكن برغر", desc: "Poulet · Cheddar · servi avec frites", prix: [13] },
      { nom: "Cheese Burger", ar: "تشيز برغر", desc: "Steak · Cheddar · servi avec frites", prix: [15] },
      { nom: "Double Chicken Burger", ar: "دبل تشيكن", desc: "Double poulet · Double cheddar · servi avec frites", prix: [17.5] },
      { nom: "Philadelphia Burger", ar: "فيلادلفيا برغر", desc: "Pièce du boucher · Champignons · Maasdam · Cheddar · servi avec frites", prix: [19] },
      { nom: "Double Cheese Burger", ar: "دبل تشيز", desc: "Double steak · Double cheddar · servi avec frites", prix: [20] },
      { nom: "Burger XL", ar: "برغر XL", desc: "Steak 140 g · Oeuf · Maasdam · servi avec frites", prix: [20] },
    ],
  },
  {
    id: "sandwichs-maison",
    titre: "Sandwichs (pain maison + frites)",
    titreAr: "صندويتشات",
    icone: "🥙",
    produits: [
      { nom: "Sandwich Chicken", ar: "سندويش تشيكن", desc: "Pain fait maison · Chicken curry · Crudités · servi avec frites", prix: [13] },
      { nom: "Sandwich Américain Simple", ar: "سندويش أمريكان", desc: "Pain fait maison · 1 steak · Oeuf · Crudités · servi avec frites", prix: [15] },
      { nom: "Sandwich Mixte", ar: "سندويش ميكست", desc: "Pain fait maison · Steak · Escalope de poulet · Crudités · servi avec frites", prix: [18] },
      { nom: "Sandwich Américain Double", ar: "سندويش أمريكان دبل", desc: "Pain fait maison · 2 steaks · Oeuf · Crudités · servi avec frites", prix: [20] },
      { nom: "Sandwich 3 Fromages", ar: "سندويش 3 أجبان", desc: "Pain fait maison · Escalope de poulet · Steak · Maasdam · Mozzarella · Crudités · servi avec frites", prix: [20] },
      { nom: "Sandwich Cheese Steak", ar: "سندويش تشيز ستيك", desc: "Pain fait maison · Steak · Cheddar · Crudités · servi avec frites", prix: [21] },
    ],
  },
  {
    id: "tacos",
    titre: "Tacos",
    titreAr: "تاكوس",
    icone: "🌮",
    produits: [
      { nom: "Tacos Escalope", ar: "تاكوس إسكالوب", prix: [16] },
      { nom: "Tacos Escalope Panée", ar: "تاكوس إسكالوب باني", prix: [16] },
      { nom: "Tacos Viande Hachée", ar: "تاكوس لحم مفروم", prix: [20] },
    ],
  },
];

// =====================================================
//  MENU — L'ARENA
//  Recopié de la borne de commande, sans canettes ni eau.
// =====================================================
const MENU_ARENA = [
  {
    id: "burgers",
    titre: "Nos Burgers",
    titreAr: "برغر",
    icone: "🍔",
    produits: [
      { nom: "Cheese Burger", ar: "تشيز برغر", prix: [7.5] },
      { nom: "Crousty Burger", ar: "كروستي", prix: [7.5] },
      { nom: "Chicken Burger", ar: "تشيكن", prix: [8.5] },
      { nom: "Crispy Burger", ar: "كريسبي", prix: [9] },
      { nom: "Double Cheese Burger", ar: "دبل تشيز", prix: [9.5] },
      { nom: "Double Chicken Burger", ar: "دبل تشيكن", prix: [9.5] },
      { nom: "Big BBQ Burger", ar: "بيغ باربكيو", prix: [10.5] },
      { nom: "Royal Burger", ar: "رويال", prix: [11] },
      { nom: "Chicken BBQ Burger", ar: "تشيكن باربكيو", prix: [11] },
      { nom: "Big Beef Burger", ar: "بيغ بيف", prix: [11.5] },
      { nom: "Pesto Burger", ar: "بيستو برغر", prix: [12.5] },
      { nom: "Steakhouse Burger", ar: "ستيك هاوس", prix: [12.5] },
      { nom: "Mushroom Burger", ar: "ماشروم", prix: [12.5] },
      { nom: "Chickenhouse Burger", ar: "تشيكن هاوس", prix: [13.5] },
    ],
  },
  {
    id: "zemni",
    titre: "Nos Zemni",
    titreAr: "زمني",
    icone: "🥖",
    produits: [
      { nom: "Zemni Chicken", ar: "زمني تشيكن", prix: [8.5] },
      { nom: "Zemni Pané", ar: "زمني باني", prix: [9] },
      { nom: "Zemni Steak", ar: "زمني ستيك", prix: [9.5] },
    ],
  },
  {
    id: "wraps",
    titre: "Nos Wraps",
    titreAr: "راب",
    icone: "🌯",
    produits: [
      { nom: "Wrap Pané", ar: "راب باني", prix: [8] },
      { nom: "Wrap Steak", ar: "راب ستيك", prix: [8.5] },
    ],
  },
  {
    id: "ptits-plaisirs",
    titre: "P'tits Plaisirs",
    titreAr: "مقبلات",
    icone: "🍗",
    produits: [
      { nom: "Nuggets (4 pcs)", ar: "ناجتس 4 قطع", prix: [4.5] },
      { nom: "Tenders (3 pcs)", ar: "تندرز 3 قطع", prix: [5.5] },
      { nom: "Tenders (6 pcs)", ar: "تندرز 6 قطع", prix: [10] },
      { nom: "Frites", ar: "فريت", prix: [2.5] },
    ],
  },
  {
    id: "enfants",
    titre: "Menu Enfants",
    titreAr: "منيو أطفال",
    icone: "🧒",
    produits: [
      { nom: "Menu Enfants", ar: "منيو أطفال", desc: "Cheese Burger · Frites · Jus enfants", prix: [9] },
    ],
  },
  {
    id: "jus",
    titre: "Jus frais",
    titreAr: "عصائر",
    icone: "🧃",
    produits: [
      { nom: "Citronade", ar: "سيتروناد", prix: [3.5] },
      { nom: "Citron menthe", ar: "ليمون نعناع", prix: [4.5] },
      { nom: "Jus de fraise", ar: "عصير فراولة", prix: [5.5] },
    ],
  },
];

// =====================================================
//  MENU — CLASS FOOD (Bourgo Mall, Route Houmt-Souk 2 km, Midoun)
//  Recopié de la carte papier. Les plats barrés ne sont pas repris.
// =====================================================
const MENU_CLASSFOOD = [
  {
    id: "burgers",
    titre: "Burgers (avec frites)",
    titreAr: "برغر",
    icone: "🍔",
    produits: [
      { nom: "Chicken Burger", ar: "تشيكن", desc: "Poulet pané · Cheddar · Salade · Tomates · Oignons · Sauces", prix: [9.5] },
      { nom: "Cheese Burger", ar: "تشيز", desc: "Steak · Cheddar · Salade · Tomates · Oignons · Sauces", prix: [10.5] },
      { nom: "Titan Chicken Burger", ar: "تيتان تشيكن", desc: "Double chicken · Double cheddar · Sauces", prix: [12] },
      { nom: "Bamei Chicken Burger", ar: "بامي تشيكن", desc: "Double chicken · Double cheddar · Oeuf · Sauces", prix: [12.5] },
      { nom: "Titan Burger", ar: "تيتان", desc: "Double steak · Double cheddar · Sauces", prix: [13] },
      { nom: "Bamei Burger", ar: "بامي", desc: "Double steak · Double cheddar · Oeuf · Sauces", prix: [13.5] },
      { nom: "Le Best Of Burger", ar: "لو بست أوف", desc: "1 steak · 1 chicken · Double cheddar · Salade · Tomates · Oignons · Oeuf · Sauces", prix: [13.5] },
    ],
  },
  {
    id: "tacos",
    titre: "Tacos & Cheese Naans (avec frites)",
    titreAr: "تاكوس و تشيز نان",
    icone: "🌮",
    tailles: ["Tacos", "Cheese Naan"],
    produits: [
      { nom: "Tacos Chicken", ar: "تاكوس تشيكن", desc: "Poulet grillé · Sauce fromagère · Sauces au choix", prix: [12, 12] },
      { nom: "Tacos Tenders", ar: "تاكوس تندرز", desc: "Tenders (poulet pané) · Sauces au choix", prix: [12, 12] },
      { nom: "Tacos Cordon Bleu", ar: "تاكوس كوردون بلو", desc: "Cordon bleu · Sauces au choix", prix: [12, 12] },
      { nom: "Tacos Chawarma", ar: "تاكوس شاورما", desc: "Chawarma · Sauces au choix", prix: [12, 12] },
      { nom: "Tacos Kefta", ar: "تاكوس كفتة", desc: "Kefta · Sauces au choix", prix: [13.5, 13.5] },
      { nom: "Tacos Double Steak", ar: "تاكوس دبل ستيك", desc: "2 steaks · Sauces au choix", prix: [13.5, 13.5] },
      { nom: "Tacos XL", ar: "تاكوس XL", desc: "2 viandes au choix (précisez en remarque)", prix: [17.5, null] },
    ],
  },
  {
    id: "assiettes",
    titre: "Assiettes",
    titreAr: "صحون",
    icone: "🍽️",
    produits: [
      { nom: "Assiette Chawarma", ar: "صحن شاورما", desc: "Sauces au choix · Naan · Frites · Riz ou pâtes", prix: [18.5] },
      { nom: "Assiette Chicken", ar: "صحن تشيكن", desc: "Escalope grillée · Sauces au choix · Naan · Frites · Riz ou pâtes", prix: [18.5] },
      { nom: "Assiette Cordon Bleu", ar: "صحن كوردون بلو", desc: "Sauces au choix · Naan · Frites · Riz ou pâtes", prix: [18.5] },
      { nom: "Assiette Poulet Pané", ar: "صحن دجاج باني", desc: "Sauces au choix · Naan · Frites · Riz ou pâtes", prix: [18.5] },
      { nom: "Assiette Kefta", ar: "صحن كفتة", desc: "Sauces au choix · Naan · Frites · Riz ou pâtes", prix: [19.5] },
      { nom: "Assiette Royale", ar: "صحن رويال", desc: "4 viandes au choix : cordon bleu, steak, chawarma, merguez, chicken, kefta, poulet pané · Naan · Frites · Riz ou pâtes", prix: [23.5] },
    ],
  },
  {
    id: "paninis",
    titre: "Paninis",
    titreAr: "بانيني",
    icone: "🥪",
    produits: [
      { nom: "Panini Thon", ar: "بانيني تن", prix: [8.5] },
      { nom: "Panini Salami", ar: "بانيني صلامي", prix: [8.5] },
      { nom: "Panini 3 Fromages", ar: "بانيني 3 أجبان", prix: [8.5] },
    ],
  },
  {
    id: "enfants",
    titre: "Menu Enfant",
    titreAr: "منيو أطفال",
    icone: "🧒",
    produits: [
      { nom: "Menu Enfant", ar: "منيو أطفال", desc: "Cheese ou Nuggets · Frites · Jus ou boisson", prix: [11] },
    ],
  },
  {
    id: "supplements",
    titre: "Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Cheddar", ar: "شيدر", prix: [1.2] },
      { nom: "Oeuf", ar: "عظمة", prix: [1.2] },
    ],
  },
];

// =====================================================
//  MENU — BUFFET GOURMET DJERBA
//  Recopié du panneau « Menu Complet », sans eau ni soda.
// =====================================================
const MENU_BUFFETGOURMET = [
  {
    id: "sandwichs",
    titre: "Sandwichs",
    titreAr: "صندويتشات",
    icone: "🥙",
    produits: [
      { nom: "Sandwich Tastira", ar: "سندويش تستيرة", prix: [7] },
      { nom: "Sandwich Thon", ar: "سندويش تن", prix: [8] },
      { nom: "Sandwich Escalope Grillée", ar: "سندويش إسكالوب مشوي", prix: [9] },
      { nom: "Sandwich Merguez", ar: "سندويش مرقاز", prix: [9] },
      { nom: "Sandwich Kebda", ar: "سندويش كبدة", prix: [11] },
      { nom: "Sandwich Mixte", ar: "سندويش ميكست", desc: "Escalope · Fromage · Kebda", prix: [13] },
    ],
  },
  {
    id: "chapati",
    titre: "Chapati",
    titreAr: "شباتي",
    icone: "🫓",
    produits: [
      { nom: "Chapati Thon", ar: "شباتي تن", desc: "Omelette · Fromage · Thon", prix: [4] },
      { nom: "Chapati Salami / Jambon", ar: "شباتي صلامي / جمبون", desc: "Omelette · Fromage · Salami · Jambon", prix: [6] },
      { nom: "Chapati Escalope", ar: "شباتي إسكالوب", desc: "Omelette · Fromage · Escalope", prix: [6.5] },
      { nom: "Chapati Spéciale", ar: "شباتي سبيسيال", desc: "Omelette · Fromage · Escalope · Thon · Salami · Jambon", prix: [8.5] },
      { nom: "Chapati Mahdia Thon", ar: "شباتي مهدية تن", desc: "Omelette · Fromage · Thon", prix: [5] },
      { nom: "Chapati Mahdia Salami / Jambon", ar: "شباتي مهدية صلامي / جمبون", desc: "Omelette · Fromage · Salami · Jambon", prix: [6] },
      { nom: "Chapati Mahdia Escalope", ar: "شباتي مهدية إسكالوب", desc: "Omelette · Fromage · Escalope", prix: [6.5] },
    ],
  },
  {
    id: "snacks",
    titre: "Snacks",
    titreAr: "سناك",
    icone: "🥟",
    produits: [
      { nom: "Brik Oeuf", ar: "بريك عظم", prix: [2] },
      { nom: "Brik Thon", ar: "بريك تن", prix: [3] },
      { nom: "Brik Chevrette", ar: "بريك قمبري", prix: [4] },
      { nom: "Fricassé", ar: "فريكاسي", prix: [2] },
      { nom: "Tranche Tajine", ar: "طاجين", prix: [2.5] },
      { nom: "Felfel Farci", ar: "فلفل محشي", prix: [3] },
      { nom: "Mtabga Simple", ar: "مطبقة", prix: [6] },
      { nom: "Mtabga Thon Fromage", ar: "مطبقة تن فرماج", prix: [8] },
      { nom: "Plat Brik Sauce (oeuf)", ar: "صحن بريك صلصة", desc: "Brik à l'oeuf · Salade · Frites", prix: [6.5] },
      { nom: "Plat Brik Sauce (thon)", ar: "صحن بريك تن صلصة", desc: "Brik au thon · Salade · Frites", prix: [7.5] },
    ],
  },
  {
    id: "menu-express",
    titre: "Menu Express",
    titreAr: "منيو اكسبرس",
    icone: "⚡",
    produits: [
      { nom: "Menu Chapati Escalope", ar: "منيو شباتي إسكالوب", desc: "Chapati escalope + Frites + Boisson", prix: [11] },
      { nom: "Menu Sandwich Escalope", ar: "منيو سندويش إسكالوب", desc: "Sandwich escalope + Frites + Boisson", prix: [12] },
    ],
  },
  {
    id: "grillades",
    titre: "Grillades",
    titreAr: "مشويات",
    icone: "🔥",
    produits: [
      { nom: "Escalope Panée", ar: "إسكالوب باني", prix: [18] },
      { nom: "Escalope Grillée", ar: "إسكالوب مشوي", prix: [18] },
      { nom: "Brochette Escalope", ar: "مشوي إسكالوب", prix: [20] },
      { nom: "Cordon Bleu", ar: "كوردون بلو", prix: [20] },
      { nom: "Grillade Mixte", ar: "مشوي مشكل", prix: [35] },
    ],
  },
  {
    id: "pates",
    titre: "Pâtes",
    titreAr: "معكرونة",
    icone: "🍝",
    produits: [
      { nom: "Lasagne Poulet", ar: "لازانيا دجاج", prix: [12] },
      { nom: "Lasagne Viande Hachée", ar: "لازانيا لحم", prix: [15] },
      { nom: "Pâtes Poulet", ar: "معكرونة دجاج", desc: "Sauce blanche ou rouge (précisez en remarque)", prix: [18] },
      { nom: "Pâtes Bolognaise", ar: "معكرونة بولونيز", prix: [20] },
      { nom: "Pâtes Fruits de Mer", ar: "معكرونة ثمار البحر", prix: [30] },
    ],
  },
  {
    id: "tunisiens",
    titre: "Plats Tunisiens",
    titreAr: "أطباق تونسية",
    icone: "🍲",
    produits: [
      { nom: "Ojja Normal", ar: "عجة", prix: [6.5] },
      { nom: "Salade Saison", ar: "سلطة الموسم", prix: [7] },
      { nom: "Plat Tastira", ar: "صحن تستيرة", prix: [9] },
      { nom: "Ojja Escalope", ar: "عجة إسكالوب", prix: [9] },
      { nom: "Plat Tunisien", ar: "صحن تونسي", prix: [10] },
      { nom: "Ojja Merguez", ar: "عجة مرقاز", prix: [12] },
    ],
  },
  {
    id: "specialites",
    titre: "Spécialités",
    titreAr: "أطباق مميزة",
    icone: "⭐",
    produits: [
      { nom: "Couscous Poisson", ar: "كسكسي بالحوت", prix: [20] },
      { nom: "Couscous Viande", ar: "كسكسي باللحم", prix: [24] },
      { nom: "Escalope Gourmet (Plat Signature)", ar: "إسكالوب غورمي", desc: "Escalope · Fromage · Sauce spéciale · Frites", prix: [24] },
      { nom: "Plat Fruits de Mer", ar: "صحن ثمار البحر", prix: [35] },
      { nom: "Mloukhiya (Spécial week-end)", ar: "ملوخية", desc: "Seulement le week-end", prix: [20] },
    ],
  },
  {
    id: "jus",
    titre: "Jus frais",
    titreAr: "عصير",
    icone: "🧃",
    produits: [
      { nom: "Jus Frais", ar: "عصير طازج", prix: [5] },
    ],
  },
];

// =====================================================
//  MENU — FARMHOUSE PIZZA DJERBA (depuis 2010)
//  Recopié du dépliant. Sans canettes ni eau.
//  Note du dépliant : l'emballage extra n'est pas inclus dans le prix des pizzas.
// =====================================================
const FARM_TAILLES = ["Mega", "Giga", "Tera", "Peta"];
const MENU_FARMHOUSE = [
  {
    id: "pizzas",
    titre: "Pizza · Classic Series",
    titreAr: "بيتزا كلاسيك",
    icone: "🍕",
    tailles: FARM_TAILLES,
    produits: [
      { nom: "Tuna Fish", ar: "تونا فيش", desc: "Thon · Oignons · Tomates · Olives noires · Mozzarella · Sauce tomate", prix: [14, 22, 32, 42] },
      { nom: "Hot'n'Spicy", ar: "هوت أند سبايسي", desc: "Viande hachée · Oignons · Tomates · Piments rouges · Mozzarella · Sauce piquante", prix: [14, 22, 32, 42] },
      { nom: "Garden Lovers", ar: "غاردن لافرز", desc: "Champignons · Maïs · Oignons · Olives · Tomates · Poivrons · Mozzarella · Sauce tomate", prix: [14, 22, 32, 42] },
      { nom: "Moody Lover", ar: "مودي لافر", desc: "Viande hachée · Champignons · Tomates · Mozzarella · Sauce tomate", prix: [14, 22, 32, 42] },
      { nom: "Orientale", ar: "شرقية", desc: "Merguez de boeuf · Piments rouges · Tomates · Oignons · Câpre · Mozzarella · Sauce piquante", prix: [14, 22, 32, 42] },
      { nom: "Pepperoni", ar: "بيبيروني", desc: "Pepperoni · Mozzarella · Sauce tomate", prix: [14, 22, 32, 42] },
      { nom: "Tropicale", ar: "تروبيكال", desc: "Jambon de dinde · Ananas · Tomates · Mozzarella · Sauce blanche", prix: [14, 22, 32, 42] },
      { nom: "Queen", ar: "كوين", desc: "Jambon de dinde · Tomates · Mozzarella · Sauce blanche", prix: [14, 22, 32, 42] },
      { nom: "White Garden", ar: "وايت غاردن", desc: "Ricotta · Épinards · Mozzarella · Sauce blanche", prix: [14, 22, 32, 42] },
    ],
  },
  {
    id: "pizzas-favorite",
    titre: "Pizza · Favorite Series",
    titreAr: "بيتزا فيفوريت",
    icone: "🍕",
    tailles: FARM_TAILLES,
    produits: [
      { nom: "Pizza Indian", ar: "إنديان", desc: "Thon · Roquefort · Gruyère · Oignons · Olives · Sauce blanche", prix: [15, 26, 34, 46] },
      { nom: "Pizza Honey Moon", ar: "هاني مون", desc: "Fromage de chèvre · Miel · Roquette · Mozzarella", prix: [15, 26, 34, 46] },
      { nom: "Pizza Buffalo Beef", ar: "بوفالو بيف", desc: "Émincé de boeuf · Poivrons · Oignons · Champignons · Sauce tomate", prix: [15, 26, 34, 46] },
      { nom: "Pizza Four Season", ar: "فور سيزن", desc: "Jambon de dinde · Thon · Champignons · Oignons · Poivrons · Sauce tomate", prix: [15, 26, 34, 46] },
      { nom: "Pizza Mexican", ar: "مكسيكان", desc: "Pepperoni · Champignons · Oignons · Poivrons · Piments rouges · Sauce piquante", prix: [15, 26, 34, 46] },
      { nom: "Pizza Chicago Bulls", ar: "شيكاغو بولز", desc: "Pepperoni · Viande hachée · Tomates · Poivrons · Olives · Sauce BBQ", prix: [15, 26, 34, 46] },
    ],
  },
  {
    id: "pizzas-supreme",
    titre: "Pizza · Supreme Series",
    titreAr: "بيتزا سوبريم",
    icone: "🍕",
    tailles: FARM_TAILLES,
    produits: [
      { nom: "Pizza Chicken Supreme", ar: "تشيكن سوبريم", desc: "Poulet grillé · Jambon de dinde · Champignons · Tomates · Mozzarella · Sauce blanche", prix: [15, 26, 34, 46] },
      { nom: "Pizza Texan", ar: "تكساس", desc: "Viande hachée · Champignons · Jambon de boeuf · Poivrons · Oignons · Olives · Mozzarella · Sauce tomate", prix: [15, 26, 34, 46] },
      { nom: "Pizza Four Cheese", ar: "فور تشيز", desc: "Roquefort · Cheddar · Gruyère · Mozzarella · Sauce blanche", prix: [15, 26, 34, 46] },
      { nom: "Pizza Caribbean", ar: "كاريبيان", desc: "Poulet pané · Gruyère · Tomates · Mozzarella · Sauce tomate", prix: [15, 26, 34, 46] },
      { nom: "Pizza Kentucky", ar: "كنتاكي", desc: "Poulet Kentucky · Piments rouges · Mozzarella · Oignons · Sauce tomate", prix: [15, 26, 34, 46] },
      { nom: "Pizza Bacon", ar: "بيكون", desc: "Bacon de boeuf · Poivrons · Oignons · Mozzarella · Sauce tomate", prix: [15, 26, 34, 46] },
      { nom: "Pizza Vegas", ar: "فيغاس", desc: "Poulet · Champignons · Oignons · Mozzarella · Sauce BBQ", prix: [15, 26, 34, 46] },
      { nom: "Pizza Cowboy", ar: "كاوبوي", desc: "Pepperoni · Jambon de boeuf fumé · Poivrons · Mozzarella · Sauce tomate", prix: [15, 26, 34, 46] },
      { nom: "Pizza Farmer's", ar: "فارمرز", desc: "Pepperoni · Oignons · Jambon de dinde · Champignons · Poivrons · Olives · Mozzarella · Sauce tomate", prix: [15, 26, 34, 46] },
    ],
  },
  {
    id: "pizzas-gourmand",
    titre: "Pizza · Gourmand Series",
    titreAr: "بيتزا غورمان",
    icone: "🍕",
    tailles: FARM_TAILLES,
    produits: [
      { nom: "Pizza Australian", ar: "أستراليان", desc: "Chevrettes · Champignons · Tomates · Sauce blanche", prix: [16, 27, 36, 50] },
      { nom: "Pizza Norvegian", ar: "نورفيجيان", desc: "Saumon · Tomates · Sauce blanche", prix: [16, 27, 36, 50] },
      { nom: "Pizza Sea Food", ar: "سي فود", desc: "Fruits de mer · Olives · Tomates · Sauce tomate", prix: [16, 27, 36, 50] },
      { nom: "Pizza Chicke'n'Cheese", ar: "تشيكن أند تشيز", desc: "Poulet fumé · Gruyère · Camembert · Oignons", prix: [16, 27, 36, 50] },
      { nom: "Pizza Cheese Addict", ar: "تشيز أديكت", desc: "Parmesan · Gruyère · Cheddar · Camembert", prix: [16, 27, 36, 50] },
      { nom: "Pizza Crazy Cheese", ar: "كريزي تشيز", desc: "Raclette · Gruyère · Amande effilée · Roquefort", prix: [16, 27, 36, 50] },
    ],
  },
  {
    id: "pate",
    titre: "Options de pâte",
    titreAr: "العجين",
    icone: "🧀",
    tailles: FARM_TAILLES,
    produits: [
      { nom: "Supplément Cheese Crust", ar: "حافة محشية بالجبن", desc: "Croûte farcie au gruyère", prix: [4, 5, 6, 8] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Sandwichs",
    titreAr: "صندويتشات",
    icone: "🥖",
    produits: [
      { nom: "Sandwich Farmer", ar: "فارمر", desc: "Classic · Jambon de dinde · Oignons · Tomates · Mozzarella · Sauce au choix : crème, BBQ, cheesy, spicy", prix: [11] },
      { nom: "Sandwich Oriental", ar: "أورينتال", desc: "Classic · Merguez de boeuf · Oignons · Olives · Piments rouges · Câpres · Mozzarella", prix: [11] },
      { nom: "Sandwich Mediterranean", ar: "ميديترانيان", desc: "Classic · Thon · Oignons · Tomates · Olives noires · Mozzarella", prix: [11] },
      { nom: "Sandwich Chicken Eat", ar: "تشيكن إيت", desc: "Classic · Escalope de poulet · Oignons · Tomates · Mozzarella", prix: [11] },
      { nom: "Sandwich Popey", ar: "بوباي", desc: "Special · Ricotta · Épinards · Thon · Mozzarella", prix: [12] },
      { nom: "Sandwich Kentucky", ar: "كنتاكي", desc: "Special · Poulet Kentucky · Oignons · Piment rouge · Mozzarella", prix: [12] },
      { nom: "Sandwich Western", ar: "ويسترن", desc: "Special · Escalope de poulet panée · Tomates · Poivrons verts · Mozzarella", prix: [12] },
      { nom: "Sandwich Libanais", ar: "ليباني", desc: "Special · Viande de boeuf hachée · Oignons · Tomates · Poivrons · Mozzarella", prix: [12] },
      { nom: "Sandwich Mexican", ar: "مكسيكان", desc: "Special · Escalope de poulet · Champignons · Poivrons · Piments · Oignons · Mozzarella", prix: [12] },
      { nom: "Sandwich Cannibal", ar: "كانيبال", desc: "Special · Bacon · Poivrons verts · Tomates · Piments rouges · Mozzarella", prix: [12] },
      { nom: "Sandwich Arizona", ar: "أريزونا", desc: "Gourmand · Viande de boeuf hachée · Jambon de boeuf · Poivrons · Piments · Mozzarella", prix: [14] },
      { nom: "Sandwich Dakota", ar: "داكوتا", desc: "Gourmand · Escalope de poulet · Jambon de dinde · Champignons · Oignons · Mozzarella", prix: [14] },
      { nom: "Sandwich Cheesey One", ar: "تشيزي وان", desc: "Gourmand · Escalope · Camembert · Gruyère · Mozzarella", prix: [14] },
      { nom: "Sandwich Marin", ar: "مارين", desc: "Gourmand · Chevrette · Tomates fraîches · Poivrons · Mozzarella", prix: [14] },
      { nom: "Sandwich Smoked Chicken", ar: "سموكد تشيكن", desc: "Gourmand · Suprême de poulet fumé · Tomates · Champignons · Oignons · Mozzarella", prix: [14] },
      { nom: "Sandwich Urbain Beef", ar: "أوربان بيف", desc: "Gourmand · Émincé de boeuf · Poivrons · Oignons · Mozzarella", prix: [14] },
      { nom: "Supplément gratiné Mozzarella", ar: "موزاريلا", prix: [2] },
      { nom: "Supplément gratiné Gruyère", ar: "غرويار", prix: [2] },
    ],
  },
  {
    id: "burgers",
    titre: "Burgers",
    titreAr: "برغر",
    icone: "🍔",
    produits: [
      { nom: "Cheese Burger", ar: "تشيز برغر", desc: "Steak haché · Cheddar · Laitue · Tomates · Ketchup · Mayonnaise", prix: [10] },
      { nom: "Chicken Burger", ar: "تشيكن برغر", desc: "Poulet pané · Cheddar · Laitue · Tomates · Ketchup · Mayonnaise", prix: [10] },
      { nom: "Fish Burger", ar: "فيش برغر", desc: "Poisson pané · Cheddar · Laitue · Tomates · Ketchup · Mayonnaise", prix: [10] },
      { nom: "Big Cheese Burger", ar: "بيغ تشيز", desc: "Double steak haché · Double cheddar · Laitue · Tomates · Ketchup · Mayonnaise", prix: [15] },
      { nom: "Big Chicken Burger", ar: "بيغ تشيكن", desc: "Double poulet pané · Double cheddar · Laitue · Tomates · Ketchup · Mayonnaise", prix: [15] },
      { nom: "Big Fish Burger", ar: "بيغ فيش", desc: "Double poisson pané · Double cheddar · Laitue · Tomates · Ketchup · Mayonnaise", prix: [15] },
    ],
  },
  {
    id: "texmex",
    titre: "Tex Mex",
    titreAr: "تكس مكس",
    icone: "🍗",
    tailles: ["4 pièces", "8 pièces"],
    produits: [
      { nom: "Chicken Fingers", ar: "تشيكن فينغرز", desc: "Bâtonnets de poulet panés", prix: [10, 15] },
      { nom: "Fish Fingers", ar: "فيش فينغرز", desc: "Bâtonnets de poisson panés", prix: [10, 15] },
      { nom: "Chicken Pop's", ar: "تشيكن بوبس", desc: "Noisettes de poulet pané", prix: [null, 15] },
    ],
  },
  {
    id: "salades",
    titre: "Salades",
    titreAr: "سلطة",
    icone: "🥗",
    produits: [
      { nom: "Salade Méditerranéenne", ar: "سلطة متوسطية", desc: "Thon · Maïs · Laitue · Tomates · Poivrons · Olives", prix: [10] },
      { nom: "Salade Campagnarde", ar: "سلطة ريفية", desc: "Jambon de dinde · Fromage · Laitue · Tomates · Olives · Maïs", prix: [10] },
      { nom: "Salade Montagnarde", ar: "سلطة جبلية", desc: "Poulet épicé · Fromage · Laitue · Tomates · Poivrons · Olives", prix: [10] },
      { nom: "Salade Caraïbe", ar: "سلطة كاريبي", desc: "Roquefort · Noix · Tomates · Laitue · Olives", prix: [12] },
      { nom: "Salade Pêcheur", ar: "سلطة الصياد", desc: "Fruits de mer · Laitue · Tomates · Poivrons · Olives", prix: [14] },
      { nom: "Salade Honolulu", ar: "سلطة هونولولو", desc: "Poulet pané · Gruyère · Croûtons · Laitue · Camembert · Tomates", prix: [14] },
    ],
  },
  {
    id: "sides",
    titre: "Sides & Lasagne",
    titreAr: "مقبلات",
    icone: "🍟",
    produits: [
      { nom: "Portion Frites", ar: "فريت", prix: [6] },
      { nom: "Portion Pomme Noisette", ar: "بطاطا نوازيت", desc: "24 pièces", prix: [7] },
      { nom: "Portion Spicy Wedges", ar: "بطاطا حارة", desc: "Pomme de terre épicée", prix: [7] },
      { nom: "Onion Rings", ar: "حلقات البصل", desc: "Oignons panés", prix: [7] },
      { nom: "Portion Smile", ar: "بطاطا سمايل", desc: "Pommes Smile", prix: [8] },
      { nom: "Lasagne Bolognaise", ar: "لازانيا بولونيز", prix: [15] },
    ],
  },
  {
    id: "desserts",
    titre: "Desserts & Jus",
    titreAr: "تحلية",
    icone: "🍰",
    produits: [
      { nom: "Mousse au Chocolat", ar: "موس شوكولا", prix: [5] },
      { nom: "Tiramisu", ar: "تيراميسو", prix: [6] },
      { nom: "Cheese Cake", ar: "تشيز كيك", prix: [6] },
      { nom: "Jus Frais", ar: "عصير طازج", prix: [5] },
    ],
  },
];

// =====================================================
//  MENU — CROUSTY STREET
//  Recopié de la borne de commande (Riz Crousty, Burgers, Menus Box, Buckets).
// =====================================================
const MENU_CROUSTY = [
  {
    id: "riz",
    titre: "Riz Crousty",
    titreAr: "رز كروستي",
    icone: "🍚",
    tailles: ["L", "XL"],
    produits: [
      { nom: "Riz Crousty Original", ar: "رز كروستي أوريجينال", desc: "Riz · Poulet crousty · Sauce sweet chili", prix: [25, 38] },
      { nom: "Riz Crousty Spicy", ar: "رز كروستي حار", desc: "Riz · Poulet crousty · Sauce sweet chili · Sauce spicy", prix: [25, 38] },
    ],
  },
  {
    id: "burgers",
    titre: "Burgers",
    titreAr: "برغر",
    icone: "🍔",
    tailles: ["Seul", "Menu (frites + boisson)"],
    produits: [
      { nom: "Chicken Burger", ar: "تشيكن برغر", desc: "Poulet crousty · Salade · Oignons · Sauces maison", prix: [11, 15] },
      { nom: "Double Chicken Burger", ar: "دبل تشيكن", desc: "Double poulet crousty · Salade · Oignons · Sauces maison", prix: [14, 18] },
      { nom: "Triple Chicken Burger", ar: "تريبل تشيكن", desc: "Triple poulet crousty · Salade · Oignons · Sauces maison", prix: [17, 23] },
      { nom: "B1 Big Smash Burger", ar: "بيغ سماش", desc: "Pain brioché · 1 steak smashé · Cheddar · Salade · Oignons caramélisés · Sauce smash (menu : grande frite)", prix: [18.5, 23] },
      { nom: "B2 Egg'cellent Smash Burger", ar: "إيغسلنت سماش", desc: "Pain brioché · 2 steaks smashés · Bacon fumé · Cheddar · Salade · Oignons caramélisés · Sauce BBQ (menu : grande frite)", prix: [22.5, 27] },
      { nom: "B3 Supreme Bacon Burger", ar: "سوبريم بيكون", desc: "Pain brioché · 3 steaks smashés · Bacon fumé · Cheddar · Salade · Oignons caramélisés · Sauce BBQ (menu : grande frite)", prix: [25.5, 30] },
    ],
  },
  {
    id: "box",
    titre: "Menus Box (frites + boisson 24 cl)",
    titreAr: "منيو بوكس",
    icone: "🍗",
    produits: [
      { nom: "Menu Box Nuggets x5", ar: "ناجتس 5", desc: "5 nuggets · Frites · Boisson 24 cl", prix: [16.5] },
      { nom: "Menu Box Tenders x3", ar: "تندرز 3", desc: "3 tenders · Frites · Boisson 24 cl", prix: [17.5] },
      { nom: "Menu Box Nuggets x10", ar: "ناجتس 10", desc: "10 nuggets · Frites · Boisson 24 cl", prix: [22.5] },
      { nom: "Menu Box Tenders x6", ar: "تندرز 6", desc: "6 tenders · Frites · Boisson 24 cl", prix: [24.5] },
    ],
  },
  {
    id: "buckets",
    titre: "Menus Buckets",
    titreAr: "منيو باكت",
    icone: "🪣",
    produits: [
      { nom: "Menu Bucket Tenders Trio", ar: "باكت تريو", desc: "9 tenders · 3 pochettes de frites · 1 bouteille 1 L", prix: [49.5] },
      { nom: "Menu Bucket Tenders Quattro", ar: "باكت كواترو", desc: "12 tenders · 4 pochettes de frites · 1 bouteille 1 L", prix: [65] },
    ],
  },
];

// =====================================================
//  MENU — PIZZARIA LA LIBERTÉ (بيتزاريا الحرية) · Delivery 20 973 449
//  Recopié de la carte papier, sans canettes ni eau.
// =====================================================
const MENU_LIBERTE = [
  {
    id: "pizzas",
    titre: "Nos Pizza",
    titreAr: "بيتزا",
    icone: "🍕",
    tailles: ["Mini", "Moyenne", "Large"],
    produits: [
      { nom: "Pizza Margerita", ar: "مارقريتا", desc: "Sauce tomate · Fromage · Olive", prix: [6.5, 10, 18.5] },
      { nom: "Pizza Regena", ar: "جمبون", desc: "Sauce tomate · Fromage · Jambon · Olive", prix: [7, 11, 22] },
      { nom: "Pizza Végétarienne", ar: "خضر", desc: "Sauce tomate · Fromage · Champignon · Légumes", prix: [7.5, 11, 18] },
      { nom: "Pizza Neptune", ar: "تن", desc: "Sauce tomate · Fromage · Thon · Olive", prix: [8, 12.5, 22.5] },
      { nom: "Pizza Pepperoni", ar: "بيبروني", prix: [8, 12, 26] },
      { nom: "Pizza 4 Saisons", ar: "الفصول الأربعة", desc: "Sauce tomate · Fromage · Thon · Oeuf · Légumes · Olive", prix: [8.5, 13.5, 25.5] },
      { nom: "Pizza Escalope", ar: "إسكالوب", desc: "Sauce blanche · Fromage · Escalope · Olive", prix: [9, 14, 27] },
      { nom: "Pizza Chawerma", ar: "شاورما", prix: [9.5, 14.5, 29] },
      { nom: "Pizza Orientale", ar: "مرقاز", desc: "Sauce tomate · Fromage · Olive · Poivron · Merguez", prix: [9.5, 16, 27.5] },
      { nom: "Pizza 4 Fromages", ar: "أربعة أجبان", desc: "Sauce blanche · Camembert · Bleu · Bacha · Olive", prix: [10, 16.5, 29] },
      { nom: "Pizza Galette Escalope", ar: "قالات إسكالوب", prix: [10.5, 15.5, 30] },
      { nom: "Pizza Viande Hachée", ar: "لحم مفروم", desc: "Sauce tomate · Fromage · Oignon · Viande hachée", prix: [11, 17.5, 31.5] },
      { nom: "Pizza Galette Chawerma", ar: "قالات شاورما", prix: [11, 16, 31] },
    ],
  },
  {
    id: "sandwichs",
    titre: "Nos Sandwiches",
    titreAr: "سندويتش",
    icone: "🥙",
    tailles: ["Libanais", "Tabouna", "Tacos", "Makloub"],
    produits: [
      { nom: "Chawerma", ar: "شاورما", prix: [8.5, 6.5, 10.5, 8.5] },
      { nom: "Escalope", ar: "إسكالوب", prix: [8.5, 6.5, null, 8.5] },
      { nom: "Thon", ar: "تن", prix: [7.5, 5.5, 9.5, 7.5] },
      { nom: "Salami / Kwika", ar: "صلامي", desc: "Salami ou Kwika (précisez en remarque)", prix: [8, 5.5, null, 8] },
      { nom: "Oeuf + Fromage", ar: "عظم و جبن", prix: [null, 4.5, null, null] },
      { nom: "Escalope Panée", ar: "إسكالوب باني", prix: [9, 7.5, 11, 9] },
      { nom: "Merguez", ar: "مرقاز", prix: [9.5, 8.5, null, 9.5] },
      { nom: "Viande Hachée", ar: "لحم مفروم", prix: [null, null, 13, null] },
      { nom: "Cordon Bleu", ar: "كوردون بلو", prix: [10, null, 12.5, 10] },
      { nom: "Spéciale Horria", ar: "سبيسيال الحرية", prix: [null, null, 10, null] },
    ],
  },
  {
    id: "baguettes",
    titre: "Baguette Farcie",
    titreAr: "باقات فارسي",
    icone: "🥖",
    produits: [
      { nom: "Baguette Farcie Thon", ar: "باقات تن", prix: [9.5] },
      { nom: "Baguette Farcie Escalope", ar: "باقات إسكالوب", prix: [10] },
      { nom: "Baguette Farcie Chawerma", ar: "باقات شاورما", prix: [10.5] },
      { nom: "Baguette Farcie Escalope Panée", ar: "باقات إسكالوب باني", prix: [12.5] },
    ],
  },
  {
    id: "cornet",
    titre: "Cornet",
    titreAr: "كورنو",
    icone: "🌯",
    produits: [
      { nom: "Cornet Thon", ar: "كورنو تن", prix: [12] },
      { nom: "Cornet Escalope", ar: "كورنو إسكالوب", prix: [12.5] },
      { nom: "Cornet Chawerma", ar: "كورنو شاورما", prix: [13] },
      { nom: "Cornet Viande Hachée", ar: "كورنو لحم مفروم", prix: [15] },
    ],
  },
  {
    id: "plats",
    titre: "Nos Assiettes",
    titreAr: "أطباق",
    icone: "🍽️",
    produits: [
      { nom: "Assiette Chawerma", ar: "شاورما", prix: [14.5] },
      { nom: "Assiette Escalope", ar: "إسكالوب", prix: [14.5] },
      { nom: "Assiette Mixte", ar: "مزدوج", prix: [15] },
      { nom: "Assiette Merguez", ar: "مرقاز", prix: [16] },
      { nom: "Assiette Escalope Panée", ar: "إسكالوب باني", prix: [16.5] },
      { nom: "Assiette Cordon Bleu", ar: "كوردون بلو", prix: [18] },
      { nom: "Assiette Spéciale Horria", ar: "سبيسيال الحرية", prix: [20] },
    ],
  },
  {
    id: "supplements",
    titre: "Nos Suppléments",
    titreAr: "إضافات",
    icone: "➕",
    produits: [
      { nom: "Oeufs", ar: "عظم", prix: [0.8] },
      { nom: "Fromage carré", ar: "جبن مربعات", prix: [0.9] },
      { nom: "Frites", ar: "بطاطا", prix: [3.5] },
      { nom: "Fromages", ar: "جبن", prix: [4] },
    ],
  },
];

// =====================================================
//  MENU — EDRINA (سر الماكلة البنينة) · poissons & cuisine tunisienne
//  Recopié de la carte, sans eau ni boissons gazeuses.
// =====================================================
const MENU_EDRINA = [
  {
    id: "entrees",
    titre: "Entrées",
    titreAr: "مفتحات",
    icone: "🥗",
    produits: [
      { nom: "Soupe au Poisson", ar: "شربة حوت", prix: [4] },
      { nom: "Salade Tunisienne", ar: "سلاطة تونسية", prix: [4] },
      { nom: "Brik au Thon", ar: "بريك بالتن", prix: [4] },
      { nom: "Salade Méchouia", ar: "سلاطة مشوية", prix: [5] },
      { nom: "Frites", ar: "فريت", prix: [5] },
      { nom: "Brik à la Crevette", ar: "بريك بالكروفات", prix: [6] },
      { nom: "Salade Mixte", ar: "سلاطة مشكلة", prix: [7] },
      { nom: "Tastira", ar: "تسطيرة", prix: [7.5] },
    ],
  },
  {
    id: "plats",
    titre: "Plats",
    titreAr: "الأطباق",
    icone: "🐟",
    produits: [
      { nom: "Riz Djerbien au Sèche", ar: "رز جربي بالشوابي", prix: [15] },
      { nom: "Pois au Sèche", ar: "جلبانة بالشوابي", prix: [16] },
      { nom: "Couscous au Poisson", ar: "كسكسي بالحوت", prix: [20] },
      { nom: "Couscous au Poulpe", ar: "كسكسي بالقرنيط", prix: [25] },
      { nom: "Couscous au Mérou", ar: "كسكسي بالمناني", prix: [25] },
      { nom: "Plat Dorade", ar: "طبق وراطة", desc: "Soupe · Salade mixte · Frites", prix: [25] },
      { nom: "Plat Loup", ar: "طبق قاروص", desc: "Soupe · Salade mixte · Frites", prix: [25] },
      { nom: "Riz Oriental", ar: "رز شرقي", prix: [25] },
      { nom: "Plat Crevette Sautée", ar: "قلية كروفات", desc: "Salade mixte · Frites", prix: [30] },
      { nom: "Plat Sèche Sautée", ar: "قلية شوابي", desc: "Salade mixte · Frites", prix: [30] },
      { nom: "Plat Edrina (2 personnes)", ar: "طبق الدرينة 2 أشخاص", prix: [60] },
    ],
  },
  {
    id: "pates",
    titre: "Pâtes / Spaghetti",
    titreAr: "مقرونة / سباقتي",
    icone: "🍝",
    produits: [
      { nom: "Spaghetti au Poisson", ar: "بالحوت", prix: [20] },
      { nom: "Spaghetti à la Crevette", ar: "بالكروفات", prix: [20] },
      { nom: "Spaghetti au Mérou", ar: "بالمناني", prix: [25] },
      { nom: "Spaghetti Fruits de Mer", ar: "بغلال البحر", prix: [25] },
    ],
  },
  {
    id: "grillades",
    titre: "Plats Grillés",
    titreAr: "أطباق مشوية",
    icone: "🔥",
    produits: [
      { nom: "Plat Poulet", ar: "طبق دجاج", desc: "Soupe · Salade mixte · Frites", prix: [20] },
      { nom: "Plat Escalope", ar: "طبق إسكالوب", desc: "Soupe · Salade mixte · Frites", prix: [20] },
      { nom: "Plat Merguez", ar: "طبق مرقاز", desc: "Soupe · Salade mixte · Frites", prix: [25] },
      { nom: "Plat Foie", ar: "طبق كبدة", desc: "Soupe · Salade mixte · Frites", prix: [30] },
    ],
  },
  {
    id: "ojja",
    titre: "Ojja",
    titreAr: "عجة",
    icone: "🍳",
    produits: [
      { nom: "Ojja Crevette", ar: "عجة بالكروفات", prix: [15] },
      { nom: "Ojja Merguez", ar: "عجة مرقاز", prix: [15] },
      { nom: "Ojja Fruits de Mer", ar: "عجة غلال البحر", prix: [25] },
    ],
  },
  {
    id: "jus",
    titre: "Jus",
    titreAr: "عصير",
    icone: "🧃",
    produits: [
      { nom: "Jus", ar: "عصير", prix: [3] },
    ],
  },
];

// =====================================================
//  BOISSONS TUNISIENNES (« Boissons Souabni », partagées par tous les restaurants)
//  ⚠️ Prix indicatifs : vérifie-les.
//  null = taille non disponible.
// =====================================================
const BOISSONS = {
  id: "boissons",
  titre: "Boissons",
  titreAr: "المشروبات",
  icone: "🥤",
  tailles: ["Canette / 33 cl", "1 L"],
  produits: [
    { nom: "Boga Cidre", ar: "بوقا سيدر", desc: "La boisson tunisienne à la pomme", prix: [1.8, 3] },
    { nom: "Boga Lim", ar: "بوقا ليم", desc: "Limonade tunisienne", prix: [1.8, 3] },
    { nom: "Boga Orange", ar: "بوقا برتقال", prix: [1.8, 3] },
    { nom: "Coca-Cola", ar: "كوكا كولا", prix: [2.2, 3.5] },
    { nom: "Fanta Orange", ar: "فانتا", prix: [2.2, 3.5] },
    { nom: "Schweppes Citron", ar: "شويبس", prix: [2.2, 3.5] },
    { nom: "Jus Délice", ar: "عصير ديليس", desc: "Orange · Pêche · Fraise", prix: [1.5, 3.5] },
    { nom: "Citronnade maison", ar: "سيتروناد", desc: "Citron frais pressé, menthe", prix: [3, 6] },
    { nom: "Eau minérale", ar: "ماء معدني", desc: "Safia · Sabrine · Marwa", prix: [0.8, 1.2] },
    { nom: "Lben", ar: "لبن", desc: "Lait fermenté traditionnel", prix: [null, 2.5] },
    { nom: "Rayeb", ar: "رايب", prix: [null, 2.5] },
  ],
};

// =====================================================
//  CATÉGORIES (les boutons au-dessus des restaurants)
// =====================================================
const CATEGORIES = [
  { id: "fastfood",   nom: "Pizzeria & Fast-Food", icone: "🍕" },
  { id: "tunisien",   nom: "Cuisine tunisienne",   icone: "🍲" },
  { id: "mediterraneen", nom: "Méditerranéen",     icone: "🫒" },
  { id: "grill",      nom: "Grillades",            icone: "🔥" },
  { id: "boissons",   nom: "Boissons",             icone: "🥤" },
  { id: "special",    nom: "Livraison spéciale",   icone: "📦" },
  { id: "patisserie", nom: "Pâtisserie & Crêpes",  icone: "🧁" },
];

// =====================================================
//  PHOTOS DES RESTAURANTS
//  Photos d'illustration gratuites (Unsplash). Pour mettre ta propre photo :
//  copie-la dans le dossier du site (ex : photos/elhouch.jpg) et écris
//  photo: "photos/elhouch.jpg"  dans le bloc du restaurant.
// =====================================================
const PHOTO = (id) => `https://images.unsplash.com/photo-${id}?w=640&h=320&fit=crop&q=70&auto=format`;

// =====================================================
//  LISTE DES RESTAURANTS
//  - Pour ajouter un restaurant : copie un bloc { ... } et change-le.
//  - categorie : l'id d'une catégorie ci-dessus.
//  - menu: []  → le restaurant s'affiche « Bientôt disponible ».
//  - Les boissons des cartes des restaurants ne sont PAS ajoutées :
//    les clients prennent les « Boissons Souabni ».
// =====================================================
const RESTAURANTS = [
  {
    id: "elbostene",
    photo: PHOTO("1513104890138-7c749659a591"),
    categorie: "fastfood",
    nom: "Pizzeria El Bostene",
    ar: "بيتزاريا البستان",
    icone: "🍕",
    specialites: "Pizzas · Sandwichs · Makloub · Baguettes farcies · Plats",
    delai: "30–45 min",
    // Téléphones du restaurant (carte) : 75 730 329 · 29 489 472
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_ELBOSTENE,
  },
  {
    id: "paradis",
    photo: PHOTO("1574071318508-1cdbab80d002"),
    categorie: "fastfood",
    nom: "Pizzeria Le Paradis",
    ar: "بيتزيريا لو بارادي",
    icone: "🍕",
    specialites: "Pizzas au feu de bois · Tabouna · Libanais · Makloub · Tacos · Plats",
    delai: "30–45 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_PARADIS,
  },
  {
    id: "esmeralda",
    photo: PHOTO("1565299624946-b28f40a0ae38"),
    categorie: "fastfood",
    nom: "Restaurant Esmeralda",
    ar: "مطعم إسميرالدا",
    icone: "🍕",
    specialites: "Pizzas (Spéciale 100 % fromage) · Sandwichs · Makloub · Libanais · Baguettes · Plats",
    delai: "30–45 min",
    // Tél. 98 816 118 · 56 216 299
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps) — introuvable sur OpenStreetMap
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_ESMERALDA,
  },
  {
    id: "marrakech",
    photo: PHOTO("1594007654729-407eedc4be65"),
    categorie: "fastfood",
    nom: "Pizzeria Marrakech",
    ar: "بيتزاريا مراكش",
    icone: "🍕",
    specialites: "Pizzas · Libanais · Sandwichs · Makloub · Baguettes farcies · Plats",
    delai: "30–45 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_MARRAKECH,
  },
  {
    id: "elahbeb",
    photo: PHOTO("1541518763669-27fef04b14ea"),
    categorie: "tunisien",
    nom: "Restaurant El Ahbeb",
    ar: "مطعم الأحباب",
    icone: "🍲",
    specialites: "Couscous · Mloukhiya · Kamounia · Grillades · Poisson du jour",
    delai: "30–45 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:00" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_ELAHBEB,
  },
  {
    id: "elhouch",
    photo: PHOTO("1580476262798-bddd9f4b7369"),
    categorie: "tunisien",
    nom: "Restaurant Pizzeria El Houch",
    ar: "مطعم بيتزاريا الحوش",
    icone: "🐟",
    specialites: "Poissons grillés · Couscous djerbien · Tajines · Zire · Pâtes · Pizzas",
    delai: "40–60 min",
    // Avenue Salah Ben Youssef, Midoun · Tél. 99 115 013 · 75 731 534
    lieu: { lat: 33.809276, lng: 10.989684 }, // trouvé sur OpenStreetMap — à vérifier
    horaires: { tous: "11:00-23:00" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_ELHOUCH,
  },
  {
    id: "chahrazed",
    photo: PHOTO("1598103442097-8b74394b95c6"),
    categorie: "tunisien",
    nom: "Restaurant Chahrazed",
    ar: "مطعم شهرزاد",
    icone: "🍗",
    specialites: "Plat tunisien · Kefteji · Brik · Couscous · Poulet grillé · Kaskrout",
    delai: "25–40 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps) — introuvable sur OpenStreetMap
    horaires: { tous: "11:00-23:00" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_CHAHRAZED,
  },
  {
    id: "oliveraie",
    photo: PHOTO("1505253716362-afaea1d3d1af"),
    categorie: "mediterraneen",
    nom: "L'Oliveraie",
    ar: "مطعم الزيتونة",
    icone: "🫒",
    specialites: "Salades · Pâtes · Volaille · Ojja · Pizzas · Végétarien · Kids Club",
    delai: "35–50 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps) — introuvable sur OpenStreetMap
    horaires: { tous: "11:00-23:00" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_OLIVERAIE,
  },
  {
    id: "onepiece",
    photo: PHOTO("1519676867240-f03562e64548"),
    categorie: "patisserie",
    nom: "One Piece",            // ⚠️ nom à confirmer
    ar: "وان بيس",
    icone: "🍨",
    specialites: "Jwajem · Crêpes · Mini Pancakes · Smoothies · Milkshakes · Bubble Milk",
    delai: "20–35 min",
    lieu: { lat: null, lng: null }, // <-- position de la boutique (Google Maps)
    horaires: { tous: "12:00-01:00" }, // ⚠️ à vérifier avec la boutique
    menu: MENU_ONEPIECE,
  },
  {
    id: "resto86",
    photo: PHOTO("1565299624946-b28f40a0ae38"),
    categorie: "fastfood",
    nom: "Resto Pizzeria 86",
    ar: "مطعم بيتزاريا 86",
    icone: "🍕",
    specialites: "Pizzas · Sandwichs · Makloub · Libanais · Malfouf · Baguettes farcies · Plats · Jus",
    delai: "30–45 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_86,
  },
  {
    id: "chezdali",
    photo: PHOTO("1574071318508-1cdbab80d002"),
    categorie: "fastfood",
    nom: "Pizzeria Chez Dali",
    ar: "بيتزاريا شي دالي",
    icone: "🍕",
    specialites: "Pizzas · Galettes · Tabouna · Libanais · Makloub · Tacos · Baguettes farcies · Plats",
    delai: "30–45 min",
    // Tél. / WhatsApp : 23 602 184 · 23 625 005
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_CHEZDALI,
  },
  {
    id: "farmhouse",
    photo: PHOTO("1513104890138-7c749659a591"),
    categorie: "fastfood",
    nom: "Farmhouse Pizza",
    ar: "فارم هاوس بيتزا",
    icone: "🍕",
    specialites: "Pizzas Mega à Peta (1 mètre) · Sandwichs · Burgers · Tex Mex · Salades · Desserts",
    delai: "35–50 min",
    // Tél. : 21 44 44 51 · 92 25 29 00 — l'emballage extra n'est pas inclus dans le prix des pizzas
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_FARMHOUSE,
  },
  {
    id: "kuge",
    photo: PHOTO("1593560708920-61dd98c46a4e"),
    categorie: "fastfood",
    nom: "Le Kugé · Pizza & Panuozzo",
    ar: "لو كوجي",
    icone: "🍕",
    specialites: "Pizzas napolitaines (classiques, originales, signature) · Panuozzo · Desserts",
    delai: "35–50 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_KUGE,
  },
  {
    id: "kingsteak",
    photo: PHOTO("1568901346375-23c9450c58cd"),
    categorie: "fastfood",
    nom: "King Steak",
    ar: "كينغ ستيك",
    icone: "🍔",
    specialites: "Burgers · Pizzas · Sandwichs pain maison · Tacos",
    delai: "30–45 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_KINGSTEAK,
  },
  {
    id: "arena",
    photo: PHOTO("1573080496219-bb080dd4f877"),
    categorie: "fastfood",
    nom: "L'Arena",
    ar: "لارينا",
    icone: "🍔",
    specialites: "Burgers · Zemni · Wraps · Nuggets & Tenders · Menu enfants",
    delai: "25–40 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_ARENA,
  },
  {
    id: "classfood",
    photo: PHOTO("1565299585323-38d6b0865b47"),
    categorie: "fastfood",
    nom: "Class Food",
    ar: "كلاس فود",
    icone: "🌮",
    specialites: "Burgers · Tacos · Cheese Naans · Assiettes · Paninis · Menu enfant",
    delai: "30–45 min",
    // Bourgo Mall, Route Houmt-Souk 2 km, Midoun · Tél. 23 138 280 · 51 654 345
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_CLASSFOOD,
  },
  {
    id: "crousty",
    photo: PHOTO("1627662168223-7df99068099a"),
    categorie: "fastfood",
    nom: "Crousty Street",
    ar: "كروستي ستريت",
    icone: "🍗",
    specialites: "Riz crousty · Chicken burgers · Smash burgers · Tenders · Nuggets · Buckets",
    delai: "25–40 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_CROUSTY,
  },
  {
    id: "mimoza-fastfood",
    photo: PHOTO("1593560708920-61dd98c46a4e"),
    categorie: "fastfood",
    nom: "Mimoza Fast Food",
    ar: "ميموزا فاست فود",
    icone: "🍕",
    specialites: "Pizzas four à bois · Sandwichs · Makloub · Cornet · Burgers · Malfouf · Plats · Crêpes",
    delai: "30–45 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_MIMOZA_FF,
  },
  {
    id: "mimoza-mlewi",
    photo: PHOTO("1510693206972-df098062cb71"),
    categorie: "fastfood",
    nom: "Mimoza Mlewi",
    ar: "ميموزا ملاوي",
    icone: "🫓",
    specialites: "Mlawi · Chappati · Lait de poule · Cocktails",
    delai: "20–35 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "08:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_MIMOZA,
  },
  {
    id: "38food",
    photo: PHOTO("1590412200988-a436970781fa"),
    categorie: "tunisien",
    nom: "38 Food",
    ar: "38 فود",
    icone: "🍳",
    specialites: "Makrouna · Ojja",
    delai: "25–40 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:00" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_38FOOD,
  },
  {
    id: "buffetgourmet",
    photo: PHOTO("1599921841143-819065a55cc6"),
    categorie: "tunisien",
    nom: "Buffet Gourmet Djerba",
    ar: "بوفيه غورمي جربة",
    icone: "🍲",
    specialites: "Sandwichs · Chapati · Brik · Grillades · Pâtes · Ojja · Couscous · Mloukhiya (week-end)",
    delai: "30–45 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:00" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_BUFFETGOURMET,
  },
  {
    id: "liberte",
    photo: PHOTO("1574071318508-1cdbab80d002"),
    categorie: "fastfood",
    nom: "Pizzaria La Liberté",
    ar: "بيتزاريا الحرية",
    icone: "🍕",
    specialites: "Pizzas · Libanais · Tabouna · Tacos · Makloub · Baguettes farcies · Cornet · Assiettes",
    delai: "30–45 min",
    // Delivery Service : 20 973 449
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:30" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_LIBERTE,
  },
  {
    id: "edrina",
    photo: PHOTO("1611599537845-1c7aca0091c0"),
    categorie: "tunisien",
    nom: "Edrina",
    ar: "الدرينة",
    icone: "🐟",
    specialites: "Couscous poisson & poulpe · Dorade · Loup · Riz djerbien · Pâtes fruits de mer · Ojja",
    delai: "40–60 min",
    lieu: { lat: null, lng: null }, // <-- position du restaurant (Google Maps)
    horaires: { tous: "11:00-23:00" }, // ⚠️ à vérifier avec le restaurant
    menu: MENU_EDRINA,
  },
  {
    id: "souabni-boissons",
    photo: PHOTO("1581636625402-29b2a704ef13"),
    categorie: "boissons",
    nom: "Boissons Souabni",
    ar: "مشروبات الصوابني",
    icone: "🥤",
    specialites: "Boga · Coca · Jus Délice · Citronnade · Lben · Eau",
    delai: "20–30 min",
    libre: true, // libre = s'ajoute à n'importe quelle commande, sans vider le panier
    menu: [BOISSONS],
  },
  {
    // ⚠️ Ne pas supprimer : utilisé par « Livraison spéciale » (courses supermarché, fleuriste, colis…)
    id: "special",
    photo: PHOTO("1566576721346-d4a3b4eaeb55"),
    categorie: "special",
    nom: "Livraison spéciale",
    ar: "توصيل خاص",
    icone: "📦",
    special: true,
    menu: [],
  },
];

// Types de livraison spéciale proposés au client
// exemple = texte d'aide affiché au client ; lieu = exemple de nom de lieu
const TYPES_SPECIAL = [
  { id: "supermarche", nom: "Supermarché", icone: "🛒",
    exemple: "Ex :\n- 2 L de lait Délice\n- 1 kg de tomates\n- 1 pain de mie", lieu: "Ex : Monoprix Midoun" },
  { id: "restaurant",  nom: "Autre restaurant", icone: "🍽️",
    exemple: "Ex :\n- 1 couscous poisson\n- 2 bricks à l'œuf\n- 1 salade méchouia\n(précisez taille, sauce, sans piment…)", lieu: "Nom du restaurant (ex : Restaurant El Ferdaous)" },
  { id: "fleuriste",   nom: "Fleuriste",   icone: "💐",
    exemple: "Ex : un bouquet de roses rouges (≈ 30 DT) avec une carte « Joyeux anniversaire »", lieu: "Ex : Fleuriste Yasmine" },
  { id: "pharmacie",   nom: "Pharmacie",   icone: "💊",
    exemple: "Ex : Doliprane 1000 mg, 1 boîte\n(pour une ordonnance : envoyez la photo sur WhatsApp après la commande)", lieu: "Ex : Pharmacie de Midoun" },
  { id: "patisserie",  nom: "Pâtisserie",  icone: "🎂",
    exemple: "Ex : 1 kg de baklawa, 1 gâteau au chocolat pour 8 personnes", lieu: "Ex : Pâtisserie Masmoudi" },
  { id: "colis",       nom: "Colis / Documents", icone: "📄",
    exemple: "Ex : récupérer une enveloppe chez M. Ali et la livrer à l'adresse ci-dessous", lieu: "Nom de la personne / du lieu" },
  { id: "autre",       nom: "Autre",       icone: "✨",
    exemple: "Décrivez ce que vous voulez, le plus précisément possible.", lieu: "Nom du lieu" },
];

// Types pour le mode « Envoyer quelque chose » (on vient chercher chez le client et on livre)
const TYPES_ENVOI = [
  { id: "e-colis",     nom: "Colis / Sac",      icone: "📦", exemple: "Ex : un sac de vêtements, taille moyenne (≈ 3 kg)" },
  { id: "e-documents", nom: "Documents / Clés", icone: "🔑", exemple: "Ex : une enveloppe avec des papiers, un trousseau de clés" },
  { id: "e-plat",      nom: "Plat fait maison", icone: "🍲", exemple: "Ex : une marmite de couscous pour ma mère (à garder droite)" },
  { id: "e-cadeau",    nom: "Cadeau",           icone: "🎁", exemple: "Ex : un cadeau emballé, fragile" },
  { id: "e-oubli",     nom: "Objet oublié",     icone: "📱", exemple: "Ex : mon chargeur oublié chez un ami, à me ramener" },
  { id: "e-autre",     nom: "Autre",            icone: "✨", exemple: "Décrivez l'objet : taille, poids, fragile ou non…" },
];
