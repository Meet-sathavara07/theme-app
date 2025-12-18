"use client";

import React from "react";
import "../app/globals.css";
import { ThemeProvider } from "@/components/dark/theme-provider";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
