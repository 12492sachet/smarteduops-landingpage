import type { Metadata } from "next";
import { Playfair_Display, Saira } from "next/font/google";
// import "./globals.css";
import "@/components/css/main.css";
import ScrollTop from "@/components/common/ScrollTop";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "aos/dist/aos.css";
import "glightbox/dist/css/glightbox.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "boxicons/css/boxicons.min.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SmartEduOps - The Operating System for African Schools",
  description: "SmartEduOps unifies attendance, finance, academics, analytics, and parent engagement into one intelligent platform designed for African schools.",
  icons: {
    icon: "/assets/img/smarteduops-Photoroom.png",
    apple: "/assets/img/smarteduops-Photoroom.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body
        className={`${playfair.variable} ${saira.variable} antialiased`}
      >
        {children}
        <ScrollTop />
      </body>
    </html>
  );
}
