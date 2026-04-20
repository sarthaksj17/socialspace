import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useSaveProfile } from "@/hooks/useUserProfile";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import type { ReactNode } from "react";
import { useState } from "react";

// ── Login Screen ──────────────────────────────────────────────────────────────

function LoginScreen() {
  const { login, isInitializing, isLoggingIn } = useInternetIdentity();
  const isDisabled = isInitializing || isLoggingIn;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold mx-auto mb-4 font-display">
            S
          </div>
          <h1 className="text-headline mb-2">Welcome to Socialite</h1>
          <p className="text-body-sm text-muted-foreground">
            Connect, share, and discover people you care about.
          </p>
        </div>

        <div className="card-elevated rounded-xl p-6 space-y-4">
          <Button
            className="w-full"
            size="lg"
            onClick={login}
            disabled={isDisabled}
            data-ocid="login.primary_button"
          >
            {isInitializing
              ? "Loading…"
              : isLoggingIn
                ? "Opening sign-in…"
                : "Sign in with Internet Identity"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Secure, privacy-first authentication
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Profile Setup Modal ───────────────────────────────────────────────────────

function ProfileSetup() {
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [nameError, setNameError] = useState("");
  const { mutate: saveProfile, isPending } = useSaveProfile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setNameError("Display name is required");
      return;
    }
    setNameError("");
    saveProfile({ displayName: displayName.trim(), bio: bio.trim() });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold mx-auto mb-4 font-display">
            S
          </div>
          <h1 className="text-headline mb-1">Set up your profile</h1>
          <p className="text-body-sm text-muted-foreground">
            Tell others a little about yourself.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="card-elevated rounded-xl p-6 space-y-5"
        >
          <div className="space-y-1.5">
            <Label htmlFor="displayName">Display name</Label>
            <Input
              id="displayName"
              placeholder="e.g. Alex Rivera"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              onBlur={() => {
                if (!displayName.trim())
                  setNameError("Display name is required");
              }}
              data-ocid="profile_setup.display_name.input"
            />
            {nameError && (
              <p
                className="text-xs text-destructive"
                data-ocid="profile_setup.name.field_error"
              >
                {nameError}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="bio">
              Bio{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              id="bio"
              placeholder="What are you about?"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="resize-none"
              data-ocid="profile_setup.bio.textarea"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isPending}
            data-ocid="profile_setup.save.submit_button"
          >
            {isPending ? "Saving…" : "Create profile"}
          </Button>
        </form>
      </div>
    </div>
  );
}

// ── Protected Route ───────────────────────────────────────────────────────────

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing } = useInternetIdentity();
  const { isLoading, isFetched, hasProfile } = useCurrentUser();

  // Still checking auth state
  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-body-sm text-muted-foreground">Loading…</p>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Fetching profile after login
  if (isLoading && !isFetched) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-body-sm text-muted-foreground">Loading profile…</p>
        </div>
      </div>
    );
  }

  // Profile not yet created — show setup
  const showProfileSetup =
    isAuthenticated && !isLoading && isFetched && !hasProfile;
  if (showProfileSetup) {
    return <ProfileSetup />;
  }

  // Authenticated + has profile → render the app
  return <>{children}</>;
}
