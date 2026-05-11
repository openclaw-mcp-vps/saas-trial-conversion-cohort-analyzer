import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trial Cohort Analyzer — Predict SaaS Conversions",
  description: "Segment trial users by behavior patterns, predict conversion likelihood, and identify high-value user characteristics to grow your SaaS."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a56c70f9-16bf-44ae-ac55-f004d4d41e8f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
