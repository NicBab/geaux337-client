import {
  Facebook,
  Instagram,
  Music2,
  Twitter,
  Youtube,
  ExternalLink,
} from "lucide-react";
import { socialLinks } from "@/config/social-links";

const icons = {
  facebook: Facebook,
  instagram: Instagram,
  tiktok: Music2,
  x: Twitter,
  youtube: Youtube,
};

export function FollowUsSection() {
  return (
    <section aria-labelledby="follow-us-title" className="mt-7">
      <h2
        id="follow-us-title"
        className="px-1 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"
      >
        Follow us
      </h2>
      <div className="overflow-hidden rounded-[20px] border border-border bg-card divide-y divide-border">
        {socialLinks.map(({ id, label, url }) => {
          const Icon = icons[id];
          const content = (
            <>
              <Icon
                className="size-[18px] shrink-0 text-brand"
                strokeWidth={2}
              />
              <span className="flex-1 text-[14.5px]">{label}</span>
              {url ? (
                <ExternalLink className="size-4 text-foreground/25" />
              ) : (
                <span className="text-[12px] text-muted-foreground">
                  Coming soon
                </span>
              )}
            </>
          );
          return url ? (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 active:bg-foreground/[0.03]"
            >
              {content}
            </a>
          ) : (
            <div key={id} className="flex items-center gap-3 px-4 py-3">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
