import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "Figaratto",
  "description": "Cheesecakes al baño maría con coulis lento y brookies cacao 70%",
  "avatarUrl": "/media/vendors/figaratto/avatar.webp",
  "whatsappPhone": "+573332379169",
  "email": "figaratto@gatocolectivo.com",
  "ciudad": "Santa Mónica & Granada, Cali",
  "subdomain": "figaratto",
  "customDomain": "figaratto.local",
  "briefAnswers": {
    "instagram": "@figaratto"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "figaratto-1",
    "title": "Caja Degustación de Mini Cheesecakes Horneados (Caja x4)",
    "priceCents": 3600000,
    "slug": "caja-degustacion-de-mini-cheesecakes-horneados-caja-x4",
    "description": "Caja Degustación de Mini Cheesecakes Horneados (Caja x4) — $36.000 COP",
    "category": "Cheesecakes New York & Brookies",
    "photos": [
      {
        "url": "/media/vendors/figaratto/brookie-artesanal.webp"
      }
    ]
  },
  {
    "id": "figaratto-2",
    "title": "Cheesecake Horneado Estilo New York con Frutos Rojos",
    "priceCents": 1500000,
    "slug": "cheesecake-horneado-estilo-new-york-con-frutos-rojos",
    "description": "Cheesecake Horneado Estilo New York con Frutos Rojos — $15.000 COP",
    "category": "Cheesecakes New York & Brookies",
    "photos": [
      {
        "url": "/media/vendors/figaratto/caja-mini-cheesecakes.webp"
      }
    ]
  },
  {
    "id": "figaratto-3",
    "title": "Brookie Artesanal Melcochudo (Chocolate 70% & Galleta NY)",
    "priceCents": 1600000,
    "slug": "brookie-artesanal-melcochudo-chocolate-70-galleta-ny",
    "description": "Brookie Artesanal Melcochudo (Chocolate 70% & Galleta NY) — $16.000 COP",
    "category": "Cheesecakes New York & Brookies",
    "photos": [
      {
        "url": "/media/vendors/figaratto/cheesecake-frutos-rojos.webp"
      }
    ]
  }
];
