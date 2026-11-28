// ===== Souabni Delivery — logique du site =====

const $ = (s) => document.querySelector(s);
const fmt = (n) => n.toFixed(3) + " DT";

// Panier : { resto: "id du restaurant", items: [...] }
let cart = { resto: null, items: [] };
try {
  const saved = JSON.parse(localStorage.getItem("souabni-cart"));
  if (saved && Array.isArray(saved.items)) cart = saved;
} catch (e) {}

let current = null; // restaurant choisi
let position = null; // position GPS du client { lat, lng, precision }

const findResto = (id) => RESTAURANTS.find((r) => r.id === id);

// Retire du panier les plats d'un restaurant qui n'existe plus (ex : menu changé)
cart.items = cart.items.filter((c) => findResto(c.resto || cart.resto));
if (cart.resto && !findResto(cart.resto)) cart.resto = null;
try { localStorage.setItem("souabni-cart", JSON.stringify(cart)); } catch (e) {}

// ---------- Infos générales ----------
$("#phoneText").textContent = CONFIG.telephone;
$("#callBtn").href = "tel:" + CONFIG.telephone.replace(/\s/g, "");
$("#hoursText").textContent = "🕒 " + CONFIG.horaires;
$("#footerInfo").textContent = "📞 " + CONFIG.telephone + "  ·  🕒 " + CONFIG.horaires;
$("#year").textContent = new Date().getFullYear();

// ---------- Horaires d'ouverture ----------
const JOURS = ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"];
const JOURS_NOM = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

// "11:00-15:00, 18:00-01:00" → [[660, 900], [1080, 60]] (en minutes)
function plagesDuJour(h, jour) {
  const v = h[JOURS[jour]] != null ? h[JOURS[jour]] : h.tous;
  if (!v || /ferm/i.test(v)) return [];
  return v.split(",").map((plage) => plage.trim().split("-").map((x) => {
    const [hh, mm] = x.trim().split(/[:h]/).map(Number);
    return hh * 60 + (mm || 0);
  }));
}

// → { ouvert: true, fermeA } ou { ouvert: false, ouvreA }
function etatResto(r, now = new Date()) {
  const h = (r && r.horaires) || CONFIG.ouverture;
  if (!h) return { ouvert: true, fermeA: null };
  const minuit = new Date(now);
  minuit.setHours(0, 0, 0, 0);
  const creneaux = [];
  for (let d = -1; d <= 7; d++) {
    const jour = new Date(minuit);
    jour.setDate(jour.getDate() + d);
    plagesDuJour(h, jour.getDay()).forEach(([a, b]) => {
      const debut = new Date(jour.getTime() + a * 60000);
      let fin = new Date(jour.getTime() + b * 60000);
      if (b <= a) fin = new Date(fin.getTime() + 86400000); // passe minuit
      creneaux.push([debut, fin]);
    });
  }
  const enCours = creneaux.find(([a, b]) => now >= a && now < b);
  if (enCours) return { ouvert: true, fermeA: enCours[1] };
  const prochain = creneaux.filter(([a]) => a > now).sort((x, y) => x[0] - y[0])[0];
  return { ouvert: false, ouvreA: prochain ? prochain[0] : null };
}

const fmtHeure = (d) => `${d.getHours()}h${String(d.getMinutes()).padStart(2, "0")}`;
function quand(d) {
  const auj = new Date(); auj.setHours(0, 0, 0, 0);
  const j = new Date(d); j.setHours(0, 0, 0, 0);
  const ecart = Math.round((j - auj) / 86400000);
  if (ecart === 0) return `aujourd'hui à ${fmtHeure(d)}`;
  if (ecart === 1) return `demain à ${fmtHeure(d)}`;
  return `${JOURS_NOM[d.getDay()]} à ${fmtHeure(d)}`;
}
const ouvreBientot = (e) => !e.ouvert && e.ouvreA && e.ouvreA - new Date() <= CONFIG.bientotMinutes * 60000;

function texteEtat(e) {
  if (e.ouvert) return e.fermeA ? `🟢 Ouvert · ferme à ${fmtHeure(e.fermeA)}` : "🟢 Ouvert";
  if (!e.ouvreA) return "🔴 Fermé";
  if (ouvreBientot(e)) return `🟠 Ouvre bientôt · ${fmtHeure(e.ouvreA)}`;
  return `🔴 Fermé · ouvre ${quand(e.ouvreA)}`;
}

// Autres restaurants ouverts à proposer
function autresChoix(saufId) {
  return RESTAURANTS.filter((r) => r.id !== saufId && !r.special && !r.libre && r.menu.length && etatResto(r).ouvert);
}

function showClosedModal(r) {
  const e = etatResto(r);
  const bientot = ouvreBientot(e);
  const mins = e.ouvreA ? Math.max(1, Math.round((e.ouvreA - new Date()) / 60000)) : 0;
  const autres = autresChoix(r.id);
  const special = findResto("special");
  const specialOuvert = special && r.id !== "special" && etatResto(special).ouvert;

  let html = `<div class="modal-emoji">${bientot ? "⏳" : "😴"}</div>
    <h3>${bientot ? `${r.nom} ouvre bientôt !` : `${r.nom} est fermé`}</h3>
    <p>${bientot
      ? `Ouverture ${quand(e.ouvreA)} (dans ${mins} min). Revenez dans un instant !`
      : e.ouvreA ? `Réouverture ${quand(e.ouvreA)}.` : "Fermé pour le moment."}</p>`;

  if (autres.length || specialOuvert) {
    html += `<p class="closed-sub">${bientot ? "En attendant, ces choix sont ouverts :" : "Mais nous avons d'autres choix 😋"}</p>
      <div class="alt-list">
        ${autres.map((a) => `<button class="alt" data-id="${a.id}">
            <span class="resto-icon">${a.icone}</span>
            <span class="alt-info"><b>${a.nom}</b><small>${texteEtat(etatResto(a))}</small></span>
            <span class="alt-go">Voir →</span></button>`).join("")}
        ${specialOuvert ? `<button class="alt" data-special="1">
            <span class="resto-icon">📦</span>
            <span class="alt-info"><b>Livraison spéciale</b><small>Commandez dans n'importe quel restaurant ou magasin</small></span>
            <span class="alt-go">Voir →</span></button>` : ""}
      </div>`;
  } else {
    html += `<p class="closed-sub">Tous nos restaurants sont fermés pour le moment. À tout à l'heure ! 🙏</p>`;
  }
  if (r.menu.length && !r.libre && !r.special) {
    html += `<button class="btn btn-ghost-dark closed-voir" data-voir="${r.id}">👀 Voir le menu quand même</button>`;
  }
  $("#closedBody").innerHTML = html;
  $("#closedModal").hidden = false;
}
const closeClosedModal = () => { $("#closedModal").hidden = true; };
$("#closedClose").addEventListener("click", closeClosedModal);
$("#closedModal").addEventListener("click", (e) => {
  if (e.target.id === "closedModal") return closeClosedModal();
  const alt = e.target.closest("[data-id]");
  const voir = e.target.closest("[data-voir]");
  const sp = e.target.closest("[data-special]");
  if (alt) { closeClosedModal(); closeCart(); selectResto(alt.dataset.id, true); }
  else if (voir) { closeClosedModal(); closeCart(); selectResto(voir.dataset.voir, true, true); }
  else if (sp) { closeClosedModal(); closeCart(); showSpecial(true); }
});

