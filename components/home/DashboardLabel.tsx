"use client";

import { useAccountProfile } from "@/lib/hooks/use-account-profile";
import MiniLoader from "../ui/MiniLoader";
import EmptyDataMsg from "../ui/EmptyDataMsg";

export default function DashboardLabel() {
  const { isLoading, data: profile } = useAccountProfile();
  const greetings = `Good morning, ${profile?.firstName ?? "there"}`;

  if (isLoading) return <MiniLoader>Loading admin name...</MiniLoader>;

  if (!profile)
    return (
      <EmptyDataMsg
        title="Your are not logged in!"
        msg="Please login for full access of managing clinic."
        width={400}
      />
    );

  return (
    <div className="dashboardLabel">
      <h1>{greetings}</h1>
      <p>Here&apos;s what&apos;s happening at your clinic today.</p>
    </div>
  );
}
