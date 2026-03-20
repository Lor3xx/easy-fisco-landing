import type { Metadata } from "next";
import "../styles/theme.scss";
import { Open_Sans } from 'next/font/google';
import Navbar from "@/components/navbar/Navbar";
import AppFooter from "@/components/footer/Footer";
import Script from "next/script";

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata : Metadata = {
  title: {
    default: "EasyFisco",
    template: "%s | EasyFisco",
  },
  description: "Descrizione globale",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >

      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        
      </head>
      
      <body>
        
        <main>
          <Navbar />
            {children}
          <AppFooter />

        </main>


        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />

      </body>
    </html>
  );
}
