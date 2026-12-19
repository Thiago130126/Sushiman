import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';
import { Noto_Serif_JP } from "next/font/google";

// fundo igual ao do cardápio
const fundo = "bg-preto-principal bg-[url('/fundo.png')] bg-repeat min-h-screen min-h-full flex flex-col";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoSerifJP = Noto_Serif_JP({
    weight: ["400", "700"],
    subsets: ["latin"],
    display: "swap",
    preload: false,
    variable: "--font-noto-serif-jp",
  });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sushi João",
  description: "João o Sushiman",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning  className={`${fundo} ${notoSerifJP.variable}`}>
        {children}
        <Toaster theme="dark" position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
