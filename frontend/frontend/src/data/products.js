import img1 from "../assets/images/taj-boubartal.png";
import img2 from "../assets/images/labba-maghribia.png";
import img3 from "../assets/images/khit-rih.png";
import img4 from "../assets/images/khras-kbach.png";
import img5 from "../assets/images/sartla-maghribia.png";
import img6 from "../assets/images/hli-sardoukh.png";
import img7 from "../assets/images/tayir.png";
import img8 from "../assets/images/sorma.png";

import v1 from "../assets/videos/taj-boubartal.mp4";
import v2 from "../assets/videos/labba-maghribia.mp4";
import v3 from "../assets/videos/khit-rih.mp4";
import v4 from "../assets/videos/khras-kbach.mp4";
import v5 from "../assets/videos/sartla-maghribia.mp4";
import v6 from "../assets/videos/hli-sardoukh.mp4";
import v7 from "../assets/videos/tayir.mp4";
import v8 from "../assets/videos/sorma.mp4";

export const localProducts = [
  { id: 1, name: "التاج بوبرطال", nom: "التاج بوبرطال", slug: "taj-boubartal", price: 700000, prix: 700000, image: img1, video: v1, description: "Bijou marocain traditionnel fabriqué avec un style élégant et authentique." },
  { id: 2, name: "اللبة المغربية", nom: "اللبة المغربية", slug: "labba-maghribia", price: 500000, prix: 500000, image: img2, video: v2, description: "Pièce artisanale inspirée du patrimoine marocain." },
  { id: 3, name: "خيط الريح", nom: "خيط الريح", slug: "khit-rih", price: 300000, prix: 300000, image: img3, video: v3, description: "Design raffiné pour un look traditionnel et moderne." },
  { id: 4, name: "خراس الكباش", nom: "خراس الكباش", slug: "khras-kbach", price: 450000, prix: 450000, image: img4, video: v4, description: "Bijou artisanal avec détails marocains uniques." },
  { id: 5, name: "السرتلة المغربية", nom: "السرتلة المغربية", slug: "sartla-maghribia", price: 650000, prix: 650000, image: img5, video: v5, description: "Création premium pour les occasions spéciales." },
  { id: 6, name: "حلي السردوخ", nom: "حلي السردوخ", slug: "hli-sardoukh", price: 400000, prix: 400000, image: img6, video: v6, description: "Un bijou marocain authentique avec finition soignée." },
  { id: 7, name: "خراس اللويز", nom: "خراس اللويز", slug: "tayir", price: 350000, prix: 350000, image: img7, video: v7, description: "Style traditionnel élégant et léger." },
  { id: 8, name: "الصرمة", nom: "الصرمة", slug: "sorma", price: 600000, prix: 600000, image: img8, video: v8, description: "Pièce de luxe inspirée des bijoux marocains anciens." },
];

export const findLocalProduct = (identifier) =>
  localProducts.find((p) => String(p.id) === String(identifier) || p.slug === identifier);
