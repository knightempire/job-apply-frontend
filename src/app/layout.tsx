import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Assignment Job Board",
  description: "Job Management Admin Interface",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ background: '#fbfbff' }}>
      {/* Set the custom background and default text color for the whole app */}
      <body className={`${inter.className} text-gray-800`} style={{ background: '#fbfbff' }}>
        {children}
      </body>
    </html>
  );
}