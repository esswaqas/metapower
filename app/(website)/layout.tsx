import Header from "../Components/Header";
import Footer from "../Components/Footer";

// Website layout: Header + Footer only for website pages.
export default function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}