// ---------- Choix de la catégorie ----------
let currentCat = CATEGORIES[0].id;

function renderCats() {
  $("#catList").innerHTML = CATEGORIES.map((c) => {
    const n = RESTAURANTS.filter((r) => r.categorie === c.id).length;
    const badge = c.id === "special" ? "Nouveau" : n;
    return `<button class="cat ${c.id === currentCat ? "active" : ""} ${c.id === "special" ? "cat-special" : ""}" data-cat="${c.id}">
      ${c.icone} ${c.nom} <span class="cat-count">${badge}</span></button>`;
  }).join("");
}

$("#catList").addEventListener("click", (e) => {
  const b = e.target.closest(".cat");
  if (!b) return;
  currentCat = b.dataset.cat;
  renderCats();
  renderRestos();
  if (currentCat === "special") { showSpecial(true); return; }
  // Catégorie avec un seul « restaurant libre » (ex : Boissons) → on ouvre directement
  const liste = RESTAURANTS.filter((r) => r.categorie === currentCat);
  if (liste.length === 1 && liste[0].libre) selectResto(liste[0].id, true);
});

// ---------- Choix du restaurant ----------
function renderRestos() {
  if (currentCat === "special") { $("#restoList").innerHTML = ""; return; }
  const liste = RESTAURANTS.filter((r) => r.categorie === currentCat);
  if (!liste.length) {
    $("#restoList").innerHTML = `<p class="no-result">⏳ Bientôt disponible : aucun restaurant dans cette catégorie pour le moment.</p>`;
    return;
  }
  $("#restoList").innerHTML = liste.map((r) => {
    const dispo = r.menu.length > 0;
    const actif = current && current.id === r.id;
    const etat = etatResto(r);
    return `<button class="resto ${actif ? "selected" : ""} ${dispo ? "" : "soon"} ${dispo && !etat.ouvert ? "closed" : ""} ${r.photo ? "has-photo" : ""}" data-id="${r.id}">
      ${r.photo ? `<span class="resto-photo"><img src="${r.photo}" alt="" loading="lazy" onerror="this.parentNode.remove()"></span>` : ""}
      <span class="resto-row">
        <span class="resto-icon">${r.icone}</span>
        <span class="resto-info">
          <b>${r.nom}</b>
          <span class="ar">${r.ar}</span>
          <small>${r.specialites}</small>
          ${dispo ? `<small class="etat ${etat.ouvert ? "on" : ouvreBientot(etat) ? "soon" : "off"}">${texteEtat(etat)}</small>` : ""}
        </span>
        <span class="resto-meta">${dispo ? (!etat.ouvert ? "Fermé" : actif ? "✓ Choisi" : "⏱ " + r.delai) : "Bientôt disponible"}</span>
      </span>
    </button>`;
  }).join("");
}

$("#restoList").addEventListener("click", (e) => {
  const b = e.target.closest(".resto");
  if (b) selectResto(b.dataset.id, true);
});

// voir = true → on affiche le menu même si le restaurant est fermé (sans pouvoir commander)
function selectResto(id, scroll, voir) {
  const r = findResto(id);
  if (!r) return;
  if (!r.menu.length) { toast(`⏳ ${r.nom} arrive bientôt !`); return; }
  const ouvert = etatResto(r).ouvert;
  if (!ouvert && !voir) { showClosedModal(r); return; }

  // Un seul restaurant par commande (les « libres » comme les boissons s'ajoutent à tout)
  if (!r.libre && ouvert) {
    const autres = cart.items.filter((c) => { const x = findResto(c.resto); return !(x && x.libre) && c.resto !== id; });
    if (autres.length) {
      const ancien = findResto(autres[0].resto);
      const ok = confirm(`Votre panier contient déjà une commande « ${ancien ? ancien.nom : "un autre restaurant"} ».\nChanger de restaurant la retirera (les boissons sont gardées). Continuer ?`);
      if (!ok) return;
      cart.items = cart.items.filter((c) => !autres.includes(c));
    }
    cart.resto = id;
    save();
  }

  current = r;
  currentCat = r.categorie;
  try { localStorage.setItem("souabni-resto", id); } catch (e) {}

  renderCats();
  renderRestos();
  renderBanner();
  $("#search").value = "";
  renderTabs();
  renderMenu();
  renderCart();
  $("#specialSection").hidden = true;
  $("#menu").hidden = false;
  if (scroll) $("#menu").scrollIntoView({ behavior: "smooth" });
}

function renderBanner() {
  const etat = etatResto(current);
  $("#menu").classList.toggle("is-closed", !etat.ouvert);
  // Photo du restaurant en fond du bandeau (avec un voile rouge/vert pour garder le texte lisible)
  $("#restoBanner").style.backgroundImage = current.photo
    ? `linear-gradient(120deg, rgba(160,20,28,.9), rgba(12,82,41,.85)), url("${current.photo}")`
    : "";
  $("#restoBanner").innerHTML = `
    <span class="resto-icon">${current.icone}</span>
    <div class="resto-info">
      <small>${etat.ouvert ? "Vous commandez chez" : "Menu (fermé pour le moment)"}</small>
      <b>${current.nom}</b>
      <span class="muted">${current.libre ? "✨ S'ajoutent à n'importe quelle commande" : `⏱ ${current.delai} · Livraison dès ${fmt(CONFIG.livraison.prixDeBase)}`}</span>
      <span class="etat-pill ${etat.ouvert ? "on" : "off"}">${texteEtat(etat)}</span>
    </div>
    <a href="#restos" class="change-btn">Changer</a>`;
}

// ---------- Affichage du menu ----------
function renderTabs() {
  $("#tabs").innerHTML = current.menu.map((c, i) =>
    `<button class="tab ${i === 0 ? "active" : ""}" data-target="${c.id}">${c.icone} ${c.titre}</button>`
  ).join("");
}

