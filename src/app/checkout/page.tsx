"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { Order, useStore } from "@/context/StoreContext";
import {
  COLOMBIA_DEPARTMENTS,
  buildWhatsAppOrderUrl,
  formatCOP,
} from "@/lib/format";

const PAYMENT_METHODS = [
  {
    id: "Pago contraentrega",
    title: "Pago contraentrega",
    subtitle: "Paga en efectivo o datáfono al recibir",
  },
  {
    id: "Nequi / Daviplata",
    title: "Nequi / Daviplata",
    subtitle: "Transferencia inmediata sin recargos",
  },
  {
    id: "Transferencia Bancolombia",
    title: "Transferencia Bancolombia",
    subtitle: "Confirmación rápida por WhatsApp",
  },
];

export default function CheckoutPage() {
  const { cart, cartSubtotal, shippingCost, cartTotal, user, hydrated, createOrder } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState<string>("Antioquia");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!hydrated || !user) return;
    setCustomerName((prev) => prev || user.name);
    setPhone((prev) => prev || user.phone || "");
    setCity((prev) => prev || user.city || "");
  }, [hydrated, user]);

  function validateForm(): boolean {
    if (customerName.trim().length < 3) {
      setError("Por favor ingresa tu nombre completo.");
      return false;
    }
    if (phone.trim().length < 7) {
      setError("Ingresa un número de celular / WhatsApp válido.");
      return false;
    }
    if (city.trim().length < 2) {
      setError("Indica tu ciudad o municipio de entrega.");
      return false;
    }
    if (address.trim().length < 6) {
      setError("Por favor escribe tu dirección completa de envío.");
      return false;
    }
    setError("");
    return true;
  }

  async function handleConfirmOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm() || cart.length === 0) return;

    setSubmitting(true);
    try {
      const order = await createOrder({
        customerName,
        phone,
        department,
        city,
        address,
        notes,
        paymentMethod,
      });
      setConfirmedOrder(order);
    } finally {
      setSubmitting(false);
    }
  }

  function handleWhatsAppCheckout() {
    if (!validateForm() || cart.length === 0) return;
    const url = buildWhatsAppOrderUrl({
      customerName,
      phone,
      department,
      city,
      address,
      notes,
      paymentMethod,
      items: cart,
      subtotal: cartSubtotal,
      shippingCost,
      total: cartTotal,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // Pantalla de Pedido Confirmado
  if (confirmedOrder) {
    const waUrl = buildWhatsAppOrderUrl({
      orderCode: confirmedOrder.id,
      customerName: confirmedOrder.customerName,
      phone: confirmedOrder.phone,
      department: confirmedOrder.department,
      city: confirmedOrder.city,
      address: confirmedOrder.address,
      notes: confirmedOrder.notes,
      paymentMethod: confirmedOrder.paymentMethod,
      items: confirmedOrder.items,
      subtotal: confirmedOrder.subtotal,
      shippingCost: confirmedOrder.shippingCost,
      total: confirmedOrder.total,
    });

    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl border border-[#E9E2D8] bg-white p-8 text-center shadow-[0_20px_50px_rgba(26,26,26,0.06)] sm:p-10"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.22em] text-[#C87D65] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            Pedido Confirmado
          </span>
          <h1 className="mt-2 font-serif text-3xl font-medium text-[#1A1A1A]">
            ¡Gracias por tu compra, {confirmedOrder.customerName.split(" ")[0]}!
          </h1>
          <p className="mt-2 text-sm text-[#6B645C]">
            Tu orden <strong className="text-[#1A1A1A]">{confirmedOrder.id}</strong> ha sido
            registrada y guardada en tu historial por un total de{" "}
            <strong className="text-[#1A1A1A]">{formatCOP(confirmedOrder.total)}</strong>.
          </p>

          <div className="mt-6 rounded-2xl bg-[#FAF8F5] p-4 text-left text-xs text-[#4F4943]">
            <p>
              <strong>Entrega:</strong> {confirmedOrder.address}, {confirmedOrder.city} (
              {confirmedOrder.department})
            </p>
            <p className="mt-1">
              <strong>Método de pago:</strong> {confirmedOrder.paymentMethod}
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar resumen por WhatsApp
            </a>
            <Link
              href="/cuenta"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
            >
              Ver en Mi Cuenta
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Bolsa vacía
  if (hydrated && cart.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#E9E2D8] bg-white p-8">
          <ShoppingBag className="mx-auto h-9 w-9 text-[#C87D65]" />
          <h1 className="mt-4 font-serif text-2xl text-[#1A1A1A]">Tu bolsa está vacía</h1>
          <p className="mt-2 text-sm text-[#6B645C]">
            Agrega tus prendas favoritas antes de pasar al checkout.
          </p>
          <Link
            href="/catalogo"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
          >
            Ir al catálogo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#E9E2D8] pb-6">
        <span className="text-[11px] font-bold tracking-[0.24em] text-[#C87D65] uppercase">
          Cierre seguro · Colombia
        </span>
        <h1 className="mt-1.5 font-serif text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
          Finalizar Compra
        </h1>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Formulario de envío y pago */}
        <form onSubmit={handleConfirmOrder} className="space-y-6 lg:col-span-7" noValidate>
          <div className="rounded-3xl border border-[#E9E2D8] bg-white p-6">
            <h2 className="font-serif text-xl font-medium text-[#1A1A1A]">
              1. Datos de envío en Colombia
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. Laura Valentina Pérez"
                  className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Celular / WhatsApp *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+57 310 000 0000"
                  className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Departamento *
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                >
                  {COLOMBIA_DEPARTMENTS.map((dep) => (
                    <option key={dep} value={dep}>
                      {dep}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Ciudad / Municipio *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ej. Medellín"
                  className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Dirección exacta *
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Calle / Carrera, barrio, apto"
                  className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Indicaciones adicionales (opcional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Portería, horario de entrega preferido"
                  className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Método de pago */}
          <div className="rounded-3xl border border-[#E9E2D8] bg-white p-6">
            <h2 className="font-serif text-xl font-medium text-[#1A1A1A]">
              2. Método de pago preferido
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PAYMENT_METHODS.map((pm) => {
                const active = paymentMethod === pm.id;
                return (
                  <motion.button
                    key={pm.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`relative rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-[#C87D65] bg-[#FAF8F5] ring-2 ring-[#C87D65]/20"
                        : "border-[#E9E2D8] bg-white hover:border-[#C87D65]/60"
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#1A1A1A]">{pm.title}</p>
                    <p className="mt-1 text-xs text-[#6B645C]">{pm.subtitle}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="rounded-2xl bg-[#C87D65]/12 px-4 py-3 text-xs font-semibold text-[#9F533C]">
              {error}
            </p>
          )}

          {/* Botones de cierre */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={submitting}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#C87D65] disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{submitting ? "Confirmando..." : "Confirmar Pedido Aquí"}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleWhatsAppCheckout}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Finalizar por WhatsApp</span>
            </motion.button>
          </div>
        </form>

        {/* Resumen del pedido */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-[#E9E2D8] bg-white p-6">
            <h2 className="font-serif text-xl font-medium text-[#1A1A1A]">
              Resumen de tu bolsa
            </h2>

            <ul className="mt-5 divide-y divide-[#E9E2D8]">
              {cart.map((item) => (
                <li key={item.key} className="flex items-center gap-3.5 py-3.5 first:pt-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-12 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#1A1A1A]">{item.name}</p>
                    <p className="text-xs text-[#6B645C]">
                      Talla {item.size} · {item.color} · x{item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#1A1A1A]">
                    {formatCOP(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 border-t border-[#E9E2D8] pt-4 text-sm">
              <div className="flex justify-between text-[#6B645C]">
                <span>Subtotal</span>
                <span className="font-medium text-[#1A1A1A]">{formatCOP(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6B645C]">
                <span>Envío nacional</span>
                <span
                  className={`font-semibold ${
                    shippingCost === 0 ? "text-emerald-700" : "text-[#1A1A1A]"
                  }`}
                >
                  {shippingCost === 0 ? "GRATIS" : formatCOP(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E9E2D8] pt-3 text-lg font-bold text-[#1A1A1A]">
                <span>Total a pagar</span>
                <span>{formatCOP(cartTotal)}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#FAF8F5] p-3.5 text-xs text-[#6B645C]">
              <Truck className="h-5 w-5 shrink-0 text-[#C87D65]" />
              <span>Entrega estimada de 2 a 4 días hábiles en ciudades principales de Colombia.</span>
            </div>
            <div className="mt-2.5 flex items-center gap-4 rounded-2xl bg-[#FAF8F5] p-3.5 text-xs text-[#6B645C]">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#D4AF37]" />
              <span>Tus datos están protegidos y tu pedido queda guardado en Mi Cuenta.</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
