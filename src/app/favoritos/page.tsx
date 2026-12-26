"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export default function FavoritosPage() {
  const { products, wishlist, hydrated } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-[#E9E2D8] pb-6"
      >
        <span className="text-[11px] font-bold tracking-[0.24em] text-[#C87D65] uppercase">
          Tu selección personal
        </span>
        <h1 className="mt-1.5 font-serif text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
          Mis Favoritos{" "}
          <span className="font-sans text-lg font-normal text-[#6B645C]">
            ({hydrated ? savedProducts.length : 0})
          </span>
        </h1>
      </motion.div>

      {hydrated && savedProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-[#E9E2D8] bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C87D65] ring-1 ring-[#E9E2D8]">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-serif text-2xl text-[#1A1A1A]">
            Aún no tienes prendas guardadas
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#6B645C]">
            Toca el corazón en cualquier prenda para guardar tus favoritos y encontrarlos aquí
            cuando quieras.
          </p>
          <Link
            href="/catalogo"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
          >
            Explorar catálogo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
