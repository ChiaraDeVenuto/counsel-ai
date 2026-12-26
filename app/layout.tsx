import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Counsel AI — Contract risk analyzer",
  description:
    "AI-powered contract risk analyzer for freelancers, students and small businesses who sign agreements they cannot afford to have reviewed.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 antialiased">{children}</body>
    </html>
  );
}
