import type { Metadata } from "next";
import { Inter, Fraunces, Caveat } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["WONK"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kala Kitchen Tales",
  description: "A mother's kitchen, written down by her son.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-page-bg text-primary-text font-sans">
        {/* Navigation Top/Bottom Shell */}
        <Navigation />

        {/* Reusable page container with mobile friendly side-padding and bottom padding */}
        <main className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-5 md:px-6 pt-8 pb-8 md:pb-16">
          {children}
        </main>

        {/* Quiet footer at bottom */}
        <footer className="w-full border-t border-border-hairline pt-6 px-5 mt-auto text-center bg-page-bg pb-safe-footer md:pb-6">
          <p className="font-serif italic text-sm text-secondary-text">
            “A mother’s kitchen, written down by her son.”
          </p>
        </footer>
      </body>
    </html>
  );
}
