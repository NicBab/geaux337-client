import Link from "next/link";
export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-8 text-center">
      <p className="text-[17px] font-semibold">
        This page isn&apos;t available
      </p>
      <p className="mt-1 text-[13px] text-muted-foreground">
        The event or page may have been removed.
      </p>
      <Link
        href="/"
        className="mt-5 flex h-10 items-center rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground"
      >
        Explore events
      </Link>
    </div>
  );
}
