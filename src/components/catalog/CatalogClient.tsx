"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ALL_SIZES, CATEGORIES, ProductBadge, ProductCategory } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

type SortOption = "recientes" | "menor-precio" | "mayor-precio";
type BadgeFilter = "Todos" | ProductBadge;

export function CatalogClient() {
  const searchParams = useSearchParams();
  const { products } = useStore();

  const [category, setCategory] = useState<"Todas" | ProductCategory>("Todas");
  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>("Todos");
  const [size, setSize] = useState<string>("Todas");
  const [search, setSearch] = useState<string>("");
  const [sort, setSort] = useState<SortOption>("recientes");

  // Sincronizar con query params (?categoria=, ?filtro=, ?q=)
  useEffect(() => {
    const catParam = searchParams.get("categoria");
    if (catParam && CATEGORIES.some((c) => c.name === catParam)) {
      setCategory(catParam as ProductCategory);
    } else if (!catParam) {
      setCategory("Todas");
    }

    const filterParam = searchParams.get("filtro");
    if (filterParam === "nuevo") setBadgeFilter("Nuevo");
    else if (filterParam === "oferta") setBadgeFilter("Oferta");
    else if (filterParam === "top") setBadgeFilter("Top Ventas");
    else setBadgeFilter("Todos");

    const qParam = searchParams.get("q");
    setSearch(qParam ?? "");
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (category !== "Todas" && p.category !== category) return false;
      if (badgeFilter !== "Todos" && p.badge !== badgeFilter) return false;
      if (size !== "Todas" && !p.sizes.includes(size)) return false;
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === "menor-precio") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "mayor-precio") {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [products, category, badgeFilter, size, search, sort]);

  const hasActiveFilters =
    category !== "Todas" || badgeFilter !== "Todos" || size !== "Todas" || search.trim() !== "";

  function resetFilters() {
    setCategory("Todas");
    setBadgeFilter("Todos");
    setSize("Todas");
    setSearch("");
    setSort("recientes");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-4 border-b border-[#E9E2D8] pb-7 md:flex-row md:items-end"
      >
        <div>
          <span className="text-[11px] font-bold tracking-[0.24em] text-[#C87D65] uppercase">
            Colección YuliEstilos
          </span>
          <h1 className="mt-1.5 font-serif text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
            {badgeFilter === "Oferta"
              ? "Ofertas Especiales"
              : badgeFilter === "Nuevo"
              ? "Recién Llegados"
              : category === "Todas"
              ? "Catálogo Completo"
              : category}
          </h1>
          <p className="mt-1.5 text-sm text-[#6B645C]">
            Mostrando <strong className="text-[#1A1A1A]">{filteredProducts.length}</strong>{" "}
            {filteredProducts.length === 1 ? "prenda" : "prendas"} disponibles con envío nacional.
          </p>
        </div>

        {/* Buscador y Ordenamiento */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar en el catálogo..."
              className="w-full rounded-full border border-[#E9E2D8] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1A1A1A] placeholder:text-[#6B645C] focus:border-[#C87D65] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#E9E2D8] bg-white px-4 py-2">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#C87D65]" />
            <label htmlFor="sort-select" className="sr-only">
              Ordenar prendas
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="bg-transparent text-sm font-medium text-[#1A1A1A] focus:outline-none"
            >
              <option value="recientes">Más recientes</option>
              <option value="menor-precio">Menor precio</option>
              <option value="mayor-precio">Mayor precio</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Panel de Filtros Claros */}
      <div className="mt-6 space-y-4">
        {/* Categorías */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {(["Todas", ...CATEGORIES.map((c) => c.name)] as const).map((cat) => {
            const active = category === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setCategory(cat)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "text-white"
                    : "border border-[#E9E2D8] bg-white text-[#6B645C] hover:border-[#C87D65] hover:text-[#1A1A1A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-category-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1A1A1A]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Filtros secundarios: Talla + Destacado */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9E2D8] bg-white p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#6B645C]">Talla:</span>
            {(["Todas", ...ALL_SIZES] as const).map((s) => {
              const active = size === s;
              return (
                <motion.button
                  key={s}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSize(s)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    active
                      ? "bg-[#C87D65] text-white"
                      : "bg-[#FAF8F5] text-[#1A1A1A] hover:bg-[#F2ECE3]"
                  }`}
                >
                  {s}
                </motion.button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#6B645C]">Destacado:</span>
            {(["Todos", "Nuevo", "Top Ventas", "Oferta"] as const).map((b) => {
              const active = badgeFilter === b;
              return (
                <motion.button
                  key={b}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setBadgeFilter(b)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    active
                      ? "bg-[#1A1A1A] text-white"
                      : "bg-[#FAF8F5] text-[#6B645C] hover:text-[#1A1A1A]"
                  }`}
                >
                  {b}
                </motion.button>
              );
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-1 inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#C87D65] transition hover:bg-[#F2ECE3]"
              >
                <X className="h-3 w-3" />
                Limpiar
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grilla de productos con animación layout */}
      {filteredProducts.length > 0 ? (
        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-14 flex flex-col items-center justify-center rounded-3xl border border-[#E9E2D8] bg-white px-6 py-16 text-center">
          <p className="font-serif text-2xl text-[#1A1A1A]">
            No encontramos prendas con esos filtros
          </p>
          <p className="mt-2 max-w-sm text-sm text-[#6B645C]">
            Prueba limpiando algunos filtros o explorando otra categoría de nuestra colección.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-full bg-[#1A1A1A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
          >
            Ver todas las prendas
          </button>
        </div>
      )}
    </div>
  );
}