// Molette de la souris → fait défiler les onglets sur le côté
$("#tabs").addEventListener("wheel", (e) => {
  const t = e.currentTarget;
  if (t.scrollWidth <= t.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const avant = t.scrollLeft;
  t.scrollLeft += e.deltaY;
  if (t.scrollLeft !== avant) e.preventDefault(); // au bout de la rangée, la page défile normalement
}, { passive: false });

$("#tabs").addEventListener("click", (e) => {
  const t = e.target.closest(".tab");
  if (t) document.getElementById(t.dataset.target).scrollIntoView({ behavior: "smooth" });
});

function renderMenu(filtre = "") {
  const q = filtre.trim().toLowerCase();
  let html = "";
  current.menu.forEach((cat) => {
    const produits = cat.produits
      .map((p, idx) => ({ ...p, idx }))
      .filter((p) => !q || (p.nom + " " + (p.desc || "") + " " + p.ar).toLowerCase().includes(q));
    if (!produits.length) return;

    html += `<section class="section" id="${cat.id}">
      <div class="section-head"><h2>${cat.icone} ${cat.titre}</h2><span class="ar">${cat.titreAr}</span></div>
      <div class="grid">${produits.map((p) => cardHTML(cat, p)).join("")}</div>
    </section>`;
  });
  $("#sections").innerHTML = html || `<p class="no-result">Aucun plat trouvé pour « ${filtre} »</p>`;
  observeSections();
}

// ---------- Photo de chaque plat ----------
// Photos d'illustration (Unsplash) choisies selon le nom du plat.
// Pour mettre une vraie photo sur un plat : ajoute  photo: "photos/mon-plat.jpg"  au plat dans menu.js.
const IMG = (id) => `https://images.unsplash.com/photo-${id}?w=200&h=200&fit=crop&q=60&auto=format`;
const PIZZAS_IMG = ["1513104890138-7c749659a591", "1565299624946-b28f40a0ae38", "1574071318508-1cdbab80d002", "1594007654729-407eedc4be65", "1593560708920-61dd98c46a4e"];
const REGLES_PHOTOS = [
  // [mots-clés (sans accents), photo]
  // Desserts & boissons sucrées
  [/jwajem/, "1488477181946-6428a0291777"],
  [/crepe/, "1519676867240-f03562e64548"],
  [/pancake/, "1567620905732-2d1ec7ab7445"],
  [/boule a boule/, "1606491956689-2ea866880c84"],
  [/cheeso|cheesecake/, "1533134242443-d4fd215305ad"],
  [/smoothie/, "1505252585461-04db1eb84625"],
  [/milkshake/, "1572490122747-3968b75cc699"],
  [/frappuccino/, "1461023058943-07fcbe16d735"],
  [/bubble/, "1558857563-b371033873b8"],
  [/mojito/, "1551538827-9c037cb4f32a"],
  [/\beau\b/, "1548839140-29a749e1cf4d"],
  [/\bjus\b/, "1600271886742-f049cd451bba"],
  [/citronnade|limonade/, "1621263764928-df1444c5e859"],
  [/boga|coca|fanta|schweppes|soda/, "1581636625402-29b2a704ef13"],
  [/lben|rayeb/, null],
  [/tacos/, "1565299585323-38d6b0865b47"],
  [/burger/, "1568901346375-23c9450c58cd"],
  [/nuggets/, "1627662168223-7df99068099a"],
  [/donuts/, "1606491956689-2ea866880c84"],
  [/^(portion )?frites/, "1573080496219-bb080dd4f877"],
  [/glace|sorbet/, "1497034825429-c343d7c6a68f"],
  [/fruits de saison/, "1490474418585-ba9bad8fd0ea"],
  [/baguette|b\. farcie/, "1509722747041-616f39b57569"],
  [/makloub|libanais|chikh/, "1633321702518-7feccafb94d5"],
  [/sandwich|kaskrout|tabouna/, "1559054663-e8d23213f55c"],
  [/bri(c)?k|doigts de fatma/, "1601050690597-df0568f70950"],
  [/ojja|chakchouka/, "1590412200988-a436970781fa"],
  [/omelette/, "1510693206972-df098062cb71"],
  [/cesar/, "1550304943-4f24f54ddde9"],
  [/salade|hors d/, "1505253716362-afaea1d3d1af"],
  [/soupe/, "1547592166-23ac45744acd"],
  [/paella/, "1534080564583-6be75777b70a"],
  [/lasagne/, "1574894709920-11b28e7367e3"],
  [/(spaghetti|pasta|macaroni).*(mer|crevette)/, "1563379926898-05f4575a45d8"],
  [/bolognaise/, "1622973536968-3ead9e780960"],
  [/spaghetti|pasta|macaroni|pates/, "1621996346565-e3dbc646d9a9"],
  [/curry|masala/, "1585937421612-70a008356fbe"],
  [/couscous|masfouf|mloukhiya|kamounia|mermez|haricot|petit pois|tajine|zire|gargoulette|gleya|kefteji|kaftaji|plat tunisien|avec viande|sans viande|tete d.agneau/, "1541518763669-27fef04b14ea"],
  [/\briz\b/, "1512058564366-18510be2db19"],
  [/crevette|chevrette/, "1565680018434-b513d5e5fd47"],
  [/moule|planche|fruits de mer|poulpe|seiche|calamar/, "1515443961218-a51367888e4b"],
  [/saumon/, "1580476262798-bddd9f4b7369"],
  [/poisson|daurade|loup|merou/, "1611599537845-1c7aca0091c0"],
  [/brochette/, "1599487488170-d11ec9c172f0"],
  [/grillade mixte/, "1603360946369-dc9bb6258143"],
  [/cotelette|cote a l.os|entrecote|chateaubriand|steak|kebda|foie/, "1600891964092-4316c288032e"],
  [/roti|importe|1\/4 poulet|1\/2 poulet/, "1598103442097-8b74394b95c6"],
  [/panee|pane\b|cordon|milanaise|escalope/, "1599921841143-819065a55cc6"],
  [/chawarma|merguez|mixte/, "1561651823-34feb02250e4"],
  [/poulet|dinde/, "1532550907401-a500c9a57435"],
];
const sansAccents = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const TABOUNA_IMG = "1559054663-e8d23213f55c"; // pain rond garni (tabouna / sandwich tunisien)
const ROULE_IMG = "1633321702518-7feccafb94d5";   // pain roulé (makloub / libanais)

// s = taille choisie (pour les sandwichs, la photo change avec la forme du pain)
function photoPlat(cat, p, s) {
  if (p.photo) return p.photo;
  const texte = sansAccents(p.nom);

  // Suppléments : seulement frites et fromage ont une photo
  if (cat.id === "supplements" || /^supplement/.test(texte)) {
    if (/frites/.test(texte)) return IMG("1573080496219-bb080dd4f877");
    if (/fromage|becha|bacha/.test(texte)) return IMG("1486297678162-eb2a19b0a32d");
    return null;
  }
  // Pizzas (même quand le nom ne contient pas « pizza », ex : « Neptune »)
  if (cat.id === "pizzas" || /pizza/.test(texte)) {
    const n = [...p.nom].reduce((s, c) => s + c.charCodeAt(0), 0);
    return IMG(PIZZAS_IMG[n % PIZZAS_IMG.length]);
  }
  // Onglet sandwichs où le nom est juste la garniture (« Escalope », « Thon »…)
  if (cat.id === "sandwichs") {
    if (/baguette|b\. farcie/.test(texte)) return IMG("1509722747041-616f39b57569");
    if (/burger/.test(texte)) return IMG("1568901346375-23c9450c58cd");
    if (/makloub|libanais/.test(texte)) return IMG(ROULE_IMG);
    if (/sandwich|kaskrout|tabouna/.test(texte)) return IMG(TABOUNA_IMG);
    // Le nom est juste la garniture → la photo dépend de la forme choisie
    const forme = cat.tailles && s != null ? sansAccents(cat.tailles[s]) : "";
    if (/baguette/.test(forme)) return IMG("1509722747041-616f39b57569");
    if (/makloub|libanais/.test(forme)) return IMG(ROULE_IMG);
    return IMG(TABOUNA_IMG); // tabouna / sandwich
  }
  for (const [re, id] of REGLES_PHOTOS) {
    if (re.test(texte)) return id ? IMG(id) : null;
  }
  if (cat.id === "boissons") return IMG("1581636625402-29b2a704ef13");
  return null; // pas de photo → on garde l'icône
}

function cardHTML(cat, p) {
  const first = p.prix.findIndex((x) => x != null);
  const photo = photoPlat(cat, p, first);
  const sizes = cat.tailles
    ? `<div class="sizes">${cat.tailles.map((t, i) =>
        `<button class="size ${i === first ? "active" : ""}" data-size="${i}" ${p.prix[i] == null ? "disabled" : ""}>
          ${t}<b>${p.prix[i] == null ? "—" : p.prix[i].toFixed(3)}</b></button>`).join("")}</div>`
    : "";
  return `<article class="card" data-cat="${cat.id}" data-idx="${p.idx}" data-size="${first}">
    <div class="card-top">
      <div class="card-icon ${photo ? "has-img" : ""}">${cat.icone}${photo ? `<img src="${photo}" alt="${p.nom}" loading="lazy" onerror="this.parentNode.classList.remove('has-img');this.remove()">` : ""}</div>
      <div class="card-names"><h3>${p.nom}</h3><span class="ar">${p.ar}</span></div>
    </div>
    ${p.desc ? `<p class="card-desc">${p.desc}</p>` : ""}
    ${sizes}
    <div class="card-bottom">
      <span class="price">${p.prix[first].toFixed(3)} <small>DT</small></span>
      <button class="add-btn">+ Ajouter</button>
    </div>
  </article>`;
}

// Clics sur les cartes (taille + ajouter)
$("#sections").addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const cat = current.menu.find((c) => c.id === card.dataset.cat);
  const p = cat.produits[card.dataset.idx];

  const sizeBtn = e.target.closest(".size");
  if (sizeBtn && !sizeBtn.disabled) {
    card.querySelectorAll(".size").forEach((b) => b.classList.remove("active"));
    sizeBtn.classList.add("active");
    card.dataset.size = sizeBtn.dataset.size;
    card.querySelector(".price").innerHTML = `${p.prix[sizeBtn.dataset.size].toFixed(3)} <small>DT</small>`;
    // Sandwichs : la photo suit la forme choisie (tabouna, makloub, baguette…)
    const img = card.querySelector(".card-icon img");
    const nouvelle = photoPlat(cat, p, +sizeBtn.dataset.size);
    if (img && nouvelle && img.getAttribute("src") !== nouvelle) img.src = nouvelle;
  }

  if (e.target.closest(".add-btn")) {
    if (!etatResto(current).ouvert) { showClosedModal(current); return; }
    const s = +card.dataset.size;
    addToCart({
      key: `${current.id}-${cat.id}-${card.dataset.idx}-${s}`,
      resto: current.id,
      nom: (cat.id === "tabouna" || cat.id === "libanais" ? cat.titre.replace("Sandwichs ", "") + " " : "") + p.nom,
      taille: cat.tailles ? cat.tailles[s] : "",
      prix: p.prix[s],
    });
  }
});

