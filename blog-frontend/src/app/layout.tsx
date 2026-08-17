import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
});

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TheBlog",
  description:
    "Un blog personal sobre experiencias, viajes, ideas y momentos de mi vida.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="bg-white">
      <body className="flex justify-center ">
        <main
          className={`min-h-full flex flex-col w-full bg-white max-w-[1500px] items-center ${montserrat.className}`}
        >
          <Header />

          {children}

          <Footer />
        </main>
      </body>
    </html>
  );
}
