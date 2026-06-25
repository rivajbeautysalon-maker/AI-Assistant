import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio — Creative Developer",
    template: "%s | Portfolio"
  },
  description: "Premium portfolio showcasing creative development, design, and digital experiences.",
  keywords: ["developer", "portfolio", "web development", "design", "creative"],
  authors: [{ name: "Portfolio" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Portfolio — Creative Developer",
    description: "Premium portfolio showcasing creative development, design, and digital experiences.",
    siteName: "Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio — Creative Developer",
    description: "Premium portfolio showcasing creative development, design, and digital experiences."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
