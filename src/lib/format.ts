export const WHATSAPP_NUMBER = "573123726950";
export const FREE_SHIPPING_THRESHOLD = 180000;
export const STANDARD_SHIPPING_COST = 14000;

export function formatCOP(amount: number): string {
  const formatted = new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `$ ${formatted}`;
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export interface WhatsAppOrderItem {
  name: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
}

export interface WhatsAppOrderParams {
  orderCode?: string;
  customerName: string;
  phone: string;
  department: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: string;
  items: WhatsAppOrderItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
}

export function buildWhatsAppOrderUrl(params: WhatsAppOrderParams): string {
  const lines: string[] = [
    "Hola *YuliEstilos* ✨ Quiero finalizar mi pedido:",
    "",
  ];

  if (params.orderCode) {
    lines.push(`*Referencia:* ${params.orderCode}`);
    lines.push("");
  }

  lines.push("*Prendas seleccionadas:*");
  params.items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. ${item.name} (Talla: ${item.size} | Color: ${item.color}) x${item.quantity} — ${formatCOP(
        item.price * item.quantity
      )}`
    );
  });

  lines.push("");
  lines.push(`*Subtotal:* ${formatCOP(params.subtotal)}`);
  lines.push(
    `*Envío:* ${params.shippingCost === 0 ? "GRATIS" : formatCOP(params.shippingCost)}`
  );
  lines.push(`*Total a pagar:* ${formatCOP(params.total)}`);
  lines.push("");
  lines.push("*Datos de envío:*");
  lines.push(`• Nombre: ${params.customerName}`);
  lines.push(`• Celular: ${params.phone}`);
  lines.push(`• Ubicación: ${params.city}, ${params.department}`);
  lines.push(`• Dirección: ${params.address}`);
  if (params.notes?.trim()) {
    lines.push(`• Notas: ${params.notes.trim()}`);
  }
  lines.push(`• Método de pago: ${params.paymentMethod}`);
  lines.push("");
  lines.push("¡Quedo atenta para confirmar mi envío! 🤍");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export const COLOMBIA_DEPARTMENTS = [
  "Antioquia",
  "Atlántico",
  "Bogotá D.C.",
  "Bolívar",
  "Boyacá",
  "Caldas",
  "Cesar",
  "Córdoba",
  "Cundinamarca",
  "Huila",
  "Magdalena",
  "Meta",
  "Nariño",
  "Norte de Santander",
  "Quindío",
  "Risaralda",
  "Santander",
  "Tolima",
  "Valle del Cauca",
] as const;
