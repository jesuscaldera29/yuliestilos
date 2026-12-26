"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Heart, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      className="pointer-events-none fixed top-20 right-4 z-[90] flex flex-col gap-2.5 sm:right-6"
      aria-live="polite"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: -12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="pointer-events-auto flex max-w-xs items-center gap-3 rounded-2xl border border-[#E9E2D8] bg-white/95 px-4 py-3 text-sm text-[#1A1A1A] shadow-[0_12px_32px_rgba(26,26,26,0.12)] backdrop-blur-md"
          >
            {toast.tone === "wishlist" ? (
              <Heart className="h-4 w-4 shrink-0 fill-[#C87D65] text-[#C87D65]" />
            ) : toast.tone === "success" ? (
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#C87D65]" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" />
            )}
            <span className="font-medium leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="ml-auto rounded-full p-1 text-[#6B645C] transition hover:bg-[#FAF8F5] hover:text-[#1A1A1A]"
              aria-label="Cerrar notificación"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
