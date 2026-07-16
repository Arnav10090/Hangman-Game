import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Freedom Slogans Hangman",
  description: "Interactive educational hangman game featuring Indian freedom fighters. Learn about Mahatma Gandhi, Subhash Chandra Bose, Bhagat Singh, and more heroes of India's independence movement through engaging gameplay.",
  keywords: [
    "Indian freedom fighters",
    "Hangman game",
    "Educational games",
    "Indian history",
    "Independence movement",
    "Mahatma Gandhi",
    "Bhagat Singh",
    "Interactive learning",
    "History education",
    "India"
  ],
  authors: [{ name: "Indian Freedom Fighters Hangman Team" }],
  creator: "Educational Game Developers",
  openGraph: {
    title: "Indian Freedom Fighters Hangman Game",
    description: "Learn about India's heroes through an interactive hangman game. Discover the stories of freedom fighters who fought for independence.",
    type: "website",
    locale: "en_US",
    siteName: "Indian Freedom Fighters Hangman",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indian Freedom Fighters Hangman Game",
    description: "Educational hangman game celebrating India's independence heroes",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: "education",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
