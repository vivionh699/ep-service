/* =====================================================================
   EP SERVICE : contenu des sections et interactions de la page d'accueil.
   Les textes viennent de js/donnees.js ; ce fichier les met en page.
     1. Outils                      6. Apparitions au défilement, parallaxe, menu actif
     2. Bandeau défilant            7. Formulaire de contact (WhatsApp ou e-mail)
     3. Services                    8. Données pour les moteurs de recherche
     4. Réalisations et visionneuse
     5. Méthode, zone, questions, horaires, pied de page
   ===================================================================== */
(function () {
  "use strict";

  var D = window.EP || {};
  var racine = document.documentElement;
  var calme = racine.classList.contains("calme");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 1. Outils ---------- */
  // Protège un texte avant de l'insérer dans la page
  function h(texte) {
    return String(texte == null ? "" : texte).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  // Un texte marqué [À COMPLÉTER] est mis en évidence
  function riche(texte) {
    return h(texte).replace(/\[À COMPLÉTER[^\]]*\]/g, function (m) { return '<mark class="a-completer">' + m + "</mark>"; });
  }
  var ECLATS = "medias/eclats/";
  // les feuilles sont des dessins (.svg), les briques et le béton des rendus 3D (.webp)
  function eclat(nom) { return ECLATS + nom + (nom.indexOf("feuille") === 0 ? ".svg" : ".webp"); }
  var PHOTOS = "medias/photos/";

  // Balise <img> adaptée : plusieurs tailles si elles existent (fichiers nom-480.webp, nom-800.webp...), sinon le fichier tel quel
  function image(p, tailles, classe, eager) {
    var src, srcset = "";
    if (p.tailles && p.tailles.length) {
      src = PHOTOS + p.fichier + "-" + p.tailles[Math.min(1, p.tailles.length - 1)] + ".webp";
      srcset = p.tailles.map(function (t) {
        var reel = Math.min(t, p.largeur || t); // une image plus petite que la taille visée garde sa vraie largeur
        return PHOTOS + p.fichier + "-" + t + ".webp " + reel + "w";
      }).join(", ");
    } else {
      src = PHOTOS + p.fichier;
    }
    return "<img" + (classe ? ' class="' + classe + '"' : "") + ' src="' + h(src) + '"' +
      (srcset ? ' srcset="' + h(srcset) + '" sizes="' + h(tailles) + '"' : "") +
      (p.largeur && p.hauteur ? ' width="' + p.largeur + '" height="' + p.hauteur + '"' : "") +
      ' alt="' + h(p.alt || "") + '" decoding="async"' + (eager ? "" : ' loading="lazy"') + ">";
  }

  /* ---------- 2. Bandeau défilant ---------- */
  (function () {
    var boite = $("#bandeau");
    if (!boite || !D.services) return;
    var separateurs = ["brique-1", "feuille-1", "brique-4", "feuille-3", "brique-7", "feuille-5"]; // une brique, une feuille, en alternance
    var groupe = "";
    for (var tour = 0; tour < 2; tour++) {
      D.services.liste.forEach(function (s, i) {
        groupe += "<span>" + h(s.nom) + '</span><img src="' + eclat(separateurs[(tour * 5 + i) % separateurs.length]) + '" alt="" loading="lazy" decoding="async">';
      });
    }
    boite.innerHTML = '<div class="bandeau-piste"><div class="bandeau-groupe">' + groupe + '</div><div class="bandeau-groupe">' + groupe + "</div></div>";
  })();

  /* ---------- 3. Services ---------- */
  // Compositions de briques et de feuilles, pour les prestations qui n'ont pas encore de photo.
  // e : nom de l'éclat (dossier medias/eclats) ; x, y : position en % ; t : largeur en rem ; r : rotation ; v : amplitude du déplacement au défilement.
  var COMPOSITIONS = {
    briques: [
      { e: "brique-2", x: 46, y: 12, t: 7.4, r: -8, v: 1 }, { e: "brique-4", x: 13, y: 38, t: 6.4, r: 14, v: 0.7 },
      { e: "brique-7", x: 60, y: 50, t: 5, r: -20, v: 1.4 }, { e: "brique-1", x: 28, y: 8, t: 4.2, r: 22, v: 0.5 },
      { e: "gris-2", x: 5, y: 14, t: 3.4, r: -30, v: 0.9 }, { e: "gris-1", x: 30, y: 60, t: 6.6, r: 6, v: 1.7, flou: 1 },
      { e: "brique-5", x: 74, y: 20, t: 3, r: 40, v: 0.4 }, { e: "brique-8", x: 8, y: 72, t: 3.6, r: -12, v: 1.1 },
      { e: "gris-4", x: 54, y: 30, t: 2.6, r: 60, v: 0.6 }, { e: "brique-3", x: 44, y: 70, t: 4.4, r: -35, v: 1.2 }
    ],
    gravats: [
      { e: "gris-3", x: 5, y: 68, t: 3.6, r: 10, v: 1.2 }, { e: "brique-8", x: 18, y: 54, t: 2.6, r: -25, v: 1.6 },
      { e: "gris-2", x: 27, y: 68, t: 3, r: 30, v: 1.9 }, { e: "brique-4", x: 35, y: 36, t: 5.8, r: -10, v: 2.3 },
      { e: "gris-4", x: 50, y: 52, t: 2.8, r: 18, v: 2.6 }, { e: "brique-2", x: 55, y: 10, t: 7, r: 8, v: 3 },
      { e: "brique-1", x: 80, y: 6, t: 3.8, r: -16, v: 3.4 }, { e: "gris-1", x: 6, y: 20, t: 5.4, r: -6, v: 0.8, flou: 1 },
      { e: "brique-6", x: 68, y: 44, t: 3.2, r: 35, v: 2.9 }
    ],
    feuilles: [
      { e: "feuille-3", x: 48, y: 4, t: 5.4, r: -35, v: 1 }, { e: "feuille-1", x: 14, y: 22, t: 4.4, r: 28, v: 1.5 },
      { e: "feuille-5", x: 66, y: 40, t: 3.4, r: -70, v: 0.7 }, { e: "feuille-2", x: 32, y: 50, t: 2.8, r: 50, v: 1.9 },
      { e: "feuille-4", x: 8, y: 4, t: 1.9, r: -50, v: 0.5 }, { e: "feuille-6", x: 3, y: 48, t: 4, r: 80, v: 2.3, flou: 1 },
      { e: "feuille-1", x: 80, y: 6, t: 2.2, r: 15, v: 1.2 }, { e: "feuille-3", x: 40, y: 30, t: 2.4, r: -110, v: 0.9 },
      { e: "feuille-2", x: 56, y: 62, t: 2, r: 130, v: 1.4 }, { e: "feuille-5", x: 26, y: 2, t: 2.5, r: 100, v: 1.1 }
    ]
  };


  (function () {
    var boite = $("#liste-services");
    if (!boite || !D.services) return;
    boite.innerHTML = D.services.liste.map(function (s) {
      var visuel;
      var entier = s.visuel === "photo" && s.photo && s.photo.format === "entier"; // la photo est montrée en entier, dans un cadre à ses proportions
      if (s.visuel === "photo" && s.photo) {
        var ratio = entier && s.photo.largeur && s.photo.hauteur ? (s.photo.largeur / s.photo.hauteur).toFixed(4) : "";
        visuel = '<figure class="prestation-visuel prestation-visuel--photo"' + (entier ? ' style="--ratio:' + ratio + '"' : " data-parallaxe") + '><div class="prestation-cadre" style="--cadrage:' + h(s.photo.cadrage || "50% 50%") + '">' +
          image(s.photo, entier ? "(max-width: 899px) 90vw, 36vw" : "(max-width: 899px) 100vw, 42vw") + '</div><i class="prestation-nervure" aria-hidden="true"></i></figure>';
      } else {
        var eclats = (COMPOSITIONS[s.visuel] || COMPOSITIONS.briques).map(function (d) {
          return '<img class="debris' + (d.flou ? " debris--flou" : "") + '" src="' + eclat(d.e) + '" alt="" loading="lazy" decoding="async" style="--x:' + d.x + "%;--y:" + d.y + "%;--t:" + d.t + "rem;--r:" + d.r + "deg;--v:" + d.v + '">';
        }).join("");
        visuel = '<div class="prestation-visuel prestation-visuel--' + h(s.visuel) + '" data-parallaxe aria-hidden="true"><div class="prestation-cadre">' +
          (s.mot ? '<span class="filigrane">' + h(s.mot) + "</span>" : "") + eclats + '</div><i class="prestation-nervure"></i></div>';
      }
      return '<article class="prestation' + (entier ? " prestation--entier" : "") + ' voir" id="' + h(s.id) + '">' + visuel +
        '<div class="prestation-texte apparait">' +
        '<h3 class="prestation-nom">' + h(s.nom) + "</h3>" +
        '<p class="prestation-accroche">' + h(s.accroche) + "</p>" +
        '<p class="prestation-corps">' + riche(s.texte) + "</p>" +
        '<ul class="points">' + s.points.map(function (p) { return "<li>" + h(p) + "</li>"; }).join("") + "</ul>" +
        '<a class="btn btn-trait" href="#contact" data-devis data-prestation="' + h(s.id) + '">' + h(s.bouton) + "</a>" +
        "</div></article>";
    }).join("");
  })();

  /* ---------- 4. Réalisations et visionneuse ---------- */
  (function () {
    var R = D.realisations, grille = $("#galerie"), barre = $("#filtres"), dialogue = $("#visionneuse");
    if (!R || !grille) return;
    var filtreActif = "tout";
    var nomCategorie = {};
    R.filtres.forEach(function (f) { nomCategorie[f.id] = f.nom; });

    grille.innerHTML = R.liste.map(function (m, i) {
      var vignette = m.type === "video" ? { fichier: m.affiche, tailles: m.tailles, largeur: m.largeur, hauteur: m.hauteur, alt: m.alt } : m;
      return '<button class="tuile" type="button" data-i="' + i + '" data-cat="' + h(m.categorie) + '" aria-label="Ouvrir en grand : ' + h(m.legende) + '">' +
        image(vignette, "(max-width: 700px) 62vw, (max-width: 899px) 50vw, 25vw") +
        (m.type === "video" ? '<span class="tuile-lecture" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>' : "") +
        '<span class="tuile-bas"><span class="tuile-legende">' + h(m.legende) + '</span><span class="tuile-cat">' + h(nomCategorie[m.categorie] || "") + "</span></span></button>";
    }).join("");
    var tuiles = $$(".tuile", grille);

    // Filtres
    if (barre) {
      barre.innerHTML = R.filtres.map(function (f) {
        var n = f.id === "tout" ? R.liste.length : R.liste.filter(function (m) { return m.categorie === f.id; }).length;
        return '<button class="filtre" type="button" data-filtre="' + h(f.id) + '" aria-pressed="' + (f.id === "tout") + '">' + h(f.nom) + ' <span class="filtre-compte">' + n + "</span></button>";
      }).join("");
      barre.addEventListener("click", function (e) {
        var b = e.target.closest(".filtre");
        if (!b || b.getAttribute("aria-pressed") === "true") return;
        filtreActif = b.getAttribute("data-filtre");
        $$(".filtre", barre).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var applique = function () {
          tuiles.forEach(function (t) { t.hidden = filtreActif !== "tout" && t.getAttribute("data-cat") !== filtreActif; });
          grille.classList.remove("change");
        };
        if (calme) return applique();
        grille.classList.add("change"); // la grille s'efface, change, puis revient : un seul mouvement
        setTimeout(applique, 200);
      });
    }

    // Visionneuse plein écran (élément <dialog> : la touche Échap et le retour du focus sont gérés par le navigateur)
    if (!dialogue || !dialogue.showModal) return;
    var scene = $("#visionneuse-scene"), legende = $("#visionneuse-legende"), compte = $("#visionneuse-compte");
    var courant = 0, visibles = [];

    function montre(n) {
      courant = (n + visibles.length) % visibles.length;
      var m = R.liste[visibles[courant]];
      if (m.type === "video") {
        scene.innerHTML = '<video src="medias/video/' + h(m.fichier) + '.mp4" poster="' + PHOTOS + h(m.affiche) + "-" + m.tailles[m.tailles.length - 1] + '.webp" controls loop muted playsinline' + (calme ? "" : " autoplay") + ' aria-label="' + h(m.alt) + '"></video>';
      } else {
        scene.innerHTML = image(m, "100vw", "", true);
      }
      legende.textContent = m.legende;
      compte.textContent = (courant + 1) + " / " + visibles.length;
      var seul = visibles.length < 2;
      $("#visionneuse-prec").hidden = seul; $("#visionneuse-suiv").hidden = seul;
    }
    grille.addEventListener("click", function (e) {
      var t = e.target.closest(".tuile");
      if (!t) return;
      visibles = tuiles.filter(function (x) { return !x.hidden; }).map(function (x) { return Number(x.getAttribute("data-i")); });
      dialogue.showModal();
      montre(visibles.indexOf(Number(t.getAttribute("data-i"))));
    });
    $("#visionneuse-prec").addEventListener("click", function () { montre(courant - 1); });
    $("#visionneuse-suiv").addEventListener("click", function () { montre(courant + 1); });
    $("#visionneuse-fermer").addEventListener("click", function () { dialogue.close(); });
    dialogue.addEventListener("close", function () { scene.innerHTML = ""; }); // arrête la vidéo
    dialogue.addEventListener("click", function (e) { if (e.target === dialogue || e.target === scene) dialogue.close(); });
    dialogue.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") montre(courant - 1);
      if (e.key === "ArrowRight") montre(courant + 1);
    });
    // Glissement du doigt : image suivante ou précédente
    var departX = null;
    scene.addEventListener("pointerdown", function (e) { departX = e.clientX; });
    scene.addEventListener("pointerup", function (e) {
      if (departX === null) return;
      var dx = e.clientX - departX; departX = null;
      if (Math.abs(dx) > 50 && visibles.length > 1) montre(courant + (dx < 0 ? 1 : -1));
    });
  })();

  /* ---------- 5. Méthode, zone, questions, horaires, pied de page ---------- */
  (function () {
    var etapes = $("#etapes");
    if (etapes && D.methode) {
      etapes.innerHTML = D.methode.etapes.map(function (e, i) {
        return '<li class="etape" style="--i:' + i + '"><span class="etape-numero" aria-hidden="true">' + (i + 1) + '</span><h3 class="etape-nom">' + h(e.nom) + "</h3><p>" + riche(e.texte) + "</p></li>";
      }).join("");
    }

    var communes = $("#communes");
    if (communes && D.zone) communes.innerHTML = D.zone.communes.map(function (c) { return "<li>" + h(c) + "</li>"; }).join("");

    // Repère « EP SERVICE » sur la carte : sa position vient de js/carte-reperes.js
    var repere = $("#carte-repere"), carte = window.EP_CARTE;
    if (repere && carte) {
      var base = carte.reperes.filter(function (r) { return r.base; })[0];
      if (base) { repere.style.left = base.x + "%"; repere.style.top = base.y + "%"; }
    }

    var faq = $("#faq-liste");
    if (faq && D.faq) {
      faq.innerHTML = D.faq.liste.map(function (f) {
        return '<details class="question"><summary>' + h(f.q) + '<i aria-hidden="true"></i></summary><p>' + riche(f.r) + "</p></details>";
      }).join("");
    }

    var horaires = $("#horaires");
    if (horaires && D.entreprise && D.entreprise.horairesDetail) {
      horaires.innerHTML = D.entreprise.horairesDetail.map(function (l) { return "<dt>" + h(l.jours) + "</dt><dd>" + h(l.heures) + "</dd>"; }).join("");
    }

    if (D.entreprise) {
      $$('a[href^="mailto:"]').forEach(function (a) { a.setAttribute("href", "mailto:" + D.entreprise.email); });
      var numero = String(D.entreprise.whatsapp || D.entreprise.telephoneLien || "").replace(/\D/g, "");
      $$("[data-whatsapp]").forEach(function (a) { a.setAttribute("href", "https://wa.me/" + numero); });
    }

    var pied = $("#pied-prestations");
    if (pied && D.services) {
      pied.insertAdjacentHTML("beforeend", D.services.liste.map(function (s) { return '<a href="#' + h(s.id) + '">' + h(s.nom) + "</a>"; }).join(""));
    }
  })();

  /* ---------- 6. Apparitions au défilement, parallaxe, menu actif ---------- */
  (function () {
    var blocs = $$(".voir");
    if (calme || !("IntersectionObserver" in window)) {
      blocs.forEach(function (b) { b.classList.add("vu"); });
    } else {
      // Un bloc apparaît une seule fois, quand il entre dans l'écran
      var vue = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add("vu");
          vue.unobserve(e.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      blocs.forEach(function (b) { vue.observe(b); });
    }

  })();

  // Parallaxe : --p vaut 0 quand le bloc est au milieu de l'écran, positif en dessous, négatif au-dessus
  (function () {
    var mobiles = $$("[data-parallaxe]");
    if (calme || !mobiles.length || !("IntersectionObserver" in window)) return;
    var actifs = [], attente = false;
    function calcule() {
      attente = false;
      var hv = window.innerHeight;
      // on lit d'abord toutes les positions, puis on écrit : le navigateur ne recalcule la page qu'une fois
      var valeurs = actifs.map(function (el) { var r = el.getBoundingClientRect(); return ((r.top + r.height / 2 - hv / 2) / hv).toFixed(3); });
      actifs.forEach(function (el, i) { el.style.setProperty("--p", valeurs[i]); });
    }
    var veille = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        var i = actifs.indexOf(e.target);
        if (e.isIntersecting && i < 0) actifs.push(e.target);
        if (!e.isIntersecting && i >= 0) actifs.splice(i, 1);
      });
      calcule();
    }, { rootMargin: "10% 0px 10% 0px" });
    mobiles.forEach(function (m) { veille.observe(m); });
    window.addEventListener("scroll", function () { if (!attente && actifs.length) { attente = true; requestAnimationFrame(calcule); } }, { passive: true });
    window.addEventListener("resize", calcule);
  })();

  // Menu : la rubrique affichée à l'écran est soulignée
  (function () {
    var liens = $$('.menu a[href^="#"]');
    if (!liens.length || !("IntersectionObserver" in window)) return;
    var parId = {};
    liens.forEach(function (a) { parId[a.getAttribute("href").slice(1)] = a; });
    var veille = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        var lien = parId[e.target.id];
        if (!lien) return;
        if (e.isIntersecting) {
          liens.forEach(function (a) { a.removeAttribute("aria-current"); });
          lien.setAttribute("aria-current", "true");
        } else if (lien.getAttribute("aria-current")) {
          lien.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(parId).forEach(function (id) { var s = document.getElementById(id); if (s) veille.observe(s); });
  })();

  /* ---------- 7. Formulaire de contact ----------
     Le site n'a pas de serveur : une fois la demande vérifiée, le formulaire ouvre WhatsApp ou la messagerie
     du visiteur avec le message déjà rédigé. C'est le visiteur qui appuie sur « Envoyer ».
     Numéro WhatsApp et adresse e-mail : js/donnees.js (entreprise.whatsapp, entreprise.email). */
  (function () {
    var form = $("#formulaire");
    if (!form) return;
    var E = D.entreprise || {}, C = D.contact || {};
    var resultat = $("#resultat"), alerte = $("#form-alerte");
    var champsDevis = $$(".pour-devis", form), select = $("#f-prestation");
    var dejaTente = false;

    // Liste des prestations
    if (select && D.services) {
      select.insertAdjacentHTML("beforeend", D.services.liste.map(function (s) { return '<option value="' + h(s.id) + '">' + h(s.nom) + "</option>"; }).join("") +
        '<option value="plusieurs">Plusieurs prestations</option>');
    }
    // La date souhaitée ne peut pas être dans le passé
    var date = $("#f-date"), aujourdhui = new Date();
    var iso = aujourdhui.getFullYear() + "-" + String(aujourdhui.getMonth() + 1).padStart(2, "0") + "-" + String(aujourdhui.getDate()).padStart(2, "0");
    if (date) date.min = iso;

    function type() { return form.elements.type.value; }
    function regleType() {
      var devis = type() === "devis";
      champsDevis.forEach(function (c) {
        c.hidden = !devis;
        $$("input, select", c).forEach(function (el) { el.disabled = !devis; });
      });
      $('label[for="f-message"]', form).textContent = devis ? "Décrivez le chantier" : "Votre question";
      if (dejaTente) valideTout(false);
    }
    function choisitType(valeur, prestation) {
      $$('input[name="type"]', form).forEach(function (r) { r.checked = r.value === valeur; });
      regleType();
      if (prestation && select) select.value = prestation;
    }
    $$('input[name="type"]', form).forEach(function (r) { r.addEventListener("change", regleType); });

    // « Demander un devis » (partout sur le site) présélectionne le devis, et la prestation si le bouton en porte une
    document.addEventListener("click", function (e) {
      var lien = e.target.closest("[data-devis], [data-renseignement]");
      if (!lien) return;
      if (lien.hasAttribute("data-devis")) choisitType("devis", lien.getAttribute("data-prestation"));
      else choisitType("renseignement");
      if (resultat && !resultat.hidden) recommence();
    });

    // Règles de chaque champ : renvoie un message d'erreur, ou "" si tout va bien
    var REGLES = {
      nom: function (v) { return v.trim().length < 2 ? "Indiquez votre nom." : ""; },
      prenom: function (v) { return v.trim().length < 2 ? "Indiquez votre prénom." : ""; },
      telephone: function (v) {
        var n = v.replace(/[\s.\-()]/g, "");
        if (!n) return "Indiquez un numéro de téléphone pour être rappelé.";
        return /^(?:0[1-9]\d{8}|(?:\+33|0033)[1-9]\d{8})$/.test(n) ? "" : "Ce numéro semble incomplet. Exemple : 06 12 34 56 78.";
      },
      email: function (v) {
        if (!v.trim()) return "";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Cette adresse e-mail semble incomplète. Exemple : nom@exemple.fr. Vous pouvez aussi laisser ce champ vide.";
      },
      prestation: function (v) { return type() === "devis" && !v ? "Choisissez la prestation concernée." : ""; },
      ville: function (v) { return type() === "devis" && v.trim().length < 2 ? "Indiquez la ville du chantier." : ""; },
      date: function (v) { return type() === "devis" && v && v < iso ? "Choisissez une date à partir d'aujourd'hui, ou laissez ce champ vide." : ""; },
      message: function (v) {
        if (v.trim().length >= 10) return "";
        return type() === "devis" ? "Décrivez le chantier en quelques mots (10 caractères au minimum)." : "Écrivez votre question (10 caractères au minimum).";
      },
      consentement: function (v, el) { return el.checked ? "" : "Cochez cette case pour autoriser EP SERVICE à vous répondre."; }
    };

    function valide(nom) {
      var el = form.elements[nom];
      if (!el || el.disabled) return "";
      var message = REGLES[nom](el.value || "", el);
      var zone = $("#e-" + nom);
      if (message) { el.setAttribute("aria-invalid", "true"); zone.textContent = message; zone.hidden = false; }
      else { el.removeAttribute("aria-invalid"); zone.textContent = ""; zone.hidden = true; }
      return message;
    }
    function valideTout(avecFocus) {
      var fautifs = Object.keys(REGLES).filter(function (n) { return valide(n); });
      if (fautifs.length) {
        alerte.textContent = fautifs.length === 1 ? "Un champ est à corriger avant l'envoi." : fautifs.length + " champs sont à corriger avant l'envoi.";
        alerte.hidden = false;
        if (avecFocus) form.elements[fautifs[0]].focus();
      } else {
        alerte.hidden = true;
      }
      return !fautifs.length;
    }
    // Après une première tentative, chaque champ se corrige au fil de la saisie
    Object.keys(REGLES).forEach(function (nom) {
      var el = form.elements[nom];
      if (!el) return;
      ["input", "change", "blur"].forEach(function (evt) { el.addEventListener(evt, function () { if (dejaTente) { valide(nom); if (!alerte.hidden) valideTout(false); } }); });
    });

    // Ouvre une adresse (WhatsApp ou messagerie) comme le ferait un clic sur un lien
    function ouvre(adresse, nouvelOnglet) {
      var a = document.createElement("a");
      a.href = adresse;
      if (nouvelOnglet) { a.target = "_blank"; a.rel = "noopener"; }
      a.hidden = true;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    // Rédige le message à partir des champs, puis ouvre WhatsApp ou la messagerie
    function envoie(canal) {
      var v = function (n) { var el = form.elements[n]; return el && !el.disabled ? (el.value || "").trim() : ""; };
      var devis = type() === "devis";
      var photos = devis && form.elements.photos && form.elements.photos.checked;
      var recap = [["Type de demande", devis ? "Demande de devis" : "Renseignement"]];
      var lignes = ["Bonjour " + (E.nom || "") + ",", "", devis ? "Je souhaite un devis." : "J'ai une question."];
      var objet = devis ? "Demande de devis" : "Renseignement";

      if (devis) {
        var option = select.options[select.selectedIndex], prestation = option ? option.textContent : "";
        lignes.push("Prestation : " + prestation, "Ville du chantier : " + v("ville"));
        recap.push(["Prestation", prestation], ["Ville", v("ville")]);
        objet += " : " + prestation + " à " + v("ville");
        if (v("date")) {
          var jour = new Date(v("date") + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
          lignes.push("Date souhaitée : " + jour); recap.push(["Date souhaitée", jour]);
        }
        if (photos) { lignes.push("Photos : je les joins à ce message."); recap.push(["Photos", "À joindre avant l'envoi"]); }
      }
      lignes.push("", v("message"), "", v("prenom") + " " + v("nom"), "Téléphone : " + v("telephone"));
      if (v("email")) lignes.push("E-mail : " + v("email"));
      recap.push(["Message", v("message")], ["Nom", v("prenom") + " " + v("nom")], ["Téléphone", v("telephone")]);
      if (v("email")) recap.push(["E-mail", v("email")]);

      var texte = lignes.join("\n");
      var numero = String(E.whatsapp || E.telephoneLien || "").replace(/\D/g, "");
      var adresseWhatsapp = "https://wa.me/" + numero + "?text=" + encodeURIComponent(texte);
      var adresseEmail = "mailto:" + (E.email || "") + "?subject=" + encodeURIComponent(objet + " (site " + (E.nom || "") + ")") + "&body=" + encodeURIComponent(texte);

      // Écran de confirmation, avec de quoi rouvrir l'application ou changer de moyen d'envoi
      var parWhatsapp = canal !== "email";
      $("#resultat-texte").textContent = parWhatsapp ? (C.pretWhatsapp || "") : (C.pretEmail || "");
      $("#resultat-photos").hidden = !photos;
      $("#resultat-recap").innerHTML = recap.map(function (l) { return "<dt>" + h(l[0]) + "</dt><dd>" + h(l[1]) + "</dd>"; }).join("");
      var lienW = $("#resultat-whatsapp"), lienE = $("#resultat-email");
      lienW.href = adresseWhatsapp; lienE.href = adresseEmail;
      lienW.textContent = parWhatsapp ? "Rouvrir WhatsApp" : "Envoyer plutôt par WhatsApp";
      lienE.textContent = parWhatsapp ? "Envoyer plutôt par e-mail" : "Rouvrir ma messagerie";
      form.hidden = true;
      resultat.hidden = false;
      resultat.focus({ preventScroll: true });
      resultat.scrollIntoView({ block: "nearest", behavior: calme ? "auto" : "smooth" });

      ouvre(parWhatsapp ? adresseWhatsapp : adresseEmail, parWhatsapp);
    }
    function recommence() {
      form.reset(); dejaTente = false;
      $$(".erreur", form).forEach(function (e) { e.hidden = true; e.textContent = ""; });
      $$("[aria-invalid]", form).forEach(function (e) { e.removeAttribute("aria-invalid"); });
      alerte.hidden = true;
      resultat.hidden = true; form.hidden = false;
      regleType();
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      dejaTente = true;
      // le bouton utilisé indique le moyen d'envoi : WhatsApp (par défaut) ou e-mail
      var canal = e.submitter && e.submitter.value === "email" ? "email" : "whatsapp";
      if (valideTout(true)) envoie(canal);
    });
    var rejouer = $("#bouton-recommencer");
    if (rejouer) rejouer.addEventListener("click", function () { recommence(); $("#f-nom").focus(); });
    regleType();
  })();

  /* ---------- 8. Données pour les moteurs de recherche (schema.org) ----------
     Construites à partir de donnees.js : une seule source pour le nom, l'adresse, le téléphone et les horaires. */
  (function () {
    var E = D.entreprise;
    if (!E) return;
    var enLigne = E.adresseSite && E.adresseSite.indexOf("[") < 0 ? E.adresseSite.replace(/\/$/, "") : "";
    var fiche = {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      name: E.nom,
      description: D.pied ? D.pied.texte : "",
      telephone: E.telephoneLien,
      email: E.email,
      founder: { "@type": "Person", name: E.responsable },
      address: { "@type": "PostalAddress", streetAddress: E.rue, postalCode: E.codePostal, addressLocality: E.ville, addressRegion: "Auvergne-Rhône-Alpes", addressCountry: "FR" },
      areaServed: (D.zone ? D.zone.communes : [E.ville]).map(function (c) { return { "@type": "City", name: c }; }),
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: E.ouverture.jours, opens: E.ouverture.de, closes: E.ouverture.a }],
      hasOfferCatalog: {
        "@type": "OfferCatalog", name: "Prestations",
        itemListElement: (D.services ? D.services.liste : []).map(function (s) { return { "@type": "Offer", itemOffered: { "@type": "Service", name: s.nom, description: s.texte } }; })
      }
    };
    if (enLigne) { fiche.url = enLigne + "/"; fiche.image = enLigne + "/medias/partage.jpg"; fiche.logo = enLigne + "/medias/logo/favicon-512.png"; }
    var blocs = [fiche];
    if (D.faq) {
      var reponses = D.faq.liste.filter(function (f) { return f.r.indexOf("[À COMPLÉTER") < 0; });
      blocs.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: reponses.map(function (f) { return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } }; }) });
    }
    blocs.forEach(function (b) {
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(b);
      document.head.appendChild(s);
    });
  })();
})();
