"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { formatCOP, getDiscountPercent } from "@/lib/format";
import { SizeGuideModal } from "@/components/SizeGuideModal";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { addToCart, isWishlisted, toggleWishlist, openCart, hydrated } = useStore();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name ?? "");
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length === 1 ? product.sizes[0] : ""
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  const wishlisted = hydrated && isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  function handleAddToBag() {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, selectedColor || product.colors[0]?.name || "Único", quantity);
    openCart();
  }

  return (
    <div className="pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-12">
        {/* Migas de pan */}
        <nav aria-label="Ruta de navegación" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#6B645C]">
          <Link href="/" className="transition hover:text-[#1A1A1A]">
            Inicio
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/catalogo" className="transition hover:text-[#1A1A1A]">
            Catálogo
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/catalogo?categoria=${encodeURIComponent(product.category)}`}
            className="transition hover:text-[#1A1A1A]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-[#1A1A1A]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Galería interactiva */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-[#E9E2D8] bg-[#F2ECE3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={product.images[activeImageIndex]}
                  src={product.images[activeImageIndex]}
                  alt={`${product.name} - vista ${activeImageIndex + 1}`}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {product.badge && (
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wider uppercase ${
                      product.badge === "Oferta"
                        ? "bg-[#C87D65] text-white"
                        : "bg-[#1A1A1A] text-white"
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
                {discount && (
                  <span className="w-fit rounded-full bg-[#D4AF37] px-3 py-0.5 text-[11px] font-bold text-[#1A1A1A]">
                    Ahorras {discount}%
                  </span>
                )}
              </div>
            </div>

            {/* Miniaturas */}
            {product.images.length > 1 && (
              <div className="mt-3.5 flex gap-3">
                {product.images.map((img, idx) => (
                  <motion.button
                    key={`${img}-${idx}`}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-[3/4] w-20 overflow-hidden rounded-xl border-2 transition ${
                      activeImageIndex === idx
                        ? "border-[#C87D65] ring-2 ring-[#C87D65]/20"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          {/* Panel de selección y compra */}
          <div className="flex flex-col lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.22em] text-[#C87D65] uppercase">
              {product.category} · YuliEstilos
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
              {product.name}
            </h1>

            {/* Precio */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#1A1A1A]">
                {formatCOP(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-[#6B645C] line-through">
                  {formatCOP(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4F4943] sm:text-base">
              {product.description}
            </p>

            {/* Selector de Color */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold tracking-wider text-[#1A1A1A] uppercase">
                  Color: <span className="font-normal text-[#6B645C]">{selectedColor}</span>
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <motion.button
                      key={color.name}
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setSelectedColor(color.name)}
                      className="relative flex items-center gap-2 rounded-full border border-[#E9E2D8] bg-white py-1.5 pr-3.5 pl-2 text-xs font-medium text-[#1A1A1A]"
                    >
                      {active && (
                        <motion.span
                          layoutId="product-color-indicator"
                          transition={{ type: "spring", stiffness: 420, damping: 28 }}
                          className="absolute inset-0 rounded-full ring-2 ring-[#C87D65]"
                        />
                      )}
                      <span
                        style={{ backgroundColor: color.hex }}
                        className="relative z-10 h-5 w-5 rounded-full border border-[#1A1A1A]/15"
                      />
                      <span className="relative z-10">{color.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Selector obligatorio de Talla */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-[#1A1A1A] uppercase">
                  Selecciona tu talla <span className="text-[#C87D65]">*</span>
                </span>
                <button
                  type="button"
                  onClick={() => setGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C87D65] underline decoration-[#C87D65]/40 underline-offset-4 transition hover:text-[#1A1A1A]"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Guía de tallas
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.sizes.map((sizeOption) => {
                  const active = selectedSize === sizeOption;
                  return (
                    <motion.button
                      key={sizeOption}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setSelectedSize(sizeOption);
                        setSizeError(false);
                      }}
                      className={`relative min-w-[54px] rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                        active
                          ? "border-[#1A1A1A] text-white"
                          : "border-[#E9E2D8] bg-white text-[#1A1A1A] hover:border-[#C87D65]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="product-size-indicator"
                          transition={{ type: "spring", stiffness: 420, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-[#1A1A1A]"
                        />
                      )}
                      <span className="relative z-10">{sizeOption}</span>
                    </motion.button>
                  );
                })}
              </div>

              {sizeError && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2.5 text-xs font-semibold text-[#C87D65]"
                >
                  Por favor elige una talla antes de agregar esta prenda a tu bolsa.
                </motion.p>
              )}
            </div>

            {/* Cantidad + Botones de acción */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#E9E2D8] bg-white p-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#1A1A1A] transition hover:bg-[#FAF8F5]"
                  aria-label="Restar cantidad"
                >
                  <Minus className="h-4 w-4" />
                </motion.button>
                <span className="min-w-8 text-center text-sm font-bold">{quantity}</span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#1A1A1A] transition hover:bg-[#FAF8F5]"
                  aria-label="Sumar cantidad"
                >
                  <Plus className="h-4 w-4" />
                </motion.button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToBag}
                className="flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#1A1A1A] px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(26,26,26,0.18)] transition hover:bg-[#C87D65]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Agregar a la bolsa</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? "Quitar de favoritos" : "Guardar en favoritos"}
                className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#E9E2D8] bg-white transition hover:border-[#C87D65]"
              >
                <Heart
                  className={`h-5 w-5 transition-colors ${
                    wishlisted ? "fill-[#C87D65] text-[#C87D65]" : "text-[#1A1A1A]"
                  }`}
                />
              </motion.button>
            </div>

            {/* Detalles de confección */}
            <div className="mt-8 rounded-2xl border border-[#E9E2D8] bg-white p-5">
              <h2 className="text-xs font-bold tracking-[0.2em] text-[#1A1A1A] uppercase">
                Detalles de la prenda
              </h2>
              <ul className="mt-3.5 space-y-2">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-[#4F4943]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Garantías de envío */}
            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl border border-[#E9E2D8] bg-white p-3">
                <Truck className="mx-auto h-4 w-4 text-[#C87D65]" />
                <p className="mt-1.5 text-[11px] font-semibold text-[#1A1A1A]">Envío nacional</p>
              </div>
              <div className="rounded-2xl border border-[#E9E2D8] bg-white p-3">
                <ShieldCheck className="mx-auto h-4 w-4 text-[#C87D65]" />
                <p className="mt-1.5 text-[11px] font-semibold text-[#1A1A1A]">Contraentrega</p>
              </div>
              <div className="rounded-2xl border border-[#E9E2D8] bg-white p-3">
                <RefreshCw className="mx-auto h-4 w-4 text-[#C87D65]" />
                <p className="mt-1.5 text-[11px] font-semibold text-[#1A1A1A]">Cambios 15 días</p>
              </div>
            </div>
          </div>
        </div>

        {/* Prendas relacionadas */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-[#E9E2D8] pt-12">
            <h2 className="font-serif text-2xl font-medium text-[#1A1A1A] sm:text-3xl">
              También te puede encantar
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Botón Sticky Inferior en Móvil (ubicado limpiamente arriba de MobileBottomNav) */}
      <div className="fixed right-0 bottom-[66px] left-0 z-40 border-t border-[#E9E2D8] bg-white/95 px-4 py-3 shadow-[0_-6px_20px_rgba(26,26,26,0.06)] backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-[#6B645C]">
              {selectedSize ? `Talla ${selectedSize}` : "Elige tu talla"}
            </p>
            <p className="text-base font-bold text-[#1A1A1A]">{formatCOP(product.price)}</p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleAddToBag}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1A1A1A] px-5 py-3 text-sm font-semibold text-white transition active:bg-[#C87D65]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Agregar a la bolsa</span>
          </motion.button>
        </div>
      </div>

      <SizeGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
