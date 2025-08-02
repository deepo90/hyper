import type { Metadata } from "next";
import { Darker_Grotesque } from "next/font/google";
import "./globals.css";
import Providers from "@/lib/providers";

const grotesque = Darker_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hyperlane | Open Interoperability for Any Blockchain",
  description: "Hyperlane | Open Interoperability for Any Blockchain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${grotesque.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}