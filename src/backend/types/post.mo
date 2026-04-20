import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  // Public (shared-safe) post type returned at the API boundary
  public type Post = {
    id : Common.PostId;
    author : Common.UserId;
    content : Text;
    image : ?Storage.ExternalBlob;
    createdAt : Common.Timestamp;
    likedBy : [Common.UserId];
    likeCount : Nat;
  };
};