$("#search").addEventListener("input", (e) => renderMenu(e.target.value));

// Onglet actif selon le défilement
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      document.querySelectorAll(".tab").forEach((t) =>
        t.classList.toggle("active", t.dataset.target === en.target.id)
      );
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
function observeSections() {
  observer.disconnect();
  document.querySelectorAll(".section").forEach((s) => observer.observe(s));
}

// ---------- Panier ----------
function save() {
  try { localStorage.setItem("souabni-cart", JSON.stringify(cart)); } catch (e) {}
}

function addToCart(item) {
  const found = cart.items.find((c) => c.key === item.key);
  found ? found.qte++ : cart.items.push({ ...item, qte: 1 });
  const r = findResto(item.resto);
  if (r && !r.libre) cart.resto = r.id;
  save();
  renderCart();
  toast(`✅ ${item.nom}${item.taille ? " (" + item.taille + ")" : ""} ajouté`);
  const b = $("#cartCount");
  b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
}

function changeQty(key, delta) {
  const item = cart.items.find((c) => c.key === key);
  if (!item) return;
  item.qte += delta;
  if (item.qte <= 0) cart.items = cart.items.filter((c) => c.key !== key);
  save();
  renderCart();
}

// Restaurants présents dans le panier (le restaurant principal d'abord, puis les boissons…)
function restosDuPanier() {
  const ids = [...new Set(cart.items.map((c) => c.resto || cart.resto))];
  return ids.map(findResto).filter(Boolean).sort((a, b) => (a.libre ? 1 : 0) - (b.libre ? 1 : 0));
}

