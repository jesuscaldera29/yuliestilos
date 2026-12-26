"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart, LogOut, MapPin, Package, Sparkles, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatCOP } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

export default function CuentaPage() {
  const { user, logout, orders, products, wishlist, hydrated } = useStore();
  const [activeTab, setActiveTab] = useState<"pedidos" | "favoritos">("pedidos");

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-[#6B645C]">
        Cargando tu perfil...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 py-12 text-center">
        <div className="w-full rounded-3xl border border-[#E9E2D8] bg-white p-8 shadow-xs">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C87D65] ring-1 ring-[#E9E2D8]">
            <User className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-serif text-3xl font-medium text-[#1A1A1A]">Tu Cuenta</h1>
          <p className="mt-2 text-sm text-[#6B645C]">
            Inicia sesión o regístrate para ver tus pedidos confirmados y guardar tus prendas
            favoritas.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
          >
            Iniciar sesión o crear cuenta
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) => !o.userEmail || o.userEmail.toLowerCase() === user.email.toLowerCase()
  );
  const favoriteProducts = products.filter((p) => wishlist.includes(p.id));
  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Cabecera del perfil */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-5 rounded-3xl border border-[#E9E2D8] bg-white p-6 sm:flex-row sm:items-center sm:p-8"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#C87D65] to-[#D4AF37] font-serif text-xl font-semibold text-white">
            {initials}
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.2em] text-[#C87D65] uppercase">
              <Sparkles className="h-3 w-3 text-[#D4AF37]" />
              Miembro YuliEstilos
            </span>
            <h1 className="mt-0.5 font-serif text-2xl font-medium text-[#1A1A1A] sm:text-3xl">
              Hola, {user.name}
            </h1>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B645C]">
              <span>{user.email}</span>
              {user.city && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-[#C87D65]" />
                  {user.city}
                </span>
              )}
            </p>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={logout}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E9E2D8] bg-[#FAF8F5] px-5 py-2.5 text-xs font-semibold text-[#1A1A1A] transition hover:border-[#C87D65] hover:text-[#C87D65]"
        >
          <LogOut className="h-4 w-4" />
          Cerrar sesión
        </motion.button>
      </motion.div>

      {/* Pestañas Pedidos / Favoritos */}
      <div className="mt-8 flex items-center gap-2 border-b border-[#E9E2D8] pb-3">
        {(
          [
            { id: "pedidos", label: `Mis Pedidos (${userOrders.length})`, icon: Package },
            { id: "favoritos", label: `Mis Favoritos (${favoriteProducts.length})`, icon: Heart },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                active ? "text-white" : "text-[#6B645C] hover:text-[#1A1A1A]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="account-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#1A1A1A]"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Contenido de pestaña */}
      {activeTab === "pedidos" ? (
        <div className="mt-6 space-y-4">
          {userOrders.length > 0 ? (
            userOrders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-[#E9E2D8] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E2D8] pb-4">
                  <div>
                    <p className="text-xs font-semibold text-[#6B645C]">
                      Pedido{" "}
                      <span className="font-bold text-[#1A1A1A]">{order.id}</span> ·{" "}
                      {new Date(order.date).toLocaleDateString("es-CO", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B645C]">
                      {order.address}, {order.city} ({order.department}) · {order.paymentMethod}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        order.status === "Entregado"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-[#FAF8F5] text-[#C87D65] ring-1 ring-[#C87D65]/30"
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="text-base font-bold text-[#1A1A1A]">
                      {formatCOP(order.total)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {order.items.map((item) => (
                    <Link
                      key={`${order.id}-${item.key}`}
                      href={`/producto/${item.slug}`}
                      className="flex items-center gap-3 rounded-2xl bg-[#FAF8F5] p-2.5 transition hover:bg-[#F2ECE3]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-12 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#1A1A1A]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#6B645C]">
                          Talla {item.size} · {item.color} · x{item.quantity}
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-[#1A1A1A]">
                          {formatCOP(item.price * item.quantity)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="rounded-3xl border border-[#E9E2D8] bg-white px-6 py-14 text-center">
              <Package className="mx-auto h-8 w-8 text-[#C87D65]" />
              <h2 className="mt-3 font-serif text-xl text-[#1A1A1A]">
                Todavía no tienes pedidos confirmados
              </h2>
              <p className="mt-1 text-sm text-[#6B645C]">
                Cuando finalices una compra aparecerá el resumen completo aquí.
              </p>
              <Link
                href="/catalogo"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
              >
                Ir al catálogo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6">
          {favoriteProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {favoriteProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#E9E2D8] bg-white px-6 py-14 text-center">
              <Heart className="mx-auto h-8 w-8 text-[#C87D65]" />
              <h2 className="mt-3 font-serif text-xl text-[#1A1A1A]">
                No has guardado favoritos aún
              </h2>
              <p className="mt-1 text-sm text-[#6B645C]">
                Explora la colección y toca el corazón en las prendas que más te gusten.
              </p>
              <Link
                href="/catalogo"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
              >
                Descubrir prendas
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
