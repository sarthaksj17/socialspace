import { c as createLucideIcon, r as reactExports, h as useListUsers, u as useCurrentUser, j as jsxRuntimeExports, I as Input, i as useNavigate, k as useSocialStats, l as useFollowUser, g as getAvatarUrl, A as Avatar, a as AvatarImage, b as AvatarFallback, B as Button } from "./index-B5h5glH3.js";
import { m as motion, S as Skeleton, B as Badge } from "./proxy-DN3NFkg7.js";
import { A as AnimatePresence } from "./index-D2_mSu7-.js";
import { U as UserCheck, a as UserPlus } from "./user-plus-CiifN1Jg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
function UserCard({
  user,
  currentUserId,
  index
}) {
  const navigate = useNavigate();
  const { data: stats } = useSocialStats(user.id.toText());
  const { mutate: toggleFollow, isPending } = useFollowUser();
  const isOwnCard = currentUserId === user.id.toText();
  const isFollowing = (stats == null ? void 0 : stats.isFollowing) ?? false;
  const avatarUrl = getAvatarUrl(user.avatar);
  const initials = user.displayName.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  function handleFollow(e) {
    e.stopPropagation();
    toggleFollow({ targetId: user.id.toText(), isFollowing });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, delay: index * 0.05 },
      className: "card-elevated rounded-xl p-5 flex flex-col gap-4 cursor-pointer hover:shadow-md transition-smooth group",
      onClick: () => navigate(`/profile/${user.id.toText()}`),
      "data-ocid": `discover.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-14 h-14 shrink-0 ring-2 ring-border/30 group-hover:ring-primary/40 transition-smooth", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: avatarUrl, alt: user.displayName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-display font-semibold text-base", children: initials })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground truncate leading-tight", children: user.displayName }),
            stats && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-1 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs px-1.5 py-0", children: [
                Number(stats.followerCount),
                " followers"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs px-1.5 py-0", children: [
                Number(stats.followingCount),
                " following"
              ] })
            ] })
          ] })
        ] }),
        user.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-body-sm text-muted-foreground line-clamp-2 text-sm leading-relaxed", children: user.bio }),
        !isOwnCard && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: isFollowing ? "outline" : "default",
            disabled: isPending,
            onClick: handleFollow,
            className: isFollowing ? "border-accent text-accent hover:bg-accent/10 hover:text-accent transition-smooth" : "transition-smooth",
            "data-ocid": `discover.${isFollowing ? "unfollow" : "follow"}_button.${index + 1}`,
            children: isFollowing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-4 h-4 mr-1.5" }),
              "Following"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4 mr-1.5" }),
              "Follow"
            ] })
          }
        )
      ]
    }
  );
}
function DiscoverSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: ["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-elevated rounded-xl p-5 flex flex-col gap-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-14 h-14 rounded-full shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24 rounded-md" })
      ]
    },
    k
  )) });
}
function EmptyState({ query }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      className: "flex flex-col items-center justify-center py-24 gap-4 text-center",
      "data-ocid": "discover.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-8 h-8 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-lg text-foreground", children: query ? "No users found" : "No users yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-body-sm text-muted-foreground mt-1", children: query ? `No one matches "${query}". Try a different name.` : "Be the first to join and set up your profile." })
        ] })
      ]
    }
  );
}
function DiscoverPage() {
  const [search, setSearch] = reactExports.useState("");
  const { data: users = [], isLoading } = useListUsers();
  const { profile: currentProfile } = useCurrentUser();
  const currentUserId = currentProfile == null ? void 0 : currentProfile.id.toText();
  const filtered = reactExports.useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.displayName.toLowerCase().includes(q));
  }, [users, search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 py-8 space-y-8",
      "data-ocid": "discover.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            className: "space-y-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-headline", children: "Discover People" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-body-sm text-muted-foreground", children: "Find and follow interesting people in the community." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3, delay: 0.1 },
            className: "relative max-w-md",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  placeholder: "Search by name…",
                  className: "pl-9",
                  "data-ocid": "discover.search_input"
                }
              )
            ]
          }
        ),
        !isLoading && users.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "text-sm text-muted-foreground",
            children: filtered.length === users.length ? `${users.length} ${users.length === 1 ? "person" : "people"}` : `${filtered.length} of ${users.length} people`
          },
          filtered.length
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(DiscoverSkeleton, {}) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { query: search }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: filtered.map((user, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          UserCard,
          {
            user,
            currentUserId,
            index: i
          },
          user.id.toText()
        )) }) })
      ]
    }
  );
}
export {
  DiscoverPage as default
};
