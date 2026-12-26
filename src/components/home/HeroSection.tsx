"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#F2ECE3]"
      aria-label="Colección editorial YuliEstilos"
    >
      <div className="relative mx-auto flex min-h-[540px] max-w-7xl items-center px-4 py-16 sm:min-h-[620px] sm:px-6 lg:min-h-[680px] lg:px-8">
        {/* Fondo editorial con parallax sutil */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/hero-editorial.jpg"
            alt="Colección YuliEstilos Boutique Colombia"
            className="h-full w-full object-cover object-center sm:object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/75 to-[#FAF8F5]/15 sm:via-[#FAF8F5]/65 sm:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5]/70 via-transparent to-transparent sm:hidden" />
        </motion.div>

        {/* Contenido editorial izquierdo */}
        <div className="relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#1A1A1A] uppercase backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            Nueva Colección · Brisa &amp; Seda
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#1A1A1A] sm:text-5xl lg:text-[62px]"
          >
            Elegancia serena que{" "}
            <span className="italic text-[#C87D65]">ilumina</span> tu día
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-md text-base leading-relaxed text-[#4F4943] sm:text-lg"
          >
            Prendas femeninas en lino, satín y joyería en oro 18k diseñadas para vestirte sin
            esfuerzo. Envíos rápidos a toda Colombia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.div whileTap={{ scale: 0.96 }}>
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1A1A1A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(26,26,26,0.2)] transition hover:bg-[#C87D65]"
              >
                Ver Colección
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div whileTap={{ scale: 0.96 }}>
              <Link
                href="/catalogo?filtro=oferta"
                className="inline-flex items-center gap-2 rounded-full border border-[#1A1A1A]/20 bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#1A1A1A] backdrop-blur-xs transition hover:border-[#C87D65] hover:text-[#C87D65]"
              >
                Ofertas especiales
              </Link>
            </motion.div>
          </motion.div>

          {/* Indicadores de confianza */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#4F4943]"
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              Envío gratis desde $ 180.000
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C87D65]" />
              Pago contraentrega
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1A1A1A]" />
              Cambios fáciles en 15 días
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
