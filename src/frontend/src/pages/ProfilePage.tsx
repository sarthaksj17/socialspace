import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Camera,
  Edit2,
  Heart,
  ImageIcon,
  Loader2,
  MapPin,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

import { usePostsByUser } from "@/hooks/useFeed";
import {
  useFollowUser,
  useSaveProfile,
  useSocialStats,
  useUserProfile,
} from "@/hooks/useUserProfile";
import { formatTimestamp, getAvatarUrl, getImageUrl } from "@/types";
import type { Post } from "@/types";

// ─── Profile Header Skeleton ─────────────────────────────────────────────────
function ProfileHeaderSkeleton() {
  return (
    <div
      className="bg-card border border-border rounded-2xl p-6 space-y-4"
      data-ocid="profile.loading_state"
    >
      <div className="flex items-start gap-5">
        <Skeleton className="w-24 h-24 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-64" />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
      <div className="flex gap-6">
        <Skeleton className="h-10 w-24" />
        <Skeleton className="h-10 w-24" />
      </div>
    </div>
  );
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────
function StatPill({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="font-display font-bold text-xl text-foreground">
        {value}
      </span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

// ─── Post Card ────────────────────────────────────────────────────────────────
function PostCard({ post, index }: { post: Post; index: number }) {
  const imageUrl = getImageUrl(post.image);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="card-elevated rounded-xl overflow-hidden"
      data-ocid={`profile.post.item.${index + 1}`}
    >
      {imageUrl && (
        <div className="w-full aspect-video bg-muted overflow-hidden">
          <img src={imageUrl} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4 space-y-2">
        <p className="text-sm text-foreground leading-relaxed">
          {post.content}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
          <span>{formatTimestamp(post.createdAt)}</span>
          <div className="flex items-center gap-1.5">
            <Heart size={13} className="fill-primary/30 text-primary/60" />
            <span>{Number(post.likeCount)}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Post Grid Skeleton ───────────────────────────────────────────────────────
function PostsSkeleton() {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      data-ocid="profile.posts.loading_state"
    >
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-xl border border-border/40 overflow-hidden"
        >
          <Skeleton className="h-36 w-full" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Empty Posts State ────────────────────────────────────────────────────────
function EmptyPosts({ isOwnProfile }: { isOwnProfile: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-16 text-center gap-3"
      data-ocid="profile.posts.empty_state"
    >
      <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
        <ImageIcon size={24} className="text-muted-foreground" />
      </div>
      <div>
        <p className="font-semibold text-foreground">No posts yet</p>
        <p className="text-sm text-muted-foreground mt-1">
          {isOwnProfile
            ? "Share something with your followers."
            : "This user hasn't posted anything yet."}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Edit Profile Dialog ──────────────────────────────────────────────────────
function EditProfileDialog({
  open,
  onClose,
  currentName,
  currentBio,
}: {
  open: boolean;
  onClose: () => void;
  currentName: string;
  currentBio: string;
}) {
  const [displayName, setDisplayName] = useState(currentName);
  const [bio, setBio] = useState(currentBio);
  const { mutateAsync: saveProfile, isPending } = useSaveProfile();

  const handleSave = async () => {
    if (!displayName.trim()) return;
    try {
      await saveProfile({ displayName: displayName.trim(), bio: bio.trim() });
      toast.success("Profile updated!");
      onClose();
    } catch {
      toast.error("Failed to update profile. Please try again.");
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => !v && onClose()}
      data-ocid="edit_profile.dialog"
    >
      <DialogContent className="sm:max-w-md" data-ocid="edit_profile.dialog">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="displayName">Display Name</Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              maxLength={60}
              data-ocid="edit_profile.display_name.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell people about yourself…"
              rows={3}
              maxLength={200}
              data-ocid="edit_profile.bio.textarea"
            />
            <p className="text-xs text-muted-foreground text-right">
              {bio.length}/200
            </p>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="edit_profile.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isPending || !displayName.trim()}
            data-ocid="edit_profile.save_button"
          >
            {isPending ? (
              <Loader2 size={15} className="animate-spin mr-1.5" />
            ) : null}
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const { userId } = useParams<{ userId: string }>();
  const { identity } = useInternetIdentity();
  const currentPrincipal = identity?.getPrincipal().toString();
  const isOwnProfile = !!userId && userId === currentPrincipal;

  const { data: profile, isLoading: profileLoading } = useUserProfile(userId);
  const { data: stats, isLoading: statsLoading } = useSocialStats(userId);
  const { data: posts, isLoading: postsLoading } = usePostsByUser(userId);
  const { mutate: toggleFollow, isPending: followPending } = useFollowUser();

  const [editOpen, setEditOpen] = useState(false);

  const avatarUrl = getAvatarUrl(profile?.avatar ?? null);
  const displayName = profile?.displayName ?? "Unknown User";
  const initials = displayName.slice(0, 2).toUpperCase();
  const bio = profile?.bio ?? "";

  const followerCount = stats ? Number(stats.followerCount) : 0;
  const followingCount = stats ? Number(stats.followingCount) : 0;
  const postCount = posts?.length ?? 0;
  const isFollowing = stats?.isFollowing ?? false;

  const handleFollowToggle = () => {
    if (!userId) return;
    toggleFollow(
      { targetId: userId, isFollowing },
      {
        onSuccess: () =>
          toast.success(isFollowing ? "Unfollowed" : "Following!"),
        onError: () => toast.error("Something went wrong. Try again."),
      },
    );
  };

  return (
    <div className="space-y-6" data-ocid="profile.page">
      {/* ── Profile Header ── */}
      {profileLoading || statsLoading ? (
        <ProfileHeaderSkeleton />
      ) : !profile ? (
        <div
          className="bg-card border border-border rounded-2xl p-10 text-center"
          data-ocid="profile.error_state"
        >
          <p className="text-lg font-semibold text-foreground mb-1">
            User not found
          </p>
          <p className="text-sm text-muted-foreground">
            This profile doesn't exist or may have been removed.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
          data-ocid="profile.header.card"
        >
          {/* Cover strip */}
          <div className="h-24 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10" />

          {/* Avatar + actions row */}
          <div className="px-5 pb-5">
            <div className="flex items-end justify-between -mt-12 mb-4">
              <div className="relative">
                <Avatar className="w-24 h-24 ring-4 ring-card shadow-md">
                  {avatarUrl ? (
                    <AvatarImage src={avatarUrl} alt={displayName} />
                  ) : null}
                  <AvatarFallback className="text-2xl font-display font-bold bg-primary/10 text-primary">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                {isOwnProfile && (
                  <button
                    type="button"
                    onClick={() => setEditOpen(true)}
                    className="absolute bottom-0.5 right-0.5 w-7 h-7 rounded-full bg-card border border-border shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Change avatar"
                    data-ocid="profile.avatar.edit_button"
                  >
                    <Camera size={13} />
                  </button>
                )}
              </div>

              {/* Action button */}
              <div className="flex items-center gap-2 mt-14">
                {isOwnProfile ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={() => setEditOpen(true)}
                    data-ocid="profile.edit_profile.button"
                  >
                    <Edit2 size={14} />
                    Edit profile
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant={isFollowing ? "outline" : "default"}
                    className="gap-1.5 min-w-[110px]"
                    disabled={followPending}
                    onClick={handleFollowToggle}
                    data-ocid="profile.follow.button"
                  >
                    {followPending ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : isFollowing ? (
                      <>
                        <UserCheck size={14} /> Following
                      </>
                    ) : (
                      <>
                        <UserPlus size={14} /> Follow
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>

            {/* Name + bio */}
            <div className="space-y-1 mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display font-bold text-xl text-foreground leading-tight">
                  {displayName}
                </h1>
                {isOwnProfile && (
                  <Badge variant="secondary" className="text-xs">
                    You
                  </Badge>
                )}
              </div>
              {bio && (
                <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                  {bio}
                </p>
              )}
              {!bio && isOwnProfile && (
                <button
                  type="button"
                  onClick={() => setEditOpen(true)}
                  className="text-xs text-primary/70 hover:text-primary transition-colors flex items-center gap-1"
                  data-ocid="profile.add_bio.button"
                >
                  <MapPin size={11} /> Add a bio
                </button>
              )}
            </div>

            <Separator className="mb-4" />

            {/* Stats row */}
            <div className="flex gap-6" data-ocid="profile.stats.panel">
              <StatPill value={postCount} label="Posts" />
              <StatPill value={followerCount} label="Followers" />
              <StatPill value={followingCount} label="Following" />
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Posts Section ── */}
      {profile && (
        <section data-ocid="profile.posts.section">
          <h2 className="text-subheading text-foreground mb-3">Posts</h2>
          {postsLoading ? (
            <PostsSkeleton />
          ) : !posts || posts.length === 0 ? (
            <EmptyPosts isOwnProfile={isOwnProfile} />
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              data-ocid="profile.posts.list"
            >
              {posts.map((post, i) => (
                <PostCard key={String(post.id)} post={post} index={i} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* ── Edit Profile Dialog ── */}
      {isOwnProfile && (
        <EditProfileDialog
          open={editOpen}
          onClose={() => setEditOpen(false)}
          currentName={displayName}
          currentBio={bio}
        />
      )}
    </div>
  );
}
