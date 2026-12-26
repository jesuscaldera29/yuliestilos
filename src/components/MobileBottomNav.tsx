"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, Home, LayoutGrid, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, cartPulseKey, wishlist, openCart, isCartOpen, user, hydrated } = useStore();

  const items = [
    {
      id: "home",
      label: "Inicio",
      href: "/",
      icon: Home,
      active: !isCartOpen && pathname === "/",
    },
    {
      id: "catalogo",
      label: "Catálogo",
      href: "/catalogo",
      icon: LayoutGrid,
      active: !isCartOpen && (pathname.startsWith("/catalogo") || pathname.startsWith("/producto")),
    },
    {
      id: "favoritos",
      label: "Favoritos",
      href: "/favoritos",
      icon: Heart,
      badge: hydrated ? wishlist.length : 0,
      active: !isCartOpen && pathname.startsWith("/favoritos"),
    },
    {
      id: "bolsa",
      label: "Bolsa",
      href: null,
      icon: ShoppingBag,
      badge: hydrated ? cartCount : 0,
      active: isCartOpen || pathname.startsWith("/checkout"),
    },
    {
      id: "cuenta",
      label: "Cuenta",
      href: user ? "/cuenta" : "/login",
      icon: User,
      active: !isCartOpen && (pathname.startsWith("/cuenta") || pathname.startsWith("/login")),
    },
  ];

  return (
    <nav
      aria-label="Navegación móvil inferior"
      className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#E9E2D8] bg-white/94 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(26,26,26,0.08)] backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-center gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const content = (
            <motion.div
              whileTap={{ scale: 0.92 }}
              className="relative flex flex-col items-center justify-center rounded-2xl py-1.5"
            >
              {item.active && (
                <motion.span
                  layoutId="mobile-bottom-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-x-1.5 inset-y-0.5 rounded-2xl bg-[#FAF8F5] ring-1 ring-[#E9E2D8]"
                />
              )}

              <div className="relative z-10 flex items-center justify-center">
                {item.id === "bolsa" ? (
                  <motion.span
                    key={cartPulseKey}
                    initial={cartPulseKey > 0 ? { scale: 1.38 } : false}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 16 }}
                  >
                    <Icon
                      className={`h-5 w-5 transition-colors ${
                        item.active ? "text-[#C87D65]" : "text-[#6B645C]"
                      }`}
                    />
                  </motion.span>
                ) : (
                  <Icon
                    className={`h-5 w-5 transition-colors ${
                      item.active ? "text-[#C87D65]" : "text-[#6B645C]"
                    }`}
                  />
                )}

                {typeof item.badge === "number" && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C87D65] px-1 text-[10px] font-bold text-white shadow-xs">
                    {item.badge}
                  </span>
                )}
              </div>

              <span
                className={`relative z-10 mt-1 text-[10px] font-semibold tracking-tight transition-colors ${
                  item.active ? "text-[#1A1A1A]" : "text-[#6B645C]"
                }`}
              >
                {item.label}
              </span>
            </motion.div>
          );

          if (!item.href) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={openCart}
                className="w-full focus:outline-none"
                aria-label="Abrir bolsa de compras"
              >
                {content}
              </button>
            );
          }

          return (
            <Link key={item.id} href={item.href} className="w-full">
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
