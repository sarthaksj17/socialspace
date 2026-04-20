import { ExternalBlob } from "@/backend";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useCreatePost } from "@/hooks/useFeed";
import { getAvatarUrl } from "@/types";
import { ImagePlus, Loader2, Send, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const MAX_CHARS = 500;
const ACCEPTED_TYPES = "image/jpeg,image/png,image/webp,image/gif";

export default function ComposePost() {
  const { profile } = useCurrentUser();
  const { mutateAsync: createPost, isPending } = useCreatePost();

  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const displayName = profile?.displayName ?? "You";
  const initials = displayName.slice(0, 2).toUpperCase();
  const avatarUrl = getAvatarUrl(profile?.avatar ?? null);

  const charsLeft = MAX_CHARS - content.length;
  const isOverLimit = charsLeft < 0;
  const isEmpty = content.trim().length === 0 && !imageFile;
  const isSubmitting = isPending || isUploading;

  function handleTextChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are supported.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image must be under 10 MB.");
      return;
    }

    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    // reset file input so same file can be re-selected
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isEmpty || isOverLimit || isSubmitting) return;

    try {
      let uploadedBlob: ExternalBlob | undefined = undefined;
      if (imageFile) {
        setIsUploading(true);
        const bytes = new Uint8Array(await imageFile.arrayBuffer());
        uploadedBlob = ExternalBlob.fromBytes(bytes);
        setIsUploading(false);
      }

      await createPost({ content: content.trim(), image: uploadedBlob });
      clearForm();
      toast.success("Post published!");
    } catch (err) {
      setIsUploading(false);
      toast.error("Failed to publish post. Please try again.");
      console.error(err);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-elevated rounded-xl p-4 flex flex-col gap-3"
      data-ocid="compose.card"
    >
      {/* Author row */}
      <div className="flex items-start gap-3">
        <Avatar className="w-9 h-9 shrink-0 mt-0.5">
          {avatarUrl && <AvatarImage src={avatarUrl} alt={displayName} />}
          <AvatarFallback className="text-xs bg-primary/10 text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground leading-none mb-2">
            {displayName}
          </p>
          <Textarea
            value={content}
            onChange={handleTextChange}
            placeholder="What's on your mind?"
            rows={3}
            maxLength={MAX_CHARS + 50}
            disabled={isSubmitting}
            className="resize-none border-0 bg-muted/50 focus-visible:ring-1 focus-visible:ring-ring placeholder:text-muted-foreground/60 text-sm leading-relaxed"
            data-ocid="compose.content.textarea"
          />
        </div>
      </div>

      {/* Image preview */}
      {imagePreview && (
        <div className="relative rounded-lg overflow-hidden border border-border ml-12">
          <img
            src={imagePreview}
            alt="Preview"
            className="w-full max-h-72 object-cover"
            data-ocid="compose.image_preview"
          />
          <button
            type="button"
            onClick={removeImage}
            disabled={isSubmitting}
            aria-label="Remove image"
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-foreground/70 hover:bg-foreground flex items-center justify-center text-background transition-colors"
            data-ocid="compose.remove_image.button"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Actions row */}
      <div className="flex items-center justify-between pl-12">
        <div className="flex items-center gap-1">
          {/* Image upload trigger */}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isSubmitting || !!imageFile}
            onClick={() => fileInputRef.current?.click()}
            aria-label="Attach image"
            className="h-8 w-8 p-0 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10"
            data-ocid="compose.attach_image.button"
          >
            <ImagePlus size={17} />
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_TYPES}
            className="sr-only"
            onChange={handleFileChange}
            aria-label="Upload image"
            data-ocid="compose.image.upload_button"
          />

          {/* Character counter */}
          <span
            className={`text-xs tabular-nums ml-1 transition-colors ${
              isOverLimit
                ? "text-destructive font-semibold"
                : charsLeft <= 50
                  ? "text-accent-foreground/80"
                  : "text-muted-foreground"
            }`}
            aria-live="polite"
          >
            {charsLeft}
          </span>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          size="sm"
          disabled={isEmpty || isOverLimit || isSubmitting}
          className="gap-1.5 font-semibold px-4"
          data-ocid="compose.submit.primary_button"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              {isUploading ? "Uploading…" : "Posting…"}
            </>
          ) : (
            <>
              <Send size={15} />
              Post
            </>
          )}
        </Button>
      </div>

      {/* Validation hint */}
      {isEmpty && content.length === 0 && (
        <p
          className="text-xs text-muted-foreground pl-12 -mt-1"
          data-ocid="compose.validation.error_state"
        >
          Write something or attach an image to post.
        </p>
      )}
    </form>
  );
}
