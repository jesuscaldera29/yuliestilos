import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SplashLoader } from "@/components/SplashLoader";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { ToastContainer } from "@/components/ToastContainer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "YuliEstilos | Boutique Editorial de Moda & Accesorios en Colombia",
  description:
    "Descubre blusas en seda y lino, vestidos midi, conjuntos sastre, bolsos y accesorios con baño en oro 18k. Envíos a toda Colombia y pago contraentrega.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#FAF8F5] text-[#1A1A1A] antialiased">
        <Providers>
          <SplashLoader />
          <ScrollProgressBar />
          <Navbar />
          <main className="min-h-[calc(100vh-110px)]">{children}</main>
          <div className="pb-24 md:pb-0">
            <Footer />
          </div>
          <CartDrawer />
          <MobileBottomNav />
          <ToastContainer />
        </Providers>
      </body>
    </html>
  );
}
