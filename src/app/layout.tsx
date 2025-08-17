import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Elite Scales | AI-Powered Growth Agency",
  description:
    "Scale smarter with AI. More leads. Lower ad spend. Elite Scales builds profitable ad systems, AI chatbots, and multichannel funnels.",
  openGraph: {
    title: "Elite Scales",
    description:
      "Scale smarter with AI. More leads. Lower ad spend.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Elite Scales" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen m-0 p-0 bg-[radial-gradient(60%_60%_at_50%_0%,var(--brand-800),transparent_60%),linear-gradient(var(--brand-900),var(--brand-900))]">
        <div className="bg-grid min-h-screen flex flex-col">{children}</div>
      </body>
    </html>
  );
}
