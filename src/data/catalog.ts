import {
  CarryModeId,
  Lang,
  LeatherToneId,
  LeatherToneOption,
  LocalizedText,
  Product,
  ProductCategoryId,
  ProductVariant,
  SeasonStoryItem,
  ShippingOption,
} from '../types';

export const MEDIA = {
  // Original autumn shopper campaign
  hero: '/assets/aistudio/hero_5886ac29.jpg',
  toteAngle: '/assets/aistudio/tote-angle_4a41a6a6.jpg',
  toteFront: '/assets/aistudio/tote-front_155a4657.jpg',
  lookbookSide: '/assets/aistudio/p2_840919c5.jpg',
  lookbookFront: '/assets/aistudio/p4_f5054153.jpg',
  videoPoster: '/assets/aistudio/poster_243ef55f.jpg',
  videoWalk: '/assets/aistudio/walk_d92462e4.mp4',

  // New seasonal worn lookbook photos (same Sarajevo promenade)
  wornWinterBackpack: '/assets/aistudio/m_1_f62d8070.jpeg',
  wornSpringCrossbody: '/assets/aistudio/m_2_39ae856a.jpeg',
  wornSummerHobo: '/assets/aistudio/m_3_7b6180a9.jpeg',

  // Ruksak (Backpack) studio shots
  backpackCognacFront: '/assets/aistudio/p1_1_3f4e38a5.jpeg',
  backpackCognacAngle: '/assets/aistudio/p1_2_decc2e45.jpeg',
  backpackBlackFront: '/assets/aistudio/r1_1_0bda6f9b.jpg',
  backpackBlackBackSide: '/assets/aistudio/r1_2_5a96c665.jpg',
  backpackEspressoFront: '/assets/aistudio/r2_1_b4df0f7a.jpg',
  backpackEspressoBackSide: '/assets/aistudio/r2_2_4a020193.jpg',

  // Satchel / Messenger (Two-buckle) studio shots
  satchelCognacFront: '/assets/aistudio/p2_1_ec4e584e.jpeg',
  satchelBlackFront: '/assets/aistudio/t1_crna_b7614581.jpg',
  satchelSaddleFront: '/assets/aistudio/t1_sme_a_039091bf.jpg',

  // Crossbody Mini (Single-buckle) studio shots
  crossbodyCognacAngle: '/assets/aistudio/p2_2_c9b1ef8a.jpeg',
  crossbodyBlackAngle: '/assets/aistudio/t2_crna_a8ae4f1c.jpg',
  crossbodyBurgundyAngle: '/assets/aistudio/t2_crvena_b7f445ae.jpg',
  crossbodyOliveAngle: '/assets/aistudio/t2_zelena_004cba58.jpg',

  // Hobo shoulder tote studio shots
  hoboCognacFront: '/assets/aistudio/p3_1_a4f84a7f.jpeg',
  hoboCognacAngle: '/assets/aistudio/p3_2_e620ca6e.jpeg',
  hoboBlackAngle: '/assets/aistudio/t3_crna_6a4ae51d.jpg',
  hoboSaddleAngle: '/assets/aistudio/t3_sme_a_a71b4ac0.jpg',
} as const;

export const FREE_SHIPPING_THRESHOLD_KM = 350;
export const MONOGRAM_PRICE_KM = 15;
export const GIFT_WRAP_PRICE_KM = 10;
export const EUR_RATE = 1.95583;
export const DEMO_PROMO_CODE = 'ATELJE10';
export const DEMO_PROMO_RATE = 0.1;

export const LEATHER_TONES: Record<LeatherToneId, LeatherToneOption> = {
  chestnut: {
    id: 'chestnut',
    name: { bs: 'Kestenjasta', en: 'Chestnut' },
    swatchHex: '#6b4a36',
  },
  cognac: {
    id: 'cognac',
    name: { bs: 'Konjak', en: 'Cognac' },
    swatchHex: '#8d5332',
  },
  saddle: {
    id: 'saddle',
    name: { bs: 'Topla smeđa', en: 'Saddle brown' },
    swatchHex: '#a36434',
  },
  espresso: {
    id: 'espresso',
    name: { bs: 'Tamno smeđa', en: 'Dark espresso' },
    swatchHex: '#4b3123',
  },
  obsidian: {
    id: 'obsidian',
    name: { bs: 'Crna', en: 'Obsidian black' },
    swatchHex: '#252422',
  },
  burgundy: {
    id: 'burgundy',
    name: { bs: 'Bordo crvena', en: 'Burgundy' },
    swatchHex: '#6e2829',
  },
  olive: {
    id: 'olive',
    name: { bs: 'Maslinasta', en: 'Olive green' },
    swatchHex: '#60613e',
  },
};

export const CARRY_MODES: Record<
  CarryModeId,
  { id: CarryModeId; label: LocalizedText; detail: LocalizedText }
