import Link from "next/link";
import { ArrowLeft, LogIn, UserPlus } from "lucide-react";
import { SignIn, SignUp } from "@clerk/nextjs";
import { clerkConfigured } from "@/config/auth";

export function AuthEntry({
  mode,
  activate = false,
}: {
  mode: "login" | "register";
  activate?: boolean;
}) {
  const register = mode === "register";
  const Icon = register ? UserPlus : LogIn;
  const destination = activate ? "/organizer/activate" : "/profile";
  return (
    <div className="relative flex min-h-dvh items-center justify-center bg-background px-4 py-16 text-foreground">
      <Link
        href="/"
        className="absolute left-5 top-5 flex items-center gap-2 text-[13px] font-medium text-muted-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Explore
      </Link>
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
            <Icon className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            {register ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {activate
              ? "Sign in to your existing account to activate organizer access."
              : register
                ? "Sign up to get started"
                : "Log in to your account"}
          </p>
        </div>
        {clerkConfigured ? (
          register ? (
            <SignUp
              routing="hash"
              signInUrl="/login"
              forceRedirectUrl={destination}
            />
          ) : (
            <SignIn
              routing="hash"
              signUpUrl="/register"
              forceRedirectUrl={destination}
            />
          )
        ) : (
          <div className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
            Clerk authentication is not configured. Account creation and login
            are unavailable.
          </div>
        )}
      </div>
    </div>
  );
}
