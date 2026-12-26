import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-xs font-bold tracking-[0.26em] text-[#C87D65] uppercase">Error 404</p>
      <h1 className="mt-2 font-serif text-4xl font-medium text-[#1A1A1A]">
        Prenda no encontrada
      </h1>
      <p className="mt-3 text-sm text-[#6B645C]">
        La página que buscas pudo haber cambiado o ya no está disponible en nuestra boutique.
      </p>
      <Link
        href="/catalogo"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C87D65]"
      >
        Volver al catálogo
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
