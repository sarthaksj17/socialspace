import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Compass, Home, User } from "lucide-react";
import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Feed", icon: Home, end: true },
  { to: "/discover", label: "Discover", icon: Compass, end: false },
] as const;

export default function BottomNav() {
  const { identity } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden bg-card border-t border-border h-16 items-stretch"
      data-ocid="bottom_nav.panel"
    >
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors ${
              isActive ? "text-primary" : "text-muted-foreground"
            }`
          }
          data-ocid={`bottom_nav.${label.toLowerCase()}.tab`}
        >
          {({ isActive }) => (
            <>
              <span
                className={`p-1 rounded-lg transition-colors ${
                  isActive ? "bg-primary/10" : ""
                }`}
              >
                <Icon size={20} />
              </span>
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}

      {principalId && (
        <NavLink
          to={`/profile/${principalId}`}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors ${
              isActive ? "text-primary" : "text-muted-foreground"
            }`
          }
          data-ocid="bottom_nav.profile.tab"
        >
          {({ isActive }) => (
            <>
              <span
                className={`p-1 rounded-lg transition-colors ${
                  isActive ? "bg-primary/10" : ""
                }`}
              >
                <User size={20} />
              </span>
              <span>Profile</span>
            </>
          )}
        </NavLink>
      )}
    </nav>
  );
}
