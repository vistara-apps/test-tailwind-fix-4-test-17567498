import "@coinbase/onchainkit/styles.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const URL = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
  return {
    title: "Base Wallet Connect Mini App",
    description: "A simple Base Mini App with wallet connect functionality",
    other: {
      "fc:frame": JSON.stringify({
        version: "next",
        imageUrl: "/api/og",
        button: {
          title: "Launch Wallet Connect App",
          action: {
            type: "launch_frame",
            name: "Base Wallet Connect",
            url: URL,
            splashImageUrl: "/api/splash",
            splashBackgroundColor: "#0052FF",
          },
        },
      }),
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
