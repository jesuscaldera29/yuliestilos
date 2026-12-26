export type ProductCategory = "Blusas" | "Vestidos" | "Conjuntos" | "Bolsos" | "Accesorios";

export type ProductBadge = "Nuevo" | "Top Ventas" | "Oferta";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  sizes: string[];
  colors: ProductColor[];
  description: string;
  details: string[];
  badge?: ProductBadge;
  images: string[];
  featured?: boolean;
}

export const CATEGORIES: {
  name: ProductCategory;
  tagline: string;
  image: string;
}[] = [
  {
    name: "Vestidos",
    tagline: "Siluetas fluidas y atemporales",
    image: "/images/vestido-midi-arena.jpg",
  },
  {
    name: "Blusas",
    tagline: "Sedas, linos y caídas delicadas",
    image: "/images/blusa-seda-marfil.jpg",
  },
  {
    name: "Conjuntos",
    tagline: "Total looks sin esfuerzo",
    image: "/images/conjunto-lino-brisa.jpg",
  },
  {
    name: "Bolsos",
    tagline: "Estructura y detalle dorado",
    image: "/images/bolso-cuero-camel.jpg",
  },
  {
    name: "Accesorios",
    tagline: "Brillo sutil en oro 18k",
    image: "/images/aretes-oro-organico.jpg",
  },
];

export const ALL_SIZES = ["XS", "S", "M", "L", "XL", "Única"] as const;

