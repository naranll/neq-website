export const categories = [
  { id: "tractors", name: "Трактор" },
  { id: "tillage", name: "Хөрс боловсруулах техник" },
  { id: "seeders", name: "Үрлүүр" },
  { id: "sprayers", name: "Цацагч" },
  { id: "hay", name: "Хадлангийн техник" },
] as const;

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProductView {
  title: string;
  description: string;
  image: ProductImage;
}

export interface ProductSection {
  id: string;
  title: string;
  description: string;
  specs?: readonly (readonly [string, string])[];
  image?: ProductImage;
  gallery?: readonly ProductView[];
  fallback?: string;
}

export interface Product {
  slug: string;
  brand: string;
  model: string;
  category: (typeof categories)[number]["id"];
  type: string;
  image: string;
  cardImage: string;
  summary: string;
  specs: readonly (readonly [string, string])[];
  configuration?: string;
  sections: readonly ProductSection[];
  source: string;
  specificationSource?: string;
  mediaSource?: string;
}

// Local photos are demo media pending confirmation of exact provenance and
// permission. The manufacturer links are the specification references.
export const products: readonly Product[] = [
  {
    slug: "kirovets-k-730m",
    brand: "KIROVETS",
    model: "K-730M",
    category: "tractors",
    type: "Трактор",
    image: "/img/k730.png",
    cardImage: "/img/k730-card.jpg",
    summary: "Хөдөө аж ахуйн талбайн ажилд зориулсан К-7М цувралын трактор.",
    specs: [["Хөдөлгүүрийн чадал", "300 м.х."], ["Дүүжин төхөөрөмжийн өргөх чадал", "8,500 кг"]],
    configuration: "Standard 1",
    sections: [
      {
        id: "cabin", title: "Кабин",
        description: "КОМФОРТ ПЛЮС — өргөн харагдац, тав тухтай ажлын орчин.",
        gallery: [
          {
            title: "Операторын ажлын байр",
            description: "Хоёр хүний суудалтай, панорам шиллэгээтэй кабин нь дуу чимээ, доргилтыг тусгаарладаг. Операторын суудал хийн зөөлөвчтэй.",
            image: { src: "/img/kirovets-k7m-cabin.jpg", alt: "К-7М Стандарт кабины жолооны хүрд, операторын суудал, хажуугийн удирдлага", width: 800, height: 450 },
          },
          {
            title: "Халаалт, агааржуулалт",
            description: "Халаагуур, агааржуулагч нь К-7М Стандарт цувралын бүх иж бүрдэлд ордог. Таазны агааржуулалтын хэсэг нь ажлын орчны температурыг тохируулах боломжтой.",
            image: { src: "/img/kirovets-k7m-climate.jpg", alt: "К-7М Стандарт кабины таазны агааржуулалтын нүх ба удирдлага", width: 800, height: 450 },
          },
        ],
      },
      {
        id: "engine", title: "Хөдөлгүүр",
        description: "V хэлбэрийн 8 цилиндртэй ТМЗ хөдөлгүүр.",
        specs: [["Загвар", "ТМЗ 8481.10-11"], ["Чадал", "300 м.х. (220 кВт)"], ["Эргэлтийн хурд", "1,900 эрг/мин"]],
        image: { src: "/img/kirovets-k7m-engine.jpg", alt: "К-7М Стандарт цувралын ТМЗ хөдөлгүүр", width: 600, height: 450, caption: "К-7М Стандарт · Үйлдвэрлэгчийн танилцуулгын зураг" },
      },
      {
        id: "transmission", title: "Хүч дамжуулалт",
        description: "Т7 автомат хурдны хайрцаг, дөрвөн горимтой.",
        specs: [["Урагшлах араа", "16"], ["Ухрах араа", "8"], ["Гидравлик насос (үндсэн)", "180 л/мин"]],
        image: { src: "/img/kirovets-k7m-transmission.jpg", alt: "К-7М цувралын Т7 хурдны хайрцаг", width: 800, height: 447, caption: "К-7М Стандарт · Үйлдвэрлэгчийн танилцуулгын зураг" },
      },
      {
        id: "options", title: "Тоноглол",
        description: "270 л/мин-ийн MEGAPOTOK гидравлик насос болон арын хүч авах голыг нэмэлтээр сонгох боломжтой. Нийлүүлэх иж бүрдлийг лавлана уу.",
        specs: [["Нэмэлт насос", "270 л/мин"], ["Хүч авах гол", "1,000 эсвэл 540/1,000 эрг/мин"]],
      },
      {
        id: "video", title: "Бичлэг",
        description: "К-730М загварын баталгаажсан ажлын бичлэгийг бэлтгэж байна.",
      },
    ],
    source: "https://en.kirovets-ptz.com/",
    specificationSource: "https://kirovets-ptz.com/upload/iblock/b37/8dw13l9zj9mtjdljdkg8ttqnghj1h3be/Листовка%20ТТХ%20по%20тракторам%20КИРОВЕЦ%20серии%20К-5%20и%20К-7М.pdf",
    mediaSource: "https://kirovets-ptz.com/catalog/selkhoztekhnika/selskohozyajstvennye-traktory/kirovets-k7m/",
  },
  {
    slug: "featagro-st-9000-prima",
    brand: "FEATAGRO",
    model: "ST-9000 PRIMA",
    category: "seeders",
    type: "Нарийвчлалтай үрлүүр",
    image: "/img/featagro-st9000.jpg",
    cardImage: "/img/featagro-st9000-card.jpg",
    summary: "Наранцэцэг, эрдэнэ шиш болон бусад техникийн ургамлын үрлүүр.",
    specs: [["Ажлын өргөн", "9 м"], ["Мөрийн тоо", "12"]],
    sections: [
      {
        id: "sowing", title: "Тариалалт",
        description: "Наранцэцэг, эрдэнэ шиш болон бусад техникийн ургамлын үрийг хоёр дискэн хошуугаар нарийвчлалтай тарина.",
        specs: [["Мөр хоорондын зай", "75 см"], ["Үрний сав", "2 × 400 л"]],
        image: {
          src: "/img/featagro-st9000-schema.jpg",
          alt: "ST-9000 PRIMA үрлүүрийн эд ангийн бүдүүвч зураг",
          width: 2254,
          height: 1151,
        },
      },
      {
        id: "fertilizer", title: "Бордоо өгөх систем",
        description: "Мөхлөгт бордоог үрийн мөрийн хажуу, доод хэсэгт тусдаа нэг дискэн хошуугаар өгнө.",
        specs: [["Бордооны сав", "4,300 л"]],
      },
      {
        id: "monitoring", title: "Хяналтын систем",
        description: "Мэдрэгчээр үрийн тоо, бордоо өгөлт, савны түвшин, даралт болон сэнсний эргэлтийг хянах боломжтой.",
      },
      {
        id: "compatibility", title: "Тракторт тавих шаардлага",
        description: "Тракторын чадал, гидравликийн урсгал ба холболтын ангиллыг хамтад нь шалгаж, тохирох иж бүрдлийг лавлана уу.",
        specs: [["Тракторын доод чадал", "260 м.х."], ["Гидравликийн урсгал (185 бар)", "120 л/мин-ээс багагүй"], ["Дүүжин төхөөрөмжийн ангилал", "III (IV-N, V нэмэлт)"]],
      },
    ],
    source: "https://featagro.ru/catalog/seyalki-tochnogo-vyiseva/seyalka-tochnogo-vyiseva-FEATAGRO-serii-ST-9000-PRIMA",
  },
];

