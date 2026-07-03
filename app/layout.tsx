import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Pokémon Card Manager",
    template: "%s | Pokémon Card Manager",
  },
  description:
    "Sistema de gerenciamento de cards Pokémon desenvolvido para a disciplina Programação Web II.",
  keywords: ["Pokémon", "TCG", "Cards", "Gerenciador", "Next.js"],
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans`}
      >
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            classNames: {
              toast:
                "glass-panel !bg-surface-elevated !border-border !text-white",
              success: "!border-success/30",
              error: "!border-error/30",
            },
          }}
          richColors
          closeButton
        />
      </body>
    </html>
  );
}
