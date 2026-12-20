"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ExternalLink,
  Globe,
  Heart,
  LogIn,
  Megaphone,
  UserPlus,
} from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import ThemeSelector from "./ThemeSelector";
import InviteFriendSheet from "./InviteFriendSheet";

export default function ProfilePage() {
  const [inviteOpen, setInviteOpen] = useState(false);
  return (
    <div>
      <PageHeader title="Profile" />

      <div className="px-5 pt-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-[19px] font-semibold text-brand">
            G
          </div>
          <div className="min-w-0">
            <p className="truncate text-[17px] font-semibold tracking-[-0.02em]">
              Neighbor
            </p>
            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
              Browse Geaux337
            </p>
          </div>
        </div>

        <Link
          href="/organizer"
          className="mt-7 flex items-center gap-3.5 rounded-[20px] border border-brand/25 bg-brand/10 px-4 py-4 transition-colors active:bg-brand/15"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
            <Megaphone className="h-[18px] w-[18px]" strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14.5px] font-semibold">
              Become an organizer
            </span>
            <span className="mt-0.5 block text-[12.5px] text-muted-foreground">
              Host your own events on Geaux337
            </span>
          </span>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-brand"
            strokeWidth={2.2}
          />
        </Link>

        <div className="mt-4 overflow-hidden rounded-[20px] border border-border bg-card">
          <Link
            href="/saved"
            className="flex items-center gap-3 px-4 py-3.5 active:bg-foreground/[0.03]"
          >
            <Heart className="h-[18px] w-[18px] text-brand" strokeWidth={2} />
            <span className="flex-1 text-[14.5px]">Saved events</span>
            <ChevronRight
              className="h-4 w-4 text-foreground/25"
              strokeWidth={2.2}
            />
          </Link>
          <div className="ml-4 h-px bg-border" />
          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-foreground/[0.03]"
          >
            <UserPlus
              className="h-[18px] w-[18px] text-brand"
              strokeWidth={2}
            />
            <span className="flex-1 text-[14.5px]">Invite a friend</span>
            <ChevronRight
              className="h-4 w-4 text-foreground/25"
              strokeWidth={2.2}
            />
          </button>
          <div className="ml-4 h-px bg-border" />
          <a
            href="https://geaux337.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-4 py-3.5 active:bg-foreground/[0.03]"
          >
            <Globe className="h-[18px] w-[18px] text-brand" strokeWidth={2} />
            <span className="flex-1 text-[14.5px]">geaux337.com</span>
            <ExternalLink
              className="h-4 w-4 text-foreground/25"
              strokeWidth={2}
            />
          </a>
        </div>

        <div className="mt-7">
          <h2 className="px-1 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            Appearance
          </h2>
          <ThemeSelector />
          <p className="mt-2 px-1 text-[12px] leading-relaxed text-muted-foreground">
            System follows your device&apos;s light and dark setting.
          </p>
        </div>

        <Link
          href="/login"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-[20px] border border-border bg-card py-3.5 text-[14.5px] font-medium text-brand active:bg-foreground/[0.03]"
        >
          <LogIn className="h-[17px] w-[17px]" strokeWidth={2} />
          Sign in
        </Link>
        <p className="mt-8 text-center text-[11.5px] text-muted-foreground">
          Geaux337 · Lafayette, Louisiana
        </p>

        <InviteFriendSheet open={inviteOpen} onOpenChange={setInviteOpen} />
      </div>
    </div>
  );
}