// ---------- Frais de livraison selon la distance ----------
function distanceKm(a, b) {
  const R = 6371, rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Point de départ : le restaurant principal du panier, sinon le point de départ général
function pointDepart() {
  // Livraison spéciale : on part du lieu de récupération choisi par le client
  const sp = itemSpecial();
  if (sp) return sp.special.lat != null ? { lat: sp.special.lat, lng: sp.special.lng } : null;
  const r = findResto(cart.resto);
  if (r && r.lieu && r.lieu.lat != null) return r.lieu;
  if (CONFIG.depart && CONFIG.depart.lat != null) return CONFIG.depart;
  return null;
}

// → { prix, km, exact, horsZone }
function calculLivraison() {
  const L = CONFIG.livraison;
  const depart = pointDepart();
  if (!position || !depart) return { prix: L.prixDeBase, km: null, exact: false, horsZone: false };
  const km = distanceKm(depart, { lat: +position.lat, lng: +position.lng }) * L.facteurRoute;
  const brut = L.prixDeBase + Math.max(0, km - L.kmInclus) * L.prixParKm;
  const prix = Math.ceil(brut / L.arrondi - 1e-9) * L.arrondi;
  return { prix, km, exact: true, horsZone: km > L.distanceMax };
}

function totals() {
  const sub = cart.items.reduce((s, c) => s + c.prix * c.qte, 0);
  const count = cart.items.reduce((s, c) => s + c.qte, 0);
  const livraison = calculLivraison();
  const liv = count ? livraison.prix : 0;
  return { sub, liv, total: sub + liv, count, livraison };
}

function renderCart() {
  const { sub, liv, total, count, livraison } = totals();
  $("#cartCount").textContent = count;
  $("#barCount").textContent = count;
  $("#barTotal").textContent = fmt(total);
  $("#cartBar").hidden = count === 0;

  $("#emptyMsg").hidden = count > 0;
  $("#orderForm").hidden = count === 0;
  $("#drawerFoot").hidden = count === 0;

  $("#drawerResto").textContent = count ? "🏪 " + restosDuPanier().map((r) => r.nom).join(" + ") : "";

  $("#cartItems").innerHTML = cart.items.map((c) => c.special ? `
    <div class="cart-item special-item">
      <div class="info">
        <b>${c.nom}</b>
        <small>🏪 ${c.special.lieuNom}${c.special.lat != null ? " · 📍 sur la carte" : ""}</small>
        <p class="special-quoi">${c.special.quoi.replace(/</g, "&lt;").replace(/\n/g, "<br>")}</p>
        <small>${c.special.mode === "envoi"
          ? `💳 Livraison payée par ${c.special.paie === "destinataire" ? "le destinataire" : "vous, à l'enlèvement"}`
          : `💰 Articles : selon le ticket${c.special.budget ? ` (max ${c.special.budget} DT)` : ""}`}</small>
      </div>
      <div class="qty-col">
        <button type="button" class="mini-btn" id="editSpecial">✏️ Modifier</button>
        <button type="button" class="mini-btn danger" data-key="${c.key}" data-d="-1">🗑 Retirer</button>
      </div>
    </div>` : `
    <div class="cart-item">
      <div class="info"><b>${c.nom}</b><small>${c.taille ? c.taille + " · " : ""}${fmt(c.prix)}</small></div>
      <div class="qty">
        <button data-key="${c.key}" data-d="-1" aria-label="Moins">−</button>
        <span>${c.qte}</span>
        <button data-key="${c.key}" data-d="1" aria-label="Plus">+</button>
      </div>
      <span class="line-price">${fmt(c.prix * c.qte)}</span>
    </div>`).join("");

  $("#subTotal").textContent = estAchat() ? fmt(sub) + " + articles (ticket)" : fmt(sub);
  $("#delivery").textContent = livraison.exact ? fmt(liv) : "dès " + fmt(liv);
  $("#deliveryInfo").textContent = livraison.horsZone
    ? `⚠️ Hors zone (≈ ${livraison.km.toFixed(1)} km)`
    : livraison.exact
      ? `≈ ${livraison.km.toFixed(1)} km`
      : position ? (itemSpecial() ? "placez le lieu de récupération sur la carte (✏️ Modifier)" : "calcul impossible (position du restaurant manquante)") : "📍 choisissez le lieu sur la carte pour le prix exact";
  $("#deliveryInfo").classList.toggle("warn", livraison.horsZone);
  $("#total").textContent = (livraison.exact ? "" : "≈ ") + fmt(total);
}

$("#cartItems").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-key]");
  if (b) changeQty(b.dataset.key, +b.dataset.d);
});

function openCart() {
  $("#drawer").classList.add("open");
  $("#drawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
  // La carte doit être créée quand le panier est visible (sinon elle s'affiche mal)
  setTimeout(() => { if (!$("#orderForm").hidden) initMap(); }, 350);
}
function closeCart() {
  $("#drawer").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true;
}
$("#openCart").addEventListener("click", openCart);
$("#cartBar").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => e.key === "Escape" && closeCart());

// ---------- Pour moi / pour une autre personne ----------
function majPour() {
  const autre = $('input[name="pour"]:checked').value === "autre";
  $("#autreBox").hidden = !autre;
  $('input[name="destNom"]').required = autre;
  $('input[name="destTel"]').required = autre;
  $("#adresseLabel").textContent = autre ? "Adresse de la personne" : "Adresse de livraison";
}
document.querySelectorAll('input[name="pour"]').forEach((r) => r.addEventListener("change", majPour));

// ---------- Lieu de livraison : carte interactive ----------
let map = null, marker = null;

function setLocState(state, text, help) {
  $("#locBox").className = "loc-box " + state;
  $("#locStatus").textContent = text;
  if (help) $("#locHelp").textContent = help;
}

function initMap() {
  if (map) { map.invalidateSize(); return; }
  if (!window.L) {
    $("#locMap").innerHTML = `<p class="loc-map-err">Carte indisponible (pas de connexion ?). Utilisez « Ma position actuelle » ou décrivez bien l'adresse.</p>`;
    return;
  }
  const dep = pointDepart();
  map = L.map("locMap", { scrollWheelZoom: false })
    .setView(dep ? [dep.lat, dep.lng] : [34.4, 9.6], dep ? 14 : 6); // sinon : toute la Tunisie
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "© OpenStreetMap",
  }).addTo(map);
  map.on("click", (e) => choisirPoint(e.latlng.lat, e.latlng.lng, "carte", false));
  if (position) placerMarqueur(+position.lat, +position.lng, true);
}

function placerMarqueur(lat, lng, centrer) {
  if (!map) return;
  if (!marker) {
    marker = L.marker([lat, lng], { draggable: true }).addTo(map);
    marker.on("dragend", () => {
      const p = marker.getLatLng();
      choisirPoint(p.lat, p.lng, "carte", false);
    });
  } else {
    marker.setLatLng([lat, lng]);
  }
  if (centrer) map.setView([lat, lng], Math.max(map.getZoom(), 16));
}

function choisirPoint(lat, lng, source, centrer = true) {
  position = { lat: lat.toFixed(6), lng: lng.toFixed(6), source };
  placerMarqueur(lat, lng, centrer);
  renderCart();
  const l = calculLivraison();
  const quoi = source === "gps" ? "Votre position" : "Point choisi";
  setLocState(l.horsZone ? "error" : "ok", l.horsZone ? "Hors zone" : "✓ Choisi",
    l.horsZone
      ? `Ce lieu est à ≈ ${l.km.toFixed(1)} km : au-delà de notre zone de livraison (${CONFIG.livraison.distanceMax} km).`
      : l.exact
        ? `${quoi} · ≈ ${l.km.toFixed(1)} km → livraison ${fmt(l.prix)}. Déplacez le marqueur pour ajuster.`
        : `${quoi} enregistré. Déplacez le marqueur pour ajuster.`);
}

