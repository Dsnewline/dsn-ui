import type { Metadata } from "next";
import { ThemeProvider } from "@dsnewline/themes/provider";
import { TooltipProvider } from "@dsnewline/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "DSN UI Playground",
  description: "Interactive playground for DSN UI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
