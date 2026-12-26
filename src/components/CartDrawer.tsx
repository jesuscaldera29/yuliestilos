"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { FREE_SHIPPING_THRESHOLD, formatCOP } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    shippingCost,
    cartTotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPercent = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[75] bg-[#1A1A1A]/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            key="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-[80] flex w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Bolsa de compras"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E9E2D8] bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#C87D65]" />
                <h2 className="font-serif text-xl font-medium text-[#1A1A1A]">
                  Tu Bolsa{" "}
                  <span className="font-sans text-sm font-normal text-[#6B645C]">
                    ({cartCount})
                  </span>
                </h2>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={closeCart}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#6B645C] transition hover:bg-[#FAF8F5] hover:text-[#1A1A1A]"
                aria-label="Cerrar bolsa"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Progreso envío gratis */}
            <div className="border-b border-[#E9E2D8] bg-[#FAF8F5] px-5 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1A1A1A]">
                <Truck className="h-4 w-4 text-[#C87D65]" />
                {remainingForFreeShipping === 0 && cartSubtotal > 0 ? (
                  <span>
                    ¡Felicitaciones! Tienes <strong className="text-[#C87D65]">envío GRATIS</strong> a
                    toda Colombia.
                  </span>
                ) : (
                  <span>
                    Te faltan{" "}
                    <strong className="text-[#C87D65]">
                      {formatCOP(remainingForFreeShipping)}
                    </strong>{" "}
                    para obtener envío gratis.
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E9E2D8]">
                <motion.div
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.35 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C87D65]"
                />
              </div>
            </div>

            {/* Contenido */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xs ring-1 ring-[#E9E2D8]">
                    <ShoppingBag className="h-7 w-7 text-[#C87D65]" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-[#1A1A1A]">Tu bolsa está vacía</h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#6B645C]">
                    Descubre nuestras blusas, vestidos y accesorios pensados para realzar tu estilo.
                  </p>
                  <Link
                    href="/catalogo"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
                  >
                    Explorar catálogo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        className="flex gap-3.5 rounded-2xl border border-[#E9E2D8] bg-white p-3"
                      >
                        <Link
                          href={`/producto/${item.slug}`}
                          onClick={closeCart}
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#FAF8F5]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/producto/${item.slug}`}
                                onClick={closeCart}
                                className="line-clamp-2 text-sm font-semibold text-[#1A1A1A] hover:text-[#C87D65]"
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.key)}
                                className="rounded-lg p-1 text-[#6B645C] transition hover:bg-[#FAF8F5] hover:text-[#C87D65]"
                                aria-label={`Eliminar ${item.name}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <p className="mt-1 text-xs text-[#6B645C]">
                              Talla: <strong className="text-[#1A1A1A]">{item.size}</strong> · Color:{" "}
                              <strong className="text-[#1A1A1A]">{item.color}</strong>
                            </p>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#E9E2D8] bg-[#FAF8F5]">
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.9 }}
                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                className="flex h-7 w-7 items-center justify-center text-[#1A1A1A] hover:text-[#C87D65]"
                                aria-label="Disminuir cantidad"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </motion.button>
                              <span className="min-w-6 text-center text-xs font-semibold text-[#1A1A1A]">
                                {item.quantity}
                              </span>
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.9 }}
                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                className="flex h-7 w-7 items-center justify-center text-[#1A1A1A] hover:text-[#C87D65]"
                                aria-label="Aumentar cantidad"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </motion.button>
                            </div>

                            <span className="text-sm font-bold text-[#1A1A1A]">
                              {formatCOP(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer resumen */}
            {cart.length > 0 && (
              <div className="border-t border-[#E9E2D8] bg-white p-5">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6B645C]">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#1A1A1A]">{formatCOP(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#6B645C]">
                    <span>Envío nacional</span>
                    <span
                      className={`font-medium ${
                        shippingCost === 0 ? "text-emerald-700" : "text-[#1A1A1A]"
                      }`}
                    >
                      {shippingCost === 0 ? "GRATIS" : formatCOP(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E9E2D8] pt-2.5 text-base font-bold text-[#1A1A1A]">
                    <span>Total estimado</span>
                    <span>{formatCOP(cartTotal)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1A1A] py-3.5 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
                >
                  Finalizar compra
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-2.5 w-full py-1.5 text-center text-xs font-medium text-[#6B645C] transition hover:text-[#1A1A1A]"
                >
                  Seguir viendo prendas
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
