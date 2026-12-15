"use client";

import * as React from "react";
import { ShoppingBag, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Barra", href: "#barra" },
  { label: "Colección", href: "#coleccion" },
  { label: "El Obrador", href: "#obrador" },
  { label: "Eventos", href: "#eventos" },
] as const;

export function FigarattoHeader({
  orderCount,
  justAdded,
  onOpenOrder,
}: {
  orderCount: number;
  justAdded: boolean;
  onOpenOrder: () => void;
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="font-display text-2xl font-semibold tracking-tight text-foreground whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          Figaratto
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-underline py-1 hover:text-foreground transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action (Order Bag) + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            aria-label={
              orderCount > 0
                ? `Abrir tu pedido (${orderCount} ${orderCount === 1 ? "producto" : "productos"})`
                : "Abrir tu pedido"
            }
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
              justAdded
                ? "bg-primary text-primary-foreground shadow-md scale-[1.03]"
                : orderCount > 0
                  ? "bg-primary text-primary-foreground shadow-sm hover:opacity-95"
                  : "border border-border bg-card text-foreground hover:bg-secondary"
            }`}
          >
            <ShoppingBag aria-hidden="true" className="size-4 shrink-0" />
            <span>Tu pedido</span>
            {orderCount > 0 && (
              <span className="font-mono text-xs tabular-nums opacity-90">({orderCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden size-11 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-secondary transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Backdrop & Panel */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-16 z-30 bg-foreground/25 backdrop-blur-[1px] md:hidden"
          />
          <nav
            aria-label="Navegación móvil"
            className="relative z-40 md:hidden border-t border-border bg-background px-6 py-4 shadow-lg"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[46px] items-center text-base font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}
