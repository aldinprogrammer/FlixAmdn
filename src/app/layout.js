import { Inter } from "next/font/google";
import { AuthContextProvider } from "@/context/AuthContext";
import "./globals.css";

import { seoKeywords } from "@/lib/seo-keywords";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Flix Amdn - Nonton Streaming Film Gratis Sub Indo",
  description: "Flix Amdn adalah platform streaming untuk nonton film online, drama korea, anime, dan series tv subtitle Indonesia gratis dengan kualitas HD dan Bluray terlengkap.",
  keywords: seoKeywords,
  robots: "index, follow",
  openGraph: {
    title: "Flix Amdn - Nonton Film Gratis Sub Indo",
    description: "Nonton film online, streaming film bioskop terlengkap dan terbaru subtitle indonesia gratis.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flix Amdn - Streaming Film Terbaru",
    description: "Situs nonton film online terlengkap dengan kualitas HD gratis.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthContextProvider>
          {children}
        </AuthContextProvider>
      </body>
    </html>
  );
}
