import { Env, jsonResponse } from "./_utils";

interface ProductRow {
  id: string;
  slug: string;
  name: string;
  price: number;
  original_price: number | null;
  category: string;
  sizes_json: string;
  colors_json: string;
  description: string;
  details_json: string;
  badge: string | null;
  images_json: string;
  featured: number;
}

export const onRequestGet: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return jsonResponse({ error: "Base de datos D1 no vinculada" }, 503);
    }

    const url = new URL(request.url);
    const category = url.searchParams.get("category");
    const badge = url.searchParams.get("badge");
    const query = url.searchParams.get("q");

    const clauses: string[] = [];
    const params: string[] = [];

    if (category && category !== "Todas") {
      clauses.push("category = ?");
      params.push(category);
    }
    if (badge) {
      clauses.push("badge = ?");
      params.push(badge);
    }
    if (query) {
      clauses.push("(name LIKE ? OR description LIKE ? OR category LIKE ?)");
      const like = `%${query}%`;
      params.push(like, like, like);
    }

    const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
    const stmt = env.DB.prepare(`SELECT * FROM products ${where} ORDER BY featured DESC, id ASC`).bind(...params);
    const { results } = await stmt.all<ProductRow>();

    const products = (results ?? []).map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      price: row.price,
      originalPrice: row.original_price ?? undefined,
      category: row.category,
      sizes: JSON.parse(row.sizes_json),
      colors: JSON.parse(row.colors_json),
      description: row.description,
      details: JSON.parse(row.details_json),
      badge: row.badge ?? undefined,
      images: JSON.parse(row.images_json),
      featured: Boolean(row.featured),
    }));

    return jsonResponse({ products });
  } catch (err) {
    return jsonResponse({ error: "Error consultando productos en D1", detail: String(err) }, 500);
  }
};
