import { Inter, JetBrains_Mono } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://devden.tools"),
  title: {
    default: "DevDen",
    template: "%s | DevDen",
  },
  description:
    "DevDen is a client-side developer utility suite packed with code, network, text, security, and workflow tools.",
  applicationName: "DevDen",
  keywords: [
    "DevDen",
    "developer tools",
    "json formatter",
    "regex tester",
    "markdown editor",
    "hash generator",
    "jwt decoder",
    "cron explainer",
  ],
  openGraph: {
    title: "DevDen",
    description:
      "Your everyday dev toolkit for formatting, debugging, generating, comparing, and exploring.",
    siteName: "DevDen",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevDen",
    description:
      "Your everyday dev toolkit for formatting, debugging, generating, comparing, and exploring.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} app-fonts`}
    >
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
