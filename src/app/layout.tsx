import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";

import { AuthProvider } from "@/providers/AuthProvider";
import { SubscriptionProvider } from "@/components/providers/SubscriptionProvider";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "HackMind AI Copilot",
  description: "Your AI Copilot for Winning Hackathons.",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (

    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >

      <body
        className="
          min-h-screen
          bg-background
          text-foreground
          antialiased
        "
      >

        <AuthProvider>

          <SubscriptionProvider>

            <ThemeProvider>

              {children}

              <Toaster
                richColors
                position="top-right"
              />

            </ThemeProvider>

          </SubscriptionProvider>

        </AuthProvider>

      </body>

    </html>

  );

}