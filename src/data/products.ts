/* ==========================================================================
   PRODUCTS — Product catalogue data + helpers
   Ported from the original js/products.js
   ========================================================================== */

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  icon: string;
  tone: "tone-1" | "tone-2" | "tone-3" | "tone-4";
  badge: string;
  desc: string;
  material: string;
  models: string[];
  image?: string;
}

export const PRODUCT_CATEGORIES = [
  "All",
  "Exterior",
  "Interior",
  "Performance",
  "Lighting",
  "Wheels & Tires",
  "Audio",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "p01",
    name: "Carbon Fiber Front Splitter",
    category: "Exterior",
    price: 285,
    image: "https://i.pinimg.com/736x/d8/56/bb/d856bb329ea81c9c2939be364bc23405.jpg",
    icon: "fa-solid fa-car-side",
    tone: "tone-1",
    badge: "Best Seller",
    desc: "Track-tested front splitter that tightens front-end grip and sharpens the stance of your build.",
    material: "2x2 Twill Carbon Fiber, UV-Cured Clear Coat",
    models: ["Honda Civic FL5", "Toyota GR86", "Subaru BRZ", "Nissan Silvia S15"],
  },
  {
    id: "p02",
    name: 'Forged Alloy Wheel Set (18")',
    category: "Wheels & Tires",
    price: 1240,
    image: "https://cdn4.wheelbasealloys.com/product-images/product-85332_11942_600.jpg",
    icon: "fa-solid fa-circle-dot",
    tone: "tone-2",
    badge: "Popular",
    desc: "Lightweight forged 6061-T6 wheels engineered to shed rotational mass without sacrificing strength.",
    material: "Forged 6061-T6 Aluminum Alloy",
    models: ["Toyota Supra A90", "BMW M2", "Honda Civic Type R", "Mazda MX-5"],
  },
  {
    id: "p03",
    name: "Cat-Back Performance Exhaust",
    category: "Performance",
    price: 890,
    image: "https://www.tmcmotorsport.com/cdn/shop/files/Toyota-GR-Supra-TwinValved-Res-CatBack-CobraSport-Exhaust-TY41.jpg?v=1740507866&width=1100",
    icon: "fa-solid fa-gauge-high",
    tone: "tone-3",
    badge: "",
    desc: "Stainless cat-back system tuned for a deeper tone and measurable gains in top-end flow.",
    material: "T304 Stainless Steel, Titanium Tips",
    models: ["Subaru WRX", "Volkswagen Golf GTI", "Ford Focus ST"],
  },
  {
    id: "p04",
    name: "LED Sequential Tail Light Kit",
    category: "Lighting",
    price: 320,
    image: "https://www.morimotohid.com/images/Item%20Images/157252.LF417_09_21_370Z_Smoked_Tail_Lights.010.jpg?resizeid=9&resizeh=740&resizew=1109",
    icon: "fa-solid fa-lightbulb",
    tone: "tone-4",
    badge: "New",
    desc: "Smoked-lens sequential tail lights with OEM-style plug-and-play harness — no cutting required.",
    material: "Polycarbonate Lens, Aluminum Heat Sink",
    models: ["Nissan 370Z", "Toyota GR86", "Subaru BRZ"],
  },
  {
    id: "p05",
    name: "Adjustable Coilover Suspension",
    category: "Performance",
    price: 1050,
    image:"https://www.s3suspension.com/cdn/shop/files/F87-M2-COMPETITION-COILOVER-SETresize.jpg?crop=center&height=2048&v=1744256020&width=2048",
    icon: "fa-solid fa-arrows-up-down",
    tone: "tone-1",
    badge: "",
    desc: "32-way damping adjustment with camber plates, built for daily comfort or full track duty.",
    material: "Chromoly Shaft, Zinc-Coated Spring",
    models: ["Honda Civic FL5", "Volkswagen Golf GTI", "BMW M2"],
  },
  {
    id: "p06",
    name: "Racing Bucket Seat",
    category: "Interior",
    price: 610,
    image: "https://i.pinimg.com/1200x/95/98/04/959804e8dcfb75052f8a7a80e8e9ba53.jpg",
    icon: "fa-solid fa-chair",
    tone: "tone-2",
    badge: "",
    desc: "FIA-spec bucket seat with deep bolstering for lateral support under hard cornering.",
    material: "Fiberglass Shell, Suede Bolster",
    models: ["Universal Fit (Bracket Required)"],
  },
  {
    id: "p07",
    name: "Widebody Fender Flare Kit",
    category: "Exterior",
    price: 740,
    image: "https://i.pinimg.com/1200x/62/5e/44/625e446939f1241f6a1c8c89db71bd92.jpg",
    icon: "fa-solid fa-car-rear",
    tone: "tone-3",
    badge: "Best Seller",
    desc: "Bolt-on wide fenders for aggressive stance and clearance for wider wheel and tire packages.",
    material: "ABS Composite, Textured Finish",
    models: ["Nissan Silvia S15", "Toyota Supra A90", "Mazda RX-7"],
  },
  {
    id: "p08",
    name: "10-Channel Sound System Upgrade",
    category: "Audio",
    price: 980,
    image: "https://ds18.com/cdn/shop/files/CARAUDIO-STG3-2000X2000_1200x1200_crop_center.jpg?v=1742314676",
    icon: "fa-solid fa-volume-high",
    tone: "tone-4",
    badge: "",
    desc: "Component speaker set with digital sound processor for a properly tuned cabin stage.",
    material: "Neodymium Drivers, Aluminum Chassis",
    models: ["Universal Fit"],
  },
  {
    id: "p09",
    name: "Short Shifter Kit",
    category: "Performance",
    price: 165,
    image:"https://www.wgmotorworks.co.uk/wp-content/uploads/2024/11/02m_a81e688b-adaa-448d-bf1e-cdd4ad48a69f.webp",
    icon: "fa-solid fa-diamond-turn-right",
    tone: "tone-1",
    badge: "",
    desc: "Reduces throw distance by 40% for crisper, faster gear engagement on manual gearboxes.",
    material: "Billet Aluminum, Delrin Bushings",
    models: ["Honda Civic Type R", "Mazda MX-5", "Subaru WRX"],
  },
  {
    id: "p10",
    name: "Carbon Fiber Steering Wheel",
    category: "Interior",
    price: 430,
    image: "https://bimmereuro.com/cdn/shop/files/BMW-F4X-F9X-G-Chassis-Customizable-Carbon-Fiber-Alcantara-Steering-Wheel-Euro-Active-Retrofits_800x_eb7c692a-1129-4f98-b5ca-937ef72ac27e.webp?v=1716588351&width=1206",
    icon: "fa-solid fa-record-vinyl",
    tone: "tone-2",
    badge: "New",
    desc: "Flat-bottom carbon wheel with Alcantara grip and a quick-release hub adapter.",
    material: "Carbon Fiber, Alcantara Suede",
    models: ["Universal Fit (Hub Required)"],
  },
  {
    id: "p11",
    name: "Rear Diffuser Panel",
    category: "Exterior",
    price: 395,
    image: "https://cobrasport.com/cdn/shop/files/Rieger-Quad-Exit-Rear-Panel.jpg?crop=center&height=640&v=1708612435&width=640",
    icon: "fa-solid fa-car-burst",
    tone: "tone-3",
    badge: "",
    desc: "Functional rear diffuser that channels underbody airflow for reduced rear-end lift.",
    material: "Fiber-Reinforced Polymer",
    models: ["Toyota GR86", "Subaru BRZ", "BMW M2"],
  },
  {
    id: "p12",
    name: "High-Flow Cold Air Intake",
    category: "Performance",
    price: 245,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTacKZ_lb6pjmuLCCtkxk6au7nyjEhwe5_tZ6bkLP-EEAs4n-IhMTheWTA&s=1024",
    icon: "fa-solid fa-wind",
    tone: "tone-4",
    badge: "Popular",
    desc: "Cooler, denser air intake charge with a reusable cotton-gauze filter for a subtle induction growl.",
    material: "Mandrel-Bent Aluminum Piping",
    models: ["Volkswagen Golf GTI", "Ford Focus ST", "Subaru WRX"],
  },
];

export function formatPrice(n: number): string {
  return "$" + n.toLocaleString("en-US");
}

export function getProductById(id: string | null | undefined): Product {
  return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
}

export function getFeaturedProducts(): Product[] {
  const featured = PRODUCTS.filter((p) => p.badge).slice(0, 4);
  return featured.length ? featured : PRODUCTS.slice(0, 4);
}

export function getRelatedProducts(product: Product): Product[] {
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);
  return related.length
    ? related
    : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
}
