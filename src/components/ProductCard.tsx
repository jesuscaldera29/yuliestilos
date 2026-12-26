"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { formatCOP, getDiscountPercent } from "@/lib/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, addToCart, hydrated } = useStore();
  const wishlisted = hydrated && isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes.includes("S") ? "S" : product.sizes[0];
    const defaultColor = product.colors[0]?.name ?? "Único";
    addToCart(product, defaultSize, defaultColor, 1);
  }

  return (
    <motion.article
      layout
      whileTap={{ scale: 0.985 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E9E2D8]/80 bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(26,26,26,0.08)]"
    >
      {/* Imagen editorial 3:4 */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2ECE3]">
        <Link href={`/producto/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badges superiores */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase shadow-xs ${
                product.badge === "Oferta"
                  ? "bg-[#C87D65] text-white"
                  : product.badge === "Top Ventas"
                  ? "bg-[#1A1A1A] text-[#FAF8F5]"
                  : "bg-white/95 text-[#1A1A1A]"
              }`}
            >
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="inline-flex w-fit items-center rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-bold text-[#1A1A1A]">
              -{discount}%
            </span>
          )}
        </div>

        {/* Botón Favoritos animado */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? "Quitar de favoritos" : "Guardar en favoritos"}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-sm backdrop-blur-xs transition hover:bg-white"
        >
          <motion.span
            key={wishlisted ? "liked" : "unliked"}
            initial={{ scale: 0.7 }}
            animate={{ scale: wishlisted ? [1, 1.35, 1] : 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 16 }}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                wishlisted ? "fill-[#C87D65] text-[#C87D65]" : "text-[#1A1A1A]"
              }`}
            />
          </motion.span>
        </motion.button>

        {/* Botón rápido de agregar */}
        <div className="absolute right-3 bottom-3 left-3 opacity-100 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={handleQuickAdd}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1A1A]/92 px-3 py-2.5 text-xs font-semibold text-white shadow-md backdrop-blur-sm transition hover:bg-[#C87D65]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Agregar rápido</span>
          </motion.button>
        </div>
      </div>

      {/* Información de la prenda */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <p className="text-[11px] font-medium tracking-wider text-[#6B645C] uppercase">
            {product.category}
          </p>
          <Link
            href={`/producto/${product.slug}`}
            className="mt-1 block font-serif text-base font-medium leading-snug text-[#1A1A1A] transition-colors hover:text-[#C87D65] sm:text-lg"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-base font-bold text-[#1A1A1A] sm:text-[17px]">
              {formatCOP(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#6B645C] line-through">
                {formatCOP(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Muestra de colores */}
          <div className="flex items-center gap-1" aria-label="Colores disponibles">
            {product.colors.slice(0, 3).map((color) => (
              <span
                key={color.name}
                title={color.name}
                style={{ backgroundColor: color.hex }}
                className="h-3.5 w-3.5 rounded-full border border-[#1A1A1A]/15"
              />
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
