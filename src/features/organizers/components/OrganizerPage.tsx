import { CalendarPlus, Megaphone, Users } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { OrganizerApplication } from "./OrganizerApplication";
import { clerkConfigured } from "@/config/auth";

const PERKS = [
  {
    icon: CalendarPlus,
    text: "Publish your events straight to the Explore list",
  },
  { icon: Users, text: "Reach neighbors who are already looking for plans" },
  {
    icon: Megaphone,
    text: "Link to your ticket provider or offer limited-capacity events",
  },
];

export default function OrganizerPage() {
  return (
    <div>
      <PageHeader title="Become an organizer" back />

      <div className="px-5 pt-5">
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          Run shows, markets, or game nights around Acadiana? Tell us what you
          have in mind and we&apos;ll set you up.
        </p>

        <ul className="mt-5 space-y-3">
          {PERKS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Icon className="h-[15px] w-[15px]" strokeWidth={2.1} />
              </span>
              <span className="text-[14px] leading-relaxed text-foreground/85">
                {text}
              </span>
            </li>
          ))}
        </ul>

        {clerkConfigured ? (
          <OrganizerApplication />
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">
            Organizer registration requires Clerk configuration.
          </p>
        )}
      </div>
    </div>
  );
}
