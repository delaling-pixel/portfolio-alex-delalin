/* Objectif Prévention 97.1 — scripts communs */
document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const ouvert = menu.classList.toggle("ouvert");
      burger.classList.toggle("ouvert", ouvert);
      burger.setAttribute("aria-expanded", ouvert);
    });
  }

  // Ombre de l'en-tête au défilement
  const entete = document.querySelector(".entete");
  const ombre = () => entete && entete.classList.toggle("defile", window.scrollY > 10);
  window.addEventListener("scroll", ombre, { passive: true });
  ombre();

  // Apparition des blocs au défilement
  const blocs = document.querySelectorAll(".apparait");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        obs.unobserve(e.target);
        // Une fois l'apparition finie, on libère le bloc pour les effets de survol
        setTimeout(() => e.target.classList.remove("apparait", "delai-1", "delai-2", "delai-3", "delai-4", "par-gauche", "par-droite", "par-zoom"), 1300);
      });
    }, { threshold: 0.15 });
    blocs.forEach((b) => obs.observe(b));
  } else {
    blocs.forEach((b) => b.classList.add("visible"));
  }

  // Compteurs animés (attribut data-cible)
  const compteurs = document.querySelectorAll("[data-cible]");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animer = (el) => {
    const cible = parseInt(el.dataset.cible, 10);
    if (reduit) { el.textContent = cible; return; }
    const debut = performance.now(), duree = 1400;
    const pas = (t) => {
      const p = Math.min((t - debut) / duree, 1);
      el.textContent = Math.round(cible * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  };
  if ("IntersectionObserver" in window) {
    const obsC = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => { if (e.isIntersecting) { animer(e.target); obsC.unobserve(e.target); } });
    }, { threshold: 0.6 });
    compteurs.forEach((c) => obsC.observe(c));
  } else {
    compteurs.forEach((c) => (c.textContent = c.dataset.cible));
  }

  // Filtre des formations (page formations.html)
  const filtres = document.querySelectorAll(".filtre");
  const cartes = document.querySelectorAll(".formation");
  filtres.forEach((f) => f.addEventListener("click", () => {
    filtres.forEach((x) => x.classList.remove("actif"));
    f.classList.add("actif");
    const cat = f.dataset.filtre;
    let n = 0;
    cartes.forEach((c) => {
      const montrer = cat === "tout" || c.dataset.cat === cat;
      c.classList.toggle("masquee", !montrer);
      c.classList.remove("entre");
      if (montrer) {
        void c.offsetWidth; // relance l'animation
        c.style.setProperty("--n", n++);
        c.classList.add("entre");
        setTimeout(() => c.classList.remove("entre"), 1400);
      }
    });
  }));

  // Année du pied de page
  document.querySelectorAll(".annee").forEach((a) => (a.textContent = new Date().getFullYear()));
});

// Bouton CV : s'il n'y a pas encore de fichier en ligne, afficher « CV sur demande »
document.addEventListener("DOMContentLoaded", () => {
  const cv = document.querySelector(".btn-cv");
  if (!cv || location.protocol === "file:") return;
  fetch(cv.getAttribute("href"), { method: "HEAD" }).then((r) => {
    if (!r.ok) { cv.removeAttribute("download"); cv.href = "contact.html"; cv.textContent = "CV disponible sur demande"; }
  }).catch(() => {});
});
