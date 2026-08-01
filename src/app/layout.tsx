import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";

import { AuthProvider } from "@/providers/AuthProvider";
import { SubscriptionProvider } from "@/components/providers/SubscriptionProvider";
import { ThemeProvider } from "@/components/providers/theme-provider";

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
  metadataBase: new URL("https://hackmind-ai-copilot.vercel.app"),

  title: {
    default: "HackMind AI Copilot",
    template: "%s | HackMind AI Copilot",
  },

  description:
    "HackMind AI Copilot is an AI-powered startup and hackathon companion that transforms ideas into execution-ready projects with research, planning, AI evaluation, and investor-ready pitch decks.",

  keywords: [
    "HackMind AI",
    "AI Copilot",
    "Hackathon",
    "Startup",
    "Project Generator",
    "Pitch Deck",
    "Artificial Intelligence",
    "Research",
    "Next.js",
    "FastAPI",
  ],

  authors: [
    {
      name: "HackMind AI",
    },
  ],

  creator: "HackMind AI",
  publisher: "HackMind AI",

  openGraph: {
    title: "HackMind AI Copilot",
    description:
      "Turn your ideas into complete startup-ready projects using AI-powered planning, research, judging and pitch generation.",

    url: "https://hackmind-ai-copilot.vercel.app",

    siteName: "HackMind AI Copilot",

    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "HackMind AI Copilot",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "HackMind AI Copilot",
    description:
      "Build startup-ready projects in minutes with AI-powered planning, research, judging and pitch generation.",
    images: ["/opengraph-image.png"],
  },

  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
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