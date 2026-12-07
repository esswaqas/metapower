import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import BootstrapClient from "./BootstrapClient";

export const metadata: Metadata = {
  title: "Meta Power | Solar & Electrical Store",
  description:
    "Shop solar inverters, lithium batteries, electrical accessories and more.",
};

// Root layout: NO Header/Footer here, so the admin panel stays clean.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}