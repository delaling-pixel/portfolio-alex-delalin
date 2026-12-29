/* Effets visuels (voir effets.css). Rien ne bouge si le visiteur a demandé moins d'animations. */
document.addEventListener("DOMContentLoaded", () => {
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const souris = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Barre de lecture et bouton « retour en haut »
  const barre = document.createElement("div");
  barre.className = "progression";
  barre.setAttribute("aria-hidden", "true");
  const haut = document.createElement("button");
  haut.className = "retour-haut";
  haut.type = "button";
  haut.setAttribute("aria-label", "Revenir en haut de la page");
  haut.textContent = "↑";
  haut.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduit ? "auto" : "smooth" }));
  document.body.append(barre, haut);
  const defile = () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    barre.style.setProperty("--lu", total > 0 ? Math.min(scrollY / total, 1) : 0);
    haut.classList.toggle("montre", scrollY > 600);
  };
  addEventListener("scroll", defile, { passive: true });
  addEventListener("resize", defile);
  defile();

  if (reduit) return;

  // Titres découpés en mots
  document.querySelectorAll(".bandeau h1, .titre h2").forEach((t) => {
    if (t.children.length) return;
    const mots = t.textContent.trim().split(/ +/);
    t.textContent = "";
    mots.forEach((m, i) => {
      const s = document.createElement("span");
      s.className = "mot";
      s.style.setProperty("--i", i);
      s.textContent = m;
      t.append(s, i < mots.length - 1 ? " " : "");
    });
  });

  // Sens d'arrivée des blocs
  const sens = (sel, c) => document.querySelectorAll(sel).forEach((e) => e.classList.add(c));
  sens(".atouts > .apparait, .profil-visuel, .coordonnees, .cv-frise > li, .etape:nth-child(odd)", "par-gauche");
  sens(".liste-atouts > li, .profil-texte, .bloc-devis, .etape:nth-child(even)", "par-droite");
  sens(".domaine, .habil, .secteur, .competence, .chiffre", "par-zoom");

  if (!souris) return;

  // Cartes : inclinaison et lueur
  document.querySelectorAll(".domaine, .formation, .realisation, .outil, .habil, .competence, .info, .secteur, .engagement, .pilier").forEach((c) => {
    c.classList.add("incline");
    const h = document.createElement("i");
    h.className = "halo";
    h.setAttribute("aria-hidden", "true");
    c.append(h);
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--x", x + "px");
      c.style.setProperty("--y", y + "px");
      c.style.setProperty("--ry", ((x / r.width - .5) * 5).toFixed(2) + "deg");
      c.style.setProperty("--rx", ((.5 - y / r.height) * 5).toFixed(2) + "deg");
    });
  });

  // Bandeaux : le décor suit doucement la souris
  document.querySelectorAll(".hero, .bandeau").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5).toFixed(3));
      b.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    b.addEventListener("pointerleave", () => { b.style.setProperty("--mx", 0); b.style.setProperty("--my", 0); });
  });
});
