import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: {
    default: "DSN UI — Build better interfaces.",
    template: "%s · DSN UI",
  },
  description: "Beautiful components. Powerful design system. Built for developers.",
  metadataBase: new URL("https://ui.dsnewline.ru"),
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('dsn-ui-theme')||'system';var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var r=t==='dark'||(t==='system'&&d);var e=document.documentElement;e.classList.toggle('dark',r);e.style.colorScheme=r?'dark':'light';}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        style={
          {
            "--font-sans": "var(--font-geist-sans), Segoe UI, ui-sans-serif, system-ui, sans-serif",
            "--font-mono": "var(--font-geist-mono), Cascadia Code, ui-monospace, monospace",
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
