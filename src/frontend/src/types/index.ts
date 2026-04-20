import type { ExternalBlob } from "@/backend";
import type { Principal } from "@icp-sdk/core/principal";

export type UserId = Principal;
export type PostId = bigint;

/** BackendActor defines the expected runtime shape of the backend canister methods. */
export interface BackendActor {
  getCallerUserProfile(): Promise<
    { __kind__: "Some"; value: UserProfile } | { __kind__: "None" }
  >;
  getUserProfile(
    userId: string,
  ): Promise<{ __kind__: "Some"; value: UserProfile } | { __kind__: "None" }>;
  saveCallerUserProfile(
    displayName: string,
    bio: string,
    avatar: ExternalBlob | null,
  ): Promise<void>;
  listUsers(): Promise<UserProfile[]>;
  getFeed(): Promise<Post[]>;
  getPostsByUser(userId: string): Promise<Post[]>;
  createPost(content: string, image: ExternalBlob | null): Promise<Post>;
  likePost(postId: PostId): Promise<void>;
  unlikePost(postId: PostId): Promise<void>;
  getSocialStats(userId: string): Promise<UserSocialStats>;
  followUser(userId: string): Promise<void>;
  unfollowUser(userId: string): Promise<void>;
}

export interface UserProfile {
  id: UserId;
  displayName: string;
  bio: string;
  avatar: ExternalBlob | null;
}

export interface Post {
  id: PostId;
  author: UserId;
  content: string;
  image: ExternalBlob | null;
  createdAt: bigint;
  likedBy: UserId[];
  likeCount: bigint;
}

export interface UserSocialStats {
  userId: UserId;
  followerCount: bigint;
  followingCount: bigint;
  isFollowing: boolean;
}

/** Utility: format a bigint timestamp (nanoseconds) to a readable date string */
export function formatTimestamp(ns: bigint): string {
  const ms = Number(ns / 1_000_000n);
  const date = new Date(ms);
  const now = Date.now();
  const diff = now - ms;

  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Utility: get avatar URL or undefined */
export function getAvatarUrl(avatar: ExternalBlob | null): string | undefined {
  return avatar ? avatar.getDirectURL() : undefined;
}

/** Utility: get post image URL or undefined */
export function getImageUrl(image: ExternalBlob | null): string | undefined {
  return image ? image.getDirectURL() : undefined;
}
