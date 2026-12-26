"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SPLASH_KEY = "yuliestilos_splash_seen";

export function SplashLoader() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(SPLASH_KEY);
      if (seen) return;
      setVisible(true);
      const duration = prefersReducedMotion ? 700 : 1550;
      const timer = window.setTimeout(() => {
        setVisible(false);
        try {
          sessionStorage.setItem(SPLASH_KEY, "1");
        } catch {}
      }, duration);
      return () => window.clearTimeout(timer);
    } catch {
      return;
    }
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="yuliestilos-splash"
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.3 } }
              : {
                  y: "-100%",
                  transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF8F5] px-6 text-center"
          aria-label="Cargando YuliEstilos"
          role="status"
        >
          <div className="flex flex-col items-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-3 text-[11px] font-medium tracking-[0.34em] text-[#C87D65] uppercase"
            >
              Boutique · Colombia
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16, letterSpacing: "0.18em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.06em" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl font-medium text-[#1A1A1A] sm:text-5xl md:text-6xl"
            >
              Yuli<span className="italic text-[#C87D65]">Estilos</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-3 text-xs tracking-[0.2em] text-[#6B645C] uppercase"
            >
              Moda editorial &amp; accesorios
            </motion.p>

            {/* Barra de progreso dorada */}
            <div className="mt-8 h-[2px] w-44 overflow-hidden rounded-full bg-[#E9E2D8] sm:w-56">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.55 : 1.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-gradient-to-r from-[#D4AF37] via-[#E5C662] to-[#C87D65]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
