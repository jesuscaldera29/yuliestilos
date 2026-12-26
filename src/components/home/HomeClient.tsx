"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, RefreshCw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { CATEGORIES, ProductCategory } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { HeroSection } from "@/components/home/HeroSection";

const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const BENEFITS = [
  {
    icon: Truck,
    title: "Envío a toda Colombia",
    description:
      "Despachamos en 24 horas a Bogotá, Medellín, Cali, Barranquilla y municipios. Gratis desde $ 180.000.",
  },
  {
    icon: ShieldCheck,
    title: "Pago contraentrega",
    description:
      "Paga seguro al recibir en tu puerta, o elige Nequi, Bancolombia o transferencia rápida.",
  },
  {
    icon: RefreshCw,
    title: "Cambios fáciles",
    description:
      "¿Necesitas otra talla? Tienes hasta 15 días calendario con asesoría directa por WhatsApp.",
  },
];

export function HomeClient() {
  const { products } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<"Todas" | ProductCategory>("Todas");

  const bestSellers = products
    .filter((p) => (selectedCategory === "Todas" ? p.featured : p.category === selectedCategory))
    .slice(0, 8);

  const newArrivals = products.filter((p) => p.badge === "Nuevo").slice(0, 4);

  return (
    <div className="bg-[#FAF8F5]">
      <HeroSection />

      {/* Sección de Categorías con Chips Interactivos */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-[11px] font-bold tracking-[0.24em] text-[#C87D65] uppercase">
              Explora por estilo
            </span>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
              Categorías esenciales
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1A1A] transition hover:text-[#C87D65]"
          >
            Ver todo el catálogo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Tarjetas editoriales de categoría */}
        <motion.div
          variants={containerStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5"
        >
          {CATEGORIES.map((cat) => (
            <motion.div key={cat.name} variants={cardItem} whileTap={{ scale: 0.97 }}>
              <Link
                href={`/catalogo?categoria=${encodeURIComponent(cat.name)}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-[#E9E2D8] bg-[#F2ECE3]"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/75 via-[#1A1A1A]/15 to-transparent" />
                <div className="absolute right-3.5 bottom-3.5 left-3.5 text-white">
                  <p className="font-serif text-lg font-medium sm:text-xl">{cat.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[#FAF8F5]/85">
                    {cat.tagline}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Más Vendidos con filtro interactivo rápido */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="text-[11px] font-bold tracking-[0.24em] text-[#C87D65] uppercase">
              Favoritos de nuestra comunidad
            </span>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
              Más vendidos
            </h2>
          </div>

          {/* Chips interactivos de categoría */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {(["Todas", ...CATEGORIES.map((c) => c.name)] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? "text-white" : "border border-[#E9E2D8] bg-white text-[#6B645C] hover:border-[#C87D65] hover:text-[#1A1A1A]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-category-chip"
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1A1A1A]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          key={selectedCategory}
          variants={containerStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
        >
          {bestSellers.map((product) => (
            <motion.div key={product.id} variants={cardItem}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <motion.div whileTap={{ scale: 0.96 }} className="inline-block">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 rounded-full border border-[#1A1A1A] bg-transparent px-7 py-3.5 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#1A1A1A] hover:text-white"
            >
              Explorar las {products.length} prendas disponibles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Banner Editorial de Cápsula */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="grid overflow-hidden rounded-3xl border border-[#E9E2D8] bg-white md:grid-cols-2"
        >
          <div className="relative aspect-[4/3] md:aspect-auto">
            <img
              src="/images/conjunto-sastre-rosa.jpg"
              alt="Cápsula Terracota YuliEstilos"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FAF8F5] px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-[#C87D65] uppercase ring-1 ring-[#E9E2D8]">
              <Sparkles className="h-3 w-3 text-[#D4AF37]" />
              Edición Limitada
            </span>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#1A1A1A] sm:text-4xl">
              Tonos cálidos y sastrería fluida para brillar sin esfuerzo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B645C] sm:text-base">
              Cada pieza de YuliEstilos se selecciona por su caída, frescura y versatilidad:
              combina nuestros conjuntos de lino con accesorios bañados en oro 18k y crea looks
              inolvidables de la mañana a la noche.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <motion.div whileTap={{ scale: 0.96 }}>
                <Link
                  href="/catalogo?filtro=nuevo"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C87D65] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B06750]"
                >
                  Ver novedades
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div whileTap={{ scale: 0.96 }}>
                <Link
                  href="/catalogo?categoria=Accesorios"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9E2D8] bg-[#FAF8F5] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition hover:border-[#C87D65]"
                >
                  Joyería Oro 18k
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Recién llegados */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between"
        >
          <div>
            <span className="text-[11px] font-bold tracking-[0.24em] text-[#C87D65] uppercase">
              Acaban de llegar
            </span>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
              Novedades de la semana
            </h2>
          </div>
          <Link
            href="/catalogo?filtro=nuevo"
            className="hidden items-center gap-1.5 text-sm font-semibold text-[#1A1A1A] transition hover:text-[#C87D65] sm:inline-flex"
          >
            Ver novedades
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          variants={containerStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4"
        >
          {newArrivals.map((product) => (
            <motion.div key={product.id} variants={cardItem}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Banner de Beneficios */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          variants={containerStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
        >
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                variants={cardItem}
                className="flex flex-col items-start rounded-3xl border border-[#E9E2D8] bg-white p-7 transition hover:border-[#D4AF37]/60"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#C87D65] ring-1 ring-[#E9E2D8]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#1A1A1A]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B645C]">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}
