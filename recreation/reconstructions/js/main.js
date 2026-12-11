/* =========================================================
   Header, panier et composants partagés
   Le header est généré ici pour ne l'écrire qu'une fois
   et l'avoir identique sur toutes les pages.
   ========================================================= */

const ICONS = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>',
  contact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
};

/* Catégories : liste nettoyée à partir de celle du site actuel (voir MODIFICATIONS.md) */
const CATEGORIES = [
  { group: "Sélections", items: ["Nouveautés & sorties prochaines", "Promotions", "Coups de cœur"] },
  { group: "Pour qui ?", items: ["Jeux enfants", "Jeux familiaux", "Jeux experts", "Jouer à 2", "Jouer en solo"] },
  { group: "Type de jeu", items: [
    "Jeux d'ambiance", "Jeux de stratégie", "Jeux collaboratifs", "Jeux à rôles cachés",
    "Escape game & enquête", "Jeux de cartes", "Jeux de quiz", "Jeux de rôle",
    "Jeux de figurines", "Civilisation & conquête", "Casse-têtes & Smart Games",
    "Grands classiques & jeux traditionnels", "Puzzles", "Jeux d'extérieur & jonglerie",
  ] },
  { group: "Gammes & éditeurs", items: ["Lorcana", "Croc Jeux édition & partenaires"] },
  { group: "Idées cadeaux", items: ["Carte cadeau", "Goodies"] },
];

const STORE = {
  phone: "02 29 63 00 46",
  address: "31 avenue Clémenceau, 29200 Brest",
};

