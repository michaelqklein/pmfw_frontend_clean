import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import MusicNotesBackground from "@/components/MusicNotesBackground";

// Warm, rounded sans-serif used for the whole site.
const nunito = Nunito({
  variable: "--font-site",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://michaelqklein.com"),
  title: "A Creative School of Music",
  description:
    "Piano, singing, guitar, composition and improvisation lessons for all ages with Michael Q. Klein.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} antialiased`}>
        <NavBar />
        <div className="relative">
          <MusicNotesBackground />
          <div className="relative">{children}</div>
        </div>
      </body>
    </html>
  );
}
