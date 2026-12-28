import Link from "next/link";
import { ArrowLeft, Bell, ShieldCheck, UserRound } from "lucide-react";
import ProfileSettingsForm from "@/components/settings/ProfileSettingsForm";

export default function SettingsPage() {
  return (
    <section className="settingsPage">
      <Link href="/" className="settingsPage__back">
        <ArrowLeft aria-hidden="true" /> Back to dashboard
      </Link>
      <header className="settingsPage__header">
        <p className="settingsPage__eyebrow">Account</p>
        <h1>Settings</h1>
        <p>Manage your profile, notifications, and account security.</p>
      </header>
      <div className="settingsPage__grid">
        <article className="settingsPage__card">
          <span className="settingsPage__icon"><UserRound aria-hidden="true" /></span>
          <div><h2>Profile</h2><p>Dr. Ahmad · Administrator</p></div>
        </article>
        <article className="settingsPage__card">
          <span className="settingsPage__icon"><Bell aria-hidden="true" /></span>
          <div><h2>Notifications</h2><p>Appointment and clinic updates</p></div>
        </article>
        <article className="settingsPage__card">
          <span className="settingsPage__icon"><ShieldCheck aria-hidden="true" /></span>
          <div><h2>Security</h2><p>Manage your sign-in and password</p></div>
          <Link href="/auth/update-password" className="settingsPage__action">Change password</Link>
        </article>
      </div>
      <section className="settingsPage__profileEditor" aria-labelledby="profile-editor-title">
        <div>
          <h2 id="profile-editor-title">Profile details</h2>
          <p>Your display name and image appear in the dashboard.</p>
        </div>
        <ProfileSettingsForm />
      </section>
    </section>
  );
}
