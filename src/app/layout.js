import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "El-Marina",
  
  description:
    "شركة متخصصة في التوريدات الصناعية والمقاولات العامة والمواسير والغلايات والتجهيزات الهندسية في مصر.",

  keywords: [
    "شركة مقاولات",
    "توريدات صناعية",
    "مواسير",
    "غلايات",
    "مقاولات عامة",
    "شركة المارينا للتوريدات",
    "توريدات هندسية",
    "شركات مقاولات في مصر",
    "شركة المارينا للمقاولات",
    "El-Marina For Supplies"
  ],
  openGraph: {
    title: "شركة المارينا للتوريدات والمقاولات",

    description:
      "حلول متكاملة في التوريدات الصناعية والمقاولات العامة.",

    url: "https://yourwebsite.com",

    siteName: "شركة المارينا",

    images: [
      {
        url: "/El-Marina-Logo.png",
        width: 1200,
        height: 630,
        alt: "شركة المارينا للتوريدات والمقاولات",
      },
    ],

    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      dir="rtl"
      lang="ar"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com"/>
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@200..1000&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "Cairo" }} className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
