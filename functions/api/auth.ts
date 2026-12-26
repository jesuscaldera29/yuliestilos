import { Env, hashPassword, jsonResponse } from "./_utils";

interface AuthPayload {
  action: "login" | "register" | "google";
  name?: string;
  email?: string;
  password?: string;
  phone?: string;
  city?: string;
}

interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  phone: string;
  city: string;
  provider: string;
}

export const onRequestPost: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return jsonResponse({ error: "Base de datos D1 no vinculada" }, 503);
    }

    const body = (await request.json()) as AuthPayload;
    const email = (body.email ?? "").trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return jsonResponse({ error: "Ingresa un correo electrónico válido." }, 400);
    }

    if (body.action === "google") {
      const existing = await env.DB.prepare("SELECT * FROM users WHERE email = ?")
        .bind(email)
        .first<UserRow>();

      if (existing) {
        return jsonResponse({
          user: {
            id: existing.id,
            name: existing.name,
            email: existing.email,
            phone: existing.phone,
            city: existing.city,
            provider: existing.provider,
          },
        });
      }

      const id = crypto.randomUUID();
      const name = (body.name ?? "Valentina Gómez").trim();
      await env.DB.prepare(
        "INSERT INTO users (id, name, email, password_hash, phone, city, provider) VALUES (?, ?, ?, ?, ?, ?, ?)"
      )
        .bind(id, name, email, "google-oauth-demo", "+57 310 456 7890", "Medellín", "google")
        .run();

      return jsonResponse({
        user: { id, name, email, phone: "+57 310 456 7890", city: "Medellín", provider: "google" },
      });
    }

    const password = body.password ?? "";
    if (password.length < 6) {
      return jsonResponse({ error: "La contraseña debe tener al menos 6 caracteres." }, 400);
    }

    if (body.action === "register") {
      const name = (body.name ?? "").trim();
      if (name.length < 2) {
        return jsonResponse({ error: "Por favor ingresa tu nombre completo." }, 400);
      }

      const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
      if (existing) {
        return jsonResponse({ error: "Este correo ya está registrado. Inicia sesión para continuar." }, 409);
      }

      const id = crypto.randomUUID();
      const passwordHash = await hashPassword(password, email);
      const phone = (body.phone ?? "").trim();
      const city = (body.city ?? "Bogotá D.C.").trim();

      await env.DB.prepare(
        "INSERT INTO users (id, name, email, password_hash, phone, city, provider) VALUES (?, ?, ?, ?, ?, ?, 'email')"
      )
        .bind(id, name, email, passwordHash, phone, city)
        .run();

      return jsonResponse({
        user: { id, name, email, phone, city, provider: "email" },
      }, 201);
    }

    // Login
    const user = await env.DB.prepare("SELECT * FROM users WHERE email = ?")
      .bind(email)
      .first<UserRow>();

    if (!user) {
      return jsonResponse({ error: "No encontramos una cuenta con este correo." }, 401);
    }

    const passwordHash = await hashPassword(password, email);
    if (user.password_hash !== passwordHash) {
      return jsonResponse({ error: "Contraseña incorrecta. Intenta nuevamente." }, 401);
    }

    return jsonResponse({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        provider: user.provider,
      },
    });
  } catch (err) {
    return jsonResponse({ error: "Error procesando autenticación en D1", detail: String(err) }, 500);
  }
};
