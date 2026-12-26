import { Env, jsonResponse } from "./_utils";

interface OrderPayload {
  orderCode: string;
  userEmail?: string;
  customerName: string;
  phone: string;
  department: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: string;
  subtotal: number;
  shippingCost: number;
  total: number;
  items: unknown[];
}

interface OrderRow {
  id: string;
  order_code: string;
  user_email: string | null;
  customer_name: string;
  phone: string;
  department: string;
  city: string;
  address: string;
  notes: string;
  payment_method: string;
  subtotal: number;
  shipping_cost: number;
  total: number;
  status: string;
  items_json: string;
  created_at: string;
}

export const onRequestGet: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return jsonResponse({ error: "Base de datos D1 no vinculada" }, 503);
    }

    const url = new URL(request.url);
    const email = (url.searchParams.get("email") ?? "").trim().toLowerCase();
    if (!email) {
      return jsonResponse({ orders: [] });
    }

    const { results } = await env.DB.prepare(
      "SELECT * FROM orders WHERE user_email = ? ORDER BY created_at DESC LIMIT 30"
    )
      .bind(email)
      .all<OrderRow>();

    const orders = (results ?? []).map((row) => ({
      id: row.order_code,
      date: row.created_at,
      status: row.status,
      customerName: row.customer_name,
      phone: row.phone,
      department: row.department,
      city: row.city,
      address: row.address,
      notes: row.notes,
      paymentMethod: row.payment_method,
      subtotal: row.subtotal,
      shippingCost: row.shipping_cost,
      total: row.total,
      items: JSON.parse(row.items_json),
    }));

    return jsonResponse({ orders });
  } catch (err) {
    return jsonResponse({ error: "Error consultando pedidos en D1", detail: String(err) }, 500);
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return jsonResponse({ error: "Base de datos D1 no vinculada" }, 503);
    }

    const body = (await request.json()) as OrderPayload;
    if (!body.orderCode || !body.customerName || !body.phone || !Array.isArray(body.items) || body.items.length === 0) {
      return jsonResponse({ error: "Datos del pedido incompletos." }, 400);
    }

    const id = crypto.randomUUID();
    const userEmail = body.userEmail ? body.userEmail.trim().toLowerCase() : null;

    await env.DB.prepare(
      `INSERT INTO orders (
        id, order_code, user_email, customer_name, phone, department, city, address,
        notes, payment_method, subtotal, shipping_cost, total, status, items_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmado', ?)`
    )
      .bind(
        id,
        body.orderCode,
        userEmail,
        body.customerName.trim(),
        body.phone.trim(),
        body.department.trim(),
        body.city.trim(),
        body.address.trim(),
        (body.notes ?? "").trim(),
        body.paymentMethod.trim(),
        Math.round(body.subtotal),
        Math.round(body.shippingCost),
        Math.round(body.total),
        JSON.stringify(body.items)
      )
      .run();

    return jsonResponse({ ok: true, orderCode: body.orderCode }, 201);
  } catch (err) {
    return jsonResponse({ error: "Error guardando pedido en D1", detail: String(err) }, 500);
  }
};
