"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type SignInResult =
  | { success: true }
  | { success: false; message: string };

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Completing sign-in...");
  const completionRef = useRef<Promise<SignInResult> | null>(null);

  useEffect(() => {
    let active = true;

    async function completeSignIn(): Promise<SignInResult> {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) return { success: true };

      const params = new URLSearchParams(window.location.search);
      const providerError =
        params.get("error_description") ?? params.get("error");
      if (providerError) {
        return { success: false, message: providerError };
      }

      const code = params.get("code");
      if (!code) {
        return {
          success: false,
          message: "The sign-in callback did not include an authorization code.",
        };
      }

      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        const {
          data: { session: exchangedSession },
        } = await supabase.auth.getSession();
        if (exchangedSession) return { success: true };

        console.error("Google sign-in callback failed", error);
        return { success: false, message: error.message };
      }

      return { success: true };
    }

    completionRef.current ??= completeSignIn().catch((error: unknown) => {
      console.error("Google sign-in callback failed", error);
      return {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred.",
      };
    });

    void completionRef.current.then((result) => {
      if (!active) return;
      if (result.success) {
        router.replace("/");
      } else {
        setMessage(`Google sign-in could not be completed: ${result.message}`);
      }
    });

    return () => {
      active = false;
    };
  }, [router]);

  return <p className="muted-text" role="status">{message}</p>;
}
