"use client";
import { Drawer as Primitive } from "vaul";
import type { ComponentProps } from "react";
import { cn } from "@/lib/class-names";
export const Drawer = Primitive.Root;
export const DrawerTitle = Primitive.Title;
export const DrawerDescription = Primitive.Description;
export function DrawerContent({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className="fixed inset-0 z-50 bg-black/80" />
      <Primitive.Content
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 mt-24 flex max-h-[90dvh] flex-col overflow-y-auto rounded-t-[10px] border bg-background pb-[env(safe-area-inset-bottom)] outline-none",
          className,
        )}
        {...props}
      >
        <div className="mx-auto mt-4 h-2 w-[100px] shrink-0 rounded-full bg-muted" />
        {children}
      </Primitive.Content>
    </Primitive.Portal>
  );
}
