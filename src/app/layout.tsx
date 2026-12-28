import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/safe-global/ThemeProvider";
import Header from "@/components/safe-global/Header";
import Footer from "@/components/safe-global/Footer";
import SmoothScroll from "@/components/safe-global/SmoothScroll";
import BackToTop from "@/components/safe-global/BackToTop";
import CookieConsent from "@/components/safe-global/CookieConsent";

const interSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://safeglobal.com"),
  title: "Safeglobal — AI-Powered Workplace Safety & Industrial Risk Management",
  description:
    "Safeglobal delivers AI-driven safety monitoring, predictive risk analytics, compliance automation, and IoT integration for enterprises. Zero Compromise on Safety.",
  keywords: [
    "AI safety",
    "workplace safety",
    "industrial risk management",
    "predictive analytics",
    "compliance automation",
    "IoT safety",
    "Safeglobal",
  ],
  authors: [{ name: "Safeglobal" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Safeglobal — AI-Powered Safety. Zero Compromise.",
    description:
      "Enterprise AI safety monitoring, predictive risk analytics, and compliance automation solutions.",
    siteName: "Safeglobal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Safeglobal — AI-Powered Safety. Zero Compromise.",
    description:
      "Enterprise AI safety monitoring, predictive risk analytics, and compliance automation solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${interSans.variable} ${jetbrainsMono.variable} ${playfair.variable} antialiased bg-background text-foreground relative`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            <div className="min-h-screen flex flex-col relative">
              <Header />
              <main className="flex-1 relative pt-16 lg:pt-20">{children}</main>
              <Footer />
              <BackToTop />
              <CookieConsent />
            </div>
            <Toaster />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
