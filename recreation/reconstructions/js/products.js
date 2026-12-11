/* =========================================================
   Produits d'exemple — 3 jeux par catégorie.
   Données de démo : prix, stock et images viennent de l'ancien site,
   joueurs / âge / durée sont des valeurs choisies pour la maquette.
   ========================================================= */

const PRODUCTS = [
  /* ---------- Jeux experts ---------- */
  { id: "clank", name: "Clank!", cats: ["Jeux experts"], price: 65.00, stock: true,
    img: "img/produits/clank.png", video: "RSUE4Q8jW9k", players: "2 à 4", age: "14+", duration: "30 à 60 min",
    level: "Intermédiaire", tags: ["Deck-building", "Aventure", "Fantasy"],
    desc: "Explorez un donjon, volez des artefacts et remontez vers la surface avant que le bruit n'attire le dragon." },

  { id: "descent", name: "Descent : Légendes des Ténèbres", cats: ["Jeux experts"], price: 185.00, stock: true,
    img: "img/produits/descent.png", video: "qk_BXDKLU28", players: "2 à 5", age: "14+", duration: "120 min",
    level: "Confirmé", tags: ["Figurines", "Aventure", "Campagne"],
    desc: "Jeu d'aventure avec figurines : un Seigneur des Ténèbres contre une équipe de héros." },

  { id: "destinies", name: "Destinies", cats: ["Jeux experts"], price: 50.00, stock: true,
    img: "img/produits/destinies.png", video: "EVG565BCmFE", players: "1 à 3", age: "14+", duration: "120 à 150 min",
    level: "Confirmé", tags: ["Application", "Narratif", "Aventure"],
    desc: "Une aventure narrative où chaque joueur accomplit la destinée de son personnage. L'application est indispensable." },

  /* ---------- Jeux familiaux ---------- */
  { id: "6-qui-prend", name: "6 qui prend !", cats: ["Jeux familiaux"], price: 15.00, stock: true,
    img: "img/produits/6-qui-prend.png", video: "kEvS1t9bpEk", players: "2 à 10", age: "8+", duration: "30 min",
    level: "Débutant", tags: ["Cartes", "Ambiance", "Rapide"],
    desc: "Posez vos cartes sans prendre de rangée de 6 : celui qui en prend le moins de têtes de bœuf gagne." },

  { id: "archeos-society", name: "Archeos Society", cats: ["Jeux familiaux"], price: 47.00, stock: true,
    img: "img/produits/archeos-society.jpg", video: "vTpvp1Pw2U4", players: "2 à 6", age: "12+", duration: "60 min",
    level: "Intermédiaire", tags: ["Exploration", "Cartes", "Archéologie"],
    desc: "Recrutez des explorateurs et montez des expéditions pour fouiller les sites archéologiques." },

  { id: "bang-des", name: "Bang! Le Jeu de Dés", cats: ["Jeux familiaux"], price: 18.00, stock: true,
    img: "img/produits/bang-des.jpg", video: "pZfe7FGo_Og", players: "3 à 8", age: "8+", duration: "15 min",
    level: "Débutant", tags: ["Dés", "Ambiance", "Rôles cachés"],
    desc: "La version dés du western Bang! : lancez les dés pour attaquer, soigner ou protéger votre shérif." },

  /* ---------- Escape game & enquête ---------- */
  { id: "chronicles-of-crime", name: "Chronicles of Crime", cats: ["Escape game & enquête"], price: 35.00, stock: true,
    img: "img/produits/chronicles-of-crime.png", players: "1 à 6", age: "14+", duration: "90 min",
    level: "Intermédiaire", tags: ["Enquête", "Coopératif", "Application"],
    desc: "Une enquête policière coopérative : plateau, application et lieux de crime à explorer." },

  { id: "crime-zoom-ecrivain", name: "Crime Zoom : Un écrivain mortel", cats: ["Escape game & enquête"], price: 12.90, stock: true,
    img: "img/produits/crime-zoom-ecrivain.jpg", players: "1 à 6", age: "14+", duration: "60 min",
    level: "Intermédiaire", tags: ["Enquête", "Coopératif", "Observation"],
    desc: "Un manoir britannique de 1929, un invité disparu. Regardez les cartes de près pour trouver les indices." },

  { id: "detective-charlie", name: "Détective Charlie", cats: ["Escape game & enquête"], price: 20.00, stock: true,
    img: "img/produits/detective-charlie.png", players: "1 à 4", age: "8+", duration: "30 min",
    level: "Débutant", tags: ["Enquête", "Enfants"],
    desc: "Jeu d'enquête pour enfants." },

  /* ---------- Jeux collaboratifs ---------- */
  { id: "andor", name: "Andor", cats: ["Jeux collaboratifs"], price: 55.00, stock: true,
    img: "img/produits/andor.jpg", players: "2 à 4", age: "10+", duration: "60 à 90 min",
    level: "Intermédiaire", tags: ["Coopératif", "Aventure", "Stratégie"],
    desc: "Aventure coopérative : les héros de la Tour du Nord combattent l'Empire et ses menaces." },

  { id: "bomb-busters", name: "Bomb Busters", cats: ["Jeux collaboratifs"], price: 35.00, stock: true,
    img: "img/produits/bomb-busters.png", players: "2 à 5", age: "12+", duration: "30 min",
    level: "Débutant", tags: ["Coopératif", "Déduction", "Rapide"],
    desc: "Désamorcez les bombes en retrouvant les fils de vos coéquipiers, sans trop de fausses manœuvres." },

  { id: "alien-nostromo", name: "Alien : Le Destin du Nostromo", cats: ["Jeux collaboratifs"], price: 46.00, stock: true,
    img: "img/produits/alien-nostromo.webp", players: "1 à 5", age: "10+", duration: "45 à 60 min",
    level: "Intermédiaire", tags: ["Coopératif", "Horreur", "Aventure"],
    desc: "Survivez à bord du Nostromo : récupérez de la ferraille, fabriquez des objets, évitez l'Alien." },

  /* ---------- Jeux enfants ---------- */
  { id: "catan-junior", name: "Catan Junior", cats: ["Jeux enfants"], price: 30.00, stock: true,
    img: "img/produits/catan-junior.webp", video: "5aPJZEWliiM", players: "2 à 4", age: "6+", duration: "30 min",
    level: "Débutant", tags: ["Stratégie", "Échange", "Initiation"],
    desc: "La version simplifiée de Catan pour les enfants : construisez vos forteresses et échangez vos ressources." },

  { id: "bazar-bizarre-junior", name: "Bazar Bizarre Junior", cats: ["Jeux enfants"], price: 17.00, stock: true,
    img: "img/produits/bazar-bizarre-junior.jpg", video: "Z7MZCCQq_AY", players: "2 à 6", age: "3 à 6 ans", duration: "15 min",
    level: "Débutant", tags: ["Rapidité", "Observation"],
    desc: "Attrapez le bon petit personnage selon la couleur des objets montrés sur la carte." },

  { id: "camelot-jr", name: "Camelot Jr", cats: ["Jeux enfants"], price: 32.00, stock: true,
    img: "img/produits/camelot-jr.jpg", video: "L-AXPdn_Ny4", players: "1", age: "4+", duration: "15 min",
    level: "Débutant", tags: ["Logique", "Solo", "Défis"],
    desc: "48 défis de logique en bois : construisez un chemin pour que le chevalier rejoigne la princesse." },
];


function productsIn(catLabel) {
  const slug = slugify(catLabel);
  return PRODUCTS.filter(p => p.cats.some(c => slugify(c) === slug));
}

function findProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}
