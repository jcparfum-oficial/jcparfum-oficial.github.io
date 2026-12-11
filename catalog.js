/* JC PARFUM - dados do catálogo, configurações, vendas e armazenamento (index.html e admin.html) */
(function () {
  var MEM = {};
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return MEM[k] || null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { MEM[k] = v; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { delete MEM[k]; } }
  };

  var KEY = 'jc_parfum_catalog_v5';
  var KEY_SET = 'jc_parfum_settings_v3';
  var KEY_SALES = 'jc_parfum_sales_v3';

  var DEFAULT_SETTINGS = {
    whatsapp: '559681197608',
    instagram: 'jc.perfumesarabe',
    maxInstallments: 2,
    payPix: true, payCash: true, payDebit: true, payCredit: true,
    banner: '',
    deliveryNote: 'Retirada ou entrega em Macapá: combinamos tudo pelo WhatsApp.'
  };

  var DEFAULT_PRODUCTS = [
    {
      id: 'bareeq-al-dhahab', name: 'Bareeq Al Dhahab', brand: 'Al Wataniah', category: 'Unissex',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/bareeq-al-dhahab.webp',
      images: ['assets/img/bareeq-al-dhahab.webp', 'assets/img/bareeq-al-dhahab-2.webp'],
      price: 250, priceInstallment: 275, cost: null, stock: 3, preorder: true, active: true, featured: true,
      promo: null, review: false,
      notes: { top: 'Rosa, açafrão, pimenta', heart: 'Oud, caramelo, patchouli, flores', base: 'Almíscar, incenso, âmbar, resinas' },
      desc: 'Perfume árabe oriental e dourado, quente e envolvente. Mistura açafrão, caramelo e oud com fundo de âmbar e incenso. Ideal para a noite e ocasiões especiais.'
    },
    {
      id: 'al-noble-wazeer', name: 'Al Noble Wazeer', brand: 'Lattafa', category: 'Unissex',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/al-noble-wazeer.webp',
      images: ['assets/img/al-noble-wazeer.webp', 'assets/img/al-noble-wazeer-2.webp'],
      price: 300, priceInstallment: 335, cost: null, stock: 3, preorder: true, active: true, featured: true,
      promo: null, review: false,
      notes: { top: 'Maçã, conhaque, noz-moscada, açafrão', heart: 'Uísque, carvalho, cedro, sândalo', base: 'Almíscar, mirra, ambroxan, baunilha' },
      desc: 'Frasco de veludo com tampa de cervo dourado. Fragrância amadeirada e licorosa, com notas de conhaque, madeiras nobres e baunilha. Forte e sofisticada.'
    },
    {
      id: 'khamrah', name: 'Khamrah', brand: 'Lattafa', category: 'Unissex',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/khamrah.webp',
      images: ['assets/img/khamrah.webp', 'assets/img/khamrah-2.webp'],
      price: 380, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: true,
      promo: { active: true, price: 342, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: 'Bergamota, canela, noz-moscada', heart: 'Tâmaras, praliné, tuberosa, lírio-do-vale', base: 'Baunilha, fava tonka, benjoim, mirra' },
      desc: 'Um dos perfumes árabes mais famosos do mundo. Doce e especiado, combina canela, tâmaras, praliné e baunilha em um frasco de vidro lapidado. Alta fixação.'
    },
    {
      id: 'sabah-al-ward', name: 'Sabah Al Ward', brand: 'Al Wataniah', category: 'Feminino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/sabah-al-ward.webp',
      images: ['assets/img/sabah-al-ward.webp', 'assets/img/sabah-al-ward-2.webp'],
      price: 300, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 270, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: 'Pimenta rosa, tangerina, flor de laranjeira', heart: 'Cacau, jasmim sambac', base: 'Baunilha, fava tonka' },
      desc: 'Floral adocicado e elegante. Abre com tangerina e pimenta rosa, evolui para flor de laranjeira e cacau, e finaliza com baunilha cremosa.'
    },
    {
      id: 'attar-al-wesal', name: 'Attar Al Wesal', brand: 'Al Wataniah', category: 'Unissex',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/attar-al-wesal.webp',
      images: ['assets/img/attar-al-wesal.webp', 'assets/img/attar-al-wesal-2.webp'],
      price: 310, priceInstallment: 340, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: null, review: false,
      notes: { top: 'Pera, lavanda, hortelã, bergamota, limão', heart: 'Canela, sálvia, cominho', base: 'Notas amadeiradas e âmbar' },
      desc: 'Aromático e especiado de grande presença. Começa fresco com pera, lavanda e hortelã e esquenta na pele com canela, madeiras e âmbar.'
    },
    {
      id: 'european', name: 'European', brand: 'Linha árabe', category: 'Feminino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/european.webp',
      images: ['assets/img/european.webp', 'assets/img/european-2.webp'],
      price: 230, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 207, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Framboesa e flor de cerejeira', heart: 'Orquídea', base: 'Almíscar' },
      desc: 'Floral frutado feminino e envolvente, com abertura de framboesa, coração de orquídea e fundo macio de almíscar.'
    },
    {
      id: 'special-oud', name: 'Special Oud', brand: 'Al Wataniah', category: 'Unissex',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/special-oud.webp',
      images: ['assets/img/special-oud-2.webp', 'assets/img/special-oud.webp'],
      price: 250, priceInstallment: null, cost: null, stock: 2, preorder: true, active: true, featured: false,
      promo: { active: true, price: 217, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: 'Couro, açafrão, pêssego, caramelo, frutas vermelhas', heart: 'Madeiras, pimenta rosa, óleo de cipriol', base: 'Oud, baunilha, benjoim, almíscar' },
      desc: 'Clássico oriental amadeirado da Al Wataniah. Combina oud, couro, açafrão e caramelo em uma fragrância intensa e luxuosa.'
    },
    {
      id: 'luminous-vivid', name: 'Luminous Vivid', brand: 'Maison Alhambra', category: 'Masculino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/luminous-vivid.webp',
      images: ['assets/img/luminous-vivid-2.webp', 'assets/img/luminous-vivid.webp'],
      price: null, priceInstallment: null, cost: null, stock: 2, preorder: true, active: true, featured: false,
      promo: null, review: false,
      notes: { top: 'Toranja, bergamota, groselha negra', heart: 'Tangerina verde, vetiver', base: 'Madeira seca, âmbar, cashmere' },
      desc: 'Cítrico aromático moderno e vibrante. Traz toranja, bergamota e vetiver sobre uma base elegante de madeiras secas e âmbar.'
    },
    {
      id: 'avant-ruby', name: 'Avant Ruby', brand: 'Maison Alhambra', category: 'Feminino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/avant-ruby.webp',
      images: ['assets/img/avant-ruby-2.webp', 'assets/img/avant-ruby.webp'],
      price: null, priceInstallment: null, cost: null, stock: 2, preorder: true, active: true, featured: false,
      promo: null, review: false,
      notes: { top: 'Tangerina, bergamota, limão siciliano', heart: 'Rosa, violeta, cashmere', base: 'Âmbar e baunilha' },
      desc: 'Perfume feminino luminoso e romântico. Une frutas cítricas a um coração aveludado de rosa, violeta e madeira cashmere.'
    },
    {
      id: 'silver-scent', name: 'Silver Scent', brand: 'Jacques Bogart', category: 'Masculino',
      volume: '100 ml · Eau de Toilette',
      image: 'assets/img/silver-scent.webp',
      images: ['assets/img/silver-scent-2.webp', 'assets/img/silver-scent.webp'],
      price: null, priceInstallment: null, cost: null, stock: 2, preorder: true, active: true, featured: false,
      promo: null, review: false,
      notes: { top: 'Limão, flor de laranjeira', heart: 'Gerânio, lavanda, coentro, noz-moscada, alecrim, cardamomo', base: 'Teca, lichia, fava tonka, vetiver' },
      desc: 'Clássico masculino francês de grande projeção. Mistura limão e flor de laranjeira com lavanda, especiarias, fava tonka e madeiras.'
    },
    {
      id: 'hopeful', name: 'Hopeful', brand: 'Mega Collection', category: 'Feminino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/hopeful.webp',
      images: ['assets/img/hopeful-2.webp', 'assets/img/hopeful.webp'],
      price: 220, priceInstallment: null, cost: null, stock: 2, preorder: true, active: true, featured: false,
      promo: { active: true, price: 169.99, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Frutas e cítricos frescos', heart: 'Flores suaves', base: 'Almíscar e notas suaves' },
      desc: 'Fragrância feminina leve, frutada e floral, ótima para o uso diário e dias quentes.'
    },
    {
      id: 'yara-tous', name: 'Yara Tous', brand: 'Lattafa', category: 'Feminino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/yara-tous.webp',
      images: ['assets/img/yara-tous.webp'],
      price: 270, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: true,
      promo: { active: true, price: 243, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: 'Mandarina, flor de laranjeira', heart: 'Frutas tropicais, gourmand, flores brancas', base: 'Baunilha, almíscar, sândalo' },
      desc: 'Versão vibrante e ensolarada do famoso Yara. Frasco laranja com detalhe prateado, doce, tropical e cremoso. Muito elogiado e de boa fixação.'
    },
    {
      id: 'afnan-9pm', name: 'Afnan 9PM', brand: 'Afnan', category: 'Masculino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/afnan-9pm.webp',
      images: ['assets/img/afnan-9pm.webp'],
      price: 470, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: true,
      promo: { active: true, price: 423, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: 'Maçã, canela, lavanda, bergamota', heart: 'Flor de laranjeira', base: 'Baunilha, fava tonka, âmbar, patchouli' },
      desc: 'Masculino doce e envolvente, ideal para noite e encontros. Combina maçã e canela com fundo cremoso de baunilha e âmbar. Alta projeção.'
    },
    {
      id: 'club-de-nuit-intense', name: 'Club de Nuit Intense Man', brand: 'Armaf', category: 'Masculino',
      volume: '105 ml · Eau de Toilette',
      image: 'assets/img/club-de-nuit-intense.webp',
      images: ['assets/img/club-de-nuit-intense.webp', 'assets/img/club-de-nuit-intense-2.webp'],
      price: 390, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: true,
      promo: { active: true, price: 350, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: 'Limão, maçã, bergamota, groselha', heart: 'Bétula, jasmim, rosa', base: 'Almíscar, âmbar, patchouli, baunilha' },
      desc: 'Um dos masculinos mais vendidos do mundo. Abertura cítrica e frutada com fundo amadeirado e defumado. Muito marcante e duradouro.'
    },
    {
      id: 'kit-club-de-nuit', name: 'Kit Club de Nuit Intense Man (4 itens)', brand: 'Armaf', category: 'Cremes e Kits',
      volume: 'Kit com 4 itens',
      image: 'assets/img/kit-club-de-nuit.webp',
      images: ['assets/img/kit-club-de-nuit.webp'],
      price: 799, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: true,
      promo: { active: true, price: 550, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: '', heart: '', base: '' },
      desc: 'Kit completo Club de Nuit Intense Man com 4 itens da linha. Ótima opção para presentear ou para ter toda a linha.'
    },
    {
      id: 'fakhar-black', name: 'Fakhar Black', brand: 'Lattafa', category: 'Masculino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/fakhar-black.webp',
      images: ['assets/img/fakhar-black.webp', 'assets/img/fakhar-black-2.webp'],
      price: 300, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 270, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Maçã, bergamota, lavanda', heart: 'Gerânio, cardamomo', base: 'Âmbar, patchouli, almíscar' },
      desc: 'Masculino elegante e sofisticado, com frasco redondo preto e prata e embalagem texturizada. Fragrância oriental fresca com ótima fixação.'
    },
    {
      id: 'qimmah', name: 'Qimmah', brand: 'Lattafa', category: 'Feminino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/qimmah.webp',
      images: ['assets/img/qimmah.webp', 'assets/img/qimmah-2.webp'],
      price: 270, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 243, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Frutas e flores brancas', heart: 'Flores, frutas cremosas', base: 'Baunilha, almíscar, âmbar' },
      desc: 'Feminino sofisticado em frasco verde e dourado de design marcante. Doce e floral, envolvente e elegante para o dia a dia ou noite.'
    },
    {
      id: 'durrat-al-aroos', name: 'Durrat Al Aroos', brand: 'Al Wataniah', category: 'Feminino',
      volume: '85 ml · Eau de Parfum',
      image: 'assets/img/durrat-al-aroos.webp',
      images: ['assets/img/durrat-al-aroos.webp'],
      price: 270, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 243, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Frutas e flores suaves', heart: 'Rosa, flores brancas', base: 'Almíscar, âmbar, madeiras suaves' },
      desc: 'Frasco rosé com borla preta, beleza e sofisticação com fragrância de longa duração. Feminino delicado e marcante.'
    },
    {
      id: 'jubilant-vitality', name: 'Jubilant Vitality', brand: 'Maison Alhambra', category: 'Unissex',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/jubilant-vitality.webp',
      images: ['assets/img/jubilant-vitality.webp', 'assets/img/jubilant-vitality-2.webp'],
      price: 260, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 225, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Cítricos e frutas', heart: 'Flores e especiarias suaves', base: 'Âmbar, madeiras, almíscar' },
      desc: 'Frasco dourado marcante, fragrância vibrante e cheia de energia, ótima para usar durante o dia.'
    },
    {
      id: 'evento', name: 'Evento Mega Collection', brand: 'Mega Collection', category: 'Masculino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/evento.webp',
      images: ['assets/img/evento.webp'],
      price: 200, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 155, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Cítricos frescos', heart: 'Especiarias, notas aromáticas', base: 'Madeiras, almíscar' },
      desc: 'Masculino sofisticado em frasco degradê com embalagem preta elegante. Boa presença e custo-benefício.'
    },
    {
      id: 'crystalite-pink', name: 'Crystalite Pink Crystal', brand: 'Mega Collection', category: 'Feminino',
      volume: '100 ml · Eau de Toilette',
      image: 'assets/img/crystalite-pink.webp',
      images: ['assets/img/crystalite-pink.webp'],
      price: 200, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 150, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Frutas vermelhas, cítricos', heart: 'Flores rosas', base: 'Almíscar, madeiras suaves' },
      desc: 'Feminino floral e frutado em frasco lapidado rosa. Fragrância irresistível e elegante para o dia todo.'
    },
    {
      id: 'sapphire-sand', name: 'Sapphire Sand', brand: 'YCZ', category: 'Feminino',
      volume: '100 ml · Eau de Parfum',
      image: 'assets/img/sapphire-sand.webp',
      images: ['assets/img/sapphire-sand.webp'],
      price: 140, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 126, priceInstallment: null, label: 'Promoção' }, review: true,
      notes: { top: 'Frutas frescas, cítricos', heart: 'Flores aquáticas', base: 'Almíscar, âmbar suave' },
      desc: 'Frasco de vidro azul-turquesa bonito e delicado. Fragrância feminina leve e fresca.'
    },
    {
      id: 'jafeer-al-ward', name: 'Jafeer Al Ward (creme corporal)', brand: 'Al Wataniah', category: 'Cremes e Kits',
      volume: 'Creme corporal',
      image: 'assets/img/jafeer-al-ward.webp',
      images: ['assets/img/jafeer-al-ward.webp'],
      price: 220, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 180, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: '', heart: '', base: '' },
      desc: 'Creme corporal de hidratação profunda com perfume envolvente de rosas. Pote vermelho com tampa dourada, ótimo para presentear.'
    },
    {
      id: 'hammam-al-emarat', name: 'Hammam Al Emarat (creme corporal)', brand: 'Lamis', category: 'Cremes e Kits',
      volume: '200 ml · Creme corporal',
      image: 'assets/img/hammam-al-emarat.webp',
      images: ['assets/img/hammam-al-emarat.webp'],
      price: 180, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 162, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: '', heart: '', base: '' },
      desc: 'Creme corporal de hidratação intensa com fragrância árabe marcante. Pote rosa com tampa dourada.'
    },
    {
      id: 'club-de-nuit-creme', name: 'Club de Nuit Intense (creme corporal)', brand: 'Armaf', category: 'Cremes e Kits',
      volume: '200 g · Creme corporal',
      image: 'assets/img/club-de-nuit-creme.webp',
      images: ['assets/img/club-de-nuit-creme.webp'],
      price: 180, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 162, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: '', heart: '', base: '' },
      desc: 'Creme corporal masculino com o perfume do Club de Nuit Intense Man. Hidrata e deixa a pele macia e perfumada o dia todo.'
    },
    {
      id: 'asad-boure', name: 'Asad Boure (creme corporal)', brand: 'Lattafa', category: 'Cremes e Kits',
      volume: '250 g · Creme corporal',
      image: 'assets/img/asad-boure.webp',
      images: ['assets/img/asad-boure.webp'],
      price: 180, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 162, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: '', heart: '', base: '' },
      desc: 'Creme corporal perfumado com pote marrom e dourado. Hidratação e fragrância amadeirada para o dia todo.'
    },
    {
      id: 'angel-isabelle', name: 'Angel Isabelle La Belle (loção corporal)', brand: 'Isabelle La Belle', category: 'Cremes e Kits',
      volume: '200 ml · Loção corporal',
      image: 'assets/img/angel-isabelle.webp',
      images: ['assets/img/angel-isabelle.webp'],
      price: 180, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: { active: true, price: 162, priceInstallment: null, label: 'Promoção' }, review: false,
      notes: { top: '', heart: '', base: '' },
      desc: 'Loção corporal perfumada de luxo. Deixa a pele macia e com perfume gostoso e duradouro.'
    }
  ];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function normalize(p) {
    var d = {
      id: '', name: '', brand: '', category: 'Unissex', volume: '100 ml', image: '', images: [],
      price: null, priceInstallment: null, cost: null, stock: 3, preorder: true, active: true, featured: false,
      promo: null, review: false, notes: { top: '', heart: '', base: '' }, desc: ''
    };
    for (var k in d) if (p[k] === undefined) p[k] = d[k];
    p.notes = p.notes || { top: '', heart: '', base: '' };
    if (!Array.isArray(p.images) || !p.images.length) p.images = p.image ? [p.image] : [];
    p.image = p.images[0] || p.image || '';
    p.stock = Math.max(0, parseInt(p.stock, 10) || 0);
    ['price', 'priceInstallment', 'cost'].forEach(function (f) {
      var v = p[f];
      p[f] = (v === null || v === '' || isNaN(Number(v)) || Number(v) <= 0) ? null : Number(v);
    });
    return p;
  }

  function loadCatalog() {
    var raw = store.get(KEY);
    if (raw) { try { return JSON.parse(raw).map(normalize); } catch (e) {} }
    return clone(DEFAULT_PRODUCTS).map(normalize);
  }
  function saveCatalog(list) { store.set(KEY, JSON.stringify(list)); }
  function loadSettings() {
    var s = clone(DEFAULT_SETTINGS), raw = store.get(KEY_SET);
    if (raw) { try { var o = JSON.parse(raw); for (var k in o) s[k] = o[k]; } catch (e) {} }
    return s;
  }
  function saveSettings(s) { store.set(KEY_SET, JSON.stringify(s)); }
  function loadSales() {
    var raw = store.get(KEY_SALES);
    if (raw) { try { var a = JSON.parse(raw); if (Array.isArray(a)) return a; } catch (e) {} }
    return [];
  }
  function saveSales(a) { store.set(KEY_SALES, JSON.stringify(a)); }

  function pricing(p) {
    var promo = !!(p.promo && p.promo.active && (p.promo.price || p.promo.priceInstallment));
    return {
      onPromo: promo,
      label: promo ? (p.promo.label || 'Promoção') : '',
      cash: promo && p.promo.price ? p.promo.price : p.price,
      inst: promo && p.promo.priceInstallment ? p.promo.priceInstallment : p.priceInstallment,
      oldCash: promo ? p.price : null, oldInst: promo ? p.priceInstallment : null
    };
  }
  function money(v) { return 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  window.JC = {
    store: store, KEY: KEY, KEY_SET: KEY_SET, KEY_SALES: KEY_SALES,
    DEFAULT_PRODUCTS: DEFAULT_PRODUCTS, DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    loadCatalog: loadCatalog, saveCatalog: saveCatalog,
    loadSettings: loadSettings, saveSettings: saveSettings,
    loadSales: loadSales, saveSales: saveSales,
    normalize: normalize, pricing: pricing, money: money, clone: clone
  };
})();
