"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Search, ShoppingBag, Sparkles, User, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatCOP } from "@/lib/format";

const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Novedades", href: "/catalogo?filtro=nuevo" },
  { label: "Ofertas", href: "/catalogo?filtro=oferta" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { products, cartCount, cartPulseKey, openCart, wishlist, user, hydrated } = useStore();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [query, products]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/catalogo?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Cinta superior de beneficios */}
      <div className="bg-[#1A1A1A] px-4 py-2 text-center text-[11px] font-medium tracking-wide text-[#FAF8F5] sm:text-xs">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-[#D4AF37]" />
          Envío gratis a toda Colombia desde $ 180.000 · Pago contraentrega disponible
        </span>
      </div>

      {/* Barra principal sticky */}
      <div className="border-b border-[#E9E2D8] bg-[#FAF8F5]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-baseline gap-1 font-serif text-2xl font-medium tracking-tight text-[#1A1A1A] sm:text-[26px]"
          >
            <span>Yuli</span>
            <span className="italic text-[#C87D65] transition-colors group-hover:text-[#B06750]">
              Estilos
            </span>
            <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
          </Link>

          {/* Enlaces Desktop */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname === "/catalogo" && item.href === "/catalogo";
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive ? "text-[#1A1A1A]" : "text-[#6B645C] hover:text-[#1A1A1A]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#C87D65]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Acciones derecha + Búsqueda */}
          <div className="flex items-center gap-1.5 sm:gap-2.5" ref={searchRef}>
            {/* Buscador */}
            <div className="relative">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setSearchOpen((prev) => !prev)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#1A1A1A] transition hover:bg-[#F2ECE3]"
                aria-label="Buscar prendas"
              >
                {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
              </motion.button>

              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="fixed inset-x-4 top-[106px] z-50 rounded-2xl border border-[#E9E2D8] bg-white p-4 shadow-[0_20px_50px_rgba(26,26,26,0.14)] sm:absolute sm:inset-x-auto sm:top-13 sm:right-0 sm:w-[360px]"
                  >
                    <form onSubmit={handleSearchSubmit} className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
                      <input
                        ref={inputRef}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar vestidos, blusas, bolsos..."
                        className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] py-2.5 pr-4 pl-10 text-sm text-[#1A1A1A] placeholder:text-[#6B645C] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                      />
                    </form>

                    {query.trim().length > 0 && (
                      <div className="mt-3 max-h-72 overflow-y-auto">
                        {searchResults.length > 0 ? (
                          <div className="space-y-2">
                            {searchResults.map((item) => (
                              <Link
                                key={item.id}
                                href={`/producto/${item.slug}`}
                                onClick={() => {
                                  setSearchOpen(false);
                                  setQuery("");
                                }}
                                className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-[#FAF8F5]"
                              >
                                <img
                                  src={item.images[0]}
                                  alt={item.name}
                                  className="h-12 w-10 rounded-lg object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-medium text-[#1A1A1A]">
                                    {item.name}
                                  </p>
                                  <p className="text-xs text-[#6B645C]">{item.category}</p>
                                </div>
                                <span className="shrink-0 text-xs font-semibold text-[#1A1A1A]">
                                  {formatCOP(item.price)}
                                </span>
                              </Link>
                            ))}
                            <button
                              type="button"
                              onClick={handleSearchSubmit}
                              className="mt-1 w-full rounded-xl bg-[#FAF8F5] py-2 text-center text-xs font-semibold text-[#C87D65] transition hover:bg-[#F2ECE3]"
                            >
                              Ver todos los resultados para &ldquo;{query.trim()}&rdquo;
                            </button>
                          </div>
                        ) : (
                          <p className="py-4 text-center text-xs text-[#6B645C]">
                            No encontramos prendas para &ldquo;{query.trim()}&rdquo;.
                          </p>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Favoritos Desktop */}
            <Link
              href="/favoritos"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full text-[#1A1A1A] transition hover:bg-[#F2ECE3] md:flex"
              aria-label="Mis favoritos"
            >
              <Heart className="h-5 w-5" />
              {hydrated && wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C87D65] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cuenta / Login Desktop */}
            <Link
              href={user ? "/cuenta" : "/login"}
              className="hidden items-center gap-2 rounded-full border border-[#E9E2D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition hover:border-[#C87D65] hover:text-[#C87D65] md:inline-flex"
            >
              <User className="h-4 w-4" />
              <span>{hydrated && user ? user.name.split(" ")[0] : "Ingresar"}</span>
            </Link>

            {/* Bolsa de compras con pulso */}
            <motion.button
              type="button"
              onClick={openCart}
              whileTap={{ scale: 0.94 }}
              className="relative flex h-10 items-center gap-2 rounded-full bg-[#1A1A1A] px-3.5 text-white transition hover:bg-[#302D2A]"
              aria-label="Abrir bolsa de compras"
            >
              <motion.span
                key={cartPulseKey}
                initial={cartPulseKey > 0 ? { scale: 1.4, rotate: -10 } : false}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 16 }}
                className="flex items-center"
              >
                <ShoppingBag className="h-4 w-4" />
              </motion.span>
              <span className="hidden text-xs font-semibold sm:inline">Bolsa</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AF37] px-1.5 text-[11px] font-bold text-[#1A1A1A]">
                {hydrated ? cartCount : 0}
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}
