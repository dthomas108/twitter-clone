import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import CookieBanner from "@/components/CookieBanner";


const inter = Inter({subsets: ["latin"]});

export const metadata: Metadata = {
  title: "Twitter Clone",
  description: "Twitter Clone Demo",
  icons: {
    icon: "favicon.ico"

  }
};

export default function RootLayout({
  children,

}: {
  children: React.ReactNode;

}) {
  return (
    <html lang="en">
      <body className={inter.className}>

      <AuthProvider>
        {children}
        <CookieBanner/>

      </AuthProvider>
      </body>
    </html>
  );




}