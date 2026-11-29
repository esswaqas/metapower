 
import type { Metadata } from "next";
import BootstrapClient from "./BootstrapClient";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meta Power | Solar & Electrical Store",
  description:
    "Shop solar inverters, lithium batteries, electrical accessories and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>

        <BootstrapClient />
        <Header/>
        {children}
            <Footer/>
      </body>
    </html>
  );
}
