import BottomNav from "@/components/BottomNav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { getAvatarUrl } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Compass, Home, LogOut, Settings, User } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const NAV_LINKS = [
  { to: "/", label: "Feed", icon: Home, end: true },
  { to: "/discover", label: "Discover", icon: Compass, end: false },
] as const;

function Sidebar() {
  const { identity } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString();

  return (
    <nav
      className="hidden md:flex flex-col w-56 lg:w-64 shrink-0 border-r border-border bg-card h-full fixed top-16 bottom-0 left-0 pt-6 pb-4 px-3"
      data-ocid="sidebar.panel"
    >
      <div className="flex flex-col gap-1">
        {NAV_LINKS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`
            }
            data-ocid={`nav.${label.toLowerCase()}.link`}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
        {principalId && (
          <NavLink
            to={`/profile/${principalId}`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`
            }
            data-ocid="nav.profile.link"
          >
            <User size={18} />
            Profile
          </NavLink>
        )}
      </div>
    </nav>
  );
}

export default function Layout() {
  const { clear, isAuthenticated, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { profile } = useCurrentUser();

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  const principalId = identity?.getPrincipal().toString();
  const displayName = profile?.displayName ?? "User";
  const initials = displayName.slice(0, 2).toUpperCase();
  const avatarUrl = getAvatarUrl(profile?.avatar ?? null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-card border-b border-border shadow-sm flex items-center px-4 md:px-6">
        <div className="flex items-center gap-2 font-display font-bold text-xl text-primary tracking-tight">
          <span className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm">
            S
          </span>
          Socialite
        </div>

        <div className="flex-1" />

        {isAuthenticated && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 h-9 px-2 rounded-full hover:bg-muted"
                data-ocid="header.user_menu.button"
              >
                <Avatar className="w-7 h-7">
                  {avatarUrl && (
                    <AvatarImage src={avatarUrl} alt={displayName} />
                  )}
                  <AvatarFallback className="text-xs bg-primary/10 text-primary">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:block text-sm font-medium max-w-[120px] truncate">
                  {displayName}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem asChild>
                <a
                  href={principalId ? `/profile/${principalId}` : "#"}
                  className="flex items-center gap-2"
                  data-ocid="header.profile.link"
                >
                  <User size={15} /> View Profile
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2 text-muted-foreground">
                <Settings size={15} /> Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleLogout}
                className="flex items-center gap-2 text-destructive focus:text-destructive"
                data-ocid="header.logout.button"
              >
                <LogOut size={15} /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </header>

      {/* Sidebar (desktop) */}
      <Sidebar />

      {/* Main content */}
      <main
        className="flex-1 pt-16 pb-20 md:pb-6 md:ml-56 lg:ml-64"
        data-ocid="main.content"
      >
        <div className="max-w-2xl mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>

      {/* Bottom nav (mobile) */}
      <BottomNav />

      {/* Footer */}
      <footer className="hidden md:flex items-center justify-center py-3 bg-muted/40 border-t border-border text-xs text-muted-foreground md:ml-56 lg:ml-64">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : "",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1 text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
