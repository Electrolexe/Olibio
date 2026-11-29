import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "USABO Adaptive Prep • Campbell Biology Quiz Engine",
  description:
    "Adaptive USABO Open & Semifinal practice quizzes across all 8 units and 56 chapters of Campbell Biology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
