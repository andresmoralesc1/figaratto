"use client";

import * as React from "react";
import {
  ArrowRight,
  Plus,
  Minus,
  Check,
  MessageCircle,
  Instagram,
  Mail,
  X,
  ShoppingBag,
} from "lucide-react";
import { SushiConveyorMenu, type ConveyorDish } from "@/components/ui/sushi-conveyor-menu";
import {
  FIGARATTO_CREATIONS,
  FIGARATTO_BELT_LEGEND,
  ATELIER_MEDIA,
  toConveyorDishes,
  type FigarattoCategory,
  type FigarattoCreation,
} from "@/lib/brand-data";
import { FigarattoHeader } from "@/components/figaratto-header";
import { FigarattoOrderDrawer, type OrderLine } from "@/components/figaratto-order-drawer";
import { normalizeWhatsAppUrl } from "@/lib/utils";
import type { TenantMeta } from "./tenant-layout";
import type { ProductItem } from "./client-interactions";

interface FigarattoBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const CATEGORIES: Array<"Todos" | FigarattoCategory> = [
  "Todos",
  "Cheesecakes",
  "Brookies",
  "Cajas Regalo",
];

const CRAFT_CHAPTERS = [
  {
    id: "bano-maria",
    index: "01",
    title: "Cocción al Baño María",
    metric: "155 °C · 65 min",
    summary:
      "Horneamos cada molde rodeado de agua caliente para evitar grietas, proteger la humedad natural del queso crema y lograr un corte limpio que se funde sin pesadez.",
    detail: "Reposo controlado durante 24 horas en frío antes de glasear con coulis recién reducido.",
  },
  {
    id: "brookie-70",
    index: "02",
    title: "Brookie de Cacao 70%",
    metric: "Doble textura · Flor de sal",
    summary:
      "Unimos la densidad húmeda de un brownie de cacao colombiano al 70% con una capa superior de galleta de mantequilla avellanada y trozos de chocolate fundente.",
    detail: "Recomendamos entibiar 15 segundos antes de disfrutar para liberar el centro de cacao.",
  },
  {
    id: "coulis-lento",
    index: "03",
    title: "Coulis & Fruta de Cordillera",
    metric: "Sin pectinas industriales",
    summary:
      "Cada cobertura se reduce a fuego bajo con moras, frambuesas frescas, maracuyá del Valle o pasta de pistacho tostado en el obrador el mismo día de entrega.",
    detail: "Equilibrio exacto entre acidez frutal y dulzor bajo para que cada cucharada invite a otra.",
  },
] as const;

const EVENT_OCCASIONS = ["Cumpleaños", "Grado", "Boda", "Corporativo"] as const;
const EVENT_SIZES = ["12 – 24 personas", "25 – 50 personas", "50+ personas"] as const;

function formatPriceCOP(value: number) {
  return `$${value.toLocaleString("es-CO")}`;
}

