"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { hasEnvVars } from "@/lib/utils";

export type AccountProfile = {
  name: string;
  firstName: string;
  email: string | null;
  avatarUrl: string | null;
};

export const accountProfileQueryKey = ["account-profile"] as const;
const hasSupabaseConfig = Boolean(hasEnvVars);

function toAccountProfile(user: {
  email?: string;
  user_metadata?: Record<string, unknown>;
}): AccountProfile {
  const metadata = user.user_metadata ?? {};
  const name = [metadata.full_name, metadata.name, metadata.display_name].find(
    (value): value is string => typeof value === "string" && value.trim().length > 0,
  );
  const avatarUrl = [metadata.avatar_url, metadata.picture].find(
    (value): value is string => typeof value === "string" && value.length > 0,
  );

  const displayName = name ?? user.email?.split("@")[0] ?? "Account";

  return {
    name: displayName,
    firstName: displayName.trim().split(/\s+/)[0] ?? "Account",
    email: user.email ?? null,
    avatarUrl: avatarUrl ?? null,
  };
}

export function useAccountProfile() {
  const [isMounted, setIsMounted] = useState(false);
  const queryClient = useQueryClient();
  const query = useQuery<AccountProfile | null>({
    queryKey: accountProfileQueryKey,
    enabled: isMounted && hasSupabaseConfig,
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      return data.user ? toAccountProfile(data.user) : null;
    },
  });

  useEffect(() => {
    setIsMounted(true);
    if (!hasSupabaseConfig) return;

    const supabase = createClient();
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      queryClient.setQueryData(
        accountProfileQueryKey,
        session?.user ? toAccountProfile(session.user) : null,
      );
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient]);

  return { ...query, data: isMounted ? query.data : undefined };
}
