import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const description =
  "A Claude skill pack of seven commands that audit, manage and orchestrate the Moosa Alzaabi GitHub universe. No consequential action runs without your typed yes.";

export const metadata: Metadata = {
  title: "moosa-operator — the operator drafts, you give the yes",
  description,
  openGraph: {
    title: "moosa-operator",
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#eceeed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable} bg-background antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans leading-relaxed text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
