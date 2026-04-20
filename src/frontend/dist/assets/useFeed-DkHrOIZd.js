import { c as createLucideIcon, N as useBackendActor, H as useInternetIdentity, O as useQuery, Q as useQueryClient, S as useMutation } from "./index-B5h5glH3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function useFeed() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { isAuthenticated } = useInternetIdentity();
  return useQuery({
    queryKey: ["feed"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getFeed();
      return result;
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 3e4
  });
}
function usePostsByUser(userId) {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { isAuthenticated } = useInternetIdentity();
  return useQuery({
    queryKey: ["userPosts", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      const result = await actor.getPostsByUser(userId);
      return result;
    },
    enabled: !!actor && !actorFetching && isAuthenticated && !!userId,
    staleTime: 3e4
  });
}
function useCreatePost() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      content,
      image
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createPost(content, image ?? null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    }
  });
}
function useLikePost() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      postId,
      liked
    }) => {
      if (!actor) throw new Error("Actor not available");
      if (liked) return actor.unlikePost(postId);
      return actor.likePost(postId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    }
  });
}
export {
  Heart as H,
  LoaderCircle as L,
  X,
  useFeed as a,
  useLikePost as b,
  usePostsByUser as c,
  useCreatePost as u
};
