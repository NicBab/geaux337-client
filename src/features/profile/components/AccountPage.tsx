"use client";

import { UserProfile } from "@clerk/nextjs";
import type { ComponentProps } from "react";
import PageHeader from "@/components/layout/PageHeader";

const fullWidth = {
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
};

const accountAppearance: ComponentProps<typeof UserProfile>["appearance"] = {
  variables: {
    colorPrimary: "hsl(var(--brand))",
    colorPrimaryForeground: "hsl(var(--background))",
    colorBackground: "hsl(var(--card))",
    colorForeground: "hsl(var(--foreground))",
    colorNeutral: "hsl(var(--foreground))",
    colorMuted: "hsl(var(--muted))",
    colorBorder: "hsl(var(--border))",
    colorMutedForeground: "hsl(var(--muted-foreground))",
    colorInput: "hsl(var(--background))",
    colorInputForeground: "hsl(var(--foreground))",
    borderRadius: "0.75rem",
  },
  elements: {
    rootBox: fullWidth,
    cardBox: {
      ...fullWidth,
      display: "flex",
      flexDirection: "column",
      height: "auto",
      minHeight: 0,
      overflow: "visible",
      borderRadius: "1.25rem",
      boxShadow: "none",
      border: "1px solid hsl(var(--border))",
    },
    navbar: {
      ...fullWidth,
      flex: "0 0 auto",
      height: "auto",
      minHeight: 0,
      padding: "1rem",
      borderRight: 0,
      borderBottom: "1px solid hsl(var(--border))",
    },
    navbarButtons: {
      ...fullWidth,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: "0.5rem",
    },
    navbarButton: {
      flex: "1 1 7rem",
      width: "auto",
      minWidth: 0,
      justifyContent: "center",
    },
    card: {
      ...fullWidth,
      flex: "1 1 auto",
      height: "auto",
      minHeight: 0,
      boxShadow: "none",
      overflow: "visible",
    },
    scrollBox: {
      ...fullWidth,
      height: "auto",
      minHeight: 0,
      overflow: "visible",
    },
    pageScrollBox: {
      ...fullWidth,
      height: "auto",
      minHeight: 0,
      maxHeight: "none",
      overflow: "visible",
    },
    page: {
      ...fullWidth,
      padding: "1rem",
    },
    profilePage: fullWidth,
    profilePageContent: fullWidth,
    profileSection: {
      ...fullWidth,
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      gap: "0.75rem",
    },
    profileSectionHeader: fullWidth,
    profileSectionContent: fullWidth,
    profileSectionItemList: fullWidth,
    profileSectionItem: {
      ...fullWidth,
      flexWrap: "wrap",
      overflowWrap: "anywhere",
      gap: "0.5rem",
    },
    profileSectionButtonGroup: {
      ...fullWidth,
      flexWrap: "wrap",
      gap: "0.5rem",
    },
    profileSectionPrimaryButton: {
      maxWidth: "100%",
      whiteSpace: "normal",
      textAlign: "left",
      overflowWrap: "anywhere",
    },
  },
};

export function AccountPage() {
  return (
    <div>
      <PageHeader title="Account" back />
      <div className="min-w-0 px-3 py-5 sm:px-5">
        <UserProfile
          routing="hash"
          appearance={accountAppearance}
          fallback={
            <p role="status" className="p-4 text-sm text-muted-foreground">
              Loading account…
            </p>
          }
        />
      </div>
    </div>
  );
}
