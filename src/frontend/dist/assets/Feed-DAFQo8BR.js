import { c as createLucideIcon, u as useCurrentUser, r as reactExports, g as getAvatarUrl, j as jsxRuntimeExports, A as Avatar, a as AvatarImage, b as AvatarFallback, T as Textarea, B as Button, d as ue, E as ExternalBlob, e as getImageUrl, L as Link, f as formatTimestamp } from "./index-B5h5glH3.js";
import { u as useCreatePost, X, L as LoaderCircle, a as useFeed, b as useLikePost, H as Heart } from "./useFeed-DkHrOIZd.js";
import { B as Badge, S as Skeleton, m as motion } from "./proxy-DN3NFkg7.js";
import { A as AnimatePresence } from "./index-D2_mSu7-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z",
      key: "18jl4k"
    }
  ],
  ["path", { d: "M16 8 2 22", key: "vp34q" }],
  ["path", { d: "M17.5 15H9", key: "1oz8nu" }]
];
const Feather = createLucideIcon("feather", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
];
const ImagePlus = createLucideIcon("image-plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
const MAX_CHARS = 500;
const ACCEPTED_TYPES = "image/jpeg,image/png,image/webp,image/gif";
function ComposePost() {
  const { profile } = useCurrentUser();
  const { mutateAsync: createPost, isPending } = useCreatePost();
  const [content, setContent] = reactExports.useState("");
  const [imageFile, setImageFile] = reactExports.useState(null);
  const [imagePreview, setImagePreview] = reactExports.useState(null);
  const [isUploading, setIsUploading] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const displayName = (profile == null ? void 0 : profile.displayName) ?? "You";
  const initials = displayName.slice(0, 2).toUpperCase();
  const avatarUrl = getAvatarUrl((profile == null ? void 0 : profile.avatar) ?? null);
  const charsLeft = MAX_CHARS - content.length;
  const isOverLimit = charsLeft < 0;
  const isEmpty = content.trim().length === 0 && !imageFile;
  const isSubmitting = isPending || isUploading;
  function handleTextChange(e) {
    setContent(e.target.value);
  }
  function handleFileChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      ue.error("Only image files are supported.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      ue.error("Image must be under 10 MB.");
      return;
    }
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }
  function removeImage() {
    setImageFile(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
    }
  }
  function clearForm() {
    setContent("");
    removeImage();
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (isEmpty || isOverLimit || isSubmitting) return;
    try {
      let uploadedBlob = void 0;
      if (imageFile) {
        setIsUploading(true);
        const bytes = new Uint8Array(await imageFile.arrayBuffer());
        uploadedBlob = ExternalBlob.fromBytes(bytes);
        setIsUploading(false);
      }
      await createPost({ content: content.trim(), image: uploadedBlob });
      clearForm();
      ue.success("Post published!");
    } catch (err) {
      setIsUploading(false);
      ue.error("Failed to publish post. Please try again.");
      console.error(err);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "card-elevated rounded-xl p-4 flex flex-col gap-3",
      "data-ocid": "compose.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-9 h-9 shrink-0 mt-0.5", children: [
            avatarUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: avatarUrl, alt: displayName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-xs bg-primary/10 text-primary", children: initials })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-none mb-2", children: displayName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: content,
                onChange: handleTextChange,
                placeholder: "What's on your mind?",
                rows: 3,
                maxLength: MAX_CHARS + 50,
                disabled: isSubmitting,
                className: "resize-none border-0 bg-muted/50 focus-visible:ring-1 focus-visible:ring-ring placeholder:text-muted-foreground/60 text-sm leading-relaxed",
                "data-ocid": "compose.content.textarea"
              }
            )
          ] })
        ] }),
        imagePreview && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-lg overflow-hidden border border-border ml-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imagePreview,
              alt: "Preview",
              className: "w-full max-h-72 object-cover",
              "data-ocid": "compose.image_preview"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: removeImage,
              disabled: isSubmitting,
              "aria-label": "Remove image",
              className: "absolute top-2 right-2 w-7 h-7 rounded-full bg-foreground/70 hover:bg-foreground flex items-center justify-center text-background transition-colors",
              "data-ocid": "compose.remove_image.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pl-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                disabled: isSubmitting || !!imageFile,
                onClick: () => {
                  var _a;
                  return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                "aria-label": "Attach image",
                className: "h-8 w-8 p-0 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10",
                "data-ocid": "compose.attach_image.button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { size: 17 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileInputRef,
                type: "file",
                accept: ACCEPTED_TYPES,
                className: "sr-only",
                onChange: handleFileChange,
                "aria-label": "Upload image",
                "data-ocid": "compose.image.upload_button"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-xs tabular-nums ml-1 transition-colors ${isOverLimit ? "text-destructive font-semibold" : charsLeft <= 50 ? "text-accent-foreground/80" : "text-muted-foreground"}`,
                "aria-live": "polite",
                children: charsLeft
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              size: "sm",
              disabled: isEmpty || isOverLimit || isSubmitting,
              className: "gap-1.5 font-semibold px-4",
              "data-ocid": "compose.submit.primary_button",
              children: isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 15, className: "animate-spin" }),
                isUploading ? "Uploading…" : "Posting…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 15 }),
                "Post"
              ] })
            }
          )
        ] }),
        isEmpty && content.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-muted-foreground pl-12 -mt-1",
            "data-ocid": "compose.validation.error_state",
            children: "Write something or attach an image to post."
          }
        )
      ]
    }
  );
}
function PostCard({ post, currentUserId, index }) {
  const { mutate: likePost, isPending } = useLikePost();
  const authorId = post.author.toText();
  const isLiked = currentUserId ? post.likedBy.some((u) => u.toText() === currentUserId) : false;
  const likeCount = Number(post.likeCount);
  const imageUrl = getImageUrl(post.image);
  const initials = authorId.slice(0, 2).toUpperCase();
  function handleLike() {
    likePost({ postId: post.id, liked: isLiked });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.35,
        delay: index * 0.06,
        ease: [0.4, 0, 0.2, 1]
      },
      "data-ocid": `feed.item.${index + 1}`,
      className: "card-elevated rounded-2xl overflow-hidden hover:shadow-md transition-smooth group",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 pt-5 pb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: `/profile/${authorId}`,
              "data-ocid": `feed.author_link.${index + 1}`,
              className: "shrink-0",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-10 w-10 ring-2 ring-primary/10 transition-smooth group-hover:ring-primary/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: void 0, alt: authorId }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-semibold text-sm", children: initials })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: `/profile/${authorId}`,
                "data-ocid": `feed.display_name.${index + 1}`,
                className: "block font-semibold font-display text-foreground hover:text-primary transition-colors truncate leading-tight",
                children: [
                  authorId.slice(0, 8),
                  "…",
                  authorId.slice(-4)
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "time",
              {
                dateTime: new Date(
                  Number(post.createdAt / 1000000n)
                ).toISOString(),
                className: "text-xs text-muted-foreground",
                children: formatTimestamp(post.createdAt)
              }
            )
          ] })
        ] }),
        post.content && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-5 pb-3 text-sm text-foreground leading-relaxed whitespace-pre-wrap break-words", children: post.content }),
        imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full overflow-hidden bg-muted aspect-[16/9]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: imageUrl,
            alt: "Attached media",
            className: "w-full h-full object-cover transition-smooth group-hover:scale-[1.01]",
            loading: "lazy"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 px-4 py-3 border-t border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: handleLike,
              disabled: isPending || !currentUserId,
              "data-ocid": `feed.like_button.${index + 1}`,
              "aria-label": isLiked ? "Unlike post" : "Like post",
              className: `gap-2 rounded-full px-3 transition-smooth ${isLiked ? "text-accent hover:text-accent/80 hover:bg-accent/10" : "text-muted-foreground hover:text-accent hover:bg-accent/10"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Heart,
                  {
                    className: `h-4 w-4 transition-smooth ${isLiked ? "fill-accent text-accent" : ""}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium tabular-nums", children: likeCount })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "gap-2 rounded-full px-3 text-muted-foreground cursor-default",
              "aria-label": "Comment count",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: "0" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function PostSkeleton({ index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `feed.loading_state.${index + 1}`,
      className: "card-elevated rounded-2xl overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 pt-5 pb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-full shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-3 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-4/5" }),
          index % 2 === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-lg mt-3" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 px-4 py-3 border-t border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16 rounded-full" })
        ] })
      ]
    }
  );
}
function EmptyFeed() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.4 },
      "data-ocid": "feed.empty_state",
      className: "flex flex-col items-center justify-center py-20 px-6 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Feather, { className: "h-9 w-9 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-headline mb-2", children: "Nothing here yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs leading-relaxed mb-6", children: "Be the first to share something! Create a post and start the conversation." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-xs text-muted-foreground border-border/60",
            children: "Posts from people you follow will appear here"
          }
        )
      ]
    }
  );
}
function FeedPage() {
  const { data: feed, isLoading } = useFeed();
  const { profile } = useCurrentUser();
  const currentUserId = profile == null ? void 0 : profile.id.toText();
  const sortedFeed = reactExports.useMemo(() => {
    if (!feed) return [];
    return [...feed].sort((a, b) => Number(b.createdAt - a.createdAt));
  }, [feed]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "feed.page",
      className: "max-w-[640px] mx-auto px-4 py-6 space-y-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-headline", children: "Feed" }),
          !isLoading && sortedFeed.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "secondary",
              className: "text-xs font-medium",
              "data-ocid": "feed.post_count",
              children: [
                sortedFeed.length,
                " ",
                sortedFeed.length === 1 ? "post" : "posts"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ComposePost, {}),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "feed.loading_state", className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PostSkeleton, { index: 0 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PostSkeleton, { index: 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PostSkeleton, { index: 2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PostSkeleton, { index: 3 })
        ] }),
        !isLoading && sortedFeed.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyFeed, {}),
        !isLoading && sortedFeed.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: sortedFeed.map((post, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          PostCard,
          {
            post,
            currentUserId,
            index
          },
          post.id.toString()
        )) }) })
      ]
    }
  );
}
export {
  FeedPage as default
};
