import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";
import type { ConveyorDish, DishTier } from "@/components/ui/sushi-conveyor-menu";

export type FigarattoCategory = "Cheesecakes" | "Brookies" | "Cajas Regalo";

export interface FigarattoCreation extends ProductItem {
  /** Exact price in COP (e.g. 15000 = $15.000 COP) */
  priceCOP: number;
  category: FigarattoCategory;
  shortName: string;
  tier: DishTier;
  portion: string;
  servingTip: string;
  tastingNote: string;
  details: string[];
  plateImage: string;
  plateScale?: number;
  featuredTag?: string;
}

export const BRAND_META: TenantMeta = {
  title: "Figaratto",
  description: "Cheesecakes al baño maría con coulis lento y brookies cacao 70%",
  avatarUrl: "/media/figaratto/plate-frutos-rojos.jpg",
  whatsappPhone: "+573332379169",
  email: "figaratto@gatocolectivo.com",
  ciudad: "Santa Mónica & Granada, Cali",
  subdomain: "figaratto",
  customDomain: "figaratto.local",
  briefAnswers: {
    instagram: "@figaratto",
  },
};

export const ATELIER_MEDIA = {
  src: "/media/figaratto/atelier-editorial.jpg",
  alt: "Repostero glaseando un cheesecake New York al baño maría con coulis de frutos rojos junto a brookies de cacao 70% recién cortados en el obrador de Figaratto",
};

export const HERO_MEDIA = ATELIER_MEDIA;

