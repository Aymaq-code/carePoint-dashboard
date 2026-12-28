"use client";

import { Navlinks } from "@/lib/contents";
import Animation from "../ui/Animation";
import Logo from "../ui/Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GuidToAboutPage from "../home/GuidToAboutPage";
import DashboardAdmin from "../home/DashboardAdmin";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="navbar">
      <div className="navbar__header">
        <Animation className="animate-slide-down" delay={100}>
          <Logo />
        </Animation>
      </div>

      <ul className="navbar__links">
        {Navlinks.map((link, index) => {
          const Icon = link.icon;

          const href = link.href?.startsWith("/")
            ? link.href
            : `/${link.href ?? ""}`;

          const isActive =
            pathname === href ||
            (href !== "/" && pathname.startsWith(`${href}/`));

          return (
            <li key={link.label} className="navbar__item">
              <Animation className="animate-slide-right" delay={index * 80}>
                <Link
                  href={href || "/"}
                  aria-current={isActive ? "page" : undefined}
                  style={{
                    animationDelay: `${index * 60 + 150}ms`,
                  }}
                  className={`navbar__link ${isActive ? "active" : ""}`}>
                  {Icon && (
                    <Icon
                      aria-hidden="true"
                      size={21}
                      strokeWidth={2.1}
                      className="navbar__icon"
                    />
                  )}

                  <span>{link.label}</span>
                </Link>
              </Animation>
            </li>
          );
        })}
      </ul>

      <Animation className="animate-slide-down" delay={150}>
        <div className="navbar__guide">
          <GuidToAboutPage />
        </div>
      </Animation>

      <Animation className="animate-slide-down" delay={200}>
        <div className="navbar__footer">
          <DashboardAdmin />
        </div>
      </Animation>
    </nav>
  );
}
