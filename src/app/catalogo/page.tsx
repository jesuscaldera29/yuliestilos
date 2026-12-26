import { Suspense } from "react";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B645C]">
          Cargando catálogo YuliEstilos...
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
