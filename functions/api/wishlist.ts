import { Env, jsonResponse } from "./_utils";

export const onRequestGet: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return jsonResponse({ error: "Base de datos D1 no vinculada" }, 503);
    }
    const url = new URL(request.url);
    const email = (url.searchParams.get("email") ?? "").trim().toLowerCase();
    if (!email) {
      return jsonResponse({ productIds: [] });
    }

    const { results } = await env.DB.prepare(
      "SELECT product_id FROM wishlists WHERE user_email = ? ORDER BY created_at DESC"
    )
      .bind(email)
      .all<{ product_id: string }>();

    return jsonResponse({ productIds: (results ?? []).map((r) => r.product_id) });
  } catch (err) {
    return jsonResponse({ error: "Error consultando favoritos en D1", detail: String(err) }, 500);
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return jsonResponse({ error: "Base de datos D1 no vinculada" }, 503);
    }

    const body = (await request.json()) as { email?: string; productId?: string; active?: boolean };
    const email = (body.email ?? "").trim().toLowerCase();
    const productId = (body.productId ?? "").trim();

    if (!email || !productId) {
      return jsonResponse({ error: "Correo y producto son obligatorios." }, 400);
    }

    if (body.active) {
      await env.DB.prepare("INSERT OR IGNORE INTO wishlists (user_email, product_id) VALUES (?, ?)")
        .bind(email, productId)
        .run();
    } else {
      await env.DB.prepare("DELETE FROM wishlists WHERE user_email = ? AND product_id = ?")
        .bind(email, productId)
        .run();
    }

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ error: "Error actualizando favoritos en D1", detail: String(err) }, 500);
  }
};
