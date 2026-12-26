"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { PRODUCTS, Product } from "@/data/products";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST } from "@/lib/format";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  provider?: "email" | "google";
}

interface StoredAccount extends UserProfile {
  password: string;
}

export interface Order {
  id: string;
  date: string;
  status: "Confirmado" | "En preparación" | "Entregado";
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
  items: CartItem[];
}

export interface ToastMessage {
  id: string;
  message: string;
  tone: "success" | "info" | "wishlist";
}

interface StoreContextValue {
  hydrated: boolean;
  products: Product[];
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  shippingCost: number;
  cartTotal: number;
  cartPulseKey: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  // Wishlist
  wishlist: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
  // Auth
  user: UserProfile | null;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    city?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  // Orders
  orders: Order[];
  createOrder: (payload: {
    customerName: string;
    phone: string;
    department: string;
    city: string;
    address: string;
    notes?: string;
    paymentMethod: string;
  }) => Promise<Order>;
  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: (id: string) => void;
}

const KEYS = {
  cart: "yuliestilos_cart_v1",
  wishlist: "yuliestilos_wishlist_v1",
  session: "yuliestilos_session_v1",
  accounts: "yuliestilos_accounts_v1",
  orders: "yuliestilos_orders_v1",
};

const DEMO_ACCOUNT: StoredAccount = {
  id: "demo-camila",
  name: "Camila Restrepo",
  email: "camila@yuliestilos.co",
  password: "Yuli2026!",
  phone: "+57 314 582 9012",
  city: "Medellín",
  provider: "email",
};

const DEMO_ORDER: Order = {
  id: "YE-2409",
  date: "2026-12-12T15:30:00.000Z",
  status: "Entregado",
  userEmail: "camila@yuliestilos.co",
  customerName: "Camila Restrepo",
  phone: "+57 314 582 9012",
  department: "Antioquia",
  city: "Medellín",
  address: "Cra 43A # 14-109, El Poblado",
  paymentMethod: "Pago contraentrega",
  subtotal: 263000,
  shippingCost: 0,
  total: 263000,
  items: [
    {
      key: "ye-04::S::Arena",
      productId: "ye-04",
      slug: "vestido-midi-arena",
      name: "Vestido Midi Lino Arena",
      price: 165000,
      image: "/images/vestido-midi-arena.jpg",
      size: "S",
      color: "Arena",
      quantity: 1,
    },
    {
      key: "ye-01::S::Marfil",
      productId: "ye-01",
      slug: "blusa-seda-marfil",
      name: "Blusa Seda Marfil Aura",
      price: 98000,
      image: "/images/blusa-seda-marfil.jpg",
      size: "S",
      color: "Marfil",
      quantity: 1,
    },
  ],
};

