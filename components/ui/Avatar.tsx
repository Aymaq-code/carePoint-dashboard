"use client";

import Image from "next/image";
import { useAccountProfile } from "@/lib/hooks/use-account-profile";
import { UserRound } from "lucide-react";

export default function Avatar() {
  const { data: profile } = useAccountProfile();

  const avatarUrl = profile?.avatarUrl;

  return (
    <div
      className="avatar"
      aria-label={profile?.firstName ?? "Account profile"}>
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt={`${profile.firstName} profile photo`}
          fill
          sizes="40px"
          unoptimized
        />
      ) : (
        <UserRound />
      )}
    </div>
  );
}
