"use client";

import CssBaseline from "@mui/material/CssBaseline";
import "./global.css";
import { DashboardContextProvider } from "./context/DashboardContext";
import { ColorModeProvider } from "./context/ColorModeContext";
import { BrandingProvider } from "./context/BrandingContext";
import { LocaleProvider } from "./context/LocaleContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/logos/logo-icon.svg" />
        <title>KCSI Template</title>
      </head>
      <body suppressHydrationWarning>
        <ColorModeProvider>
          <LocaleProvider>
            <BrandingProvider>
              <DashboardContextProvider>
                <CssBaseline />
                {children}
              </DashboardContextProvider>
            </BrandingProvider>
          </LocaleProvider>
        </ColorModeProvider>
      </body>
    </html>
  );
}
