"use client";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { useEffect, type ReactNode } from "react";
import {
  applyAccent,
  readAccent,
  subscribeAccent,
} from "@/lib/accent-preference";

export function AppProviders({ children }: { children: ReactNode }) {
  useEffect(() => {
    const update = () => applyAccent(readAccent());
    update();
    return subscribeAccent(update);
  }, []);
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="geaux337-theme"
    >
      {children}
      <Toaster position="top-center" />
    </ThemeProvider>
  );
}
