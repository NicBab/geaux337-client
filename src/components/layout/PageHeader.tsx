"use client";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export default function PageHeader({
  title,
  subtitle,
  back = false,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
}) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <div className="flex items-center gap-2.5 px-4 pb-3 pt-4">
        {back ? (
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-muted"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
          </button>
        ) : null}
        <div className="min-w-0">
          <h1 className="truncate text-[19px] font-semibold tracking-[-0.03em] text-foreground">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-0.5 truncate text-[12.5px] text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </header>
  );
}
