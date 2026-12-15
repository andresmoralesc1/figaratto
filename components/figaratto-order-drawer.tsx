"use client";

import * as React from "react";
import { X, Plus, Minus, Trash2, MessageCircle, Check, ShoppingBag } from "lucide-react";
import type { FigarattoCreation } from "@/lib/brand-data";
import { normalizeWhatsAppUrl } from "@/lib/utils";

export interface OrderLine {
  item: FigarattoCreation;
  quantity: number;
}

const DELIVERY_ZONES = [
  { id: "recoger", label: "Recoger en Obrador (Granada)", fee: 0 },
  { id: "norte", label: "Santa Mónica / Granada / Centenario", fee: 6000 },
  { id: "oeste", label: "Oeste / El Peñón / San Antonio", fee: 7000 },
  { id: "sur", label: "Ciudad Jardín / Pance / Valle del Lili", fee: 9000 },
] as const;

const FREE_DELIVERY_THRESHOLD = 70000;

function formatPriceCOP(value: number) {
  return `$${value.toLocaleString("es-CO")}`;
}

export function FigarattoOrderDrawer({
  open,
  lines,
  whatsappPhone,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}: {
  open: boolean;
  lines: OrderLine[];
  whatsappPhone: string | null;
  onClose: () => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  const [zoneId, setZoneId] = React.useState<(typeof DELIVERY_ZONES)[number]["id"]>("norte");
  const [giftNote, setGiftNote] = React.useState("");
  const [customerName, setCustomerName] = React.useState("");
  const [confirmedCode, setConfirmedCode] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const subtotal = React.useMemo(
    () => lines.reduce((sum, line) => sum + line.item.priceCOP * line.quantity, 0),
    [lines]
  );

  const selectedZone = DELIVERY_ZONES.find((z) => z.id === zoneId) ?? DELIVERY_ZONES[1];
  const deliveryFee =
    subtotal === 0
      ? 0
      : selectedZone.fee === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
        ? 0
        : selectedZone.fee;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const waOrderUrl = React.useMemo(() => {
    if (lines.length === 0) return null;
    const summary = lines
      .map(
        (l) =>
          `• ${l.quantity}x ${l.item.title} (${formatPriceCOP(l.item.priceCOP * l.quantity)} COP)`
      )
      .join("\n");
    const nameLine = customerName.trim() ? `\nNombre: ${customerName.trim()}` : "";
    const noteLine = giftNote.trim() ? `\nNota o dedicatoria: "${giftNote.trim()}"` : "";
    const deliveryLine =
      deliveryFee === 0
        ? `${selectedZone.label} (Sin costo)`
        : `${selectedZone.label} (${formatPriceCOP(deliveryFee)} COP)`;

    const message = `¡Hola Figaratto! Quisiera confirmar este pedido de su obrador:\n\n${summary}\n\nEntrega: ${deliveryLine}\nTotal estimado: ${formatPriceCOP(total)} COP${nameLine}${noteLine}\n\n¿Me confirman horario de entrega refrigerada hoy en Cali? ¡Gracias!`;
    return normalizeWhatsAppUrl(whatsappPhone, message);
  }, [lines, customerName, giftNote, selectedZone.label, deliveryFee, total, whatsappPhone]);

  const handleConfirmLocalReceipt = () => {
    const code = `FG-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedCode(code);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido en Figaratto"
      className="fixed inset-0 z-50 flex justify-end bg-foreground/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[100dvh] w-full max-w-md flex-col bg-card text-card-foreground shadow-2xl border-l border-border"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <h2 className="font-display text-xl font-medium tracking-tight text-foreground">
              Tu pedido
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Entrega refrigerada en Santiago de Cali
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar pedido"
            className="inline-flex size-11 sm:size-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedCode ? (
            <div className="py-10 text-center space-y-5">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Check className="size-6" />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs tracking-wider text-muted-foreground">
                  Pedido {confirmedCode} registrado
                </p>
                <h3 className="font-display text-2xl font-medium text-foreground">
                  Resumen listo para el obrador
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Envía tu pedido por WhatsApp para coordinar la franja horaria de entrega
                  refrigerada en {selectedZone.label}.
                </p>
              </div>
              <div className="border-y border-border py-4 text-left space-y-2">
                {lines.map((l) => (
                  <div key={l.item.id} className="flex justify-between text-sm">
                    <span className="text-foreground">
                      {l.quantity}x {l.item.shortName}
                    </span>
                    <span className="font-mono tabular-nums text-muted-foreground">
                      {formatPriceCOP(l.item.priceCOP * l.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 border-t border-border/60 text-sm font-semibold">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">{formatPriceCOP(total)} COP</span>
                </div>
              </div>
              <div className="flex flex-col gap-2.5 pt-2">
                {waOrderUrl && (
                  <a
                    href={waOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-95 transition-opacity"
                  >
                    <MessageCircle className="size-4" />
                    <span>Enviar confirmación por WhatsApp</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedCode(null);
                    onClear();
                    onClose();
                  }}
                  className="min-h-[42px] text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  Iniciar un pedido nuevo
                </button>
              </div>
            </div>
          ) : lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-muted-foreground mb-4">
                <ShoppingBag className="size-5" />
              </div>
              <h3 className="font-display text-lg font-medium text-foreground">
                Aún no has elegido platos
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Toca cualquier plato en la barra giratoria o agrega creaciones desde la colección
                del obrador.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-95 transition-opacity cursor-pointer"
              >
                Explorar la barra
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free Delivery Progress */}
              {selectedZone.fee > 0 && (
                <div className="border-b border-border pb-4 text-xs text-muted-foreground">
                  {remainingForFree === 0 ? (
                    <span className="font-medium text-foreground">
                      Domicilio refrigerado sin costo incluido en tu pedido.
                    </span>
                  ) : (
                    <span>
                      Te faltan{" "}
                      <strong className="font-mono font-medium tabular-nums text-foreground">
                        {formatPriceCOP(remainingForFree)}
                      </strong>{" "}
                      para domicilio refrigerado sin costo.
                    </span>
                  )}
                </div>
              )}

              {/* Line Items */}
              <ul className="divide-y divide-border">
                {lines.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-start gap-4 py-4 first:pt-0">
                    <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.plateImage}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="pt-1 text-sm font-semibold leading-snug text-foreground">
                          {item.shortName}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Quitar ${item.shortName}`}
                          className="inline-flex size-11 sm:size-9 -mr-2 -mt-1 items-center justify-center rounded-full text-muted-foreground hover:text-destructive transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.portion}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-border bg-background">
                          <button
                            type="button"
                            onClick={() => onDecrement(item.id)}
                            aria-label={`Disminuir ${item.shortName}`}
                            className="inline-flex size-11 sm:size-9 items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                          >
                            <Minus className="size-4 sm:size-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onIncrement(item.id)}
                            aria-label={`Aumentar ${item.shortName}`}
                            className="inline-flex size-11 sm:size-9 items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                          >
                            <Plus className="size-4 sm:size-3.5" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                          {formatPriceCOP(item.priceCOP * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery & Note Fields */}
              <div className="space-y-4 border-t border-border pt-5">
                <div>
                  <label
                    htmlFor="figaratto-zone"
                    className="block text-xs font-medium text-foreground mb-1.5"
                  >
                    Zona de entrega en Cali
                  </label>
                  <select
                    id="figaratto-zone"
                    value={zoneId}
                    onChange={(e) =>
                      setZoneId(e.target.value as (typeof DELIVERY_ZONES)[number]["id"])
                    }
                    className="w-full min-h-[44px] rounded-xl border border-input bg-background px-3 py-2 text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {DELIVERY_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.label}
                        {z.fee > 0 ? ` · ${formatPriceCOP(z.fee)}` : " · Sin costo"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="figaratto-name"
                    className="block text-xs font-medium text-foreground mb-1.5"
                  >
                    Tu nombre (opcional)
                  </label>
                  <input
                    id="figaratto-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Camila Restrepo"
                    className="w-full min-h-[44px] rounded-xl border border-input bg-background px-3 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label
                    htmlFor="figaratto-note"
                    className="block text-xs font-medium text-foreground mb-1.5"
                  >
                    Dedicatoria o indicación especial (opcional)
                  </label>
                  <input
                    id="figaratto-note"
                    type="text"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Ej. Tarjeta de cumpleaños, entregar a las 4:00 p. m."
                    className="w-full min-h-[44px] rounded-xl border border-input bg-background px-3 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {lines.length > 0 && !confirmedCode && (
          <div className="border-t border-border bg-background/60 px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatPriceCOP(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Entrega refrigerada</span>
                <span className="font-mono tabular-nums">
                  {deliveryFee === 0 ? "Sin costo" : formatPriceCOP(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border font-semibold text-foreground">
                <span>Total estimado</span>
                <span className="font-mono text-base tabular-nums">
                  {formatPriceCOP(total)} COP
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {waOrderUrl && (
                <a
                  href={waOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-95 transition-opacity"
                >
                  <MessageCircle className="size-4" />
                  <span>Pedir por WhatsApp</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleConfirmLocalReceipt}
                className="inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-border bg-card px-5 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-colors cursor-pointer"
              >
                Generar resumen del pedido
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