> = {
  shoulder: {
    id: 'shoulder',
    label: { bs: 'Na rame', en: 'Shoulder' },
    detail: {
      bs: 'Ojačane ručke udobno sjedaju preko lagane košulje ili debelog zimskog kaputa.',
      en: 'Reinforced straps sit comfortably over a summer shirt or a winter wool coat.',
    },
  },
  backpack: {
    id: 'backpack',
    label: { bs: 'Kao ruksak', en: 'Backpack' },
    detail: {
      bs: 'Podesive kožne naramenice sa mesinganim kopčama ravnomjerno raspoređuju težinu.',
      en: 'Adjustable leather straps with brass buckles distribute weight evenly on both shoulders.',
    },
  },
  crossbody: {
    id: 'crossbody',
    label: { bs: 'Preko tijela', en: 'Crossbody' },
    detail: {
      bs: 'Dugi odvojivi remen oslobađa ruke za šetnju gradom i putovanja.',
      en: 'Detachable long strap keeps your hands free for city walks and travel.',
    },
  },
  hand: {
    id: 'hand',
    label: { bs: 'U ruci', en: 'In hand' },
    detail: {
      bs: 'Čvrsta gornja ručka i stabilna baza čuvaju formu torbe tokom cijelog dana.',
      en: 'A structured top handle and firm base keep the silhouette upright all day.',
    },
  },
};

export const CATEGORY_FILTERS: { id: ProductCategoryId; label: LocalizedText }[] = [
  { id: 'all', label: { bs: 'Sve (5)', en: 'All (5)' } },
  { id: 'tote', label: { bs: 'Na rame', en: 'Shoulder & Tote' } },
  { id: 'crossbody', label: { bs: 'Preko tijela', en: 'Crossbody' } },
  { id: 'backpack', label: { bs: 'Ruksaci', en: 'Backpacks' } },
];

