import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu — Juniper & Stone",
  description: "Explore the menu, connect to Wi-Fi and share feedback with Juniper & Stone.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
