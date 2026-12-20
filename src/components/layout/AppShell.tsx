import type { ReactNode } from "react";
import BottomNav from "@/components/layout/BottomNav";

export default function AppShell({
  children,
  preview,
}: {
  children: ReactNode;
  preview: boolean;
}) {
  return (
    <div className="flex min-h-dvh justify-center bg-canvas">
      <div className="relative flex min-h-dvh w-full max-w-[520px] flex-col bg-background sm:border-x sm:border-border/60">
        <main className="flex-1 pb-[calc(64px_+_env(safe-area-inset-bottom,0px))]">
          {preview && (
            <div className="border-b border-border bg-brand-soft px-5 py-1 text-center text-[11px] font-medium text-brand">
              UI preview · Sample events, not real listings
            </div>
          )}
          {children}
        </main>
        <BottomNav preview={preview} />
      </div>
    </div>
  );
}
