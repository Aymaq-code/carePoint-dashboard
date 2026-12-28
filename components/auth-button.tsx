"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { useAccountProfile } from "@/lib/hooks/use-account-profile";
import { useSignOut } from "@/lib/hooks/use-sign-out";

export function AuthButton() {
  const { data: profile } = useAccountProfile();
  const signOut = useSignOut();

  return profile ? (
    <div className="auth-controls auth-controls--signed-in">
      Hey, {profile.email}!
      <Button onClick={() => signOut.mutate()} disabled={signOut.isPending}>
        {signOut.isPending ? "Signing out..." : "Log out"}
      </Button>
    </div>
  ) : (
    <div className="auth-controls">
      <Button asChild size="sm" variant={"outline"}>
        <Link href="/auth/login">Sign in</Link>
      </Button>
      <Button asChild size="sm" variant={"default"}>
        <Link href="/auth/sign-up">Sign up</Link>
      </Button>
    </div>
  );
}
