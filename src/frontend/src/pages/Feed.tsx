import ComposePost from "@/components/ComposePost";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useFeed, useLikePost } from "@/hooks/useFeed";
import { formatTimestamp, getAvatarUrl, getImageUrl } from "@/types";
import type { Post } from "@/types";
import { Feather, Heart, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo } from "react";
import { Link } from "react-router-dom";

// ── Post Card ─────────────────────────────────────────────────────────────────

interface PostCardProps {
  post: Post;
  currentUserId: string | undefined;
  index: number;
}

function PostCard({ post, currentUserId, index }: PostCardProps) {
  const { mutate: likePost, isPending } = useLikePost();

  const authorId = post.author.toText();
  const isLiked = currentUserId
    ? post.likedBy.some((u) => u.toText() === currentUserId)
    : false;
  const likeCount = Number(post.likeCount);
  const imageUrl = getImageUrl(post.image);
  const initials = authorId.slice(0, 2).toUpperCase();

  function handleLike() {
    likePost({ postId: post.id, liked: isLiked });
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.06,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-ocid={`feed.item.${index + 1}`}
      className="card-elevated rounded-2xl overflow-hidden hover:shadow-md transition-smooth group"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-5 pb-3">
        <Link
          to={`/profile/${authorId}`}
          data-ocid={`feed.author_link.${index + 1}`}
          className="shrink-0"
        >
          <Avatar className="h-10 w-10 ring-2 ring-primary/10 transition-smooth group-hover:ring-primary/30">
            <AvatarImage src={undefined} alt={authorId} />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
              {initials}
            </AvatarFallback>
          </Avatar>
        </Link>

        <div className="flex-1 min-w-0">
          <Link
            to={`/profile/${authorId}`}
            data-ocid={`feed.display_name.${index + 1}`}
            className="block font-semibold font-display text-foreground hover:text-primary transition-colors truncate leading-tight"
          >
            {authorId.slice(0, 8)}…{authorId.slice(-4)}
          </Link>
          <time
            dateTime={new Date(
              Number(post.createdAt / 1_000_000n),
            ).toISOString()}
            className="text-xs text-muted-foreground"
          >
            {formatTimestamp(post.createdAt)}
          </time>
        </div>
      </div>

      {/* Content */}
      {post.content && (
        <p className="px-5 pb-3 text-sm text-foreground leading-relaxed whitespace-pre-wrap break-words">
          {post.content}
        </p>
      )}

      {/* Image */}
      {imageUrl && (
        <div className="w-full overflow-hidden bg-muted aspect-[16/9]">
          <img
            src={imageUrl}
            alt="Attached media"
            className="w-full h-full object-cover transition-smooth group-hover:scale-[1.01]"
            loading="lazy"
          />
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 px-4 py-3 border-t border-border/30">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          disabled={isPending || !currentUserId}
          data-ocid={`feed.like_button.${index + 1}`}
          aria-label={isLiked ? "Unlike post" : "Like post"}
          className={`gap-2 rounded-full px-3 transition-smooth ${
            isLiked
              ? "text-accent hover:text-accent/80 hover:bg-accent/10"
              : "text-muted-foreground hover:text-accent hover:bg-accent/10"
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-smooth ${isLiked ? "fill-accent text-accent" : ""}`}
          />
          <span className="text-xs font-medium tabular-nums">{likeCount}</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="gap-2 rounded-full px-3 text-muted-foreground cursor-default"
          aria-label="Comment count"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="text-xs font-medium">0</span>
        </Button>
      </div>
    </motion.article>
  );
}

// ── Skeleton Cards ─────────────────────────────────────────────────────────────

function PostSkeleton({ index }: { index: number }) {
  return (
    <div
      data-ocid={`feed.loading_state.${index + 1}`}
      className="card-elevated rounded-2xl overflow-hidden"
    >
      <div className="flex items-center gap-3 px-5 pt-5 pb-3">
        <Skeleton className="h-10 w-10 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <div className="px-5 pb-3 space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-4/5" />
        {index % 2 === 0 && (
          <Skeleton className="h-48 w-full rounded-lg mt-3" />
        )}
      </div>
      <div className="flex gap-2 px-4 py-3 border-t border-border/30">
        <Skeleton className="h-7 w-16 rounded-full" />
        <Skeleton className="h-7 w-16 rounded-full" />
      </div>
    </div>
  );
}

// ── Empty State ────────────────────────────────────────────────────────────────

function EmptyFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      data-ocid="feed.empty_state"
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
    >
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Feather className="h-9 w-9 text-primary" />
      </div>
      <h2 className="text-headline mb-2">Nothing here yet</h2>
      <p className="text-muted-foreground text-sm max-w-xs leading-relaxed mb-6">
        Be the first to share something! Create a post and start the
        conversation.
      </p>
      <Badge
        variant="outline"
        className="text-xs text-muted-foreground border-border/60"
      >
        Posts from people you follow will appear here
      </Badge>
    </motion.div>
  );
}

// ── FeedPage ───────────────────────────────────────────────────────────────────

export default function FeedPage() {
  const { data: feed, isLoading } = useFeed();
  const { profile } = useCurrentUser();

  const currentUserId = profile?.id.toText();

  const sortedFeed = useMemo(() => {
    if (!feed) return [];
    return [...feed].sort((a, b) => Number(b.createdAt - a.createdAt));
  }, [feed]);

  return (
    <div
      data-ocid="feed.page"
      className="max-w-[640px] mx-auto px-4 py-6 space-y-4"
    >
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-headline">Feed</h1>
        {!isLoading && sortedFeed.length > 0 && (
          <Badge
            variant="secondary"
            className="text-xs font-medium"
            data-ocid="feed.post_count"
          >
            {sortedFeed.length} {sortedFeed.length === 1 ? "post" : "posts"}
          </Badge>
        )}
      </div>

      {/* Compose */}
      <ComposePost />

      {/* Loading State */}
      {isLoading && (
        <div data-ocid="feed.loading_state" className="space-y-4">
          <PostSkeleton index={0} />
          <PostSkeleton index={1} />
          <PostSkeleton index={2} />
          <PostSkeleton index={3} />
        </div>
      )}

      {/* Empty State */}
      {!isLoading && sortedFeed.length === 0 && <EmptyFeed />}

      {/* Posts */}
      {!isLoading && sortedFeed.length > 0 && (
        <AnimatePresence>
          <div className="space-y-4">
            {sortedFeed.map((post, index) => (
              <PostCard
                key={post.id.toString()}
                post={post}
                currentUserId={currentUserId}
                index={index}
              />
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}
