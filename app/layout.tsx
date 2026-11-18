import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cusp | Dental software savings, clarified",
  description: "A simulated software-savings audit for independent dental practices.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}