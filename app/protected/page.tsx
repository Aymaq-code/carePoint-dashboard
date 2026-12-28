"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { InfoIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { FetchDataSteps } from "@/components/tutorial/fetch-data-steps";

export default function ProtectedPage() {
  const router = useRouter();
  const [userDetails, setUserDetails] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadUserDetails() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;
      if (error || !data.user) {
        router.replace("/auth/login");
        return;
      }

      setUserDetails(JSON.stringify(data.user, null, 2));
    }

    void loadUserDetails();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="protected-content">
      <div className="protected-content__full">
        <div className="protected-callout">
          <InfoIcon size="16" strokeWidth={2} />
          This is a protected page that you can only see as an authenticated
          user
        </div>
      </div>
      <div className="protected-block">
        <h2 className="protected-heading">Your user details</h2>
        <pre className="protected-json">{userDetails ?? "Loading..."}</pre>
      </div>
      <div>
        <h2 className="protected-heading">Next steps</h2>
        <FetchDataSteps />
      </div>
    </div>
  );
}
