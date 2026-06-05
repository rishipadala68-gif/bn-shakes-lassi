import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BN Shakes & Lassi | Fresh. Cold. Delicious.",
  description:
    "Premium lassi, milkshakes, fruit juices, ice creams, french fries & snacks. A premium beverage experience — freshly made every day.",
  keywords: [
    "lassi",
    "milkshake",
    "fruit juice",
    "ice cream",
    "french fries",
    "BN Shakes",
    "mango lassi",
  ],
  openGraph: {
    title: "BN Shakes & Lassi",
    description: "Fresh. Cold. Delicious. Premium drinks & snacks.",
    type: "website",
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
      className={`${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-cream font-sans text-charcoal">
        {children}
      </body>
    </html>
  );
}
