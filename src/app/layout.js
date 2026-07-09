import { Inter } from "next/font/google";
import { AuthContextProvider } from "@/context/AuthContext";
import PopunderAd from "@/components/PopunderAd";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Flix Amdn",
  description: "A Netflix clone web app built with Next.js and Firebase",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthContextProvider>
          <PopunderAd />
          {children}
        </AuthContextProvider>
      </body>
    </html>
  );
}
