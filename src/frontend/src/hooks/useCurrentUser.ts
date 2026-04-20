import { useBackendActor } from "@/hooks/useBackendActor";
import type { UserProfile } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useCurrentUser() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { isAuthenticated } = useInternetIdentity();

  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.getCallerUserProfile();
      if (!result || result.__kind__ === "None") return null;
      return result.value as UserProfile;
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    retry: false,
    staleTime: 60_000,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
    profile: query.data ?? null,
    hasProfile: query.data !== null && query.data !== undefined,
  };
}
