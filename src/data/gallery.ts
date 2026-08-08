/* ==========================================================================
   GALLERY — Project gallery data
   Ported from the original js/gallery.js
   ========================================================================== */

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  tone: "tone-1" | "tone-2" | "tone-3" | "tone-4";
  image?: string;
}

export const GALLERY_CATEGORIES = [
  "All",
  "Bodykits",
  "Wheels",
  "Interior",
  "Lighting",
  "Wraps",
  "Engine Bay",
] as const;

export const GALLERY: GalleryItem[] = [
  { id: "g01",title: "Widebody Silvia S15", category: "Bodykits",icon: "fa-solid fa-car-side",tone: "tone-1", image: "/image/Widebody Silvia S15.jpg",},
  { id: "g02", title: "Forged Wheel Fitment — GR86", category: "Wheels", icon: "fa-solid fa-circle-dot", tone: "tone-2", image: "/image/Forged Wheel Fitment — GR86.jpg" },
  { id: "g03", title: "Alcantara Cabin Rebuild", category: "Interior", icon: "fa-solid fa-chair", tone: "tone-3", image: "/image/Alcantara Cabin Rebuild.jpg" },
  { id: "g04", title: "Sequential Tail Light Retrofit", category: "Lighting", icon: "fa-solid fa-lightbulb", tone: "tone-4", image: "/image/Sequential Tail Light Retrofit.jpg" },
  { id: "g05", title: "Satin Gunmetal Full Wrap", category: "Wraps", icon: "fa-solid fa-layer-group", tone: "tone-1", image: "/image/Satin Gunmetal Full Wrap.jpg" },
  { id: "g06", title: "Stage 2 Engine Bay Detail", category: "Engine Bay", icon: "fa-solid fa-gears", tone: "tone-2", image: "/image/Stage 2 Engine Bay Detail.jpg" },
  { id: "g07", title: "Carbon Splitter Install — Civic FL5", category: "Bodykits",icon: "fa-solid fa-car-rear",tone: "tone-3",image: "/image/Carbon Fiber Front Splitter.jpg",},
  { id: "g08", title: '18" Concave Wheel Set', category: "Wheels", icon: "fa-solid fa-circle-dot", tone: "tone-4", image: "/image/Concave Wheel Set.jpg" },
  { id: "g09", title: "Racing Bucket Seat Swap", category: "Interior", icon: "fa-solid fa-chair", tone: "tone-1", image: "/image/Racing Bucket Seat Swap.jpg" },
  { id: "g10", title: "Underglow & Halo Install", category: "Lighting", icon: "fa-solid fa-lightbulb", tone: "tone-2", image: "/image/Underglow & Halo Install.jpg" },
  { id: "g11", title: "Matte Crimson Livery Wrap", category: "Wraps", icon: "fa-solid fa-layer-group", tone: "tone-3", image: "/image/Matte Crimson Livery Wrap.jpg" },
  { id: "g12", title: "Turbo Piping & Intercooler Kit", category: "Engine Bay", icon: "fa-solid fa-gears", tone: "tone-4", image: "/image/Turbo Piping & Intercooler Kit.jpg" },
];

/** Static 3-item preview used on the home page (with real photography). */
export const GALLERY_PREVIEW = [
  {
    title: "Widebody Silvia S15",
    tone: "tone-1" as const,
    image:
      "https://www.rocketbunnypandem.com/cdn/shop/files/S15F.jpg?v=1751521732",
  },
  {
    title: "Forged Wheel Fitment",
    tone: "tone-2" as const,
    image:
      "https://i.pinimg.com/1200x/a6/36/bc/a636bca2598c949fc7ab569e16406407.jpg",
  },
  {
    title: "Alcantara Cabin Rebuild",
    tone: "tone-3" as const,
    image:
      "https://www.kintex.com.my/wp-content/uploads/2024/02/Picture1-1.jpg",
  },
];
