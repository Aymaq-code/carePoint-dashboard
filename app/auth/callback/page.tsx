"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Completing sign-in...");

  useEffect(() => {
    let active = true;

    async function completeSignIn() {
      const code = new URLSearchParams(window.location.search).get("code");
      if (!code) {
        setMessage("Google sign-in could not be completed.");
        return;
      }

      const supabase = createClient();
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!active) return;

      if (error) {
        setMessage("Google sign-in could not be completed.");
        return;
      }

      router.replace("/");
    }

    void completeSignIn();
    return () => {
      active = false;
    };
  }, [router]);

  return <p className="muted-text" role="status">{message}</p>;
}
