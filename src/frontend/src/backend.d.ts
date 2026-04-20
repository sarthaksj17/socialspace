import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type UserId = Principal;
export type Timestamp = bigint;
export type PostId = bigint;
export interface Post {
    id: PostId;
    likeCount: bigint;
    content: string;
    createdAt: Timestamp;
    likedBy: Array<UserId>;
    author: UserId;
    image?: ExternalBlob;
}
export interface UserSocialStats {
    userId: UserId;
    isFollowing: boolean;
    followerCount: bigint;
    followingCount: bigint;
}
export interface UserProfile {
    id: UserId;
    bio: string;
    displayName: string;
    avatar?: ExternalBlob;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createPost(content: string, image: ExternalBlob | null): Promise<Post>;
    followUser(target: UserId): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFeed(): Promise<Array<Post>>;
    getPost(postId: PostId): Promise<Post | null>;
    getPostsByUser(userId: UserId): Promise<Array<Post>>;
    getSocialStats(userId: UserId): Promise<UserSocialStats>;
    getUserProfile(userId: UserId): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    likePost(postId: PostId): Promise<void>;
    listUsers(): Promise<Array<UserProfile>>;
    saveCallerUserProfile(displayName: string, bio: string, avatar: ExternalBlob | null): Promise<void>;
    unfollowUser(target: UserId): Promise<void>;
    unlikePost(postId: PostId): Promise<void>;
}
