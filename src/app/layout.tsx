import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/main.scss";
import "tippy.js/dist/tippy.css";
import PageWrapper from "@/components/PageWrapper";
import { LenisProvider } from "@/context/LenisContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Madhu Sankar S – AI and Full Stack Developer",
  description: "Madhu Sankar S – AI and Full Stack Developer",
  openGraph: {
    title: "Madhu Sankar S – AI and Full Stack Developer",
    description: "Madhu Sankar S – AI and Full Stack Developer",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LenisProvider>
          <PageWrapper>{children}</PageWrapper>
        </LenisProvider>
      </body>
    </html>
  );
}
