import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import {
  useFollowUser,
  useListUsers,
  useSocialStats,
} from "@/hooks/useUserProfile";
import { getAvatarUrl } from "@/types";
import type { UserProfile } from "@/types";
import { Search, UserCheck, UserPlus, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

// ──────────────────────────────────────────────────────────────────────────────
// User card with inline follow state
// ──────────────────────────────────────────────────────────────────────────────
function UserCard({
  user,
  currentUserId,
  index,
}: { user: UserProfile; currentUserId: string | undefined; index: number }) {
  const navigate = useNavigate();
  const { data: stats } = useSocialStats(user.id.toText());
  const { mutate: toggleFollow, isPending } = useFollowUser();

  const isOwnCard = currentUserId === user.id.toText();
  const isFollowing = stats?.isFollowing ?? false;
  const avatarUrl = getAvatarUrl(user.avatar);
  const initials = user.displayName
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function handleFollow(e: React.MouseEvent) {
    e.stopPropagation();
    toggleFollow({ targetId: user.id.toText(), isFollowing });
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="card-elevated rounded-xl p-5 flex flex-col gap-4 cursor-pointer hover:shadow-md transition-smooth group"
      onClick={() => navigate(`/profile/${user.id.toText()}`)}
      data-ocid={`discover.item.${index + 1}`}
    >
      {/* Avatar + name row */}
      <div className="flex items-start gap-3">
        <Avatar className="w-14 h-14 shrink-0 ring-2 ring-border/30 group-hover:ring-primary/40 transition-smooth">
          <AvatarImage src={avatarUrl} alt={user.displayName} />
          <AvatarFallback className="bg-primary/10 text-primary font-display font-semibold text-base">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <p className="font-display font-semibold text-foreground truncate leading-tight">
            {user.displayName}
          </p>
          {stats && (
            <div className="flex gap-2 mt-1 flex-wrap">
              <Badge variant="secondary" className="text-xs px-1.5 py-0">
                {Number(stats.followerCount)} followers
              </Badge>
              <Badge variant="secondary" className="text-xs px-1.5 py-0">
                {Number(stats.followingCount)} following
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Bio */}
      {user.bio && (
        <p className="text-body-sm text-muted-foreground line-clamp-2 text-sm leading-relaxed">
          {user.bio}
        </p>
      )}

      {/* Follow button */}
      {!isOwnCard && (
        <Button
          size="sm"
          variant={isFollowing ? "outline" : "default"}
          disabled={isPending}
          onClick={handleFollow}
          className={
            isFollowing
              ? "border-accent text-accent hover:bg-accent/10 hover:text-accent transition-smooth"
              : "transition-smooth"
          }
          data-ocid={`discover.${isFollowing ? "unfollow" : "follow"}_button.${index + 1}`}
        >
          {isFollowing ? (
            <>
              <UserCheck className="w-4 h-4 mr-1.5" />
              Following
            </>
          ) : (
            <>
              <UserPlus className="w-4 h-4 mr-1.5" />
              Follow
            </>
          )}
        </Button>
      )}
    </motion.article>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Skeleton grid
// ──────────────────────────────────────────────────────────────────────────────
function DiscoverSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
        <div
          key={k}
          className="card-elevated rounded-xl p-5 flex flex-col gap-4"
        >
          <div className="flex items-start gap-3">
            <Skeleton className="w-14 h-14 rounded-full shrink-0" />
            <div className="flex-1 space-y-2 pt-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-8 w-24 rounded-md" />
        </div>
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Empty state
// ──────────────────────────────────────────────────────────────────────────────
function EmptyState({ query }: { query: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 gap-4 text-center"
      data-ocid="discover.empty_state"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
        <Users className="w-8 h-8 text-muted-foreground" />
      </div>
      <div>
        <p className="font-display font-semibold text-lg text-foreground">
          {query ? "No users found" : "No users yet"}
        </p>
        <p className="text-body-sm text-muted-foreground mt-1">
          {query
            ? `No one matches "${query}". Try a different name.`
            : "Be the first to join and set up your profile."}
        </p>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Page
// ──────────────────────────────────────────────────────────────────────────────
export default function DiscoverPage() {
  const [search, setSearch] = useState("");
  const { data: users = [], isLoading } = useListUsers();
  const { profile: currentProfile } = useCurrentUser();

  const currentUserId = currentProfile?.id.toText();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.displayName.toLowerCase().includes(q));
  }, [users, search]);

  return (
    <div
      className="max-w-5xl mx-auto px-4 py-8 space-y-8"
      data-ocid="discover.page"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-1"
      >
        <h1 className="text-headline">Discover People</h1>
        <p className="text-body-sm text-muted-foreground">
          Find and follow interesting people in the community.
        </p>
      </motion.div>

      {/* Search bar */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="relative max-w-md"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name…"
          className="pl-9"
          data-ocid="discover.search_input"
        />
      </motion.div>

      {/* Result count */}
      {!isLoading && users.length > 0 && (
        <motion.p
          key={filtered.length}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-muted-foreground"
        >
          {filtered.length === users.length
            ? `${users.length} ${users.length === 1 ? "person" : "people"}`
            : `${filtered.length} of ${users.length} people`}
        </motion.p>
      )}

      {/* Content */}
      {isLoading ? (
        <DiscoverSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState query={search} />
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((user, i) => (
              <UserCard
                key={user.id.toText()}
                user={user}
                currentUserId={currentUserId}
                index={i}
              />
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}
