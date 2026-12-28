"use client";

import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { accountProfileQueryKey, useAccountProfile } from "@/lib/hooks/use-account-profile";

export default function ProfileSettingsForm() {
  const { data: profile } = useAccountProfile();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    if (!profile) return;
    setName(profile.name);
    setAvatarUrl(profile.avatarUrl ?? "");
  }, [profile]);

  const updateProfile = useMutation({
    mutationFn: async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        data: { full_name: name.trim(), avatar_url: avatarUrl.trim() || null },
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: accountProfileQueryKey });
    },
  });

  return (
    <form
      className="profileSettings"
      onSubmit={(event) => {
        event.preventDefault();
        updateProfile.mutate();
      }}>
      <div className="form-field">
        <Label htmlFor="profile-name">Display name</Label>
        <Input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} required />
      </div>
      <div className="form-field">
        <Label htmlFor="profile-avatar">Profile image URL</Label>
        <Input id="profile-avatar" type="url" value={avatarUrl} onChange={(event) => setAvatarUrl(event.target.value)} placeholder="https://…" />
      </div>
      {updateProfile.isSuccess && <p className="profileSettings__message" role="status">Profile updated.</p>}
      {updateProfile.isError && <p className="profileSettings__message profileSettings__message--error" role="alert">Could not update profile. Try again.</p>}
      <Button type="submit" disabled={updateProfile.isPending}>
        {updateProfile.isPending ? "Saving…" : "Save profile"}
      </Button>
    </form>
  );
}