export const PRODUCTS: Product[] = [
  {
    id: 'shopper-classic',
    sku: 'ATL-SH-01',
    categoryId: 'tote',
    name: { bs: 'Shopper — kestenjasta', en: 'Shopper — chestnut' },
    subtitle: { bs: 'Tri načina nošenja · puni volumen', en: 'Three ways to carry · full volume' },
    category: { bs: 'Torba na rame', en: 'Everyday tote' },
    priceKm: 290,
    leadTime: { bs: '10–14 dana', en: '10–14 days' },
    editionNote: { bs: 'Jesenji lookbook', en: 'Autumn lookbook' },
    dimensions: '38 × 30 × 12 cm',
    weight: '780 g',
    material: { bs: 'Goveđa koža, prirodno štavljena', en: 'Full-grain vegetable-tanned leather' },
    lining: { bs: 'Nebojadisano pamučno platno', en: 'Raw cotton canvas' },
    hardware: { bs: 'Patentni zatvarač i ojačani šavovi', en: 'Top zipper and reinforced stitching' },
    description: {
      bs: 'Naš prepoznatljivi dnevni model iz sarajevske radionice. Dovoljno prostrana za laptop od 15 inča, bilježnicu i svakodnevne sitnice, uz čistu liniju bez suvišnih ukrasa.',
      en: 'Our signature daily carry from Sarajevo. Sized comfortably for a 15-inch laptop, notebook, and daily essentials with clean lines and zero superfluous hardware.',
    },
    highlights: [
      { bs: 'Unutrašnji džep na zip za telefon i ključeve', en: 'Internal zippered pocket for phone and keys' },
      { bs: 'Ojačano dvostruko dno koje čuva formu', en: 'Double-layered structured base holds its shape' },
      { bs: 'Ručno farbane i polirane ivice kože', en: 'Hand-burnished and sealed leather edges' },
    ],
    carryModes: ['shoulder', 'backpack', 'hand'],
    variants: [
      {
        toneId: 'chestnut',
        cardImage: MEDIA.toteAngle,
        cardFit: 'contain',
        cardIsStudio: true,
        wornImage: MEDIA.lookbookFront,
        seasonLabel: { bs: 'Jesen', en: 'Autumn' },
        gallery: [
          {
            id: 'sh-angle',
            src: MEDIA.toteAngle,
            alt: { bs: 'Kestenjasta shopper torba iz ugla 3/4', en: 'Chestnut shopper tote 3/4 angle' },
            caption: { bs: 'Studijski ugao 3/4', en: 'Studio 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'sh-front',
            src: MEDIA.toteFront,
            alt: { bs: 'Kestenjasta shopper torba sprijeda', en: 'Chestnut shopper tote front view' },
            caption: { bs: 'Prednji pogled', en: 'Front elevation' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'sh-side',
            src: MEDIA.lookbookSide,
            alt: { bs: 'Žena nosi kestenjastu shopper torbu u jesenjem parku', en: 'Woman wearing chestnut tote in autumn park' },
            caption: { bs: 'Jesen — profil', en: 'Autumn — side profile' },
            objectPosition: '50% 22%',
            fit: 'cover',
          },
          {
            id: 'sh-walk',
            src: MEDIA.lookbookFront,
            alt: { bs: 'Jesenji lookbook — šetalište Sarajevo', en: 'Autumn lookbook — Sarajevo promenade' },
            caption: { bs: 'Jesen — lookbook', en: 'Autumn — lookbook' },
            objectPosition: '50% 22%',
            fit: 'cover',
          },
        ],
      },
    ],
  },
  {
    id: 'heritage-backpack',
    sku: 'ATL-RK-02',
    categoryId: 'backpack',
    name: { bs: 'Ruksak sa kopčama', en: 'Heritage Buckle Backpack' },
    subtitle: { bs: 'Antikni mesing · prednji džep na kopču', en: 'Antique brass · buckled front pocket' },
    category: { bs: 'Ruksak', en: 'Backpack' },
    priceKm: 340,
    leadTime: { bs: '12–16 dana', en: '12–16 days' },
    editionNote: { bs: 'Zimski lookbook', en: 'Winter lookbook' },
    dimensions: '36 × 28 × 14 cm',
    weight: '980 g',
    material: { bs: 'Punozrna uljena goveđa koža', en: 'Full-grain oiled cowhide leather' },
    lining: { bs: 'Teško pamučno platno, podstavljeni džep', en: 'Heavy cotton canvas, padded sleeve' },
    hardware: { bs: 'Masivne mesingane kopče i zakovice', en: 'Solid antique brass buckles & rivets' },
    description: {
      bs: 'Klasični gradski ruksak ručno šiven od debele prirodno štavljene kože koja s godinama dobija duboku patinu. Staje laptop od 14 inča, knjige i šal, uz dva bočna džepa za termosicu.',
      en: 'A classic city backpack hand-stitched from thick vegetable-tanned leather that ages gracefully. Fits a 14-inch laptop, books, and essentials with side slip pockets.',
    },
    highlights: [
      { bs: 'Dva bočna džepa i prednja pregrada na kopču', en: 'Two side slip pockets & buckled front compartment' },
      { bs: 'Široke podesive naramenice od duple kože', en: 'Wide adjustable double-layer leather straps' },
      { bs: 'Zatvaranje na vezicu ispod kožnog preklopa', en: 'Drawstring cinch closure beneath top flap' },
    ],
    carryModes: ['backpack', 'hand'],
    variants: [
      {
        toneId: 'cognac',
        cardImage: MEDIA.backpackCognacFront,
        cardFit: 'contain',
        cardIsStudio: true,
        wornImage: MEDIA.wornWinterBackpack,
        seasonLabel: { bs: 'Zima', en: 'Winter' },
        gallery: [
          {
            id: 'bp-cog-front',
            src: MEDIA.backpackCognacFront,
            alt: { bs: 'Konjak kožni ruksak sprijeda', en: 'Cognac leather backpack front view' },
            caption: { bs: 'Konjak — sprijeda', en: 'Cognac — front' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'bp-cog-angle',
            src: MEDIA.backpackCognacAngle,
            alt: { bs: 'Konjak kožni ruksak iz ugla', en: 'Cognac leather backpack angled view' },
            caption: { bs: 'Konjak — ugao 3/4', en: 'Cognac — 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'bp-cog-worn',
            src: MEDIA.wornWinterBackpack,
            alt: { bs: 'Zimski lookbook — konjak ruksak u snježnom parku', en: 'Winter lookbook — cognac backpack in snow' },
            caption: { bs: 'Zima — lookbook', en: 'Winter — lookbook' },
            objectPosition: '50% 24%',
            fit: 'cover',
          },
        ],
      },
      {
        toneId: 'obsidian',
        cardImage: MEDIA.backpackBlackFront,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'bp-blk-front',
            src: MEDIA.backpackBlackFront,
            alt: { bs: 'Crni kožni ruksak sprijeda', en: 'Black leather backpack front view' },
            caption: { bs: 'Crna — sprijeda', en: 'Black — front' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'bp-blk-bs',
            src: MEDIA.backpackBlackBackSide,
            alt: { bs: 'Crni kožni ruksak straga i s boka', en: 'Black leather backpack back and side views' },
            caption: { bs: 'Leđa i bočni profil', en: 'Back and side profile' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
      {
        toneId: 'espresso',
        cardImage: MEDIA.backpackEspressoFront,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'bp-esp-front',
            src: MEDIA.backpackEspressoFront,
            alt: { bs: 'Tamno smeđi kožni ruksak sprijeda', en: 'Dark espresso leather backpack front view' },
            caption: { bs: 'Tamno smeđa — sprijeda', en: 'Dark espresso — front' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'bp-esp-bs',
            src: MEDIA.backpackEspressoBackSide,
            alt: { bs: 'Tamno smeđi kožni ruksak straga i s boka', en: 'Dark espresso backpack back and side views' },
            caption: { bs: 'Leđa i bočni profil', en: 'Back and side profile' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
    ],
  },
  {
    id: 'crossbody-mini',
    sku: 'ATL-CB-03',
    categoryId: 'crossbody',
    name: { bs: 'Crossbody s kopčom', en: 'Single-Buckle Crossbody' },
    subtitle: { bs: 'Zaobljeni preklop · kompaktna silueta', en: 'Curved flap · compact silhouette' },
    category: { bs: 'Preko tijela', en: 'Crossbody' },
    priceKm: 240,
    leadTime: { bs: '8–12 dana', en: '8–12 days' },
    editionNote: { bs: 'Proljetni lookbook', en: 'Spring lookbook' },
    dimensions: '23 × 19 × 8 cm',
    weight: '490 g',
    material: { bs: 'Mekana teleća koža punog zrna', en: 'Supple full-grain calf leather' },
    lining: { bs: 'Pamučno platno sa kožnim rubom', en: 'Cotton canvas with leather trim' },
    hardware: { bs: 'Brushed mesingana kopča i karabini', en: 'Brushed antique brass buckle' },
    description: {
      bs: 'Lagana svakodnevna torba sa zaobljenim preklopom i kratkom ručkom. Ide preko tijela za šetnju ili u ruku za večernji izlazak — dostupna u četiri pažljivo odabrane boje.',
      en: 'A compact everyday crossbody with a softly rounded flap and top handle. Worn hands-free on city walks or carried in hand — available in four curated leather finishes.',
    },
    highlights: [
      { bs: 'Magnetna kopča ispod dekorativnog remena', en: 'Quick hidden snap beneath the brass buckle' },
      { bs: 'Zadnji otvoreni džep za brzi pristup telefonu', en: 'Rear slip pocket for quick phone access' },
      { bs: 'Četiri sezonske nijanse kože u ponudi', en: 'Available in four seasonal leather finishes' },
    ],
    carryModes: ['crossbody', 'shoulder', 'hand'],
    variants: [
      {
        toneId: 'cognac',
        cardImage: MEDIA.crossbodyCognacAngle,
        cardFit: 'contain',
        cardIsStudio: true,
        wornImage: MEDIA.wornSpringCrossbody,
        seasonLabel: { bs: 'Proljeće', en: 'Spring' },
        gallery: [
          {
            id: 'cb-cog-angle',
            src: MEDIA.crossbodyCognacAngle,
            alt: { bs: 'Konjak crossbody torba sa jednom kopčom', en: 'Cognac single-buckle crossbody bag' },
            caption: { bs: 'Konjak — ugao 3/4', en: 'Cognac — 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'cb-cog-worn',
            src: MEDIA.wornSpringCrossbody,
            alt: { bs: 'Proljetni lookbook — konjak crossbody na šetalištu', en: 'Spring lookbook — cognac crossbody on promenade' },
            caption: { bs: 'Proljeće — lookbook', en: 'Spring — lookbook' },
            objectPosition: '50% 24%',
            fit: 'cover',
          },
        ],
      },
      {
        toneId: 'burgundy',
        cardImage: MEDIA.crossbodyBurgundyAngle,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'cb-bur-angle',
            src: MEDIA.crossbodyBurgundyAngle,
            alt: { bs: 'Bordo crvena crossbody torba sa kopčom', en: 'Burgundy single-buckle crossbody bag' },
            caption: { bs: 'Bordo crvena — ugao 3/4', en: 'Burgundy — 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
      {
        toneId: 'olive',
        cardImage: MEDIA.crossbodyOliveAngle,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'cb-olv-angle',
            src: MEDIA.crossbodyOliveAngle,
            alt: { bs: 'Maslinasto zelena crossbody torba sa kopčom', en: 'Olive green single-buckle crossbody bag' },
            caption: { bs: 'Maslinasta — ugao 3/4', en: 'Olive green — 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
      {
        toneId: 'obsidian',
        cardImage: MEDIA.crossbodyBlackAngle,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'cb-blk-angle',
            src: MEDIA.crossbodyBlackAngle,
            alt: { bs: 'Crna crossbody torba sa kopčom', en: 'Black single-buckle crossbody bag' },
            caption: { bs: 'Crna — ugao 3/4', en: 'Black — 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
    ],
  },
  {
    id: 'hobo-shoulder',
    sku: 'ATL-HB-04',
    categoryId: 'tote',
    name: { bs: 'Hobo torba na rame', en: 'Soft Leather Hobo' },
    subtitle: { bs: 'Mekana forma · lagana za svaki dan', en: 'Slouchy drape · effortless daily carry' },
    category: { bs: 'Torba na rame', en: 'Shoulder bag' },
    priceKm: 260,
    leadTime: { bs: '10–12 dana', en: '10–12 days' },
    editionNote: { bs: 'Ljetni lookbook', en: 'Summer lookbook' },
    dimensions: '35 × 28 × 13 cm',
    weight: '620 g',
    material: { bs: 'Mekana voskom tretirana koža', en: 'Supple wax-finished full-grain leather' },
    lining: { bs: 'Lagano pamučno platno', en: 'Lightweight cotton canvas' },
    hardware: { bs: 'Mesingane alke i skriveni gornji zip', en: 'Brass rings & concealed top zip' },
    description: {
      bs: 'Opuštena silueta koja prirodno prati pokret tijela. Izuzetno mekana na dodir i lagana na ramenu — savršena za ljetne dane, putovanja i opušteni gradski ritam.',
      en: 'A gently draped silhouette that moves naturally against the body. Remarkably soft to the touch and light on the shoulder for summer days and everyday ease.',
    },
    highlights: [
      { bs: 'Široki jednokomadni remen koji ne klizi s ramena', en: 'Wide single-piece strap stays securely on shoulder' },
      { bs: 'Skriveni unutrašnji džep sa patentnim zatvaračem', en: 'Hidden internal zippered pocket for valuables' },
      { bs: 'Mekano oblikovani uglovi otporni na savijanje', en: 'Softly gathered corners resist creasing' },
    ],
    carryModes: ['shoulder', 'hand'],
    variants: [
      {
        toneId: 'cognac',
        cardImage: MEDIA.hoboCognacFront,
        cardFit: 'contain',
        cardIsStudio: true,
        wornImage: MEDIA.wornSummerHobo,
        seasonLabel: { bs: 'Ljeto', en: 'Summer' },
        gallery: [
          {
            id: 'hb-cog-front',
            src: MEDIA.hoboCognacFront,
            alt: { bs: 'Konjak hobo torba na rame sprijeda', en: 'Cognac hobo shoulder bag front view' },
            caption: { bs: 'Konjak — sprijeda', en: 'Cognac — front' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'hb-cog-angle',
            src: MEDIA.hoboCognacAngle,
            alt: { bs: 'Konjak hobo torba iz bočnog ugla', en: 'Cognac hobo bag 3/4 view' },
            caption: { bs: 'Konjak — ugao 3/4', en: 'Cognac — 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
          {
            id: 'hb-cog-worn',
            src: MEDIA.wornSummerHobo,
            alt: { bs: 'Ljetni lookbook — konjak hobo torba na šetalištu', en: 'Summer lookbook — cognac hobo bag on promenade' },
            caption: { bs: 'Ljeto — lookbook', en: 'Summer — lookbook' },
            objectPosition: '50% 24%',
            fit: 'cover',
          },
        ],
      },
      {
        toneId: 'saddle',
        cardImage: MEDIA.hoboSaddleAngle,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'hb-sad-angle',
            src: MEDIA.hoboSaddleAngle,
            alt: { bs: 'Topla smeđa hobo torba na rame', en: 'Saddle brown hobo shoulder bag' },
            caption: { bs: 'Topla smeđa — ugao 3/4', en: 'Saddle brown — 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
      {
        toneId: 'obsidian',
        cardImage: MEDIA.hoboBlackAngle,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'hb-blk-angle',
            src: MEDIA.hoboBlackAngle,
            alt: { bs: 'Crna hobo torba na rame', en: 'Black hobo shoulder bag' },
            caption: { bs: 'Crna — ugao 3/4', en: 'Black — 3/4 angle' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
    ],
  },
  {
    id: 'messenger-satchel',
    sku: 'ATL-MS-05',
    categoryId: 'crossbody',
    name: { bs: 'Poštarska torba (Satchel)', en: 'Two-Buckle Satchel' },
    subtitle: { bs: 'Dvije kopče · čvrsta ručka i remen', en: 'Twin buckles · top handle & strap' },
    category: { bs: 'Preko tijela', en: 'Satchel / Messenger' },
    priceKm: 285,
    leadTime: { bs: '10–14 dana', en: '10–14 days' },
    dimensions: '31 × 24 × 10 cm',
    weight: '840 g',
    material: { bs: 'Punozrna goveđa koža sa prirodnim zrnom', en: 'Full-grain pebbled cowhide leather' },
    lining: { bs: 'Pamučno platno sa odjeljkom za tablet', en: 'Cotton canvas with tablet divider' },
    hardware: { bs: 'Odvojivi mesingani karabini i dvije kopče', en: 'Detachable brass clasps & twin buckles' },
    description: {
      bs: 'Strukturirana radna i gradska torba inspirisana klasičnim poštarskim modelima. Lako prima iPad, bilježnicu formata A4 i svakodnevnu opremu, uz odvojivi remen za nošenje preko tijela.',
      en: 'A structured work-to-weekend satchel inspired by vintage postal bags. Comfortably holds a tablet, notebooks, and daily essentials with a detachable crossbody strap.',
    },
    highlights: [
      { bs: 'Dva prednja džepa ispod preklopa sa duplom kopčom', en: 'Twin front pockets beneath double-buckle flap' },
      { bs: 'Odvojivi široki remen sa mesinganim karabinima', en: 'Detachable wide strap with solid brass swivel clasps' },
      { bs: 'Ojačana ručka za nošenje u ruci kao aktovka', en: 'Reinforced handle for briefcase-style carry' },
    ],
    carryModes: ['crossbody', 'hand', 'shoulder'],
    variants: [
      {
        toneId: 'cognac',
        cardImage: MEDIA.satchelCognacFront,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'ms-cog-front',
            src: MEDIA.satchelCognacFront,
            alt: { bs: 'Konjak poštarska torba sa dvije kopče', en: 'Cognac two-buckle satchel front view' },
            caption: { bs: 'Konjak — sprijeda', en: 'Cognac — front' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
      {
        toneId: 'saddle',
        cardImage: MEDIA.satchelSaddleFront,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'ms-sad-front',
            src: MEDIA.satchelSaddleFront,
            alt: { bs: 'Topla smeđa poštarska torba sa dvije kopče', en: 'Saddle brown two-buckle satchel front view' },
            caption: { bs: 'Topla smeđa — sprijeda', en: 'Saddle brown — front' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
      {
        toneId: 'obsidian',
        cardImage: MEDIA.satchelBlackFront,
        cardFit: 'contain',
        cardIsStudio: true,
        gallery: [
          {
            id: 'ms-blk-front',
            src: MEDIA.satchelBlackFront,
            alt: { bs: 'Crna poštarska torba sa dvije kopče', en: 'Black two-buckle satchel front view' },
            caption: { bs: 'Crna — sprijeda', en: 'Black — front' },
            fit: 'contain',
            isStudio: true,
          },
        ],
      },
    ],
  },
];

export const SEASONS_STORY: SeasonStoryItem[] = [
  {
    id: 'spring',
    label: { bs: 'Proljeće', en: 'Spring' },
    bagTitle: { bs: 'Crossbody — konjak', en: 'Crossbody — cognac' },
    image: MEDIA.wornSpringCrossbody,
    alt: {
      bs: 'Proljetni lookbook: žena u mantilu nosi konjak crossbody torbu sarajevskim šetalištem',
      en: 'Spring lookbook: woman in trench coat wearing cognac crossbody bag on the promenade',
    },
    objectPosition: '50% 22%',
    productId: 'crossbody-mini',
    toneId: 'cognac',
  },
  {
    id: 'summer',
    label: { bs: 'Ljeto', en: 'Summer' },
    bagTitle: { bs: 'Hobo — konjak', en: 'Hobo — cognac' },
    image: MEDIA.wornSummerHobo,
    alt: {
      bs: 'Ljetni lookbook: žena u lanenoj kombinaciji nosi konjak hobo torbu',
      en: 'Summer lookbook: woman in navy linen carrying cognac hobo shoulder bag',
    },
    objectPosition: '50% 20%',
    productId: 'hobo-shoulder',
    toneId: 'cognac',
  },
  {
    id: 'autumn',
    label: { bs: 'Jesen', en: 'Autumn' },
    bagTitle: { bs: 'Shopper — kestenjasta', en: 'Shopper — chestnut' },
    image: MEDIA.lookbookSide,
    alt: {
      bs: 'Jesenji lookbook: žena u maslinastom kaputu nosi kestenjastu shopper torbu',
      en: 'Autumn lookbook: woman in olive coat wearing chestnut shopper tote',
    },
    objectPosition: '50% 22%',
    productId: 'shopper-classic',
    toneId: 'chestnut',
  },
  {
    id: 'winter',
    label: { bs: 'Zima', en: 'Winter' },
    bagTitle: { bs: 'Ruksak — konjak', en: 'Backpack — cognac' },
    image: MEDIA.wornWinterBackpack,
    alt: {
      bs: 'Zimski lookbook: žena u tamnom kaputu na snijegu nosi konjak kožni ruksak',
      en: 'Winter lookbook: woman in wool coat in the snow wearing cognac leather backpack',
    },
    objectPosition: '50% 22%',
    productId: 'heritage-backpack',
    toneId: 'cognac',
  },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'courier_bih',
    title: { bs: 'Brza pošta (BiH)', en: 'Express Courier (BiH)' },
    description: { bs: 'Besplatno za narudžbe od 350 KM', en: 'Free on orders over 350 KM' },
    priceKm: 12,
    freeThresholdKm: FREE_SHIPPING_THRESHOLD_KM,
    eta: { bs: '1–2 radna dana nakon izrade', en: '1–2 business days after crafting' },
  },
  {
    id: 'pickup_sarajevo',
    title: { bs: 'Lično preuzimanje (Sarajevo)', en: 'Workshop Pickup (Sarajevo)' },
    description: { bs: 'Baščaršija · dogovor termina telefonom', en: 'Old Town · scheduled by phone' },
    priceKm: 0,
    eta: { bs: 'Odmah po završetku izrade', en: 'Ready upon completion' },
  },
  {
    id: 'courier_eu',
    title: { bs: 'Međunarodna dostava (EU)', en: 'International Shipping (EU)' },
    description: { bs: 'Praćena pošiljka sa osiguranjem', en: 'Tracked and insured parcel' },
    priceKm: 35,
    eta: { bs: '5–8 radnih dana nakon izrade', en: '5–8 business days after crafting' },
  },
];

export function formatKm(amount: number): string {
  return `${Math.round(amount).toLocaleString('bs-BA')} KM`;
}

export function formatEurApprox(amountKm: number): string {
  const eur = Math.round(amountKm / EUR_RATE);
  return `≈ €${eur}`;
}

export function getToneById(id: LeatherToneId): LeatherToneOption {
  return LEATHER_TONES[id] ?? LEATHER_TONES.chestnut;
}

export function getProductById(id: string): Product {
  return PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0];
}

export function getVariantForTone(product: Product, toneId: LeatherToneId): ProductVariant {
  return product.variants.find((v) => v.toneId === toneId) ?? product.variants[0];
}

export function t(text: LocalizedText, lang: Lang): string {
  return text[lang];
}

export const UI = {
  demoBar: {
    bs: 'Demo — naziv, cijene i naplata su privremeni (nema stvarne naplate)',
    en: 'Demo — name, prices and checkout are simulated (no real charge)',
  },
  nav: {
    collection: { bs: 'Kolekcija', en: 'Collection' },
    detail: { bs: 'Komad', en: 'The piece' },
    film: { bs: 'U pokretu', en: 'In motion' },
    story: { bs: 'Četiri doba', en: 'Four seasons' },
    contact: { bs: 'Kontakt', en: 'Contact' },
    cart: { bs: 'Korpa', en: 'Bag' },
  },
  hero: {
    kicker: { bs: 'Sarajevo · Ručna izrada', en: 'Sarajevo · Handmade leather' },
    title: { bs: 'Jedna radionica, pet klasičnih oblika.', en: 'One workshop, five timeless silhouettes.' },
    body: {
      bs: 'Ručno rađena koža iz Sarajeva. Shopper, ruksak, crossbody, hobo i satchel — u više nijansi kože za svako godišnje doba.',
      en: 'Handmade leather from Sarajevo. Shopper, backpack, crossbody, hobo and satchel — crafted in multiple shades for every season.',
    },
    cta: { bs: 'Pogledaj kolekciju', en: 'View collection' },
  },
  collection: {
    eyebrow: { bs: 'Kolekcija', en: 'Collection' },
    title: { bs: 'Komadi koji se rade po narudžbi', en: 'Pieces made to order' },
    quickAdd: { bs: 'Dodaj u korpu', en: 'Add to bag' },
    viewDetails: { bs: 'Detalji', en: 'Details' },
    leadPrefix: { bs: 'Izrada', en: 'Craft time' },
    colorsCount: { bs: 'boje', en: 'finishes' },
  },
  pdp: {
    eyebrow: { bs: 'Komad', en: 'The piece' },
    carryLabel: { bs: 'Način nošenja', en: 'Way to carry' },
    toneLabel: { bs: 'Nijansa kože', en: 'Leather finish' },
    monogramLabel: { bs: 'Utiskivanje inicijala (opcionalno)', en: 'Blind-debossed monogram (optional)' },
    monogramPlaceholder: { bs: 'npr. AM', en: 'e.g. AM' },
    monogramHelp: { bs: 'Do 3 slova · ručni otisak na unutrašnjoj etiketi (+15 KM)', en: 'Up to 3 letters · stamped inside (+15 KM)' },
    giftLabel: { bs: 'Poklon pakovanje u lanenoj kesi i čestitka (+10 KM)', en: 'Gift wrapping in linen bag & note (+10 KM)' },
    addToCart: { bs: 'Dodaj u korpu', en: 'Add to bag' },
    addedToast: { bs: 'Dodato u korpu', en: 'Added to your bag' },
    askOrder: { bs: 'Upitaj za posebne dimenzije', en: 'Ask about custom sizing' },
    specs: {
      material: { bs: 'Materijal', en: 'Material' },
      dimensions: { bs: 'Dimenzije', en: 'Dimensions' },
      weight: { bs: 'Težina', en: 'Weight' },
      lining: { bs: 'Postava', en: 'Lining' },
      leadTime: { bs: 'Rok izrade', en: 'Lead time' },
      shipping: { bs: 'Dostava', en: 'Shipping' },
      shippingValue: { bs: 'Besplatno u BiH preko 350 KM', en: 'Free in BiH over 350 KM' },
    },
  },
  film: {
    eyebrow: { bs: 'U pokretu', en: 'In motion' },
    title: { bs: 'Šetalište, kasna jesen', en: 'The promenade, late autumn' },
    body: {
      bs: 'Kratki snimci sa istih lokacija prate kolekciju kroz godinu. Bez muzike — samo koraci i lišće.',
      en: 'Short films from the same locations follow the collection through the year. No music — just footsteps and leaves.',
    },
    hint: { bs: 'Uključite zvuk za ambijent.', en: 'Turn the sound on for ambience.' },
  },
  story: {
    eyebrow: { bs: 'Četiri godišnja doba', en: 'Four seasons' },
    title: { bs: 'Ista ulica, četiri modela', en: 'One promenade, four silhouettes' },
    body: {
      bs: 'Kolekcija je fotografisana na istom sarajevskom šetalištu od proljeća do zime. Kliknite na sezonu da pogledate model i nijansu sa fotografije.',
      en: 'Photographed along the exact same Sarajevo promenade from spring through winter. Select any season to inspect the featured bag and finish.',
    },
    openPiece: { bs: 'Pogledaj komad', en: 'View piece' },
  },
  contact: {
    eyebrow: { bs: 'Kontakt', en: 'Contact' },
    title: { bs: 'Narudžbe i pitanja', en: 'Orders and questions' },
    body: {
      bs: 'Svaki komad se radi po narudžbi. Javite se za boju, dimenzije ili rok izrade.',
      en: 'Every piece is made to order. Get in touch about colour, dimensions or lead time.',
    },
    name: { bs: 'Ime i prezime', en: 'Full name' },
    email: { bs: 'Email adresa', en: 'Email address' },
    message: { bs: 'Poruka ili upit za model', en: 'Message or inquiry' },
    send: { bs: 'Pošalji poruku', en: 'Send message' },
    sentTitle: { bs: 'Poruka je poslata (demo)', en: 'Message sent (demo)' },
    sentBody: {
      bs: 'Hvala na upitu. U pravoj verziji odgovor stiže na vašu email adresu u roku od 24 sata.',
      en: 'Thank you for reaching out. In the live store, a reply arrives within 24 hours.',
    },
    another: { bs: 'Pošalji novi upit', en: 'Send another inquiry' },
  },
  cart: {
    title: { bs: 'Vaša korpa', en: 'Your bag' },
    emptyTitle: { bs: 'Korpa je trenutno prazna', en: 'Your bag is currently empty' },
    emptyBody: {
      bs: 'Odaberite model iz kolekcije i prilagodite nijansu kože ili monogram.',
      en: 'Choose a piece from the collection and customize its finish or monogram.',
    },
    browse: { bs: 'Pogledaj kolekciju', en: 'Browse collection' },
    freeShippingAway: {
      bs: 'Još {amount} do besplatne dostave u BiH.',
      en: '{amount} away from free shipping in BiH.',
    },
    freeShippingUnlocked: {
      bs: 'Ostvarili ste besplatnu dostavu u BiH.',
      en: 'You have unlocked free shipping in BiH.',
    },
    promoLabel: { bs: 'Promo kod (demo: ATELJE10)', en: 'Promo code (demo: ATELJE10)' },
    apply: { bs: 'Primijeni', en: 'Apply' },
    remove: { bs: 'Ukloni', en: 'Remove' },
    subtotal: { bs: 'Međuzbir', en: 'Subtotal' },
    discount: { bs: 'Popust (10%)', en: 'Discount (10%)' },
    shipping: { bs: 'Dostava', en: 'Shipping' },
    shippingFree: { bs: 'Besplatno', en: 'Free' },
    shippingCalc: { bs: 'Na sljedećem koraku', en: 'Calculated at checkout' },
    total: { bs: 'Ukupno', en: 'Total' },
    proceed: { bs: 'Nastavi na naplatu', en: 'Proceed to checkout' },
    monogramTag: { bs: 'Monogram', en: 'Monogram' },
    giftTag: { bs: 'Poklon pakovanje', en: 'Gift wrapped' },
  },
  checkout: {
    title: { bs: 'Naplata (demo)', en: 'Checkout (demo)' },
    stepShipping: { bs: 'Dostava', en: 'Delivery' },
    stepPayment: { bs: 'Plaćanje', en: 'Payment' },
    stepConfirm: { bs: 'Potvrda', en: 'Confirmation' },
    backToCart: { bs: 'Nazad u korpu', en: 'Back to bag' },
    back: { bs: 'Nazad', en: 'Back' },
    nextPayment: { bs: 'Nastavi na plaćanje', en: 'Continue to payment' },
    placeOrder: { bs: 'Potvrdi narudžbu', en: 'Place demo order' },
    fillDemo: { bs: 'Popuni test podatke', en: 'Fill demo details' },
    processing: { bs: 'Obrađujem narudžbu…', en: 'Processing order…' },
    orderConfirmed: { bs: 'Narudžba potvrđena', en: 'Order confirmed' },
    orderSub: {
      bs: 'Hvala! Ovo je simulirana narudžba sačuvana samo u vašem pregledniku.',
      en: 'Thank you! This is a simulated order stored locally in your browser.',
    },
    printReceipt: { bs: 'Štampaj potvrdu', en: 'Print receipt' },
    viewOrders: { bs: 'Moje narudžbe', en: 'Demo orders' },
    continueShopping: { bs: 'Nastavi kupovinu', en: 'Continue shopping' },
    codTitle: { bs: 'Plaćanje pouzećem', en: 'Cash on delivery' },
    codDesc: { bs: 'Plaćate gotovinom kuriru prilikom preuzimanja pošiljke.', en: 'Pay in cash to the courier upon delivery.' },
    cardTitle: { bs: 'Kartično plaćanje (Demo)', en: 'Card payment (Demo)' },
    cardDesc: { bs: 'Visa / Mastercard · simulacija bez stvarnog terećenja.', en: 'Visa / Mastercard · simulated, no real charge.' },
    bankTitle: { bs: 'Žiralno plaćanje', en: 'Bank transfer' },
    bankDesc: { bs: 'Uplata na račun nakon potvrde narudžbe.', en: 'Transfer to bank account after order confirmation.' },
  },
  footer: {
    location: { bs: 'Sarajevo, Bosna i Hercegovina', en: 'Sarajevo, Bosnia and Herzegovina' },
    orders: { bs: 'Demo narudžbe', en: 'Demo orders' },
    copy: { bs: '© 2026 Atelje · Demo prodavnica', en: '© 2026 Atelje · Demo storefront' },
  },
} as const;