export const PRODUCTS: Product[] = [
  {
    id: "ye-01",
    slug: "blusa-seda-marfil",
    name: "Blusa Seda Marfil Aura",
    price: 98000,
    originalPrice: 125000,
    category: "Blusas",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Marfil", hex: "#F6F1E7" },
      { name: "Champán", hex: "#E8D8C3" },
      { name: "Terracota", hex: "#C87D65" },
    ],
    description:
      "Blusa de caída fluida en satín sedoso con escote drapeado sutil y mangas levemente abullonadas. Diseñada para elevar desde unos jeans hasta un pantalón sastre.",
    details: [
      "Tejido satín tacto seda de alta caída",
      "Cuello barco con drapeado artesanal",
      "Puños con botón forrado",
      "Confección hecha en Colombia",
    ],
    badge: "Top Ventas",
    images: ["/images/blusa-seda-marfil.jpg", "/images/hero-editorial.jpg"],
    featured: true,
  },
  {
    id: "ye-02",
    slug: "blusa-lino-terracota",
    name: "Blusa Envolvente Lino Sol",
    price: 85000,
    category: "Blusas",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Terracota", hex: "#C87D65" },
      { name: "Arena", hex: "#DFD2C0" },
      { name: "Blanco Hueso", hex: "#FAF8F5" },
    ],
    description:
      "Silueta envolvente confeccionada en lino fresco respirable que marca la cintura con suavidad. Ideal para climas cálidos y días de oficina relajada.",
    details: [
      "Mezcla fresca de lino natural y viscosa",
      "Lazo ajustable a la cintura",
      "Mangas con doblez estructurado",
      "Confección local sostenible",
    ],
    badge: "Nuevo",
    images: ["/images/blusa-lino-terracota.jpg", "/images/blusa-seda-marfil.jpg"],
    featured: true,
  },
  {
    id: "ye-03",
    slug: "blusa-organza-champan",
    name: "Blusa Organza Perla",
    price: 92000,
    originalPrice: 118000,
    category: "Blusas",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Champán", hex: "#EFE4D4" },
      { name: "Carbón", hex: "#1A1A1A" },
    ],
    description:
      "Romanticismo contemporáneo con mangas translúcidas de organza y botones nacarados. Suavidad luminosa para eventos de tarde o cenas especiales.",
    details: [
      "Mangas en organza ligera con puño ceñido",
      "Botones nacarados efecto perla",
      "Cuerpo forrado en gasa suave",
      "Diseño exclusivo YuliEstilos",
    ],
    badge: "Oferta",
    images: ["/images/blusa-organza-champan.jpg", "/images/blusa-seda-marfil.jpg"],
    featured: false,
  },
  {
    id: "ye-04",
    slug: "vestido-midi-arena",
    name: "Vestido Midi Lino Arena",
    price: 165000,
    category: "Vestidos",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Arena", hex: "#DDD0BC" },
      { name: "Crema", hex: "#F5F0E6" },
      { name: "Terracota", hex: "#C87D65" },
    ],
    description:
      "Vestido midi de línea A con tirantes delicados y cintura entallada que estiliza sin esfuerzo. Movimiento aéreo perfecto para fines de semana y escapadas.",
    details: [
      "Lino suave con caída natural",
      "Cremallera invisible lateral",
      "Forro interior en algodón liviano",
      "Largo midi versátil de día y noche",
    ],
    badge: "Top Ventas",
    images: ["/images/vestido-midi-arena.jpg", "/images/hero-editorial.jpg"],
    featured: true,
  },
  {
    id: "ye-05",
    slug: "vestido-satin-terracota",
    name: "Vestido Satín Atardecer",
    price: 189000,
    originalPrice: 229000,
    category: "Vestidos",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Terracota", hex: "#C87D65" },
      { name: "Vino Suave", hex: "#7A3E3E" },
      { name: "Champán", hex: "#E5D2B8" },
    ],
    description:
      "Vestido lencero midi en satín líquido con escote fluido tipo cowl. Brillo discreto y femenino pensado para bodas de día, grados o celebraciones.",
    details: [
      "Corte al bies que abraza la silueta",
      "Tirantes regulables finos",
      "Satín de peso medio antiestático",
      "Acabado interior tipo costura francesa",
    ],
    badge: "Oferta",
    images: ["/images/vestido-satin-terracota.jpg", "/images/vestido-midi-arena.jpg"],
    featured: true,
  },
  {
    id: "ye-06",
    slug: "vestido-negro-esencia",
    name: "Vestido Midi Esencia Noir",
    price: 178000,
    category: "Vestidos",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Carbón Negro", hex: "#1A1A1A" },
      { name: "Chocolate", hex: "#4B362A" },
    ],
    description:
      "El vestido negro esencial reinterpretado con escote cuadrado escultórico y abertura lateral sutil. Elegancia atemporal para cualquier ocasión.",
    details: [
      "Tejido crepé elástico de ajuste impecable",
      "Escote cuadrado estructurado",
      "Abertura sutil que estiliza la pierna",
      "No se arruga fácilmente",
    ],
    badge: "Nuevo",
    images: ["/images/vestido-negro-esencia.jpg", "/images/vestido-satin-terracota.jpg"],
    featured: true,
  },
  {
    id: "ye-07",
    slug: "conjunto-lino-brisa",
    name: "Conjunto Lino Brisa Caribe",
    price: 215000,
    category: "Conjuntos",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Crema Natural", hex: "#F2ECE1" },
      { name: "Arena", hex: "#D8C8B4" },
    ],
    description:
      "Set de dos piezas compuesto por chaleco sastre estructurado y pantalón palazzo de tiro alto. Úsalo junto para un total look editorial o por separado.",
    details: [
      "Incluye chaleco con botones nácar y pantalón",
      "Pantalón de bota amplia con bolsillos laterales",
      "Lino transpirable de alta densidad",
      "Silueta estilizada de tiro alto",
    ],
    badge: "Top Ventas",
    images: ["/images/conjunto-lino-brisa.jpg", "/images/hero-editorial.jpg"],
    featured: true,
  },
  {
    id: "ye-08",
    slug: "conjunto-sastre-rosa",
    name: "Conjunto Sastre Rosa Empolvado",
    price: 248000,
    originalPrice: 289000,
    category: "Conjuntos",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Rosa Terracota", hex: "#C87D65" },
      { name: "Marfil", hex: "#F5F1EA" },
    ],
    description:
      "Blazer de solapa limpia con pantalón sastre de caída impecable en nuestro tono insignia. Poder femenino y sofisticación de día a noche.",
    details: [
      "Blazer completamente forrado con hombrera suave",
      "Pantalón tiro alto con pinzas frontales",
      "Tejido sastre con leve elasticidad",
      "Hecho en talleres colombianos",
    ],
    badge: "Oferta",
    images: ["/images/conjunto-sastre-rosa.jpg", "/images/conjunto-lino-brisa.jpg"],
    featured: true,
  },
  {
    id: "ye-09",
    slug: "conjunto-punto-crema",
    name: "Conjunto Punto Suave Avena",
    price: 195000,
    category: "Conjuntos",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Avena", hex: "#EAE1D3" },
      { name: "Taupe", hex: "#A99A8B" },
    ],
    description:
      "Top sin mangas y falda midi en tejido de punto acanalado fino que se adapta suavemente al cuerpo. Comodidad de lujo silencioso.",
    details: [
      "Punto fino suave que no pica ni transparenta",
      "Pretina elástica confortable en la falda",
      "Caída fluida de movimiento natural",
      "Ideal para viajes y oficina",
    ],
    badge: "Nuevo",
    images: ["/images/conjunto-punto-crema.jpg", "/images/conjunto-lino-brisa.jpg"],
    featured: false,
  },
  {
    id: "ye-10",
    slug: "bolso-cuero-camel",
    name: "Bolso Crossbody Cuero Siena",
    price: 158000,
    originalPrice: 185000,
    category: "Bolsos",
    sizes: ["Única"],
    colors: [
      { name: "Camel", hex: "#B77B4F" },
      { name: "Negro", hex: "#1A1A1A" },
      { name: "Crema", hex: "#EFE8DC" },
    ],
    description:
      "Bolso estructurado de inspiración italiana con herraje metálico en dorado cepillado y correa removible. Capacidad perfecta para celular, billetera y esenciales.",
    details: [
      "Cuero vegano premium texturizado",
      "Herraje en baño dorado cepillado",
      "Correa ajustable y desmontable",
      "Bolsillo interior con cremallera",
    ],
    badge: "Top Ventas",
    images: ["/images/bolso-cuero-camel.jpg", "/images/bolso-tote-crema.jpg"],
    featured: true,
  },
  {
    id: "ye-11",
    slug: "bolso-tote-crema",
    name: "Bolso Tote Editorial Marfil",
    price: 172000,
    category: "Bolsos",
    sizes: ["Única"],
    colors: [
      { name: "Marfil / Cognac", hex: "#EFEAE0" },
      { name: "Arena", hex: "#D6C6B2" },
    ],
    description:
      "Tote amplia tejida en lona fina crema con detalles y asas en cuero tono cognac. Diseñada para acompañarte del trabajo al café de la tarde.",
    details: [
      "Espacio ideal para portátil de 14 pulgadas",
      "Asas reforzadas de hombro",
      "Cierre superior con broche imantado",
      "Incluye bolsa guardapolvo en tela",
    ],
    badge: "Nuevo",
    images: ["/images/bolso-tote-crema.jpg", "/images/bolso-cuero-camel.jpg"],
    featured: false,
  },
  {
    id: "ye-12",
    slug: "aretes-oro-organico",
    name: "Aretes Gota Orgánica Oro 18k",
    price: 58000,
    category: "Accesorios",
    sizes: ["Única"],
    colors: [{ name: "Dorado 18k", hex: "#D4AF37" }],
    description:
      "Aretes esculturales de forma orgánica bañados en oro de 18 quilates. Ultralivianos pese a su presencia luminosa, ideales para enmarcar el rostro.",
    details: [
      "Bronce con triple baño en oro de 18k",
      "Diseño ultraliviano de uso cómodo todo el día",
      "Hipoalergénicos y libres de níquel",
      "Empaque de regalo YuliEstilos",
    ],
    badge: "Top Ventas",
    images: ["/images/aretes-oro-organico.jpg", "/images/collar-perla-dorada.jpg"],
    featured: true,
  },
  {
    id: "ye-13",
    slug: "collar-perla-dorada",
    name: "Collar Doble Perla Barroca",
    price: 68000,
    originalPrice: 82000,
    category: "Accesorios",
    sizes: ["Única"],
    colors: [{ name: "Dorado / Perla", hex: "#D4AF37" }],
    description:
      "Collar de doble cadena delicada con dije de perla natural barroca que aporta un destello sofisticado sobre piel desnuda o blusas de seda.",
    details: [
      "Acero inoxidable con baño en oro 18k",
      "Perla natural de río de forma orgánica",
      "Largo ajustable de 40 cm a 46 cm",
      "Resistente al uso cotidiano",
    ],
    badge: "Oferta",
    images: ["/images/collar-perla-dorada.jpg", "/images/aretes-oro-organico.jpg"],
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getBestSellers(limit = 8): Product[] {
  const featured = PRODUCTS.filter((p) => p.featured);
  return featured.slice(0, limit);
}
