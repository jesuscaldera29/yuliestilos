"use client";

import Link from "next/link";
import { MapPin, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/format";

export function Footer() {
  return (
    <footer className="border-t border-[#E9E2D8] bg-[#1A1A1A] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Marca */}
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-3xl font-medium tracking-tight text-white">
              Yuli<span className="italic text-[#C87D65]">Estilos</span>
              <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CFC8BF]">
              Boutique editorial colombiana de moda femenina y accesorios. Piezas seleccionadas con
              siluetas atemporales, telas frescas y detalles dorados para acompañarte cada día.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#D4AF37]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                Envíos a toda Colombia
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                Pago contraentrega seguro
              </span>
            </div>
          </div>

          {/* Colección */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
              Colección
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC8BF]">
              <li>
                <Link href="/catalogo" className="transition hover:text-white">
                  Todo el catálogo
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=Vestidos" className="transition hover:text-white">
                  Vestidos
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=Blusas" className="transition hover:text-white">
                  Blusas
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=Conjuntos" className="transition hover:text-white">
                  Conjuntos
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=Bolsos" className="transition hover:text-white">
                  Bolsos &amp; Cartera
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=Accesorios" className="transition hover:text-white">
                  Accesorios Oro 18k
                </Link>
              </li>
            </ul>
          </div>

          {/* Experiencia */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
              Tu Experiencia
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC8BF]">
              <li>
                <Link href="/catalogo?filtro=nuevo" className="transition hover:text-white">
                  Recién llegados
                </Link>
              </li>
              <li>
                <Link href="/catalogo?filtro=oferta" className="transition hover:text-white">
                  Ofertas especiales
                </Link>
              </li>
              <li>
                <Link href="/favoritos" className="transition hover:text-white">
                  Mis favoritos
                </Link>
              </li>
              <li>
                <Link href="/cuenta" className="transition hover:text-white">
                  Mi cuenta y pedidos
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="transition hover:text-white">
                  Finalizar compra
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Hola YuliEstilos ✨ Necesito asesoría de tallas y envíos."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D4AF37] transition hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Asesoría por WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9E968D] sm:flex-row">
          <p>© {new Date().getFullYear()} YuliEstilos Boutique Colombia. Todos los derechos reservados.</p>
          <p className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            Lujo accesible diseñado para brillar
          </p>
        </div>
      </div>
    </footer>
  );
}