function isCloudflareApiAvailable(): boolean {
  if (typeof window === "undefined") return false;
  const { hostname, port } = window.location;
  // Activa sincronización con Cloudflare Pages Functions + D1 en producción (.pages.dev / dominio propio) o wrangler pages dev (8788)
  if (port === "8788") return true;
  if (hostname !== "localhost" && hostname !== "127.0.0.1") return true;
  return false;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [accounts, setAccounts] = useState<StoredAccount[]>([DEMO_ACCOUNT]);
  const [orders, setOrders] = useState<Order[]>([DEMO_ORDER]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartPulseKey, setCartPulseKey] = useState(0);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastMessage["tone"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  // Hidratación segura desde localStorage y sincronización opcional con Cloudflare D1
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(KEYS.cart);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem(KEYS.wishlist);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedAccounts = localStorage.getItem(KEYS.accounts);
      if (savedAccounts) {
        const parsed: StoredAccount[] = JSON.parse(savedAccounts);
        const hasDemo = parsed.some((a) => a.email === DEMO_ACCOUNT.email);
        setAccounts(hasDemo ? parsed : [DEMO_ACCOUNT, ...parsed]);
      }

      const savedSession = localStorage.getItem(KEYS.session);
      if (savedSession) setUser(JSON.parse(savedSession));

      const savedOrders = localStorage.getItem(KEYS.orders);
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch {
      // Ignorar si localStorage está restringido
    } finally {
      setHydrated(true);
    }

    if (isCloudflareApiAvailable()) {
      fetch("/api/products")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.products && Array.isArray(data.products) && data.products.length > 0) {
            setProducts(data.products);
          }
        })
        .catch(() => {});
    }
  }, []);

  // Persistir cambios en localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEYS.wishlist, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) {
        localStorage.setItem(KEYS.session, JSON.stringify(user));
      } else {
        localStorage.removeItem(KEYS.session);
      }
    } catch {}
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEYS.accounts, JSON.stringify(accounts));
    } catch {}
  }, [accounts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEYS.orders, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  // Cargar pedidos/favoritos remotos desde Cloudflare D1 al iniciar sesión
  useEffect(() => {
    if (!hydrated || !user || !isCloudflareApiAvailable()) return;

    fetch(`/api/orders?email=${encodeURIComponent(user.email)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.orders && Array.isArray(data.orders) && data.orders.length > 0) {
          setOrders((prev) => {
            const existingIds = new Set(prev.map((o) => o.id));
            const merged = [...prev];
            for (const remote of data.orders) {
              if (!existingIds.has(remote.id)) merged.unshift(remote);
            }
            return merged;
          });
        }
      })
      .catch(() => {});

    fetch(`/api/wishlist?email=${encodeURIComponent(user.email)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.productIds && Array.isArray(data.productIds) && data.productIds.length > 0) {
          setWishlist((prev) => Array.from(new Set([...prev, ...data.productIds])));
        }
      })
      .catch(() => {});
  }, [hydrated, user]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (product: Product, size: string, color: string, quantity = 1) => {
      const key = `${product.id}::${size}::${color}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size,
            color,
            quantity,
          },
        ];
      });
      setCartPulseKey((k) => k + 1);
      showToast("¡Agregado a tu bolsa!", "success");
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast("Prenda retirada de tu bolsa", "info");
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      const currentlyIn = wishlist.includes(product.id);
      const nextActive = !currentlyIn;

      setWishlist((prev) =>
        nextActive ? [product.id, ...prev] : prev.filter((id) => id !== product.id)
      );

      showToast(
        nextActive ? "Guardado en tus favoritos" : "Eliminado de favoritos",
        nextActive ? "wishlist" : "info"
      );

      if (user && isCloudflareApiAvailable()) {
        fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: user.email,
            productId: product.id,
            active: nextActive,
          }),
        }).catch(() => {});
      }
    },
    [wishlist, user, showToast]
  );

  const login = useCallback(
    async (emailInput: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      const email = emailInput.trim().toLowerCase();

      if (isCloudflareApiAvailable()) {
        try {
          const res = await fetch("/api/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "login", email, password }),
          });
          if (res.ok) {
            const data = await res.json();
            setUser(data.user);
            showToast(`¡Bienvenida de vuelta, ${data.user.name.split(" ")[0]}!`, "success");
            return { ok: true };
          }
        } catch {}
      }

      const found = accounts.find((a) => a.email.toLowerCase() === email);
      if (!found) {
        return { ok: false, error: "No encontramos una cuenta con ese correo electrónico." };
      }
      if (found.password !== password) {
        return { ok: false, error: "La contraseña no coincide. Verifica e intenta de nuevo." };
      }

      const profile: UserProfile = {
        id: found.id,
        name: found.name,
        email: found.email,
        phone: found.phone,
        city: found.city,
        provider: found.provider,
      };
      setUser(profile);
      showToast(`¡Bienvenida de vuelta, ${profile.name.split(" ")[0]}!`, "success");
      return { ok: true };
    },
    [accounts, showToast]
  );

  const register = useCallback(
    async (data: {
      name: string;
      email: string;
      password: string;
      phone?: string;
      city?: string;
    }): Promise<{ ok: boolean; error?: string }> => {
      const email = data.email.trim().toLowerCase();
      const name = data.name.trim();

      if (accounts.some((a) => a.email.toLowerCase() === email)) {
        return { ok: false, error: "Ya existe una cuenta registrada con este correo." };
      }

      if (isCloudflareApiAvailable()) {
        try {
          await fetch("/api/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "register",
              name,
              email,
              password: data.password,
              phone: data.phone,
              city: data.city,
            }),
          });
        } catch {}
      }

      const newAccount: StoredAccount = {
        id: `usr-${Date.now()}`,
        name,
        email,
        password: data.password,
        phone: data.phone?.trim() || "",
        city: data.city?.trim() || "Bogotá D.C.",
        provider: "email",
      };

      setAccounts((prev) => [newAccount, ...prev]);
      const profile: UserProfile = {
        id: newAccount.id,
        name: newAccount.name,
        email: newAccount.email,
        phone: newAccount.phone,
        city: newAccount.city,
        provider: "email",
      };
      setUser(profile);
      showToast(`¡Cuenta creada! Bienvenida, ${name.split(" ")[0]}`, "success");
      return { ok: true };
    },
    [accounts, showToast]
  );

  const loginWithGoogle = useCallback(async () => {
    const googleProfile: UserProfile = {
      id: "google-valentina",
      name: "Valentina Gómez",
      email: "valentina.gomez@gmail.com",
      phone: "+57 310 456 7890",
      city: "Bogotá D.C.",
      provider: "google",
    };

    if (isCloudflareApiAvailable()) {
      try {
        await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "google",
            name: googleProfile.name,
            email: googleProfile.email,
          }),
        });
      } catch {}
    }

    setUser(googleProfile);
    showToast("Sesión iniciada con Google", "success");
  }, [showToast]);

  const logout = useCallback(() => {
    setUser(null);
    showToast("Has cerrado sesión correctamente", "info");
  }, [showToast]);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const shippingCost = useMemo(
    () => (cartSubtotal === 0 || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST),
    [cartSubtotal]
  );

  const cartTotal = cartSubtotal + shippingCost;

  const createOrder = useCallback(
    async (payload: {
      customerName: string;
      phone: string;
      department: string;
      city: string;
      address: string;
      notes?: string;
      paymentMethod: string;
    }): Promise<Order> => {
      const codeNum = Math.floor(1000 + Math.random() * 9000);
      const orderCode = `YE-${codeNum}`;
      const newOrder: Order = {
        id: orderCode,
        date: new Date().toISOString(),
        status: "Confirmado",
        userEmail: user?.email,
        customerName: payload.customerName.trim(),
        phone: payload.phone.trim(),
        department: payload.department,
        city: payload.city.trim(),
        address: payload.address.trim(),
        notes: payload.notes?.trim() || "",
        paymentMethod: payload.paymentMethod,
        subtotal: cartSubtotal,
        shippingCost,
        total: cartTotal,
        items: [...cart],
      };

      setOrders((prev) => [newOrder, ...prev]);

      if (isCloudflareApiAvailable()) {
        try {
          await fetch("/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderCode: newOrder.id,
              userEmail: newOrder.userEmail,
              customerName: newOrder.customerName,
              phone: newOrder.phone,
              department: newOrder.department,
              city: newOrder.city,
              address: newOrder.address,
              notes: newOrder.notes,
              paymentMethod: newOrder.paymentMethod,
              subtotal: newOrder.subtotal,
              shippingCost: newOrder.shippingCost,
              total: newOrder.total,
              items: newOrder.items,
            }),
          });
        } catch {}
      }

      clearCart();
      showToast(`¡Pedido ${orderCode} confirmado!`, "success");
      return newOrder;
    },
    [cart, cartSubtotal, shippingCost, cartTotal, user, clearCart, showToast]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      products,
      cart,
      cartCount,
      cartSubtotal,
      shippingCost,
      cartTotal,
      cartPulseKey,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlist,
      isWishlisted,
      toggleWishlist,
      user,
      login,
      register,
      loginWithGoogle,
      logout,
      orders,
      createOrder,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      hydrated,
      products,
      cart,
      cartCount,
      cartSubtotal,
      shippingCost,
      cartTotal,
      cartPulseKey,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlist,
      isWishlisted,
      toggleWishlist,
      user,
      login,
      register,
      loginWithGoogle,
      logout,
      orders,
      createOrder,
      toasts,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore debe utilizarse dentro de StoreProvider");
  }
  return ctx;
}
