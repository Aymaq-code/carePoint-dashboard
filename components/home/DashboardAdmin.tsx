"use client";

import Image from "next/image";
import Link from "next/link";
import { useAccountProfile } from "@/lib/hooks/use-account-profile";
import { useSignOut } from "@/lib/hooks/use-sign-out";
import { ChevronDown, Lock, LogIn, LogOut, Settings } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type DashboardAdminProps = { compact?: boolean };

export default function DashboardAdmin({
  compact = false,
}: DashboardAdminProps) {
  const { data: profile } = useAccountProfile();
  const signOut = useSignOut();
  const displayName = profile?.firstName ?? "Account";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`dashboardAdmin ${compact ? "compact" : ""}`}
          aria-label="Open account menu">
          <span className="dashboardAdmin__info">
            <span
              className={`dashboardAdmin__avatar ${compact ? "small" : ""}`}>
              {profile ? (
                <Image
                  src={
                    profile?.avatarUrl ??
                    `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/ava.jpg`
                  }
                  alt=""
                  fill
                  sizes="44px"
                  unoptimized={Boolean(profile?.avatarUrl)}
                  className="dashboardAdmin__image"
                />
              ) : (
                <Lock />
              )}
            </span>
            <span className="dashboardAdmin__details">
              {profile ? (
                <span className="dashboardAdmin__name">Dr. {displayName}</span>
              ) : (
                <span className="dashboardAdmin__name">
                  Your are logged-out
                </span>
              )}
              <span className="dashboardAdmin__role">Admin</span>
            </span>
          </span>
          <ChevronDown aria-hidden="true" className="dashboardAdmin__icon" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="accountMenu" align="end" sideOffset={8}>
        <div className="accountMenu__identity">
          <span className="accountMenu__name">{displayName}</span>
          <span className="accountMenu__role">Administrator</span>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/settings" className="accountMenu__link">
            <Settings aria-hidden="true" />
            Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {signOut.isError && (
          <p className="accountMenu__error" role="alert">
            Could not sign out. Check your connection and try again.
          </p>
        )}
        {profile ? (
          <DropdownMenuItem
            className="accountMenu__logout"
            disabled={signOut.isPending}
            onSelect={(event) => {
              event.preventDefault();
              signOut.mutate();
            }}>
            <LogOut aria-hidden="true" />
            {signOut.isPending ? "Signing out…" : "Log out"}
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem asChild>
            <Link href="/auth/login" className="accountMenu__login">
              <LogIn aria-hidden="true" />
              Log in
            </Link>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
