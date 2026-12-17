import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vexora | Work Smarter, Grow Faster",
  description: "Manage your business, simplify your workflow and achieve more with Vexora.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
