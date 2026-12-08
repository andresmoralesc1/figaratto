'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Cake,
  Sparkles,
  Heart,
  MessageCircle,
  ArrowRight,
  Clock,
  Utensils,
  PartyPopper,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';

interface FigarattoBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const TASTING_NOTES = [
  {
    id: 'brookie',
    title: 'El Brookie Melcochudo',
    desc: 'Híbrido legendario: base densa de brownie de cacao al 70% coronada por una cookie crocante de mantequilla.',
    tip: '15 segundos al microondas para liberar su centro de chocolate fundente.',
  },
  {
    id: 'cheesecake',
    title: 'Cheesecake al Baño María',
    desc: 'Horneado lento con queso crema de textura sedosa y coulis artesanal de frutos rojos de la cordillera.',
    tip: 'Se sirve bien frío para una cremosidad sin igual.',
  },
  {
    id: 'caja',
    title: 'Caja Degustación Mini',
    desc: 'Selección de 6 o 12 bocados surtidos para compartir en familia o sorprender a alguien especial.',
    tip: 'Viene en caja de regalo rígida con lazo de satín.',
  },
];

export function FigarattoBespokeHome({ meta, products = [] }: FigarattoBespokeHomeProps) {
  const [selectedNote, setSelectedNote] = useState(TASTING_NOTES[0]);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: `¡Hola Figaratto! Vi tu pastelería en El Gato Colectivo. Quisiera encargar ${selectedNote.title}.`,
  });

  return (
    <TenantShell meta={meta} currentPath={basePath || '/'}>
      {/* 1. GOURMET PATISSERIE HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF2EB] via-[#F6E7DB] to-[#FAF7F2] text-stone-900 pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-rose-200/80">
        <div className="container max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#580F1E]/10 border border-[#580F1E]/20 text-[#580F1E] text-xs font-mono uppercase tracking-widest mb-6">
            <Cake className="h-3.5 w-3.5 text-[#7A162D]" />
            <span>Santiago de Cali · Pastelería de Autor & Baño María</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-950 max-w-3xl mx-auto leading-tight">
            Brookies melcochudos, cheesecakes &{' '}
            <span className="italic font-normal text-[#7A162D]">
              puro chocolate de origen.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            El encuentro entre la densidad del brownie y el crujido de la galleta horneado al baño María con ingredientes nobles. Postres artesanales creados en Cali para celebraciones y antojos inolvidables.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              className="bg-[#7A162D] hover:bg-[#601123] text-white rounded-full min-h-[46px] px-7 text-xs font-bold gap-2 shadow-sm"
            >
              <a href={ctaWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>Pedir por WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-300 bg-white/80 text-stone-800 hover:bg-white rounded-full min-h-[46px] px-6 text-xs font-semibold"
            >
              <Link href="#degustacion">Notas de degustación</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. TASTING NOTES */}
      <section id="degustacion" className="py-16 sm:py-24 bg-white border-b border-stone-200/80">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono tracking-widest uppercase text-[#7A162D] font-semibold block mb-2">
              El Secreto del Obrador
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
              Texturas Diseñadas al Grado Exacto
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
              El horneado al baño María garantiza que el centro conserve una humedad casi líquida mientras los bordes caramelizan suavemente.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TASTING_NOTES.map((note) => {
              const isSelected = selectedNote.id === note.id;
              return (
                <div
                  key={note.id}
                  onClick={() => setSelectedNote(note)}
                  className={cn(
                    'cursor-pointer rounded-3xl p-6 sm:p-7 border transition-all flex flex-col justify-between',
                    isSelected
                      ? 'border-[#7A162D] bg-[#FAF2EB] shadow-md ring-2 ring-[#7A162D]/20'
                      : 'border-stone-200 bg-[#FAF7F2] hover:border-[#7A162D]/50'
                  )}
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-stone-950 mb-2">
                      {note.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">
                      {note.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stone-200/70 text-[11px] font-semibold text-[#7A162D]">
                    💡 {note.tip}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SHOWCASE */}
      <section id="catalogo" className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-stone-200/80">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-[#7A162D] font-semibold block mb-1">
                Creaciones de Temporada
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950">
                Cheesecakes, Brookies & Cajas
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Postres horneados en lotes pequeños con entrega refrigerada en Santiago de Cali.
              </p>
            </div>
            <Link
              href={`${basePath}/catalogo`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A162D] hover:text-[#580F1E] transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((prod) => {
              const photo = prod.photos?.[0]?.url || meta.avatarUrl || '/media/vendors/figaratto/brookie-artesanal.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola Figaratto! Quisiera encargar "${prod.title}".`,
              });

              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={prod.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#580F1E]/90 text-rose-100 text-[11px] font-mono px-2.5 py-1 rounded-full">
                      Horneado al Baño María
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-bold text-base text-stone-950">
                          {prod.title}
                        </h3>
                        <span className="font-mono font-bold text-sm text-[#7A162D] shrink-0">
                          {formatCOP(prod.priceCents)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {prod.description || 'Elaborado con queso crema suave, cacao de origen y coulis natural.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-stone-100">
                      <Button
                        asChild
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold min-h-[40px] gap-1.5"
                      >
                        <a href={prodWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CELEBRATION ORDERS */}
      <section className="py-16 sm:py-20 bg-stone-950 text-stone-100">
        <div className="container max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-[#7A162D]/30 text-rose-300 flex items-center justify-center mx-auto mb-4">
            <PartyPopper className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Mesas de Postres & Celebraciones Especiales en Cali
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
            Atendemos grados, cumpleaños, bodas y eventos corporativos con bocados gourmet en empaque individual de lujo. Coordinamos entregas puntuales y refrigeradas en toda la ciudad.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-[#7A162D] hover:bg-[#601123] text-white rounded-full min-h-[44px] px-6 text-xs font-bold gap-2"
            >
              <a
                href={
                  whatsappLinkFor(meta, {
                    customMessage: '¡Hola Figaratto! Me gustaría cotizar postres para una celebración o evento en Cali.',
                  }) || '#'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Cotizar evento por WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800 rounded-full min-h-[44px] px-6 text-xs"
            >
              <Link href={`${basePath}/contacto`}>Canales de contacto</Link>
            </Button>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