// Bouton « Ma position actuelle » (GPS)
$("#locBtn").addEventListener("click", () => {
  if (!navigator.geolocation) {
    setLocState("error", "Indisponible", "Votre navigateur ne permet pas la localisation. Cherchez l'adresse ou touchez la carte.");
    return;
  }
  setLocState("loading", "Recherche…", "Autorisez l'accès à votre position si le navigateur le demande.");
  $("#locBtn").disabled = true;
  initMap();

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      choisirPoint(pos.coords.latitude, pos.coords.longitude, "gps");
      $("#locBtn").disabled = false;
    },
    (err) => {
      const msg = err.code === 1
        ? "Accès refusé. Cherchez l'adresse ci-dessous ou touchez la carte pour placer le point."
        : "Position introuvable. Cherchez l'adresse ou touchez la carte.";
      setLocState("error", "Échec", msg);
      $("#locBtn").disabled = false;
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
  );
});

// Recherche d'adresse (OpenStreetMap, limitée à la Tunisie)
async function chercherAdresse() {
  const q = $("#locQuery").value.trim();
  if (q.length < 3) return;
  initMap();
  const ul = $("#locResults");
  ul.hidden = false;
  ul.innerHTML = `<li class="muted">Recherche…</li>`;
  try {
    const url = "https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=tn&accept-language=fr&q=" + encodeURIComponent(q);
    const data = await (await fetch(url)).json();
    ul.innerHTML = data.length
      ? data.map((r) => `<li><button type="button" data-lat="${r.lat}" data-lng="${r.lon}">📍 ${r.display_name}</button></li>`).join("")
      : `<li class="muted">Aucun résultat. Essayez un autre nom, ou touchez directement la carte.</li>`;
  } catch (e) {
    ul.innerHTML = `<li class="muted">Recherche impossible pour le moment. Touchez directement la carte.</li>`;
  }
}
$("#locSearchBtn").addEventListener("click", chercherAdresse);
$("#locQuery").addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); chercherAdresse(); }
});
$("#locResults").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-lat]");
  if (!b) return;
  choisirPoint(+b.dataset.lat, +b.dataset.lng, "recherche");
  $("#locResults").hidden = true;
  const adr = $('textarea[name="adresse"]');
  if (!adr.value.trim()) adr.value = b.textContent.replace("📍", "").trim();
});

// ---------- Envoi de la commande par WhatsApp ----------
$("#sendOrder").addEventListener("click", () => {
  // Un restaurant du panier a pu fermer entre-temps
  const ferme = restosDuPanier().find((r) => !etatResto(r).ouvert);
  if (ferme) { showClosedModal(ferme); return; }
  if (!$("#orderForm").reportValidity()) return;
  // Adresse : il faut l'écrire OU choisir le lieu sur la carte (au moins un des deux)
  const adr = $('textarea[name="adresse"]');
  if (!position && !adr.value.trim()) {
    adr.setCustomValidity("Écrivez l'adresse ou choisissez le lieu sur la carte.");
    adr.reportValidity();
    adr.addEventListener("input", () => adr.setCustomValidity(""), { once: true });
    $("#locBox").classList.add("error");
    return;
  }
  if (!aDesBoissons() && !itemSpecial()) { openDrinkModal(); return; }
  envoyer();
});

// ---------- Suggestion de boissons avant l'envoi ----------
const DRINK_RESTO = RESTAURANTS.find((r) => r.libre && r.menu.includes(BOISSONS));
const SUGGESTIONS = ["Boga Cidre", "Boga Lim", "Coca-Cola", "Fanta Orange", "Jus Délice", "Eau minérale"];
let ajoutesModal = 0;

const aDesBoissons = () => cart.items.some((c) => c.key.includes("-boissons-"));

function openDrinkModal() {
  ajoutesModal = 0;
  $("#drinkGrid").innerHTML = SUGGESTIONS.map((nom) => {
    const idx = BOISSONS.produits.findIndex((p) => p.nom === nom);
    if (idx < 0) return "";
    const p = BOISSONS.produits[idx];
    const s = p.prix.findIndex((x) => x != null);
    return `<button class="drink" data-idx="${idx}" data-size="${s}">
      <span class="drink-emoji">🥤</span>
      <b>${p.nom}</b>
      <small>${BOISSONS.tailles[s]} · ${fmt(p.prix[s])}</small>
      <span class="drink-add">+ Ajouter</span>
    </button>`;
  }).join("");
  majModalBtn();
  $("#drinkModal").hidden = false;
}
function closeDrinkModal() { $("#drinkModal").hidden = true; }

function majModalBtn() {
  $("#drinkSkip").textContent = ajoutesModal ? `✅ Envoyer la commande (${ajoutesModal} boisson${ajoutesModal > 1 ? "s" : ""})` : "Non merci, passer →";
  $("#drinkSkip").classList.toggle("ready", ajoutesModal > 0);
}

$("#drinkGrid").addEventListener("click", (e) => {
  const b = e.target.closest(".drink");
  if (!b) return;
  const idx = +b.dataset.idx, s = +b.dataset.size, p = BOISSONS.produits[idx];
  const restoId = DRINK_RESTO ? DRINK_RESTO.id : cart.resto;
  addToCart({
    key: `${restoId}-boissons-${idx}-${s}`,
    resto: restoId,
    nom: p.nom,
    taille: BOISSONS.tailles[s],
    prix: p.prix[s],
  });
  ajoutesModal++;
  b.classList.add("added");
  b.querySelector(".drink-add").textContent = "✓ Ajouté (+1)";
  majModalBtn();
});

$("#drinkSkip").addEventListener("click", () => { closeDrinkModal(); envoyer(); });
$("#drinkSeeAll").addEventListener("click", () => {
  closeDrinkModal();
  closeCart();
  if (DRINK_RESTO) selectResto(DRINK_RESTO.id, true);
});
$("#drinkClose").addEventListener("click", closeDrinkModal);
$("#drinkModal").addEventListener("click", (e) => { if (e.target.id === "drinkModal") closeDrinkModal(); });

