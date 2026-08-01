import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";

import "./globals.css";
import AppBackground from "@/components/layout/AppBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Siri Gold",
  description: "Modern Jewellery Shopping Experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-screen overflow-x-hidden text-gray-900">
        <AppBackground />

        <div className="relative z-10">
          {children}
        </div>

        <Toaster
          position="bottom-center"
          reverseOrder={false}
          toastOptions={{
            duration: 2500,
            style: {
              borderRadius: "16px",
              background: "#ffffff",
              color: "#111827",
              boxShadow:
                "0 12px 30px rgba(0,0,0,0.12)",
            },
            success: {
              iconTheme: {
                primary: "#C9A227",
                secondary: "#fff",
              },
            },
          }}
        />
      </body>
    </html>
  );
}