export function FigarattoBespokeHome({ meta }: FigarattoBespokeHomeProps) {
  const creations = FIGARATTO_CREATIONS;
  const conveyorDishes = React.useMemo(() => toConveyorDishes(creations), [creations]);

  const [orderMap, setOrderMap] = React.useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [justAddedId, setJustAddedId] = React.useState<string | null>(null);
  const [toastItemName, setToastItemName] = React.useState<string | null>(null);
  const [headerFlash, setHeaderFlash] = React.useState(false);
  const [selectedCategory, setSelectedCategory] =
    React.useState<"Todos" | FigarattoCategory>("Todos");
  const [activeCraftId, setActiveCraftId] = React.useState<string>(CRAFT_CHAPTERS[0].id);
  const [selectedDetail, setSelectedDetail] = React.useState<FigarattoCreation | null>(null);
  const [atelierImgError, setAtelierImgError] = React.useState(false);
  const [cardImgErrors, setCardImgErrors] = React.useState<Record<string, boolean>>({});

  // Event quote state
  const [eventOccasion, setEventOccasion] =
    React.useState<(typeof EVENT_OCCASIONS)[number]>("Cumpleaños");
  const [eventSize, setEventSize] =
    React.useState<(typeof EVENT_SIZES)[number]>("25 – 50 personas");
  const [eventNote, setEventNote] = React.useState("");

  const flashTimerRef = React.useRef<number>(0);
  const toastTimerRef = React.useRef<number>(0);

  // Hydrate persisted order from localStorage
  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem("figaratto_order_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") setOrderMap(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    return () => {
      window.clearTimeout(flashTimerRef.current);
      window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const persistOrder = React.useCallback((next: Record<string, number>) => {
    try {
      window.localStorage.setItem("figaratto_order_v1", JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const addItemById = React.useCallback(
    (id: string) => {
      const match = creations.find((c) => c.id === id);
      setOrderMap((prev) => {
        const next = { ...prev, [id]: (prev[id] ?? 0) + 1 };
        persistOrder(next);
        return next;
      });
      setJustAddedId(id);
      setHeaderFlash(true);
      if (match) setToastItemName(match.shortName);
      window.clearTimeout(flashTimerRef.current);
      window.clearTimeout(toastTimerRef.current);
      flashTimerRef.current = window.setTimeout(() => {
        setJustAddedId(null);
        setHeaderFlash(false);
      }, 1500);
      toastTimerRef.current = window.setTimeout(() => {
        setToastItemName(null);
      }, 3200);
    },
    [creations, persistOrder]
  );

  const handleConveyorAdd = React.useCallback(
    (dish: ConveyorDish) => {
      addItemById(dish.id);
    },
    [addItemById]
  );

  const decrementItem = React.useCallback(
    (id: string) => {
      setOrderMap((prev) => {
        const current = prev[id] ?? 0;
        const next = { ...prev };
        if (current <= 1) delete next[id];
        else next[id] = current - 1;
        persistOrder(next);
        return next;
      });
    },
    [persistOrder]
  );

  const removeItem = React.useCallback(
    (id: string) => {
      setOrderMap((prev) => {
        const next = { ...prev };
        delete next[id];
        persistOrder(next);
        return next;
      });
    },
    [persistOrder]
  );

  const clearOrder = React.useCallback(() => {
    setOrderMap({});
    persistOrder({});
  }, [persistOrder]);

  const orderLines: OrderLine[] = React.useMemo(() => {
    return Object.entries(orderMap)
      .map(([id, quantity]) => {
        const item = creations.find((c) => c.id === id);
        return item && quantity > 0 ? { item, quantity } : null;
      })
      .filter((x): x is OrderLine => x !== null);
  }, [orderMap, creations]);

  const totalCount = React.useMemo(
    () => orderLines.reduce((sum, l) => sum + l.quantity, 0),
    [orderLines]
  );

  const filteredCreations = React.useMemo(() => {
    if (selectedCategory === "Todos") return creations;
    return creations.filter((item) => item.category === selectedCategory);
  }, [creations, selectedCategory]);

  const activeCraft =
    CRAFT_CHAPTERS.find((c) => c.id === activeCraftId) ?? CRAFT_CHAPTERS[0];

  const eventWaUrl = React.useMemo(() => {
    const extra = eventNote.trim() ? `\nDetalle adicional: ${eventNote.trim()}` : "";
    const msg = `¡Hola Figaratto! Quisiera cotizar una mesa de postres para un evento en Cali.\n\nOcasión: ${eventOccasion}\nInvitados aproximados: ${eventSize}${extra}\n\n¿Me comparten opciones de mini cheesecakes y brookies para esta fecha?`;
    return normalizeWhatsAppUrl(meta.whatsappPhone, msg) || "#";
  }, [meta.whatsappPhone, eventOccasion, eventSize, eventNote]);

  const igRaw =
    typeof meta.briefAnswers?.instagram === "string"
      ? meta.briefAnswers.instagram
      : "@figaratto";
  const igHandle = igRaw.replace(/^@/, "");

  // Close product detail dialog on Escape
  React.useEffect(() => {
    if (!selectedDetail) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDetail(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedDetail]);

  return (
    <div id="inicio" className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Bar Contract: 3 zones */}
      <FigarattoHeader
        orderCount={totalCount}
        justAdded={headerFlash}
        onOpenOrder={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        {/* SECTION 1 (HERO): INTERACTIVE PATISSERIE CONVEYOR BAR */}
        <div id="barra" className="border-b border-border bg-secondary/35">
          <SushiConveyorMenu
            items={conveyorDishes}
            legend={FIGARATTO_BELT_LEGEND}
            headingAs="h1"
            eyebrow="Santiago de Cali · Barra de Pastelería Viva"
            heading="Cheesecakes al baño maría y brookies de cacao 70%."
            caption="Detén la barra con el cursor, arrastra para girarla o toca cualquier plato para ver sus notas de cata y agregarlo a tu pedido."
            autoplay={true}
            interval={3400}
            speed={24}
            onAdd={handleConveyorAdd}
            className="bg-transparent"
            labels={{
              add: "Agregar al pedido",
              close: "Cerrar",
              previous: "Plato anterior",
              next: "Siguiente plato",
              pause: "Pausar o reanudar barra",
            }}
            action={
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#coleccion"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-px hover:opacity-95 hover:shadow-md whitespace-nowrap shrink-0"
                >
                  <span>Ver carta completa</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
                {totalCount > 0 ? (
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="link-underline py-1.5 text-sm font-medium text-foreground cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Revisar pedido ({totalCount})
                  </button>
                ) : (
                  <a
                    href="#eventos"
                    className="link-underline py-1.5 text-sm font-medium text-foreground whitespace-nowrap shrink-0"
                  >
                    Cotizar eventos
                  </a>
                )}
              </div>
            }
          />

          {/* Full-width Craft Specification Strip directly anchoring the Hero */}
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pb-8 lg:pb-10">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-border/80 pt-6">
              <div>
                <dt className="text-xs text-muted-foreground">Técnica de horno</dt>
                <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-foreground">
                  Baño maría · 155 °C
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Chocolate de origen</dt>
                <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-foreground">
                  Cacao colombiano 70%
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Maduración en frío</dt>
                <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-foreground">
                  24 horas de reposo
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Despacho en Cali</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  Entrega refrigerada hoy
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* SECTION 2: FEATURED COLLECTION GRID */}
        <section
          id="coleccion"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 lg:py-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground">
                Carta del Obrador
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-foreground text-balance">
                Cheesecakes, brookies y cajas degustación
              </h2>
            </div>

            {/* Interactive Segmented Category Filter (single-row scrollable on narrow mobile) */}
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar -mx-1 px-1">
              <div
                role="tablist"
                aria-label="Filtrar por categoría"
                className="inline-flex flex-nowrap items-center gap-1 rounded-full bg-secondary p-1"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Uniform 3-column Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-8 sm:gap-y-10">
            {filteredCreations.map((item) => {
              const isJustAdded = justAddedId === item.id;
              const qtyInCart = orderMap[item.id] ?? 0;
              const imgFailed = !!cardImgErrors[item.id];

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Lead with Studio Imagery (4:3 on mobile to reduce scroll fatigue, 1:1 on tablet/desktop) */}
                  <button
                    type="button"
                    onClick={() => setSelectedDetail(item)}
                    aria-label={`Ver ficha de ${item.title}`}
                    className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-secondary/70 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    {imgFailed ? (
                      <div className="flex size-full flex-col items-center justify-center p-6 text-center">
                        <span className="font-display text-lg text-foreground">
                          {item.shortName}
                        </span>
                        <span className="mt-1 text-xs text-muted-foreground">{item.portion}</span>
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.plateImage}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setCardImgErrors((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </button>

                  {/* Clean Structured Metadata & Purchase Row */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.portion}</span>
                        {item.featuredTag && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-primary font-medium">{item.featuredTag}</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-xl font-medium leading-snug text-foreground">
                        <button
                          type="button"
                          onClick={() => setSelectedDetail(item)}
                          className="text-left hover:text-primary transition-colors cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-border/70 pt-4">
                      <div>
                        <span className="font-mono text-base font-semibold tabular-nums text-foreground">
                          {formatPriceCOP(item.priceCOP)}
                        </span>
                        <span className="ml-1.5 text-xs text-muted-foreground">COP</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => addItemById(item.id)}
                        className={`inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                          isJustAdded
                            ? "bg-foreground text-background"
                            : "bg-primary text-primary-foreground hover:opacity-95"
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check aria-hidden="true" className="size-3.5" />
                            <span>Agregado</span>
                          </>
                        ) : (
                          <>
                            <Plus aria-hidden="true" className="size-3.5" />
                            <span>
                              {qtyInCart > 0 ? `Agregar (${qtyInCart})` : "Agregar"}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: EL OBRADOR (EDITORIAL WORKSHOP PHOTO + INTERACTIVE CRAFT GUIDE) */}
        <section
          id="obrador"
          className="border-t border-border bg-secondary/35 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-14">
            {/* Editorial Workshop Photography (below copy on mobile, left column on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[420px] w-full overflow-hidden rounded-2xl bg-secondary">
                {atelierImgError ? (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-8 text-center">
                    <span className="font-display text-2xl text-foreground">Obrador Figaratto</span>
                    <span className="mt-2 text-sm text-muted-foreground">
                      Horneado diario en Santa Mónica & Granada, Cali
                    </span>
                  </div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={ATELIER_MEDIA.src}
                    alt={ATELIER_MEDIA.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setAtelierImgError(true)}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>

            {/* Interactive 3-Chapter Craft Breakdown */}
            <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col justify-between py-1 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground">
                  El Obrador · Técnica y Temperatura
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight tracking-tight text-foreground text-balance">
                  Texturas precisas, sin atajos ni conservantes.
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground max-w-lg">
                  Cada lote sale de nuestro obrador en Cali con tiempos de horno y reposo en frío
                  medidos al minuto para que cada cucharada conserve su cremosidad original.
                </p>
              </div>

              <div className="divide-y divide-border border-y border-border">
                {CRAFT_CHAPTERS.map((chapter) => {
                  const isOpen = chapter.id === activeCraft.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveCraftId(chapter.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span className="font-mono text-xs tabular-nums text-muted-foreground shrink-0">
                            {chapter.index}.
                          </span>
                          <span
                            className={`font-display text-xl font-medium transition-colors ${
                              isOpen
                                ? "text-foreground"
                                : "text-muted-foreground group-hover:text-foreground"
                            }`}
                          >
                            {chapter.title}
                          </span>
                        </span>
                        <span className="flex items-center gap-3 shrink-0">
                          <span className="hidden sm:inline font-mono text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                            {chapter.metric}
                          </span>
                          <span
                            aria-hidden="true"
                            className="inline-flex size-7 items-center justify-center rounded-full border border-border text-muted-foreground group-hover:text-foreground transition-colors"
                          >
                            {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                          </span>
                        </span>
                      </div>

                      {isOpen && (
                        <div className="mt-3 pl-7 space-y-2 text-sm leading-relaxed text-muted-foreground">
                          <p className="sm:hidden font-mono text-xs tabular-nums text-primary">
                            {chapter.metric}
                          </p>
                          <p className="text-foreground/90">{chapter.summary}</p>
                          <p className="text-xs text-muted-foreground">{chapter.detail}</p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CELEBRATION ORDERS & EVENTS (Dark Espresso Contrast Band) */}
        <section
          id="eventos"
          className="bg-[#1C1614] text-[#FAF8F5] py-16 lg:py-24 border-t border-border"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-[0.14em] text-[#C8BEB5]">
                  Celebraciones & Mesas de Postres
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight tracking-tight text-white text-balance">
                  Bocados de autor para eventos y regalos corporativos en Cali.
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#CFC6BE]">
                  Preparamos estaciones de mini cheesecakes y brookies en empaque individual rígido
                  con cadena de frío controlada para grados, cumpleaños, bodas y equipos de trabajo.
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-6 border-t border-white/12 pt-6">
                <div>
                  <dt className="text-xs text-[#B4A89E]">Anticipación sugerida</dt>
                  <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-white">
                    48 horas hábiles
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#B4A89E]">Pedido mínimo eventos</dt>
                  <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-white">
                    12 mini piezas
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#251E1B] p-6 sm:p-9 space-y-6">
              <div className="space-y-5">
                <div>
                  <span className="block text-xs font-medium text-[#D8D0C8] mb-2.5">
                    Tipo de ocasión
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {EVENT_OCCASIONS.map((occ) => {
                      const active = eventOccasion === occ;
                      return (
                        <button
                          key={occ}
                          type="button"
                          onClick={() => setEventOccasion(occ)}
                          className={`min-h-[44px] sm:min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? "bg-[#FAF8F5] text-[#1C1614]"
                              : "border border-white/16 text-[#D8D0C8] hover:border-white/35 hover:text-white"
                          }`}
                        >
                          {occ}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#D8D0C8] mb-2.5">
                    Tamaño del grupo
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {EVENT_SIZES.map((sz) => {
                      const active = eventSize === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setEventSize(sz)}
                          className={`min-h-[44px] sm:min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? "bg-[#FAF8F5] text-[#1C1614]"
                              : "border border-white/16 text-[#D8D0C8] hover:border-white/35 hover:text-white"
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="event-note"
                    className="block text-xs font-medium text-[#D8D0C8] mb-2"
                  >
                    Fecha tentativa o sabores preferidos (opcional)
                  </label>
                  <input
                    id="event-note"
                    type="text"
                    value={eventNote}
                    onChange={(e) => setEventNote(e.target.value)}
                    placeholder="Ej. Sábado 28 · Mix de frutos rojos, pistacho y brookie"
                    className="w-full min-h-[46px] rounded-xl border border-white/15 bg-[#1C1614] px-4 py-2 text-base sm:text-sm text-white placeholder:text-[#988C82] focus:outline-none focus:ring-2 focus:ring-white/35"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href={eventWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FAF8F5] px-6 py-2.5 text-sm font-medium text-[#1C1614] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle aria-hidden="true" className="size-4" />
                    <span>Cotizar por WhatsApp</span>
                  </a>

                  {meta.email && (
                    <a
                      href={`mailto:${meta.email}?subject=Cotizaci%C3%B3n%20evento%20Figaratto`}
                      className="link-underline py-1.5 text-xs font-medium text-[#CFC6BE] hover:text-white whitespace-nowrap shrink-0"
                    >
                      Escribir al correo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-1.5">
            <p className="font-display text-xl font-semibold tracking-tight text-foreground">
              Figaratto
            </p>
            <p className="text-xs text-muted-foreground">
              {meta.ciudad || "Santa Mónica & Granada, Santiago de Cali"} · Martes a Domingo, 10:00
              – 19:00
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <a href="#barra" className="hover:text-foreground transition-colors">
              Barra
            </a>
            <a href="#coleccion" className="hover:text-foreground transition-colors">
              Colección
            </a>
            <a href="#obrador" className="hover:text-foreground transition-colors">
              El Obrador
            </a>
            <a
              href={`https://instagram.com/${igHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Instagram aria-hidden="true" className="size-3.5" />
              <span>@{igHandle}</span>
            </a>
            {meta.email && (
              <a
                href={`mailto:${meta.email}`}
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Mail aria-hidden="true" className="size-3.5" />
                <span>{meta.email}</span>
              </a>
            )}
          </div>
        </div>
      </footer>

      {/* SUBTLE ORDER CONFIRMATION TOAST (full-width centered on mobile, bottom-right on desktop) */}
      {toastItemName && !drawerOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:right-5 sm:bottom-5 z-40 flex items-center justify-between sm:justify-start gap-3 rounded-full border border-border bg-card px-4 py-2.5 text-xs text-card-foreground shadow-lg"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
              <Check aria-hidden="true" className="size-3" />
            </span>
            <span className="font-medium truncate">{toastItemName} agregado</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setToastItemName(null);
              setDrawerOpen(true);
            }}
            className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap shrink-0 pl-1"
          >
            <ShoppingBag aria-hidden="true" className="size-3.5" />
            <span>Ver pedido ({totalCount})</span>
          </button>
        </div>
      )}

      {/* PRODUCT DETAIL MODAL (scrollable & safe on compact mobile viewports) */}
      {selectedDetail && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="figaratto-detail-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-foreground/50 backdrop-blur-xs"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-2xl max-h-[90dvh] overflow-y-auto grid-cols-1 sm:grid-cols-2 rounded-t-3xl sm:rounded-3xl border border-border bg-card shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedDetail(null)}
              aria-label="Cerrar ficha"
              className="absolute right-4 top-4 z-10 inline-flex size-11 sm:size-9 items-center justify-center rounded-full bg-card/90 border border-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>

            <div className="aspect-[4/3] sm:aspect-square bg-secondary shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedDetail.plateImage}
                alt={selectedDetail.title}
                referrerPolicy="no-referrer"
                className="size-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 gap-5">
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  {selectedDetail.category} · {selectedDetail.portion}
                </p>
                <h3
                  id="figaratto-detail-title"
                  className="font-display text-2xl font-medium leading-tight text-foreground"
                >
                  {selectedDetail.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedDetail.description}
                </p>
                <div className="space-y-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                  <p>
                    <strong className="font-medium text-foreground">Nota de cata:</strong>{" "}
                    {selectedDetail.tastingNote}
                  </p>
                  <p>
                    <strong className="font-medium text-foreground">Servicio ideal:</strong>{" "}
                    {selectedDetail.servingTip}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
                <span className="font-mono text-xl font-semibold tabular-nums text-foreground">
                  {formatPriceCOP(selectedDetail.priceCOP)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    addItemById(selectedDetail.id);
                    setSelectedDetail(null);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Plus aria-hidden="true" className="size-4" />
                  <span>Agregar al pedido</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SLIDE-OVER ORDER BAG DRAWER */}
      <FigarattoOrderDrawer
        open={drawerOpen}
        lines={orderLines}
        whatsappPhone={meta.whatsappPhone}
        onClose={() => setDrawerOpen(false)}
        onIncrement={addItemById}
        onDecrement={decrementItem}
        onRemove={removeItem}
        onClear={clearOrder}
      />
    </div>
  );
}
