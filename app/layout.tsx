import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Google Ads Budget Optimizer – Stop Overspending Automatically",
  description: "Monitor Google Ads spending in real-time, auto-pause campaigns nearing budget limits, and get bid optimization recommendations. $15/mo."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e9d051bc-9289-4b48-8069-3c4ebe3749ff"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
