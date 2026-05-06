import necklace from "@/assets/product-necklace.jpg";
import ring from "@/assets/product-ring.jpg";
import bangle from "@/assets/product-bangle.jpg";
import ringModel from "@/assets/product-ring-model.jpg";
import solitaireNecklace from "@/assets/product-solitaire-necklace.jpg";
import dropNecklace from "@/assets/product-drop-necklace.jpg";

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  buyback: number;
  image: string;
  material: string;
  weight: string;
  origin: string;
};

export const products: Product[] = [
  {
    id: "CIRQ-001",
    slug: "luna-pendant",
    name: "Luna Pendant Necklace",
    tagline: "Hand-finished 925 silver pendant on a delicate cable chain.",
    price: 120,
    buyback: 60,
    image: necklace,
    material: "925 Sterling Silver",
    weight: "8 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-002",
    slug: "solene-ring",
    name: "Solène Solitaire Ring",
    tagline: "A whisper-thin band with a single faceted stone.",
    price: 95,
    buyback: 48,
    image: ring,
    material: "925 Sterling Silver",
    weight: "3.5 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-003",
    slug: "noeud-bangle",
    name: "Nœud Knot Bangle",
    tagline: "A polished open bangle finished with a sculpted knot.",
    price: 180,
    buyback: 90,
    image: bangle,
    material: "925 Sterling Silver",
    weight: "14 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-004",
    slug: "halo-solitaire-ring",
    name: "Halo Solitaire Ring",
    tagline: "A square halo solitaire framed in fine pavé detailing.",
    price: 220,
    buyback: 110,
    image: ringModel,
    material: "925 Sterling Silver",
    weight: "4.2 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-005",
    slug: "etoile-solitaire-necklace",
    name: "Étoile Solitaire Necklace",
    tagline: "A brilliant round solitaire suspended on a fine cable chain.",
    price: 160,
    buyback: 80,
    image: solitaireNecklace,
    material: "925 Sterling Silver",
    weight: "5 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-006",
    slug: "goutte-drop-necklace",
    name: "Goutte Drop Necklace",
    tagline: "A sculpted openwork teardrop pendant on a delicate chain.",
    price: 140,
    buyback: 70,
    image: dropNecklace,
    material: "925 Sterling Silver",
    weight: "6 g",
    origin: "Jaipur, India",
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);