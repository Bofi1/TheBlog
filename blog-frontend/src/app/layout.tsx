import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  // weight: "400",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-white">
      <body className="flex justify-center ">
        <main
          className={`min-h-full flex flex-col w-full bg-white max-w-[1500px] ${montserrat.className}`}
        >
          <Header />

          {children}

          <Footer />
        </main>
      </body>
    </html>
  );
}
