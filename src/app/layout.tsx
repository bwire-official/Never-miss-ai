import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Never Miss AI - AI Receptionist for Tradespeople | Never Miss Another Call",
  description: "24/7 AI receptionist for plumbers, electricians & HVAC pros. Never miss another customer call. Automatically answers, books appointments, and captures every lead while you're on the job.",
  keywords: "AI receptionist, plumber answering service, electrician phone service, HVAC answering service, missed calls solution, blue collar AI, tradesman phone service",
  authors: [{ name: "Never Miss AI" }],
  creator: "Never Miss AI",
  publisher: "Never Miss AI",
  robots: "index, follow",
  openGraph: {
    title: "Never Miss AI - AI Receptionist for Tradespeople",
    description: "24/7 AI receptionist for plumbers, electricians & HVAC pros. Never miss another customer call.",
    type: "website",
    locale: "en_US",
    siteName: "Never Miss AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Never Miss AI - AI Receptionist for Tradespeople",
    description: "24/7 AI receptionist for plumbers, electricians & HVAC pros. Never miss another customer call.",
  },
  icons: {
    icon: "/logo_main.png",
    shortcut: "/logo_main.png",
    apple: "/logo_main.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