export const FIGARATTO_CREATIONS: FigarattoCreation[] = [
  {
    id: "cheesecake-frutos-rojos",
    title: "Cheesecake New York Frutos Rojos",
    shortName: "Cheesecake Frutos Rojos",
    priceCOP: 15000,
    priceCents: 15000,
    slug: "cheesecake-new-york-frutos-rojos",
    category: "Cheesecakes",
    tier: 1,
    portion: "Individual · 135 g",
    description:
      "Horneado lento al baño maría a 155 °C con queso crema sedoso y coulis artesanal de mora, frambuesa y agraz.",
    tastingNote: "Centro aterciopelado con acidez limpia de frutos de cordillera.",
    servingTip: "Servir bien frío (6 °C) recién salido de refrigeración.",
    details: ["135 g", "Baño maría", "Fruta fresca", "Sin conservantes"],
    plateImage: "/media/figaratto/plate-frutos-rojos.jpg",
    plateScale: 1.24,
    featuredTag: "Más pedido",
    photos: [{ url: "/media/figaratto/plate-frutos-rojos.jpg" }],
  },
  {
    id: "brookie-cacao-70",
    title: "Brookie Melcochudo Cacao 70%",
    shortName: "Brookie Cacao 70%",
    priceCOP: 16000,
    priceCents: 16000,
    slug: "brookie-melcochudo-cacao-70",
    category: "Brookies",
    tier: 2,
    portion: "Individual · 150 g",
    description:
      "Base densa de brownie de cacao colombiano al 70% fundida con galleta de mantequilla avellanada y flor de sal marina.",
    tastingNote: "Contraste entre borde crocante de cookie y corazón fundente de cacao.",
    servingTip: "Entibiar 15 segundos para despertar el centro de chocolate líquido.",
    details: ["150 g", "Cacao origen 70%", "Flor de sal", "Horneado hoy"],
    plateImage: "/media/figaratto/plate-brookie-cacao.jpg",
    plateScale: 1.22,
    featuredTag: "Firma del obrador",
    photos: [{ url: "/media/figaratto/plate-brookie-cacao.jpg" }],
  },
  {
    id: "cheesecake-maracuya",
    title: "Cheesecake de Maracuyá Dorado",
    shortName: "Cheesecake Maracuyá",
    priceCOP: 16000,
    priceCents: 16000,
    slug: "cheesecake-maracuya-dorado",
    category: "Cheesecakes",
    tier: 2,
    portion: "Individual · 135 g",
    description:
      "Masa suave de vainilla natural sobre base de galleta caramelizada, cubierto con reducción brillante de maracuyá del Valle.",
    tastingNote: "Balance tropical entre dulzor lácteo y notas cítricas vivas.",
    servingTip: "Ideal con café filtrado o té verde frío.",
    details: ["135 g", "Maracuyá fresco", "Baño maría", "Base graham"],
    plateImage: "/media/figaratto/plate-maracuya.jpg",
    plateScale: 1.24,
    photos: [{ url: "/media/figaratto/plate-maracuya.jpg" }],
  },
  {
    id: "cheesecake-pistacho",
    title: "Cheesecake de Pistacho Tostado",
    shortName: "Cheesecake Pistacho",
    priceCOP: 18000,
    priceCents: 18000,
    slug: "cheesecake-pistacho-tostado",
    category: "Cheesecakes",
    tier: 3,
    portion: "Individual · 140 g",
    description:
      "Horneado en lote pequeño con pasta artesanal de pistacho tostado, praliné sedoso y crocante de pistacho verde picado.",
    tastingNote: "Aromático, tostado y nada empalagoso con textura de seda.",
    servingTip: "Dejar atemperar 5 minutos antes de la primera cucharada.",
    details: ["140 g", "Praliné artesanal", "Frutos secos", "Edición limitada"],
    plateImage: "/media/figaratto/plate-pistacho.jpg",
    plateScale: 1.24,
    featuredTag: "Edición de temporada",
    photos: [{ url: "/media/figaratto/plate-pistacho.jpg" }],
  },
  {
    id: "porcion-clasica-bosque",
    title: "Porción Alta Frutos del Bosque",
    shortName: "Corte Alto Frutos",
    priceCOP: 22000,
    priceCents: 22000,
    slug: "porcion-alta-frutos-del-bosque",
    category: "Cheesecakes",
    tier: 4,
    portion: "Corte generoso · 195 g",
    description:
      "Corte alto de nuestra torta entera New York con doble capa de compota lenta de arándanos y frambuesas enteras.",
    tastingNote: "Estructura alta, cremosa y limpia al tenedor.",
    servingTip: "Perfecta para compartir entre dos o acompañar un espresso doble.",
    details: ["195 g", "Corte alto NY", "Doble coulis", "24h de reposo frío"],
    plateImage: "/media/figaratto/plate-corte-bosque.jpg",
    plateScale: 1.24,
    photos: [{ url: "/media/figaratto/plate-corte-bosque.jpg" }],
  },
  {
    id: "caja-degustacion-x4",
    title: "Caja Degustación Mini Cheesecakes x4",
    shortName: "Caja Degustación x4",
    priceCOP: 36000,
    priceCents: 36000,
    slug: "caja-degustacion-mini-cheesecakes-x4",
    category: "Cajas Regalo",
    tier: 5,
    portion: "Caja rígida · 4 piezas",
    description:
      "Cuarteto curado con nuestros cuatro favoritos: frutos rojos, ganache cacao 70%, maracuyá dorado y pistacho tostado.",
    tastingNote: "Recorrido completo por las cuatro firmas del obrador en caja de regalo.",
    servingTip: "Incluye tarjeta dedicatoria escrita a mano si la pides para regalo.",
    details: ["4 mini piezas", "Caja rígida", "Surtido completo", "Lista para regalo"],
    plateImage: "/media/figaratto/plate-caja-degustacion.jpg",
    plateScale: 1.22,
    featuredTag: "Para regalar",
    photos: [{ url: "/media/figaratto/plate-caja-degustacion.jpg" }],
  },
];

export const BRAND_PRODUCTS: ProductItem[] = FIGARATTO_CREATIONS;

export const FIGARATTO_BELT_LEGEND: { [tier: number]: string } = {
  1: "$15.000",
  2: "$16.000",
  3: "$18.000",
  4: "$22.000",
  5: "$36.000",
};

export function toConveyorDishes(items: FigarattoCreation[]): ConveyorDish[] {
  return items.map((item) => ({
    id: item.id,
    name: item.shortName,
    description: item.description ?? undefined,
    price: `$${item.priceCOP.toLocaleString("es-CO")}`,
    tier: item.tier,
    image: item.plateImage,
    imageScale: item.plateScale ?? 1.22,
    details: item.details,
  }));
}
