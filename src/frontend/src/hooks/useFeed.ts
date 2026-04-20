import type { ExternalBlob } from "@/backend";
import { useBackendActor } from "@/hooks/useBackendActor";
import type { Post } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useFeed() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { isAuthenticated } = useInternetIdentity();

  return useQuery<Post[]>({
    queryKey: ["feed"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getFeed();
      return result as Post[];
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 30_000,
  });
}

export function usePostsByUser(userId: string | undefined) {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { isAuthenticated } = useInternetIdentity();

  return useQuery<Post[]>({
    queryKey: ["userPosts", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      const result = await actor.getPostsByUser(userId);
      return result as Post[];
    },
    enabled: !!actor && !actorFetching && isAuthenticated && !!userId,
    staleTime: 30_000,
  });
}

export function useCreatePost() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      content,
      image,
    }: {
      content: string;
      image?: ExternalBlob;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createPost(content, image ?? null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
  });
}

export function useLikePost() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      postId,
      liked,
    }: {
      postId: bigint;
      liked: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      if (liked) return actor.unlikePost(postId);
      return actor.likePost(postId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
  });
}
