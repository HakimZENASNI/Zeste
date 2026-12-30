/* Animations et contenu. Pour changer les textes, plats et horaires : infos.js */
{
  const I = window.INFOS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const doux = t => t * t * (3 - 2 * t);
  const cree = (tag, classe, texte) => {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texte != null) e.textContent = texte;
    return e;
  };
  const photo = (url, params) => url + (url.includes('images.unsplash.com') ? (url.includes('?') ? '&' : '?') + params : '');
  const image = (url, params, alt = '') => {
    const m = new Image();
    m.loading = 'lazy'; m.decoding = 'async'; m.alt = alt; m.src = photo(url, params);
    return m;
  };
  const icone = id => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#' + id); s.append(u); s.setAttribute('aria-hidden', 'true');
    return s;
  };
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const souris = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ================= Contenu ================= */
  document.title = I.nom + ', restaurant';
  $$('[data-nom]').forEach(e => e.textContent = I.nom);
  $$('.marque').forEach(e => e.style.textTransform = 'uppercase');
  $('[data-phrase]').textContent = I.phrase;
  $('[data-annee]').textContent = new Date().getFullYear();
  $('[data-adresse]').append(I.adresse[0], cree('br'), I.adresse[1]);
  $('[data-plan]').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(I.nom + ' ' + I.adresse.join(' '));
  $('[data-tel]').textContent = I.telephone;
  $('[data-tel]').href = 'tel:' + I.telephone.replace(/\s/g, '');
  $('[data-email]').textContent = I.email;
  $('[data-email]').href = 'mailto:' + I.email;
  $$('[data-instagram], [data-plan]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-instagram]').forEach(a => a.href = I.instagram);

  // enseigne découpée en lettres
  $$('[data-lettres]').forEach(e => {
    const lettres = [...I.nom];
    e.textContent = '';
    if (e.tagName === 'H1') e.setAttribute('aria-label', I.nom);
    e.style.setProperty('--n', Math.max(4, lettres.length));
    lettres.forEach((l, i) => {
      const o = cree('span', 'lettre'), s = cree('span', '', l === ' ' ? '\u00a0' : l);
      o.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i);
      o.append(s); e.append(o);
    });
  });

  // titres découpés en mots
  const decoupe = h => {
    const mots = h.textContent.trim().split(/\s+/);
    h.textContent = '';
    mots.forEach((m, i) => {
      const o = cree('span', 'masque'), s = cree('span', '', m);
      s.style.setProperty('--i', i);
      o.append(s); h.append(o, ' ');
    });
  };
  $$('[data-titre]').forEach(decoupe);

  // bandeau
  const groupe = () => {
    const g = cree('div', 'bandeau-groupe');
    ['Cuisine de saison', 'Citron pressé', 'Feu vif', 'Produits du marché'].forEach(t => g.append(cree('span', '', t), icone('rondelle')));
    return g;
  };
  $('.bandeau-piste').append(groupe(), groupe(), groupe(), groupe());

  // manifeste : un span par mot, les images comptent comme un mot
  const manifeste = $('.manifeste-texte');
  [...manifeste.childNodes].forEach(n => {
    if (n.nodeType !== 3) return;
    const f = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(m => f.append(m.trim() ? cree('span', '', m) : m));
    n.replaceWith(f);
  });
  const motsManifeste = [...manifeste.children];

  // signatures
  I.signatures.forEach((p, i) => {
    const a = cree('article', 'plat'), ph = cree('a', 'plat-photo'), b = cree('div', 'plat-bande');
    a.style.setProperty('--c', i % 3);
    ph.href = '#reserver'; ph.tabIndex = -1; ph.setAttribute('aria-hidden', 'true');
    b.append(cree('span', '', p.texte), cree('b', '', p.prix));
    ph.append(image(p.photo, 'w=900&h=1125&fit=crop&q=75'), b);
    const lien = cree('a', 'fleche', 'Réserver'); lien.href = '#reserver'; lien.append(icone('fleche'));
    a.append(ph, cree('h3', '', p.nom), lien);
    $('#grille').append(a);
  });

  // assiettes qui roulent
  const textesRoule = [], assiettes = [], jauges = [];
  I.assiettes.forEach(p => {
    const t = cree('div', 'roule-texte'), h = cree('h2', '', p.nom), c = cree('a', 'cta');
    c.href = '#reserver'; c.append(cree('span', '', 'Réserver')); c.dataset.aimant = '';
    t.append(h, cree('p', '', p.texte), cree('span', 'prix', p.prix), c);
    $('.roule-textes').append(t); textesRoule.push(t);
    const m = image(p.photo, 'w=1100&q=80'); m.loading = 'eager';
    $('.roule-assiettes').append(m); assiettes.push(m);
    const j = cree('i'); $('.roule-jauge').append(j); jauges.push(j);
  });

  // carte et onglets
  const plats = $('#plats'), onglets = $('.onglets'), rubriques = Object.keys(I.carte);
  const montre = k => {
    plats.textContent = '';
    I.carte[k].forEach((p, i) => {
      const l = cree('article', 'ligne');
      l.style.setProperty('--i', i); l.dataset.photo = p.photo;
      l.append(cree('h3', '', p.nom), cree('b', '', p.prix), cree('p', '', p.texte));
      plats.append(l);
    });
    [...onglets.children].forEach(b => {
      const oui = b.textContent === k;
      b.setAttribute('aria-selected', oui); b.tabIndex = oui ? 0 : -1;
      if (oui) plats.setAttribute('aria-labelledby', b.id);
    });
  };
  rubriques.forEach((k, i) => {
    const b = cree('button', '', k);
    b.type = 'button'; b.id = 'onglet-' + i; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'plats');
    b.onclick = () => montre(k);
    onglets.append(b);
  });
  onglets.onkeydown = e => {
    const s = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!s) return;
    e.preventDefault();
    const b = onglets.children[([...onglets.children].indexOf(document.activeElement) + s + rubriques.length) % rubriques.length];
    b.focus(); b.click();
  };
  montre(rubriques[1] || rubriques[0]);

  // galerie
  const piste = $('.galerie-piste');
  I.galerie.forEach(g => {
    if (g.mot) return piste.append(cree('span', 'mot', g.mot));
    const f = cree('figure', 'cadre ' + (g.format === 'large' ? 'large-f' : 'haut-f'));
    f.append(image(g.photo, g.format === 'large' ? 'w=1500&q=75' : 'w=1000&q=75', g.alt));
    piste.append(f);
  });
  const cadres = $$('.cadre', piste);

  // horaires : getDay() commence le dimanche, la liste le lundi
  const indexJour = d => (d.getDay() + 6) % 7;
  I.horaires.forEach((h, i) => {
    const tr = cree('tr', i === indexJour(new Date()) ? 'jour-j' : '');
    const th = cree('th', '', h.jour); th.scope = 'row';
    tr.append(th);
    if (!h.midi && !h.soir) { const td = cree('td', '', 'Fermé'); td.colSpan = 2; tr.append(td); }
    else tr.append(cree('td', '', h.midi || 'Fermé'), cree('td', '', h.soir || 'Fermé'));
    $('#horaires tbody').append(tr);
  });

  /* ================= Réservation ================= */
  const MOIS_MAX = 6, COUVERTS_MAX = 12; // jusqu'où on peut réserver
  const form = $('#formulaire'), champDate = $('#date'), grille = $('#jours'), noteJour = $('#note-jour');
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const lit = s => new Date(s + 'T12:00');
  const dit = (d, o) => d.toLocaleDateString('fr-FR', o);
  const enH = h => h.replace(':', 'h');
  const serviceDe = h => I.creneaux.midi.includes(h) ? 'midi' : 'soir';
  const auj = lit(iso(new Date()));
  const premier = (d, n = 0) => new Date(d.getFullYear(), d.getMonth() + n, 1, 12);

  // créneaux encore réservables pour un jour donné
  const libres = d => {
    if (d < auj) return [];
    const h = I.horaires[indexJour(d)], n = new Date(), estAuj = iso(d) === iso(n);
    return ['midi', 'soir'].flatMap(s => h[s] ? I.creneaux[s] : []).filter(c => {
      const [hh, mm] = c.split(':');
      return !estAuj || +hh * 60 + +mm > n.getHours() * 60 + n.getMinutes();
    });
  };

  /* --- grands chiffres --- */
  const choix = { jour: null, heure: null };
  const gros = (el, texte, etat = '') => {
    el.className = 'gros ' + etat;
    if (el.dataset.v === texte) return;
    const avant = parseInt(el.dataset.v), sens = parseInt(texte) < avant ? -1 : 1;
    el.dataset.v = texte; el.textContent = '';
    [...texte].forEach((c, i) => {
      const s = cree('span', '', c);
      s.style.setProperty('--i', i); s.style.setProperty('--sens', sens);
      el.append(s);
    });
  };
  const voitJour = (d, etat) => {
    gros($('#gros-jour'), d ? String(d.getDate()) : '00', d ? etat : 'vide');
    $('#legende-jour').textContent = d ? dit(d, { month: 'long', year: 'numeric' }) + ', ' + dit(d, { weekday: 'long' }) : 'Choisissez un jour';
  };
  const voitHeure = (h, etat) => {
    gros($('#gros-heure'), h ? enH(h) : '00h00', h ? etat : 'vide');
    $('#legende-heure').textContent = h ? 'au service du ' + serviceDe(h) : 'Choisissez une heure';
  };
  const voitCouverts = () => {
    const n = +$('#couverts').value;
    gros($('#gros-couverts'), String(n)); $('#legende-couverts').textContent = n > 1 ? 'personnes' : 'personne';
  };
  const voitChoix = () => { voitJour(choix.jour); voitHeure(choix.heure); };
  const resume = () => {
    const n = $('#couverts').value;
    $('#resume').textContent = `Table pour ${n}` + (choix.jour ? `, ${dit(choix.jour, { weekday: 'long', day: 'numeric', month: 'long' })}` : '') + (choix.heure ? `, ${enH(choix.heure)}` : '');
  };

  /* --- créneaux --- */
  for (const s of ['midi', 'soir']) {
    const bloc = cree('div', 'service'), rang = cree('div');
    bloc.append(cree('p', '', s === 'midi' ? 'Le midi' : 'Le soir'), rang);
    for (const h of I.creneaux[s]) {
      const l = cree('label'), r = cree('input');
      r.type = 'radio'; r.name = 'heure'; r.value = h; r.required = true;
      r.onchange = () => { choix.heure = h; voitHeure(h); resume(); };
      if (souris) {
        l.onpointerenter = () => { if (!r.disabled && !choix.heure) voitHeure(h, 'fantome'); };
        l.onpointerleave = () => voitHeure(choix.heure);
      }
      l.append(r, cree('span', '', enH(h))); rang.append(l);
    }
    $('#creneaux').append(bloc);
  }
  const radios = $$('#creneaux input');

  /* --- calendrier --- */
  let jourUn = auj;
  for (let i = 0; i < 60 && !libres(jourUn).length; i++) jourUn = new Date(jourUn.getTime() + 864e5);
  const moisMin = premier(jourUn), moisMax = premier(auj, MOIS_MAX);
  let mois = moisMin;
  const cases = () => $$('.case:not(:disabled)', grille);
  const rendMois = (sens = 1) => {
    $('#mois').textContent = dit(mois, { month: 'long', year: 'numeric' });
    $('#mois-avant').disabled = mois <= moisMin; $('#mois-apres').disabled = mois >= moisMax;
    grille.textContent = ''; grille.style.setProperty('--sens', sens);
    const total = new Date(mois.getFullYear(), mois.getMonth() + 1, 0).getDate();
    for (let n = 1; n <= total; n++) {
      const d = new Date(mois.getFullYear(), mois.getMonth(), n, 12), c = cree('button', 'case'), s = cree('span', '', n);
      c.type = 'button'; c.dataset.d = iso(d); c.disabled = !libres(d).length; c.tabIndex = -1;
      c.setAttribute('aria-label', dit(d, { weekday: 'long', day: 'numeric', month: 'long' }));
      c.setAttribute('aria-pressed', !!choix.jour && iso(choix.jour) === iso(d));
      if (iso(d) === iso(auj)) { c.classList.add('auj'); c.setAttribute('aria-current', 'date'); }
      if (n === 1) c.style.gridColumnStart = indexJour(d) + 1;
      s.style.setProperty('--i', n); c.append(s); grille.append(c);
    }
    const entree = $('[aria-pressed=true]', grille) || cases()[0];
    if (entree) entree.tabIndex = 0;
  };
  const tourne = n => {
    const m = premier(mois, n);
    if (m < moisMin || m > moisMax) return false;
    mois = m; rendMois(n); return true;
  };
  $('#mois-avant').onclick = () => tourne(-1);
  $('#mois-apres').onclick = () => tourne(1);

  const prendJour = d => {
    choix.jour = d; champDate.value = iso(d);
    $$('.case', grille).forEach(c => {
      const oui = c.dataset.d === iso(d);
      c.setAttribute('aria-pressed', oui); c.tabIndex = oui ? 0 : -1;
    });
    const l = libres(d), h = I.horaires[indexJour(d)], nom = h.jour.toLowerCase();
    radios.forEach(r => { r.disabled = !l.includes(r.value); if (r.disabled) r.checked = false; });
    if (choix.heure && !l.includes(choix.heure)) choix.heure = null;
    noteJour.textContent = !h.midi ? `Le ${nom}, nous ouvrons seulement le soir.` : !h.soir ? `Le ${nom}, nous ouvrons seulement le midi.` : '';
    voitChoix(); resume();
  };
  grille.onclick = e => { const c = e.target.closest('.case'); if (c && !c.disabled) prendJour(lit(c.dataset.d)); };
  if (souris) {
    grille.addEventListener('pointerover', e => {
      const c = e.target.closest('.case');
      if (c && !c.disabled && !choix.jour) voitJour(lit(c.dataset.d), 'fantome');
    });
    grille.addEventListener('pointerleave', () => voitJour(choix.jour));
  }
  // flèches du clavier : jour suivant ou semaine suivante, en sautant les jours fermés
  grille.onkeydown = e => {
    const pas = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key];
    if (!pas || !document.activeElement.dataset.d) return;
    e.preventDefault();
    const d = lit(document.activeElement.dataset.d);
    for (let i = 0; i < 40; i++) {
      d.setDate(d.getDate() + pas);
      if (d < moisMin || d >= premier(moisMax, 1)) return;
      if (libres(d).length) break;
    }
    if (d.getMonth() !== mois.getMonth()) { mois = premier(d); rendMois(Math.sign(pas)); }
    const c = $(`[data-d="${iso(d)}"]`, grille);
    if (!c || c.disabled) return;
    $$('.case', grille).forEach(x => x.tabIndex = -1);
    c.tabIndex = 0; c.focus();
  };

  $$('.compteur button').forEach(b => b.onclick = () => {
    const c = $('#couverts');
    c.value = borne(+c.value + +b.dataset.pas, 1, COUVERTS_MAX);
    voitCouverts(); resume();
  });
  rendMois(); voitCouverts(); voitChoix();

  form.onsubmit = e => {
    e.preventDefault();
    if (!choix.jour) {
      noteJour.textContent = 'Choisissez un jour dans le calendrier.';
      $('.case[tabindex="0"]', grille)?.focus();
      return;
    }
    const d = new FormData(form), n = +d.get('couverts');
    const jour = dit(choix.jour, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const heure = enH(d.get('heure'));
    const pers = n > 1 ? n + ' personnes' : '1 personne';
    const corps = `Bonjour,\n\nJe souhaite réserver une table pour ${pers}, le ${jour} à ${heure}.\n\nNom : ${d.get('nom')}\nTéléphone : ${d.get('tel')}\n\nMerci.`;
    location.href = `mailto:${I.email}?subject=${encodeURIComponent(`Réservation, ${jour} à ${heure}, ${pers}`)}&body=${encodeURIComponent(corps)}`;
    $('#note-envoi').textContent = `Votre messagerie s’ouvre : il ne reste qu’à envoyer le message. Rien ne s’ouvre ? Appelez-nous au ${I.telephone}.`;
  };

  /* --- curseur de démonstration ---
     Il montre le geste (un jour, puis une heure) sans rien remplir dans le formulaire.
     Il s'efface dès que le visiteur prend la main. */
  if (!calme) {
    const agenda = $('#agenda'), demo = $('#demo'), demoY = $('.demo-y');
    const TOURS = 4;
    let jeton = 0, tours = 0, dernierJour = '', pris = false, visible = false, reprise;
    const nettoie = () => {
      $$('.essai, .vise', agenda).forEach(x => x.classList.remove('essai', 'vise'));
      demo.classList.remove('la', 'clic');
      voitChoix();
    };
    const arrete = () => { if (!jeton) return; jeton = 0; nettoie(); };
    const joue = async () => {
      if (jeton || pris || !visible || tours >= TOURS) return;
      const moi = jeton = Math.random();
      const attend = ms => new Promise((ok, non) => setTimeout(() => jeton === moi ? ok() : non(moi), ms));
      const place = (x, y) => { demo.style.transform = `translateX(${x}px)`; demoY.style.transform = `translateY(${y}px)`; };
      const vers = async el => {
        const r = el.getBoundingClientRect(), a = agenda.getBoundingClientRect();
        place(r.left - a.left + r.width * .62, r.top - a.top + r.height * .62);
        await attend(980);
      };
      const clique = async () => {
        demo.classList.add('clic'); await attend(170);
        setTimeout(() => demo.classList.remove('clic'), 400);
      };
      try {
        place(agenda.offsetWidth * .5, agenda.offsetHeight * .5);
        await attend(60); demo.classList.add('la'); await attend(500);
        while (tours < TOURS) {
          // un tour sur deux, ou s'il reste peu de jours, il tourne la page du mois
          if (tours % 2 || cases().length < 6) {
            const b = tours % 4 === 3 ? $('#mois-avant') : $('#mois-apres');
            if (!b.disabled) { await vers(b); await clique(); tourne(b.id === 'mois-avant' ? -1 : 1); await attend(500); }
          }
          const c = cases().filter(x => x.textContent !== dernierJour), jour = c[Math.floor((.25 + .6 * Math.random()) * c.length)], d = lit(jour.dataset.d);
          dernierJour = jour.textContent;
          await vers(jour); jour.classList.add('vise'); voitJour(d, 'fantome');
          await attend(260); await clique();
          jour.classList.replace('vise', 'essai'); voitJour(d);
          await attend(650);
          const l = libres(d), soir = l.filter(h => serviceDe(h) === 'soir'), pool = soir.length && tours % 3 !== 2 ? soir : l;
          const h = pool[Math.floor(Math.random() * pool.length)], creneau = radios.find(r => r.value === h).parentElement;
          await vers(creneau); creneau.classList.add('vise'); voitHeure(h, 'fantome');
          await attend(220); await clique();
          creneau.classList.replace('vise', 'essai'); voitHeure(h);
          await attend(2200);
          tours++;
          jour.classList.remove('essai'); creneau.classList.remove('essai'); voitChoix();
          await attend(350);
        }
        jeton = 0; nettoie();
      } catch (e) { if (e !== moi) throw e; }
    };
    new IntersectionObserver(es => {
      visible = es[es.length - 1].isIntersecting;
      if (visible) joue(); else arrete();
    }, { threshold: .45 }).observe($('#calendrier'));
    // le visiteur agit : la démonstration s'arrête pour de bon
    for (const t of ['pointerdown', 'keydown', 'focusin']) agenda.addEventListener(t, () => { pris = true; arrete(); }, true);
    // il survole seulement : elle s'efface, puis reprend s'il repart sans rien choisir
    let chemin = 0;
    agenda.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      chemin += Math.abs(e.movementX) + Math.abs(e.movementY);
      if (chemin > 24) { clearTimeout(reprise); arrete(); }
    });
    agenda.addEventListener('pointerleave', () => { chemin = 0; clearTimeout(reprise); reprise = setTimeout(joue, 2500); });
  }

  /* ================= Menu mobile et navigation ================= */
  const burger = $('.burger'), menu = $('#menu-mobile'), nav = $('#nav');
  const bascule = o => {
    menu.classList.toggle('ouvert', o); menu.inert = !o; nav.classList.remove('cachee');
    burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu');
    document.body.style.overflow = o ? 'hidden' : '';
  };
  $$('a', menu).forEach((a, i) => { a.style.setProperty('--i', i); a.onclick = () => bascule(false); });
  burger.onclick = () => bascule(!menu.classList.contains('ouvert'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('ouvert')) { bascule(false); burger.focus(); } });
  matchMedia('(min-width: 1121px)').onchange = () => bascule(false);

  const liens = $$('.nav-liens a'), cadreNav = $('.nav-cadre');
  const poseCadre = a => { cadreNav.style.width = a.offsetWidth + 'px'; cadreNav.style.transform = `translateX(${a.offsetLeft}px)`; };
  const actif = () => $('.nav-liens .actif') || liens[0];
  liens.forEach(a => { a.onpointerenter = () => poseCadre(a); a.onfocus = () => poseCadre(a); });
  $('.nav-liens').onpointerleave = () => poseCadre(actif());
  const sections = liens.map(a => $(a.getAttribute('href')));

  /* ================= Apparitions au scroll ================= */
  const veille = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('vu'); veille.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  $$('[data-r], [data-titre], .plat').forEach(e => veille.observe(e));
  // tout en bas de page : sans la marge de 12 %, que la signature n'atteindrait jamais
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { es[0].target.classList.add('vu'); o.disconnect(); } }, { threshold: .6 }).observe($('#signature'));

  /* ================= Moteur de scroll ================= */
  let hautPage = 1, vh = innerHeight, vw = innerWidth, sy = scrollY, dernier = scrollY, vitesse = 0;
  const scenes = [];
  // fn reçoit l'avancement 0..1 ; "epingle" = pendant que la scène est fixe, "passe" = de l'entrée à la sortie, "fond" = de l'entrée au bas de la page
  const scene = (el, mode, fn) => scenes.push({ el, mode, fn, p: -1 });
  const mesure = () => {
    vh = innerHeight; vw = innerWidth;
    if (!calme) $('.galerie').style.height = vh + Math.max(0, piste.scrollWidth - vw) + 'px';
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect();
      s.haut = r.top + scrollY; s.h = r.height; s.p = -1;
    }
    hautPage = document.documentElement.scrollHeight;
    poseCadre(actif());
  };

  /* --- accueil : la bougie --- */
  const hero = $('.hero'), allumee = $('.allumee'), flamme = $('.flamme'), lettresHero = $$('.hero .lettre'), piedHero = $('.hero-pied');
  const b = { x: vw * .5, y: vh * .42, cx: vw * .5, cy: vh * .42, main: 0, r: 0, incl: 0 };
  let pHero = 0;
  if (souris) $('.hero-scene').addEventListener('pointermove', e => { b.cx = e.clientX; b.cy = e.clientY; b.main = performance.now(); });
  const bougie = t => {
    if (pHero >= 1) return;
    if (!b.main || t - b.main > 6000) { // personne ne la tient : elle se promène seule
      b.cx = vw * (.5 + .24 * Math.sin(t / 2100)); b.cy = vh * (.4 + .1 * Math.sin(t / 1300));
    }
    const ax = b.x;
    b.x += (b.cx - b.x) * .09; b.y += (b.cy - b.y) * .09;
    b.incl += (borne((b.x - ax) * -2.2, -38, 38) - b.incl) * .12;
    const vacille = 1 + .035 * Math.sin(t / 97) + .025 * Math.sin(t / 41);
    const base = Math.max(vw * .27, vh * .42), plein = Math.hypot(vw, vh) * 2.6;
    b.r += (base * vacille + (plein - base) * doux(borne(pHero * 1.35)) - b.r) * .1;
    const st = allumee.style;
    st.setProperty('--r', b.r.toFixed(0) + 'px'); st.setProperty('--x', b.x.toFixed(1) + 'px'); st.setProperty('--y', b.y.toFixed(1) + 'px');
    const taille = borne(1 - pHero * 1.6);
    flamme.style.transform = `translate(${b.x}px, ${b.y}px) rotate(${b.incl}deg) scale(${taille * (1 + .05 * Math.sin(t / 83))}, ${taille * vacille})`;
  };

  /* --- lettres qui s'épaississent près du curseur --- */
  const enseignes = $$('.enseigne').map(e => ({ e, l: $$('.lettre', e).map(o => ({ o, w: 400, c: 400, pose: 400 })) }));
  const verrouille = () => enseignes.forEach(({ l }) => { // largeur fixe : le mot ne bouge pas quand la graisse change
    l.forEach(x => { x.o.style.width = ''; x.o.style.fontWeight = 640; });
    const larg = l.map(x => x.o.getBoundingClientRect().width / parseFloat(getComputedStyle(x.o).fontSize));
    l.forEach((x, i) => { x.o.style.width = larg[i].toFixed(3) + 'em'; x.o.style.fontWeight = x.pose; });
  });
  if (souris && !calme) {
    addEventListener('pointermove', e => enseignes.forEach(({ e: el, l }) => {
      const r = el.getBoundingClientRect();
      const loin = e.clientY < r.top - 260 || e.clientY > r.bottom + 260;
      l.forEach(x => {
        if (loin) { x.c = 400; return; }
        const q = x.o.getBoundingClientRect();
        const d = Math.hypot(e.clientX - q.left - q.width / 2, (e.clientY - q.top - q.height / 2) * .8);
        x.c = 300 + 500 * doux(borne(1 - d / (vw * .28)));
      });
    }), { passive: true });
  }
  const graisse = () => enseignes.forEach(({ l }) => l.forEach(x => {
    x.w += (x.c - x.w) * .12;
    if (Math.abs(x.w - x.pose) > 3) { x.pose = Math.round(x.w); x.o.style.fontWeight = x.pose; }
  }));

  /* --- bandeau : accélère et penche avec le scroll --- */
  const pisteBandeau = $('.bandeau-piste'), rondelles = $$('.bandeau svg');
  let xBandeau = 0, angle = 0;
  const bandeau = dt => {
    const l = pisteBandeau.firstElementChild.offsetWidth, d = (.07 * dt) + vitesse * .55;
    xBandeau = ((xBandeau - d) % l - l) % l; angle -= d * 1.4;
    pisteBandeau.style.transform = `translateX(${xBandeau}px) skewX(${borne(vitesse * -.5, -14, 14)}deg)`;
    rondelles.forEach(r => r.style.transform = `rotate(${angle}deg)`);
  };

  if (!calme) {
    scene(hero, 'epingle', p => {
      pHero = p;
      lettresHero.forEach((l, i) => l.style.transform = `translateY(${-doux(borne(p * 1.25 - i * .06)) * 1.15 * vh}px)`);
      piedHero.style.transform = `translateY(${p * 160}px)`; piedHero.style.opacity = 1 - borne(p * 3);
      piedHero.style.visibility = p > .34 ? 'hidden' : '';
      const z = `scale(${1.12 - p * .12})`;
      $$('.hero-photo').forEach(e => e.style.transform = z);
    });

    scene($('.manifeste'), 'epingle', p => {
      const n = motsManifeste.length, tete = p * 1.15 * (n + 5);
      motsManifeste.forEach((m, i) => {
        const k = borne((tete - i) / 5);
        if (m.tagName === 'IMG') m.style.clipPath = `inset(0 ${(1 - doux(k)) * 100}% 0 0)`;
        else m.style.opacity = .16 + .84 * k;
      });
    });

    $$('.plat').forEach((e, i) => {
      const lent = [0, 110, 45][i % 3];
      scene(e.parentElement, 'passe', p => { e.style.transform = vw > 860 ? `translateY(${(.5 - p) * lent}px)` : ''; });
    });

    scene($('.roule'), 'epingle', p => {
      const n = assiettes.length, petit = vw <= 860;
      const D = petit ? Math.min(vw * .86, vh * .5) : Math.min(vh * .84, vw * .5);
      const repos = petit ? vw / 2 : vw * .72, y = petit ? vh - D - 48 : (vh - D) / 2 + 12;
      // chaque assiette se pose, attend, puis repart
      const brut = p * n - .5, k = Math.floor(brut);
      const t = borne(k + doux(borne((brut - k - .22) / .56)), 0, n - 1);
      const pas = Math.max(repos, vw - repos) + D / 2 + 60;
      assiettes.forEach((m, i) => {
        const x = repos + (i - t) * pas, visible = x > -D && x < vw + D;
        m.style.visibility = visible ? '' : 'hidden';
        if (!visible) return;
        m.style.width = m.style.height = D + 'px';
        m.style.transform = `translate(${x - D / 2}px, ${y}px) rotate(${(x - repos) / (D / 2) + (p - (i + .5) / n) * -1.1}rad)`;
      });
      textesRoule.forEach((e, i) => {
        const k = borne(1 - Math.abs(t - i) * 3.4);
        e.style.opacity = k; e.style.visibility = k > .02 ? '' : 'hidden';
        e.style.transform = `translateX(${(i - t) * 160}px)`;
      });
      jauges.forEach((j, i) => j.style.setProperty('--p', borne(p * n - i)));
    });

    scene($('.galerie'), 'epingle', p => {
      const d = Math.max(0, piste.scrollWidth - vw), x = -p * d;
      piste.style.transform = `translateX(${x}px)`;
      cadres.forEach(c => {
        const centre = (c.offsetLeft + c.offsetWidth / 2 + x) / vw; // 0 à gauche, 1 à droite
        if (centre > -.6 && centre < 1.6) c.firstChild.style.setProperty('--px', borne((centre - .5) * -13, -11, 11) + '%');
      });
    });

    const lettresPied = $$('.pied .lettre');
    scene($('.pied-enseigne'), 'fond', p => lettresPied.forEach((l, i) => {
      l.style.transform = `translateY(${(1 - doux(borne((p - .25 - i * .4 / lettresPied.length) / .35))) * 110}%)`;
    }));
  }

  /* --- photo flottante de la carte --- */
  const apercu = $('.apercu'), pile = $('.apercu-pile');
  const a = { x: 0, y: 0, cx: 0, cy: 0, on: false, ligne: null };
  if (souris) {
    const suit = l => {
      if (l === a.ligne) return;
      a.ligne = l; a.on = !!l; apercu.classList.toggle('montre', a.on);
      if (!l) return;
      const m = image(l.dataset.photo, 'w=560&h=700&fit=crop&q=75'); m.loading = 'eager';
      pile.append(m);
      while (pile.children.length > 3) pile.firstChild.remove();
    };
    plats.addEventListener('pointermove', e => {
      const r = plats.getBoundingClientRect();
      a.cx = borne(e.clientX, r.left + r.width * .66, r.left + r.width * .74); a.cy = e.clientY;
      if (!a.on) { a.x = a.cx; a.y = a.cy; }
      suit(e.target.closest('.ligne'));
    });
    plats.addEventListener('pointerleave', () => suit(null));
    addEventListener('scroll', () => { const r = plats.getBoundingClientRect(); if (a.on && (a.cy < r.top || a.cy > r.bottom)) suit(null); }, { passive: true });
    // la couleur entre et sort du côté du curseur
    const cote = e => {
      const l = e.target.closest?.('.ligne');
      if (!l || l.contains(e.relatedTarget)) return;
      const r = l.getBoundingClientRect(), v = e.clientY < r.top + r.height / 2 ? '-101%' : '101%';
      if (e.type === 'pointerover') {
        l.style.setProperty('--de', v); l.classList.add('fige'); void l.offsetWidth; l.classList.remove('fige');
      } else l.style.setProperty('--de', v);
    };
    plats.addEventListener('pointerover', cote); plats.addEventListener('pointerout', cote);

    // la photo glisse à l'opposé du curseur
    $$('.plat-photo').forEach(p => {
      p.addEventListener('pointermove', e => {
        const r = p.getBoundingClientRect();
        p.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
        p.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
      });
      p.addEventListener('pointerleave', () => { p.style.setProperty('--mx', 0); p.style.setProperty('--my', 0); });
    });

    // boutons aimantés
    if (!calme) $$('[data-aimant]').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        c.style.transition = 'translate .15s linear';
        c.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
      });
      c.addEventListener('pointerleave', () => { c.style.transition = 'translate .7s cubic-bezier(.3, 1.8, .4, 1)'; c.style.translate = '0px 0px'; });
    });
  }

  /* --- boucle --- */
  const haut = $('.haut');
  let avant = performance.now(), sens = 0;
  const etatNav = () => {
    const y = scrollY, d = y - dernier;
    sens = Math.sign(d) === Math.sign(sens) ? sens + d : d; dernier = y;
    nav.classList.toggle('posee', y > vh * .9);
    if (sens > 60 && y > vh * .15 && !menu.classList.contains('ouvert')) nav.classList.add('cachee'); else if (sens < -30 || y < vh * .15) nav.classList.remove('cachee');
    haut.classList.toggle('montre', y > vh * 1.5);
    let k = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .5) k = i; });
    if (y + vh > document.documentElement.scrollHeight - 80) k = sections.length - 1;
    if (!liens[k].classList.contains('actif')) {
      liens.forEach((l, i) => l.classList.toggle('actif', i === k));
      if (!$('.nav-liens').matches(':hover')) poseCadre(liens[k]);
    }
  };
  addEventListener('scroll', etatNav, { passive: true });

  const boucle = t => {
    const dt = Math.min(50, t - avant); avant = t;
    const cible = scrollY, vieux = sy;
    sy += (cible - sy) * (1 - Math.pow(.86, dt / 16.7));
    if (Math.abs(cible - sy) < .3) sy = cible;
    vitesse += ((sy - vieux) - vitesse) * .15;
    for (const s of scenes) {
      const p = borne(s.mode === 'epingle' ? (sy - s.haut) / Math.max(1, s.h - vh) : s.mode === 'fond' ? (sy + vh - s.haut) / Math.max(1, hautPage - s.haut) : (sy + vh - s.haut) / (vh + s.h));
      if (p !== s.p) { s.p = p; s.fn(p); }
    }
    bougie(t); graisse(); bandeau(dt);
    if (a.on) {
      const ax = a.x;
      a.x += (a.cx - a.x) * .13; a.y += (a.cy - a.y) * .13;
      apercu.style.transform = `translate(${a.x}px, ${a.y}px) rotate(${borne((a.x - ax) * .7, -12, 12)}deg)`;
    }
    requestAnimationFrame(boucle);
  };

  mesure(); etatNav();
  let attente;
  addEventListener('resize', () => { clearTimeout(attente); attente = setTimeout(mesure, 120); });
  new ResizeObserver(() => { clearTimeout(attente); attente = setTimeout(mesure, 120); }).observe(document.body);
  document.fonts.ready.then(() => { verrouille(); mesure(); });
  if (!calme) requestAnimationFrame(boucle);
}
