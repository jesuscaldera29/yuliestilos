"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, MapPin, Phone, Sparkles, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";

type AuthMode = "login" | "register";

export default function LoginPage() {
  const router = useRouter();
  const { user, hydrated, login, register, loginWithGoogle } = useStore();

  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Bogotá D.C.");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (hydrated && user) {
      router.replace("/cuenta");
    }
  }, [hydrated, user, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Por favor ingresa un correo electrónico válido.");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (mode === "register" && name.trim().length < 2) {
      setError("Por favor ingresa tu nombre completo.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "login") {
        const res = await login(trimmedEmail, password);
        if (!res.ok) {
          setError(res.error || "No pudimos iniciar sesión.");
          return;
        }
      } else {
        const res = await register({ name, email: trimmedEmail, password, phone, city });
        if (!res.ok) {
          setError(res.error || "No pudimos crear tu cuenta.");
          return;
        }
      }
      router.push("/cuenta");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogle() {
    setSubmitting(true);
    try {
      await loginWithGoogle();
      router.push("/cuenta");
    } finally {
      setSubmitting(false);
    }
  }

  function fillDemoUser() {
    setMode("login");
    setEmail("camila@yuliestilos.co");
    setPassword("Yuli2026!");
    setError("");
  }

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-[#E9E2D8] bg-white p-6 shadow-[0_20px_50px_rgba(26,26,26,0.06)] sm:p-8"
      >
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.24em] text-[#C87D65] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            Club YuliEstilos
          </span>
          <h1 className="mt-2 font-serif text-3xl font-medium text-[#1A1A1A]">
            {mode === "login" ? "Bienvenida de nuevo" : "Crea tu cuenta"}
          </h1>
          <p className="mt-1.5 text-sm text-[#6B645C]">
            {mode === "login"
              ? "Consulta tus pedidos recientes y tus prendas favoritas."
              : "Guarda tus favoritos y compra mucho más rápido."}
          </p>
        </div>

        {/* Pestañas animadas con layoutId */}
        <div className="mt-6 grid grid-cols-2 rounded-full border border-[#E9E2D8] bg-[#FAF8F5] p-1">
          {(
            [
              { id: "login", label: "Iniciar Sesión" },
              { id: "register", label: "Crear Cuenta" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id);
                  setError("");
                }}
                className={`relative rounded-full py-2.5 text-xs font-semibold transition-colors ${
                  active ? "text-white" : "text-[#6B645C] hover:text-[#1A1A1A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="auth-mode-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1A1A1A]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Botón Google simulado */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={handleGoogle}
          disabled={submitting}
          className="mt-5 flex w-full items-center justify-center gap-3 rounded-full border border-[#E9E2D8] bg-white px-4 py-3 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#FAF8F5] disabled:opacity-60"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
            />
            <path
              fill="#34A853"
              d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
            />
            <path
              fill="#EA4335"
              d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
            />
          </svg>
          Continuar con Google
        </motion.button>

        <div className="my-5 flex items-center gap-3 text-xs text-[#6B645C]">
          <span className="h-px flex-1 bg-[#E9E2D8]" />
          <span>o con tu correo</span>
          <span className="h-px flex-1 bg-[#E9E2D8]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <AnimatePresence initial={false}>
            {mode === "register" && (
              <motion.div
                key="name-field"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Nombre completo
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Sofía Martínez"
                    className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] py-3 pr-4 pl-10 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
              Correo electrónico
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                autoComplete="email"
                className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] py-3 pr-4 pl-10 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] py-3 pr-11 pl-10 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-[#6B645C] transition hover:text-[#1A1A1A]"
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mode === "register" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Celular (opcional)
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6B645C]" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="300 000 0000"
                    className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] py-2.5 pr-3 pl-9 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
                  Ciudad
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6B645C]" />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Medellín"
                    className="w-full rounded-xl border border-[#E9E2D8] bg-[#FAF8F5] py-2.5 pr-3 pl-9 text-sm text-[#1A1A1A] focus:border-[#C87D65] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-xl bg-[#C87D65]/12 px-3.5 py-2.5 text-xs font-semibold text-[#9F533C]">
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.97 }}
            disabled={submitting}
            className="w-full rounded-full bg-[#1A1A1A] py-3.5 text-sm font-semibold text-white transition hover:bg-[#C87D65] disabled:opacity-60"
          >
            {submitting
              ? "Procesando..."
              : mode === "login"
              ? "Iniciar Sesión"
              : "Crear mi cuenta"}
          </motion.button>
        </form>

        {/* Acceso rápido demo */}
        {mode === "login" && (
          <div className="mt-5 rounded-2xl border border-dashed border-[#D4AF37]/60 bg-[#FAF8F5] p-3.5 text-center">
            <p className="text-xs text-[#6B645C]">
              ¿Quieres probar rápido? Usa nuestra cuenta demo:
            </p>
            <button
              type="button"
              onClick={fillDemoUser}
              className="mt-1.5 text-xs font-bold text-[#C87D65] underline underline-offset-4 transition hover:text-[#1A1A1A]"
            >
              Autocompletar camila@yuliestilos.co
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
