"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { accountProfileQueryKey } from "./use-account-profile";

export function useSignOut() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    },
    onSuccess: async () => {
      queryClient.setQueryData(accountProfileQueryKey, null);
      await queryClient.invalidateQueries();
      router.replace("/auth/login");
      router.refresh();
    },
  });
}
