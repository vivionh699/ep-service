/* =====================================================================
   EP SERVICE : comportements du site. Aucune bibliothèque externe.
     1. Textes (lus dans js/donnees.js)
     2. En-tête et défilement
     3. Menu plein écran (téléphone)
     4. Accueil : vidéo, éclats, barre d'appel
     5. Animation d'ouverture : le logo s'assemble, l'écran se fend
   ===================================================================== */
(function () {
  "use strict";

  var D = window.EP || {};
  var racine = document.documentElement;
  var calme = racine.classList.contains("calme"); // le visiteur a demandé moins d'animations
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var EMPILE = "(max-width: 899px), (max-aspect-ratio: 6/5)"; // mise en page « téléphone » de l'accueil

  /* ---------- 1. Textes ----------
     Tout élément portant data-t="rubrique.cle" reçoit le texte correspondant de donnees.js. */
  function lire(chemin) {
    return chemin.split(".").reduce(function (o, c) { return o == null ? o : o[c]; }, D);
  }
  $$("[data-t]").forEach(function (el) {
    var v = lire(el.getAttribute("data-t"));
    if (typeof v === "string" && v !== el.textContent) el.textContent = v;
  });
  if (D.entreprise && D.entreprise.telephoneLien) {
    $$("[data-tel]").forEach(function (a) { a.setAttribute("href", "tel:" + D.entreprise.telephoneLien); });
  }

  /* ---------- 2. En-tête et défilement ---------- */
  var entete = $("#entete");
  var hero = $("#accueil");
  var heroVisible = true;
  var enAttente = false;

  function surDefilement() {
    enAttente = false;
    var y = window.scrollY || 0;
    if (entete) entete.classList.toggle("entete--plein", y > 24);
    if (hero && heroVisible && !calme) hero.style.setProperty("--defil", String(Math.round(y)));
  }
  window.addEventListener("scroll", function () {
    if (!enAttente) { enAttente = true; requestAnimationFrame(surDefilement); }
  }, { passive: true });
  surDefilement();

  /* ---------- 3. Menu plein écran ---------- */
  var boutonMenu = $("#bouton-menu");
  var volet = $("#volet-menu");

  function menuOuvert() { return racine.classList.contains("menu-ouvert"); }
  function basculeMenu(ouvrir) {
    if (!boutonMenu || !volet) return;
    if (ouvrir) { volet.hidden = false; void volet.offsetWidth; } // on l'affiche avant de lancer le volet
    racine.classList.toggle("menu-ouvert", ouvrir);
    boutonMenu.setAttribute("aria-expanded", ouvrir ? "true" : "false");
    $(".lecteur", boutonMenu).textContent = ouvrir ? "Fermer le menu" : "Ouvrir le menu";
    if (ouvrir) {
      var premier = $("a", volet);
      if (premier) premier.focus({ preventScroll: true });
    } else {
      setTimeout(function () { if (!menuOuvert()) volet.hidden = true; }, calme ? 0 : 560);
    }
  }
  if (boutonMenu && volet) {
    boutonMenu.addEventListener("click", function () { basculeMenu(!menuOuvert()); });
    volet.addEventListener("click", function (e) { if (e.target.closest("a")) basculeMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (!menuOuvert()) return;
      if (e.key === "Escape") { basculeMenu(false); boutonMenu.focus(); return; }
      if (e.key !== "Tab") return;
      // le clavier reste dans le menu tant qu'il est ouvert
      var cibles = [boutonMenu].concat($$("a", volet));
      var i = cibles.indexOf(document.activeElement);
      var suivant = e.shiftKey ? (i <= 0 ? cibles.length - 1 : i - 1) : (i === cibles.length - 1 ? 0 : i + 1);
      e.preventDefault();
      cibles[suivant].focus();
    });
    // si l'écran s'élargit (rotation, fenêtre agrandie), le menu se referme
    window.matchMedia("(min-width: 900px)").addEventListener("change", function (m) { if (m.matches && menuOuvert()) basculeMenu(false); });
  }

  /* ---------- 4. Accueil ---------- */
  var video = $("#hero-video");
  var videoLancee = false;

  // La vidéo n'est chargée qu'une fois l'accueil affiché : la page reste rapide.
  function lanceVideo() {
    if (!video || videoLancee || calme) return;
    if (navigator.connection && navigator.connection.saveData) return; // mode « économie de données » : image fixe
    videoLancee = true;
    video.src = video.getAttribute("data-src");
    video.addEventListener("loadedmetadata", function () { video.playbackRate = 0.8; }, { once: true });
    var lecture = video.play();
    if (lecture && lecture.catch) lecture.catch(function () {});
  }

  // Entrée de l'accueil (les mouvements sont décrits dans css/style.css, section 7)
  var entreeFaite = false;
  function entree(sansIntro) {
    if (entreeFaite) return;
    entreeFaite = true;
    if (sansIntro) racine.classList.add("sans-intro");
    racine.classList.add("joue");
    lanceVideo();
  }

  if (hero && "IntersectionObserver" in window) {
    // hors de l'écran, la vidéo se met en veille et les éclats ne sont plus recalculés
    new IntersectionObserver(function (e) {
      heroVisible = e[0].isIntersecting;
      if (!video || !videoLancee) return;
      if (heroVisible) { var l = video.play(); if (l && l.catch) l.catch(function () {}); } else video.pause();
    }).observe(hero);

    // barre d'appel du téléphone : elle apparaît dès que les boutons de l'accueil sortent de l'écran
    var barre = $("#barre-appel"), actions = $("#hero-actions");
    if (barre && actions) {
      new IntersectionObserver(function (e) { barre.classList.toggle("visible", !e[0].isIntersecting); }).observe(actions);
    }
  }

  // Les éclats suivent légèrement la souris (ordinateur seulement)
  if (hero && !calme && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var vx = 0, vy = 0, cx = 0, cy = 0, boucle = null;
    var pas = function () {
      cx += (vx - cx) * 0.08; cy += (vy - cy) * 0.08;
      hero.style.setProperty("--mx", cx.toFixed(3));
      hero.style.setProperty("--my", cy.toFixed(3));
      boucle = (Math.abs(vx - cx) > 0.002 || Math.abs(vy - cy) > 0.002) ? requestAnimationFrame(pas) : null;
    };
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      vx = (e.clientX - r.left) / r.width * 2 - 1;
      vy = (e.clientY - r.top) / r.height * 2 - 1;
      if (!boucle) boucle = requestAnimationFrame(pas);
    }, { passive: true });
  }

  /* ---------- 5. Animation d'ouverture ----------
     Déroulé (environ 2 secondes) :
       0 ms      les briques se posent (du bas vers le haut), la feuille pousse (de la base vers la pointe)
       300 ms    les éclats et les petites feuilles arrivent de la droite
       480 ms    « EP SERVICE » se dévoile
       1150 ms   le filet vert se trace le long de la coupe
       1350 ms   les deux volets s'écartent, le logo rejoint l'en-tête, l'accueil entre
     Un clic, une touche ou un défilement passe l'animation. Rien n'est bloqué pendant ce temps. */
  function ouverture() {
    var boite = $("#intro");
    var plan = window.EP_LOGO;
    if (!boite) return entree(true);
    if (!racine.classList.contains("intro-a-jouer") || !plan || !boite.animate) { boite.remove(); return entree(true); }

    racine.classList.add("intro-active");
    var emb = $("#intro-embleme"), entier = $("#intro-entier"), mot = $("#intro-mot"), trait = $("#intro-trait");
    var voletA = $("#intro-volet-a"), voletB = $("#intro-volet-b"), cible = $("#marque-embleme");
    var anims = [], minuteries = [], termine = false, passe = false;
    var haute = (window.devicePixelRatio || 1) > 1.4;
    var urlCorps = "medias/logo/corps" + (haute ? "@2x" : "") + ".webp";
    var urlTout = "medias/logo/embleme.webp";
    var VIVE = "cubic-bezier(.16,1,.3,1)";

    // -- Géométrie de la coupe : la même que celle de l'accueil, pour que les volets s'ouvrent exactement dessus
    var L = racine.clientWidth, Hv = window.innerHeight;
    var Hh = hero ? hero.getBoundingClientRect().height : Hv;
    var empile = window.matchMedia(EMPILE).matches;
    var px = function (pts) { return "polygon(" + pts.map(function (p) { return p[0].toFixed(1) + "px " + p[1].toFixed(1) + "px"; }).join(",") + ")"; };
    var traitDebut, traitFin, normale;
    if (empile) {
      // hauteurs de la coupe, lues dans la feuille de style (--coupe-g, --coupe-d)
      var reglages = hero ? getComputedStyle(hero) : null;
      var pg = reglages ? parseFloat(reglages.getPropertyValue("--coupe-g")) : NaN, pd = reglages ? parseFloat(reglages.getPropertyValue("--coupe-d")) : NaN;
      var yg = (isNaN(pg) ? 49 : pg) / 100 * Hh, yd = (isNaN(pd) ? 31 : pd) / 100 * Hh, bas = Math.max(Hh, Hv) + 4;
      voletA.style.clipPath = px([[0, 0], [L, 0], [L, yd + 2], [0, yg + 2]]); // 2 px de recouvrement : aucun liseré entre les volets
      voletB.style.clipPath = px([[0, yg], [L, yd], [L, bas], [0, bas]]);
      traitDebut = px([[0, yg], [0, yg], [0, yg + 10], [0, yg + 10]]);
      traitFin = px([[0, yg], [L, yd], [L, yd + 10], [0, yg + 10]]);
      normale = [yd - yg, -L];
    } else {
      // mêmes réglages que l'accueil : --part-video et --tan, lus dans css/style.css
      var regl = getComputedStyle(racine);
      var part = parseFloat(regl.getPropertyValue("--part-video")) || 0.36, tan = parseFloat(regl.getPropertyValue("--tan")) || 0.34;
      var xb = part * L, xh = xb + tan * Hh;
      // la coupe est prolongée jusqu'en bas de la fenêtre (l'accueil est un peu moins haut que l'écran)
      var yBas = Math.max(Hh, Hv) + 4, xBas = xh - tan * yBas;
      voletA.style.clipPath = px([[0, 0], [xh + 2, 0], [xBas + 2, yBas], [0, yBas]]); // 2 px de recouvrement : aucun liseré entre les volets
      voletB.style.clipPath = px([[xh, 0], [L + 4, 0], [L + 4, yBas], [xBas, yBas]]);
      traitDebut = px([[xb, Hh], [xb + 14, Hh], [xb + 14, Hh], [xb, Hh]]);
      traitFin = px([[xh, 0], [xh + 14, 0], [xb + 14, Hh], [xb, Hh]]);
      normale = [-Hh, -(xh - xb)];
    }
    var longueur = Math.hypot(normale[0], normale[1]);
    var course = Math.hypot(L, Hv) * 1.05; // distance parcourue par chaque volet
    normale = [normale[0] / longueur * course, normale[1] / longueur * course];

    // -- Les morceaux du logo
    var graine = 7;
    var alea = function () { graine = (graine * 16807) % 2147483647; return graine / 2147483647; }; // hasard reproductible
    var ralenti = function (x) { return 1 - (1 - x) * (1 - x); }; // les écarts se resserrent vers la fin
    var groupes = { f: [], b: [], e: [] };
    plan.morceaux.forEach(function (m) {
      var el = document.createElement("i");
      el.className = "morceau";
      el.style.clipPath = "polygon(" + m.p + ")";
      el.style.transformOrigin = m.c[0] + "% " + m.c[1] + "%";
      el.style.backgroundImage = "url(" + (m.t.charAt(0) === "e" ? urlTout : urlCorps) + ")";
      emb.insertBefore(el, entier);
      groupes[m.t.charAt(0)].push(el);
    });

    function anime(el, images, delai, duree, courbe) {
      var a = el.animate(images, { delay: delai, duration: duree, easing: courbe || VIVE, fill: "both" });
      anims.push(a);
      return a;
    }
    function plusTard(fn, ms) { minuteries.push(setTimeout(fn, ms)); }

    function joue() {
      if (termine || passe) return;
      var t = emb.getBoundingClientRect().width; // taille de l'emblème à l'écran : les trajets en dépendent

      groupes.b.forEach(function (el, i) { // briques : elles arrivent de la droite et se posent, rang après rang
        var dx = t * (0.5 + alea() * 0.55), dy = t * (alea() * 0.5 - 0.12), r = alea() * 50 - 25;
        anime(el, [
          { opacity: 0, transform: "translate(" + dx + "px," + dy + "px) rotate(" + r + "deg)" },
          { opacity: 1, offset: 0.35 },
          { opacity: 1, transform: "none" }
        ], 40 + 340 * ralenti(i / (groupes.b.length - 1)), 500);
      });
      groupes.f.forEach(function (el, i) { // feuille : elle pousse de la base vers la pointe
        anime(el, [
          { opacity: 0, transform: "translate(" + (-t * 0.28) + "px," + (t * 0.2) + "px) rotate(-14deg) scale(.55)" },
          { opacity: 1, offset: 0.4 },
          { opacity: 1, transform: "none" }
        ], 90 + 300 * ralenti(i / (groupes.f.length - 1)), 580);
      });
      groupes.e.forEach(function (el, i) { // éclats et petites feuilles : ils arrivent de loin en tournant
        var dx = t * (1.1 + alea() * 0.9), dy = t * (alea() * 1.2 - 0.7), r = (alea() < 0.5 ? -1 : 1) * (120 + alea() * 160);
        anime(el, [
          { opacity: 0, transform: "translate(" + dx + "px," + dy + "px) rotate(" + r + "deg) scale(.6)" },
          { opacity: 1, offset: 0.3 },
          { opacity: 1, transform: "none" }
        ], 300 + 300 * ralenti(i / (groupes.e.length - 1)), 600, "cubic-bezier(.2,1.15,.35,1)");
      });
      anime(mot, [
        { opacity: 0, clipPath: "inset(0 100% 0 0)", transform: "translateX(-14px)" },
        { opacity: 1, clipPath: "inset(0 0 0 0)", transform: "none" }
      ], 480, 520);

      plusTard(function () { emb.classList.add("assemble"); }, 1210); // le logo est complet : une seule image prend le relais
      plusTard(function () { anime(trait, [{ clipPath: traitDebut }, { clipPath: traitFin }], 0, 340); }, 1150);
      plusTard(fend, 1350);
    }

    function fend() {
      if (termine || passe) return;
      emb.classList.add("assemble");
      var COUPE = "cubic-bezier(.76,0,.24,1)";
      anime(voletA, [{ transform: "none" }, { transform: "translate(" + normale[0] + "px," + normale[1] + "px)" }], 0, 880, COUPE);
      anime(voletB, [{ transform: "none" }, { transform: "translate(" + (-normale[0]) + "px," + (-normale[1]) + "px)" }], 0, 880, COUPE);
      anime(mot, [{ opacity: 1 }, { opacity: 0 }], 0, 220, "ease-out");
      // le logo rejoint sa place dans l'en-tête
      var a = emb.getBoundingClientRect(), b = cible ? cible.getBoundingClientRect() : null;
      var vol = b && b.width
        ? anime(emb, [{ transform: "none" }, { transform: "translate(" + (b.left - a.left) + "px," + (b.top - a.top) + "px) scale(" + (b.width / a.width) + ")" }], 0, 760, COUPE)
        : anime(emb, [{ opacity: 1 }, { opacity: 0 }], 0, 300, "ease-out");
      plusTard(function () { entree(false); }, 120);
      vol.finished.then(function () { plusTard(fin, 130); }, function () {});
    }

    function fin() {
      if (termine) return;
      termine = true;
      minuteries.forEach(clearTimeout);
      racine.classList.add("intro-finie");
      racine.classList.remove("intro-active");
      boite.remove();
      ecoutes(false);
      try { sessionStorage.setItem("ep-intro", "1"); } catch (e) {}
      entree(false);
    }

    // Passer l'animation : un clic, une touche, la molette ou un glissement du doigt
    function passer() {
      if (termine || passe) return;
      passe = true;
      minuteries.forEach(clearTimeout);
      anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
      var fondu = boite.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease-out", fill: "forwards" });
      entree(false);
      fondu.finished.then(fin, fin);
    }
    function ecoutes(poser) {
      var action = poser ? "addEventListener" : "removeEventListener";
      boite[action]("pointerdown", passer);
      window[action]("keydown", passer);
      window[action]("wheel", passer, { passive: true });
      window[action]("touchmove", passer, { passive: true });
    }
    ecoutes(true);

    // On attend que les deux images du logo soient prêtes (une seconde au plus), sinon on passe directement à l'accueil.
    function charge(url) {
      return new Promise(function (ok, echec) {
        var img = new Image();
        img.onload = function () { (img.decode ? img.decode() : Promise.resolve()).then(ok, ok); };
        img.onerror = echec;
        img.src = url;
      });
    }
    var delai = new Promise(function (_, echec) { setTimeout(echec, 1200); });
    Promise.race([Promise.all([charge(urlCorps), charge(urlTout)]), delai]).then(function () {
      requestAnimationFrame(joue);
    }, passer);
  }

  ouverture();
})();
