/* ------------------------------------------------------------------
   LES INFOS DE VOTRE RESTAURANT
   C'est le seul fichier à modifier pour personnaliser le site.
   Tout ce qui suit est un EXEMPLE : nom, adresse, plats, prix, horaires.
------------------------------------------------------------------- */

const PHOTO = 'https://images.unsplash.com/photo-';

window.INFOS = {
  nom: 'Zeste',
  phrase: 'Cuisine de saison, feu vif et citron pressé.',

  adresse: ['12 rue de l’Exemple', '75000 Paris'],
  telephone: '01 23 45 67 89',
  email: 'contact@exemple.fr', // les demandes de réservation arrivent ici
  instagram: 'https://www.instagram.com/',

  // null = fermé pour ce service
  horaires: [
    { jour: 'Lundi',    midi: null,            soir: null },
    { jour: 'Mardi',    midi: '12h à 14h30',   soir: '19h à 22h30' },
    { jour: 'Mercredi', midi: '12h à 14h30',   soir: '19h à 22h30' },
    { jour: 'Jeudi',    midi: '12h à 14h30',   soir: '19h à 22h30' },
    { jour: 'Vendredi', midi: '12h à 14h30',   soir: '19h à 23h' },
    { jour: 'Samedi',   midi: '12h à 15h',     soir: '19h à 23h' },
    { jour: 'Dimanche', midi: '12h à 15h',     soir: null },
  ],

  // créneaux proposés dans le formulaire
  creneaux: {
    midi: ['12:00', '12:30', '13:00', '13:30'],
    soir: ['19:00', '19:30', '20:00', '20:30', '21:00'],
  },

  // les 6 grandes photos de la section claire
  signatures: [
    { nom: 'Saumon, grenade et asperges', texte: 'Pavé snacké sur peau, asperges vertes, pickles d’oignon rouge.', prix: '24 €', photo: PHOTO + '1560717845-968823efbee1' },
    { nom: 'Steak frites', texte: 'Pièce saisie à la braise, frites maison, persil et zeste.', prix: '26 €', photo: PHOTO + '1600891964092-4316c288032e' },
    { nom: 'Ceviche du marché', texte: 'Poisson blanc mariné minute, maïs, patate douce, agrumes.', prix: '18 €', photo: PHOTO + '1535399831218-d5bd36d1a6b3' },
    { nom: 'Tagliatelles, tomates rôties', texte: 'Pâtes fraîches, tomates confites au four, épinards.', prix: '19 €', photo: PHOTO + '1551183053-bf91a1d81141' },
    { nom: 'Tarte citron meringuée', texte: 'Crème de citron, meringue brûlée au chalumeau.', prix: '10 €', photo: PHOTO + '1519915028121-7d3463d20b13' },
    { nom: 'Raviolis pincés à la main', texte: 'Vapeur ou poêlés, sauce soja et citron.', prix: '16 €', photo: PHOTO + '1534422298391-e4f8c172dddb' },
  ],

  // les 3 assiettes qui roulent (photos vues de dessus, cadrées au ras de l'assiette)
  assiettes: [
    { nom: 'Feta, noix et olives', texte: 'Une salade qui croque : jeunes pousses, carotte râpée, oignon rouge, cerneaux de noix.', prix: '14 €', photo: PHOTO + '1540189549336-e6e99c3679fe?rect=292,1874,3510,3510' },
    { nom: 'Le bol du midi', texte: 'Saumon rôti au sésame, œufs, edamame, maïs doux, chou rouge et concombre.', prix: '17 €', photo: PHOTO + '1546069901-ba9599a7e63c?rect=488,509,2162,2162' },
    { nom: 'Saumon, haricots, pignons', texte: 'Semoule de chou-fleur citronnée, tomates cerises, haricots verts, pignons grillés.', prix: '21 €', photo: PHOTO + '1547592180-85f173990554?rect=1999,841,2082,2082' },
  ],

  carte: {
    'Entrées': [
      { nom: 'Ceviche du marché', texte: 'Poisson blanc, maïs, patate douce, agrumes', prix: '18 €', photo: PHOTO + '1535399831218-d5bd36d1a6b3' },
      { nom: 'Raviolis pincés à la main', texte: 'Vapeur ou poêlés, sauce soja et citron', prix: '16 €', photo: PHOTO + '1534422298391-e4f8c172dddb' },
      { nom: 'Feta, noix et olives', texte: 'Jeunes pousses, carotte, oignon rouge', prix: '14 €', photo: PHOTO + '1540189549336-e6e99c3679fe' },
      { nom: 'Tartine à l’œuf mollet', texte: 'Pain grillé, avocat, pousses d’épinard', prix: '13 €', photo: PHOTO + '1482049016688-2d3e1b311543' },
    ],
    'Plats': [
      { nom: 'Saumon, grenade et asperges', texte: 'Pavé snacké, pickles d’oignon rouge', prix: '24 €', photo: PHOTO + '1560717845-968823efbee1' },
      { nom: 'Steak frites', texte: 'Pièce à la braise, frites maison, persil', prix: '26 €', photo: PHOTO + '1600891964092-4316c288032e' },
      { nom: 'Travers de porc laqués', texte: 'Cuisson lente, sauce fumée, tomates', prix: '23 €', photo: PHOTO + '1544025162-d76694265947' },
      { nom: 'Tagliatelles, tomates rôties', texte: 'Pâtes fraîches, épinards', prix: '19 €', photo: PHOTO + '1551183053-bf91a1d81141' },
      { nom: 'Saumon à la crème d’épinards', texte: 'Servi dans sa poêle, quartiers de citron', prix: '22 €', photo: PHOTO + '1485921325833-c519f76c4927' },
    ],
    'Desserts': [
      { nom: 'Tarte citron meringuée', texte: 'Meringue brûlée au chalumeau', prix: '10 €', photo: PHOTO + '1519915028121-7d3463d20b13' },
      { nom: 'Gâteau framboise', texte: 'Biscuit moelleux, crème légère', prix: '11 €', photo: PHOTO + '1565958011703-44f9829ba187' },
      { nom: 'Brownie, glace, caramel', texte: 'Caramel chaud versé à table', prix: '10 €', photo: PHOTO + '1551024506-0bccd828d307' },
      { nom: 'Tiramisu', texte: 'Café serré, cacao amer', prix: '9 €', photo: PHOTO + '1571877227200-a0d98ea607e9' },
    ],
    'Au bar': [
      { nom: 'Old fashioned', texte: 'Bourbon, amers, zeste d’orange', prix: '13 €', photo: PHOTO + '1470337458703-46ad1756a187' },
      { nom: 'Agrume brûlé, romarin', texte: 'Orange fumée, branche de romarin', prix: '14 €', photo: PHOTO + '1514362545857-3bc16c4c7d1b' },
      { nom: 'Citronnade maison', texte: 'Citrons pressés, peu de sucre, sans alcool', prix: '6 €', photo: PHOTO + '1587496679742-bad502958fbf' },
    ],
  },

  // le long travelling horizontal ; { mot } insère un grand mot entre deux photos
  galerie: [
    { photo: PHOTO + '1558030006-450675393462', alt: 'Viande grillée tranchée sur une planche', format: 'large' },
    { mot: 'Le feu' },
    { photo: PHOTO + '1555939594-58d7cb561ad1', alt: 'Brochettes et légumes grillés', format: 'haut' },
    { photo: PHOTO + '1544025162-d76694265947', alt: 'Travers de porc laqués', format: 'large' },
    { mot: 'Le sel' },
    { photo: PHOTO + '1615141982883-c7ad0e69fd62', alt: 'Poissons et fruits de mer sur glace', format: 'haut' },
    { photo: PHOTO + '1485921325833-c519f76c4927', alt: 'Saumon à la crème dans une poêle en fonte', format: 'haut' },
    { mot: 'Le citron' },
    { photo: PHOTO + '1470337458703-46ad1756a187', alt: 'Cocktail ambré versé sur un gros glaçon', format: 'large' },
  ],
};
