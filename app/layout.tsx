import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sbstechnologies.in"),

  title: {
    default: "SBS Technologies",
    template: "%s | SBS Technologies",
  },

  description:
    "Software Development, AI Solutions, Cloud Services, Mobile Apps, Web Development, and Technology Training.",

  keywords: [
    "SBS Technologies",
    "Software Development",
    "Next.js Development",
    "AI Solutions",
    "Cloud Services",
    "Training Institute",
    "MERN Stack",
    "Erode",
    "Tamil Nadu",
  ],

  authors: [
    {
      name: "SBS Technologies",
    },
  ],

  creator: "SBS Technologies",

  openGraph: {
    title: "SBS Technologies",
    description: "Transforming Ideas Into Digital Excellence.",
    url: "https://sbstechnologies.in",
    siteName: "SBS Technologies",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SBS Technologies",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "SBS Technologies",
    description: "Software Development, AI Solutions & Technology Training",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable}`}
    >
      <body className="bg-[#121212] text-white antialiased">{children}</body>
    </html>
  );
}
