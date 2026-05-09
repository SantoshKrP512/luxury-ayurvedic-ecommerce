import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ChatBot } from "@/components/layout/ChatBot";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import AuthProvider from "@/components/providers/AuthProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Herbal Essentials | Premium Ayurvedic Wellness",
    template: "%s | Herbal Essentials"
  },
  description: "Experience the luxury of ancient Ayurveda with modern scientific precision. Organic, pure, and effective wellness products for your rituals.",
  keywords: ["Ayurveda", "Wellness", "Organic", "Herbal", "Premium", "Beauty"],
  authors: [{ name: "Herbal Essentials" }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://herbalessentials.com',
    siteName: 'Herbal Essentials',
    title: 'Herbal Essentials | Premium Ayurvedic Wellness',
    description: 'Elevate your daily rituals with pure Ayurvedic wisdom.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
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
        className={`${inter.variable} ${playfair.variable} antialiased font-sans`}
      >
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <Toaster position="top-center" />
            {children}
            <ChatBot />
            <WhatsAppButton />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