/* Slug d'une catégorie : « Escape game & enquête » -> « escape-game-enquete » */
function slugify(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function formatPrice(n) {
  return n.toFixed(2).replace(".", ",") + " €";
}

function stars(note) {
  let html = '<span class="stars" aria-hidden="true">';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="${i <= Math.round(note) ? "" : "empty"}">${ICONS.star}</span>`;
  }
  return html + "</span>";
}

/* ---------------- Header ---------------- */
function renderHeader() {
  const host = document.getElementById("site-header");
  if (!host) return;

  const cats = CATEGORIES.map(g => `
    <div class="cat-group">
      <h3>${g.group}</h3>
      <ul>${g.items.map(c => `<li><a href="categorie.html?cat=${slugify(c)}">${c}</a></li>`).join("")}</ul>
    </div>`).join("");

  host.className = "site-header";
  host.innerHTML = `
    <div class="container header-inner">
      <div class="header-bar">
        <a class="logo" href="index.html" aria-label="Croc Jeux — Accueil">
          <img class="logo-img" src="img/logos/croc-jeux.jpg" alt="Croc Jeux">
        </a>

        <button class="icon-btn menu-toggle" aria-expanded="false" aria-controls="dd-categories" aria-label="Catégories">
          ${ICONS.menu}
        </button>

        <form class="search" role="search" action="categorie.html" method="get">
          <label class="visually-hidden" for="q">Rechercher un jeu</label>
          <input id="q" name="q" type="search" placeholder="Rechercher un jeu, une marque, une catégorie…">
          <button type="submit" aria-label="Lancer la recherche">${ICONS.search}</button>
        </form>

        <div class="header-actions">
          <button class="icon-btn" aria-expanded="false" aria-controls="dd-account" aria-label="Compte">
            ${ICONS.user}<span class="label">Compte</span>
          </button>
          <button class="icon-btn" aria-expanded="false" aria-controls="dd-cart" aria-label="Panier">
            ${ICONS.cart}<span class="label">Panier</span><span class="badge" id="cart-count" hidden>0</span>
          </button>
          <button class="icon-btn" aria-expanded="false" aria-controls="dd-contact" aria-label="Contact">
            ${ICONS.contact}<span class="label">Contact</span>
          </button>
        </div>
      </div>

      <!-- Menu catégories (hamburger) -->
      <nav class="dropdown dropdown--left" id="dd-categories" aria-label="Catégories" hidden>
        <h2>Catégories</h2>
        ${cats}
      </nav>

      <!-- Menu compte -->
      <div class="dropdown dropdown--right" id="dd-account" hidden>
        <h2>Compte</h2>
        <ul>
          <li><a href="#">Mon compte</a></li>
          <li class="menu-sub"><a href="#">Historique d'achats</a></li>
          <li class="menu-sub"><a href="#">Compte de fidélité</a></li>
        </ul>
        <hr>
        <ul>
          <li><a href="#">Connexion / Inscription</a></li>
          <li><a href="#">Se déconnecter</a></li>
        </ul>
      </div>

      <!-- Panier -->
      <div class="dropdown dropdown--right" id="dd-cart" hidden>
        <h2>Panier</h2>
        <div id="cart-content"></div>
      </div>

      <!-- Contact -->
      <div class="dropdown dropdown--right" id="dd-contact" hidden>
        <h2>Contact</h2>
        <div class="contact-list">
          <p><strong>Téléphone</strong><a href="tel:${STORE.phone.replace(/\s/g, "")}">${STORE.phone}</a></p>
          <p><strong>Magasin</strong>${STORE.address}</p>
        </div>
      </div>
    </div>`;

  setupDropdowns(host);
  renderCart();
}

/* Un seul panneau ouvert à la fois ; fermeture au clic extérieur et avec Échap */
function setupDropdowns(root) {
  const toggles = root.querySelectorAll("[aria-controls^='dd-']");
  const closeAll = except => toggles.forEach(t => {
    if (t === except) return;
    t.setAttribute("aria-expanded", "false");
    document.getElementById(t.getAttribute("aria-controls")).hidden = true;
  });

  toggles.forEach(btn => btn.addEventListener("click", e => {
    e.stopPropagation();
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const open = btn.getAttribute("aria-expanded") === "true";
    closeAll(btn);
    btn.setAttribute("aria-expanded", String(!open));
    panel.hidden = open;
  }));

  root.querySelectorAll(".dropdown").forEach(p => p.addEventListener("click", e => e.stopPropagation()));
  document.addEventListener("click", () => closeAll());
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
}

/* ---------------- Panier (stocké dans le navigateur) ---------------- */
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; } },
  save(items) { localStorage.setItem("cart", JSON.stringify(items)); renderCart(); },
  add(product, qty = 1) {
    const items = this.get();
    const line = items.find(i => i.id === product.id);
    if (line) line.qty += qty; else items.push({ ...product, qty });
    this.save(items);
  },
  remove(id) { this.save(this.get().filter(i => i.id !== id)); },
};

function renderCart() {
  const box = document.getElementById("cart-content");
  const badge = document.getElementById("cart-count");
  if (!box) return;
  const items = Cart.get();
  const count = items.reduce((n, i) => n + i.qty, 0);
  badge.hidden = count === 0;
  badge.textContent = count;

  if (!items.length) {
    box.innerHTML = '<p class="cart-empty">Votre panier est vide.</p>';
    return;
  }
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  box.innerHTML = items.map(i => `
      <div class="cart-line">
        <img src="${i.img}" alt="">
        <div>${i.name}<br><small>${i.qty} × ${formatPrice(i.price)}</small></div>
        <button class="icon-btn" data-remove="${i.id}" aria-label="Retirer ${i.name}">✕</button>
      </div>`).join("") + `
    <div class="cart-total"><span>Total</span><span>${formatPrice(total)}</span></div>
    <a class="btn btn--block" href="#">Voir le panier et payer</a>`;
  box.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => Cart.remove(b.dataset.remove)));
}

/* ---------------- Carrousels ---------------- */
function setupCarousels() {
  document.querySelectorAll(".carousel").forEach(c => {
    const track = c.querySelector(".carousel-track");
    const prev = c.querySelector(".carousel-arrow--prev");
    const next = c.querySelector(".carousel-arrow--next");
    const step = () => track.clientWidth * 0.9;
    const update = () => {
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };
    prev?.addEventListener("click", () => track.scrollBy({ left: -step() }));
    next?.addEventListener("click", () => track.scrollBy({ left: step() }));
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
}

/* ---------------- Pagination (avis, FAQ) ---------------- */
function paginate(container, items, perPage, renderItem) {
  const list = container.querySelector("[data-list]");
  const pager = container.querySelector(".pager");
  const pages = Math.ceil(items.length / perPage);
  let page = 1;

  function draw() {
    list.innerHTML = items.slice((page - 1) * perPage, page * perPage).map(renderItem).join("");
    let html = `<button data-p="${page - 1}" ${page === 1 ? "disabled" : ""} aria-label="Page précédente">‹</button>`;
    for (let p = 1; p <= pages; p++) {
      html += `<button data-p="${p}" ${p === page ? 'aria-current="true"' : ""}>${p}</button>`;
    }
    html += `<button data-p="${page + 1}" ${page === pages ? "disabled" : ""} aria-label="Page suivante">›</button>`;
    pager.innerHTML = html;
    pager.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { page = +b.dataset.p; draw(); }));
  }
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  setupCarousels();
});
