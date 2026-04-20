import type { ExternalBlob } from "@/backend";
import { useBackendActor } from "@/hooks/useBackendActor";
import type { UserProfile, UserSocialStats } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useUserProfile(userId: string | undefined) {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { isAuthenticated } = useInternetIdentity();

  return useQuery<UserProfile | null>({
    queryKey: ["userProfile", userId],
    queryFn: async () => {
      if (!actor || !userId) return null;
      const result = await actor.getUserProfile(userId);
      if (!result || result.__kind__ === "None") return null;
      return result.value as UserProfile;
    },
    enabled: !!actor && !actorFetching && isAuthenticated && !!userId,
    staleTime: 60_000,
  });
}

export function useListUsers() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { isAuthenticated } = useInternetIdentity();

  return useQuery<UserProfile[]>({
    queryKey: ["allUsers"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listUsers();
      return result as UserProfile[];
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 60_000,
  });
}

export function useSocialStats(userId: string | undefined) {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { isAuthenticated } = useInternetIdentity();

  return useQuery<UserSocialStats | null>({
    queryKey: ["socialStats", userId],
    queryFn: async () => {
      if (!actor || !userId) return null;
      const result = await actor.getSocialStats(userId);
      return result as UserSocialStats;
    },
    enabled: !!actor && !actorFetching && isAuthenticated && !!userId,
    staleTime: 30_000,
  });
}

export function useFollowUser() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      targetId,
      isFollowing,
    }: {
      targetId: string;
      isFollowing: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      if (isFollowing) return actor.unfollowUser(targetId);
      return actor.followUser(targetId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["socialStats"] });
      queryClient.invalidateQueries({ queryKey: ["allUsers"] });
    },
  });
}

export function useSaveProfile() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      displayName,
      bio,
      avatar,
    }: {
      displayName: string;
      bio: string;
      avatar?: ExternalBlob;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveCallerUserProfile(displayName, bio, avatar ?? null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}