function envoyer() {
  const form = $("#orderForm");
  if (!position && !confirm("Vous n'avez pas choisi le lieu de livraison sur la carte.\nLe livreur aura plus de mal à trouver l'adresse et le prix de livraison sera à confirmer. Envoyer quand même ?")) {
    $("#locBox").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const d = Object.fromEntries(new FormData(form));
  const { sub, liv, total, livraison } = totals();
  if (livraison.horsZone) {
    alert(`Désolé, votre adresse est à ≈ ${livraison.km.toFixed(1)} km : nous livrons jusqu'à ${CONFIG.livraison.distanceMax} km.\nAppelez-nous au ${CONFIG.telephone} pour en parler.`);
    return;
  }
  const txtLivraison = livraison.exact
    ? `${fmt(liv)} (≈ ${livraison.km.toFixed(1)} km)`
    : `dès ${fmt(liv)} (à confirmer)`;
  const ligne = (c) => c.special ? blocSpecial(c.special)
    : `• ${c.qte} x ${c.nom}${c.taille ? " (" + c.taille + ")" : ""} = ${fmt(c.prix * c.qte)}`;
  const lignes = restosDuPanier().map((r) =>
    `${r.icone} *${r.special ? r.nom.toUpperCase() : r.nom}*\n` + cart.items.filter((c) => (c.resto || cart.resto) === r.id).map(ligne).join("\n")
  ).join("\n\n");
  const sp = itemSpecial();

  const msg =
`🛵 *Nouvelle commande — ${CONFIG.nom}*

${lignes}

${sp && sp.special.mode !== "envoi" ? `Articles de la course : selon le ticket (à payer à la livraison)\n` : ""}Sous-total : ${fmt(sub)}
Livraison : ${txtLivraison}
*Total : ${livraison.exact ? "" : "≈ "}${fmt(total)}${sp && sp.special.mode !== "envoi" ? " + articles (ticket)" : ""}*

${d.pour === "autre"
  ? `🎁 *Commande pour une autre personne*\n👤 Destinataire : ${d.destNom}\n📞 Tél. destinataire : ${d.destTel}\n\n🙋 Commandé par : ${d.nom} (${d.tel})`
  : `👤 ${d.nom}\n📞 ${d.tel}`}
${d.adresse.trim() ? "🏠 " + d.adresse.trim() : "🏠 Adresse : voir le lieu sur la carte"}${position ? `\n📍 Lieu sur la carte : https://maps.google.com/?q=${position.lat},${position.lng}` : "\n📍 Lieu sur la carte : non choisi"}${d.note.trim() ? "\n\n📝 *Remarque :* " + d.note.trim() : ""}`;

  window.open(`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`, "_blank");
}

// =====================================================
//  LIVRAISON SPÉCIALE (courses : supermarché, fleuriste, colis…)
// =====================================================
const itemSpecial = () => cart.items.find((c) => c.special);
let sMode = "achat"; // "achat" = on achète/récupère pour le client · "envoi" = on vient chercher chez lui
let sType = TYPES_SPECIAL[0].id;
let pickMap = null, pickMarker = null, pickPoint = null;

const typesDuMode = () => (sMode === "envoi" ? TYPES_ENVOI : TYPES_SPECIAL);
const trouverType = (id) => [...TYPES_SPECIAL, ...TYPES_ENVOI].find((x) => x.id === id) || {};
const estAchat = () => { const it = itemSpecial(); return it && it.special.mode !== "envoi"; };

function blocSpecial(s) {
  const t = trouverType(s.type);
  const lieu = `${s.lieuNom}${s.lieuAdr ? "\n🏠 " + s.lieuAdr : ""}${s.lieuTel ? "\n📞 Sur place : " + s.lieuTel : ""}${s.lat != null ? `\n📍 Lieu de récupération : https://maps.google.com/?q=${s.lat},${s.lng}` : ""}`;
  if (s.mode === "envoi") {
    return `📤 *ENVOI* — ${t.icone || ""} ${t.nom || s.type}
📦 *Objet à envoyer :*
${s.quoi}

📥 *À récupérer chez :* ${lieu}
💳 Livraison payée par : ${s.paie === "destinataire" ? "le destinataire, à la réception" : "l'expéditeur, à l'enlèvement"}`;
  }
  return `🛍️ *ACHAT / RÉCUPÉRATION* — ${t.icone || ""} ${t.nom || s.type}
🛒 *À récupérer / acheter :*
${s.quoi}

🏪 *Récupérer chez :* ${lieu}${s.budget ? `\n💰 Budget max des articles : ${s.budget} DT` : ""}`;
}

function renderMode() {
  const envoi = sMode === "envoi";
  document.querySelectorAll(".s-mode").forEach((b) => b.classList.toggle("active", b.dataset.mode === sMode));
  $("#sT1").textContent = envoi ? "Que voulez-vous envoyer ?" : "Type de course";
  $("#sT2").textContent = envoi ? "Description de l'objet" : "Que voulez-vous ?";
  $("#sT3").textContent = envoi ? "Où vient-on le chercher ?" : "Où le récupérer ?";
  $("#sLieuTel").placeholder = envoi ? "Téléphone de la personne qui remet l'objet" : "Téléphone sur place (optionnel)";
  $("#sLieuAdr").placeholder = envoi ? "Adresse ou repère (ex : maison bleue en face de la mosquée)" : "Adresse ou repère (optionnel)";
  $("#pickGps").hidden = !envoi;
  $("#sStepBudget").hidden = envoi;
  $("#sStepPaie").hidden = !envoi;
  $("#sAdd").textContent = envoi ? "📤 Continuer : où livrer ? →" : "📦 Continuer : adresse de livraison →";
  if (!typesDuMode().some((t) => t.id === sType)) sType = typesDuMode()[0].id;
  renderTypes();
}

$("#sModes").addEventListener("click", (e) => {
  const b = e.target.closest(".s-mode");
  if (!b) return;
  sMode = b.dataset.mode;
  renderMode();
});

function renderTypes() {
  $("#sTypes").innerHTML = typesDuMode().map((t) =>
    `<button type="button" class="s-type ${t.id === sType ? "active" : ""}" data-type="${t.id}">
      <span>${t.icone}</span>${t.nom}</button>`).join("");
  const t = trouverType(sType);
  if (t.exemple) $("#sQuoi").placeholder = t.exemple;
  $("#sLieuNom").placeholder = sMode === "envoi"
    ? "Nom de la personne qui remet l'objet (vous ou quelqu'un d'autre)"
    : (t.lieu || "Nom du lieu");
}

// « Venir me chercher ici » : position GPS comme lieu d'enlèvement
$("#pickGps").addEventListener("click", () => {
  if (!navigator.geolocation) { toast("Localisation indisponible : touchez la carte"); return; }
  const b = $("#pickGps");
  b.disabled = true;
  b.textContent = "⏳ Recherche de votre position…";
  initPickMap();
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      placerPick(pos.coords.latitude, pos.coords.longitude, true);
      b.disabled = false;
      b.textContent = "✓ Position utilisée — 🔄 mettre à jour";
    },
    () => {
      b.disabled = false;
      b.textContent = "📍 Venir me chercher ici (ma position)";
      toast("Position introuvable : cherchez l'adresse ou touchez la carte");
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
  );
});
$("#sTypes").addEventListener("click", (e) => {
  const b = e.target.closest(".s-type");
  if (!b) return;
  sType = b.dataset.type;
  renderTypes();
});

