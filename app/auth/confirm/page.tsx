"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

export default function AuthConfirmPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Confirming your account...");

  useEffect(() => {
    let active = true;

    async function confirmAccount() {
      const params = new URLSearchParams(window.location.search);
      const tokenHash = params.get("token_hash");
      const type = params.get("type") as EmailOtpType | null;
      const next = params.get("next") ?? "/";

      if (!tokenHash || !type) {
        setMessage("The confirmation link is missing required information.");
        return;
      }

      const supabase = createClient();
      const { error } = await supabase.auth.verifyOtp({
        type,
        token_hash: tokenHash,
      });
      if (!active) return;

      if (error) {
        setMessage("Your confirmation link could not be verified.");
        return;
      }

      router.replace(next);
    }

    void confirmAccount();
    return () => {
      active = false;
    };
  }, [router]);

  return <p className="muted-text" role="status">{message}</p>;
}
