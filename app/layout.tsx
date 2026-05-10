import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Palak Sharma | Frontend Developer",
  description:
    "Portfolio of Palak Sharma, a frontend and full stack developer building modern responsive web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}