function showSpecial(scroll) {
  current = null;
  currentCat = "special";
  renderCats();
  renderRestos();
  $("#menu").hidden = true;
  $("#specialSection").hidden = false;
  // Pré-remplir si une course est déjà dans le panier
  const it = itemSpecial();
  if (it) {
    const s = it.special;
    sMode = s.mode || "achat";
    sType = s.type;
    const paie = document.querySelector(`input[name="sPaie"][value="${s.paie || "expediteur"}"]`);
    if (paie) paie.checked = true;
    $("#sQuoi").value = s.quoi;
    $("#sLieuNom").value = s.lieuNom;
    $("#sLieuAdr").value = s.lieuAdr || "";
    $("#sLieuTel").value = s.lieuTel || "";
    $("#sBudget").value = s.budget || "";
    pickPoint = s.lat != null ? { lat: s.lat, lng: s.lng } : null;
  }
  renderMode();
  setTimeout(initPickMap, 60);
  if (scroll) $("#specialSection").scrollIntoView({ behavior: "smooth" });
}

function initPickMap() {
  if (pickMap) { pickMap.invalidateSize(); return; }
  if (!window.L) {
    $("#pickMap").innerHTML = `<p class="loc-map-err">Carte indisponible (pas de connexion ?). Décrivez bien l'adresse du lieu.</p>`;
    return;
  }
  const c = pickPoint || CONFIG.depart;
  pickMap = L.map("pickMap", { scrollWheelZoom: false })
    .setView(c && c.lat != null ? [c.lat, c.lng] : [34.4, 9.6], c && c.lat != null ? 14 : 6);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(pickMap);
  pickMap.on("click", (e) => placerPick(e.latlng.lat, e.latlng.lng, false));
  if (pickPoint) placerPick(pickPoint.lat, pickPoint.lng, true);
}

function placerPick(lat, lng, centrer) {
  pickPoint = { lat: +(+lat).toFixed(6), lng: +(+lng).toFixed(6) };
  if (!pickMap) return;
  if (!pickMarker) {
    pickMarker = L.marker([lat, lng], { draggable: true }).addTo(pickMap);
    pickMarker.on("dragend", () => { const p = pickMarker.getLatLng(); placerPick(p.lat, p.lng, false); });
  } else pickMarker.setLatLng([lat, lng]);
  if (centrer) pickMap.setView([lat, lng], Math.max(pickMap.getZoom(), 16));
  $("#pickTip").textContent = "✓ Lieu de récupération placé. Déplacez le marqueur pour ajuster.";
  $("#pickTip").classList.add("ok");
}

async function chercherPick() {
  const q = $("#pickQuery").value.trim();
  if (q.length < 3) return;
  initPickMap();
  const ul = $("#pickResults");
  ul.hidden = false;
  ul.innerHTML = `<li class="muted">Recherche…</li>`;
  try {
    const url = "https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=tn&accept-language=fr&q=" + encodeURIComponent(q);
    const data = await (await fetch(url)).json();
    ul.innerHTML = data.length
      ? data.map((r) => `<li><button type="button" data-lat="${r.lat}" data-lng="${r.lon}">📍 ${r.display_name}</button></li>`).join("")
      : `<li class="muted">Aucun résultat. Touchez directement la carte.</li>`;
  } catch (e) {
    ul.innerHTML = `<li class="muted">Recherche impossible pour le moment. Touchez directement la carte.</li>`;
  }
}
$("#pickSearchBtn").addEventListener("click", chercherPick);
$("#pickQuery").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); chercherPick(); } });
$("#pickResults").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-lat]");
  if (!b) return;
  placerPick(b.dataset.lat, b.dataset.lng, true);
  $("#pickResults").hidden = true;
  if (!$("#sLieuAdr").value.trim()) $("#sLieuAdr").value = b.textContent.replace("📍", "").trim();
});

$("#sAdd").addEventListener("click", () => {
  const quoi = $("#sQuoi"), nom = $("#sLieuNom");
  if (!quoi.reportValidity() || !nom.reportValidity()) return;
  const sp = findResto("special");
  if (sp && !etatResto(sp).ouvert) { showClosedModal(sp); return; }

  // Une course spéciale est une commande à part (les boissons peuvent rester)
  const autres = cart.items.filter((c) => { const x = findResto(c.resto); return !(x && (x.libre || x.special)); });
  if (autres.length) {
    const r = findResto(autres[0].resto);
    if (!confirm(`Votre panier contient une commande « ${r ? r.nom : "restaurant"} ».\nUne livraison spéciale est une commande à part : ces plats seront retirés. Continuer ?`)) return;
  }
  const t = trouverType(sType);
  const envoi = sMode === "envoi";
  cart.items = cart.items.filter((c) => !autres.includes(c) && !c.special);
  cart.items.unshift({
    key: "special",
    resto: "special",
    nom: envoi ? `📤 Envoi : ${t.icone} ${t.nom}` : `${t.icone} Course ${t.nom}`,
    taille: "",
    prix: 0,
    qte: 1,
    special: {
      mode: sMode,
      paie: envoi ? document.querySelector('input[name="sPaie"]:checked').value : null,
      type: sType,
      quoi: quoi.value.trim(),
      lieuNom: nom.value.trim(),
      lieuAdr: $("#sLieuAdr").value.trim(),
      lieuTel: $("#sLieuTel").value.trim(),
      budget: !envoi && $("#sBudget").value ? +$("#sBudget").value : null,
      lat: pickPoint ? pickPoint.lat : null,
      lng: pickPoint ? pickPoint.lng : null,
    },
  });
  cart.resto = "special";
  save();
  renderCart();
  if (envoi) {
    // Un envoi va (presque toujours) à quelqu'un d'autre : on pré-sélectionne « Une autre personne »
    const autre = document.querySelector('input[name="pour"][value="autre"]');
    if (autre) { autre.checked = true; majPour(); }
    toast("📤 Envoi ajouté : indiquez maintenant où le livrer");
  } else {
    toast("📦 Course ajoutée : indiquez maintenant l'adresse de livraison");
  }
  openCart();
});

// Bouton « Modifier » de la course dans le panier
$("#cartItems").addEventListener("click", (e) => {
  if (e.target.closest("#editSpecial")) { closeCart(); showSpecial(true); }
});

// ---------- Petit message ----------
let toastTimer;
function toast(text) {
  const t = $("#toast");
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

// ---------- Démarrage ----------
renderCats();
renderRestos();
renderCart();
let dernier = null;
try { dernier = localStorage.getItem("souabni-resto"); } catch (e) {}
const depart = cart.items.length ? cart.resto : dernier;
if (itemSpecial()) showSpecial(false);
else if (depart && findResto(depart) && findResto(depart).menu.length) selectResto(depart, false, true);

// Mise à jour « ouvert / fermé » chaque minute
setInterval(() => {
  renderRestos();
  if (current && !$("#menu").hidden) renderBanner();
}, 60000);
