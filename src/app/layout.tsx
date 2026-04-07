import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GigSphere — AI-Powered Freelancer Marketplace",
  description: "Connect with top freelancers powered by AI. Post gigs, hire talent, and build amazing products with GigSphere's intelligent matching platform.",
  keywords: ["freelancer", "marketplace", "AI", "hire", "gig", "remote work"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="noise-bg">
        {children}
      </body>
    </html>
  );
}
