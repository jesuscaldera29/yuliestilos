"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Ruler, X } from "lucide-react";

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: "XS", bust: "80 - 84", waist: "60 - 64", hip: "86 - 90" },
  { size: "S", bust: "85 - 89", waist: "65 - 69", hip: "91 - 95" },
  { size: "M", bust: "90 - 94", waist: "70 - 74", hip: "96 - 100" },
  { size: "L", bust: "95 - 100", waist: "75 - 80", hip: "101 - 106" },
  { size: "XL", bust: "101 - 107", waist: "81 - 87", hip: "107 - 113" },
];

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1A1A1A]/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Guía de tallas YuliEstilos"
            className="relative z-10 w-full max-w-lg rounded-3xl border border-[#E9E2D8] bg-[#FAF8F5] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#C87D65] ring-1 ring-[#E9E2D8]">
                  <Ruler className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#1A1A1A]">
                    Guía de Tallas
                  </h3>
                  <p className="text-xs text-[#6B645C]">Medidas corporales en centímetros (cm)</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#6B645C] transition hover:text-[#1A1A1A]"
                aria-label="Cerrar guía de tallas"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E9E2D8] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F2ECE3] text-xs font-semibold tracking-wider text-[#1A1A1A] uppercase">
                  <tr>
                    <th className="px-4 py-3">Talla</th>
                    <th className="px-4 py-3">Busto</th>
                    <th className="px-4 py-3">Cintura</th>
                    <th className="px-4 py-3">Cadera</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9E2D8] text-[#1A1A1A]">
                  {SIZE_ROWS.map((row) => (
                    <tr key={row.size} className="hover:bg-[#FAF8F5]">
                      <td className="px-4 py-3 font-bold text-[#C87D65]">{row.size}</td>
                      <td className="px-4 py-3">{row.bust} cm</td>
                      <td className="px-4 py-3">{row.waist} cm</td>
                      <td className="px-4 py-3">{row.hip} cm</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 rounded-2xl bg-white p-3.5 text-xs leading-relaxed text-[#6B645C] ring-1 ring-[#E9E2D8]">
              <strong className="text-[#1A1A1A]">Consejo YuliEstilos:</strong> Si estás entre dos
              tallas y prefieres una caída más fluida y editorial, te recomendamos elegir la talla
              superior. Recuerda que cuentas con cambio de talla sin complicaciones.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
