import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Logo } from "@element-view/ui";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Element View", template: "%s · Element View" },
  description: "Live view for your Frigate and go2rtc cameras on your network.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <header className="viewer-header">
          <Link href="/" aria-label="Element View cameras">
            <Logo />
          </Link>
          <Link
            className="button button-secondary button-small"
            href="/connect"
          >
            Connection
          </Link>
        </header>
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
