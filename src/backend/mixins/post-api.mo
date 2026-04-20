import Runtime "mo:core/Runtime";
import Storage "mo:caffeineai-object-storage/Storage";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import PostTypes "../types/post";
import PostLib "../lib/post";

mixin (
  accessControlState : AccessControl.AccessControlState,
  posts : PostLib.PostsState,
) {
  var nextPostId : Nat = 0;

  public shared ({ caller }) func createPost(
    content : Text,
    image : ?Storage.ExternalBlob,
  ) : async PostTypes.Post {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let id = nextPostId;
    nextPostId += 1;
    let internal = PostLib.createPost(posts, id, caller, content, image);
    PostLib.toPublic(internal);
  };

  public query func getPost(postId : Common.PostId) : async ?PostTypes.Post {
    PostLib.getPost(posts, postId);
  };

  public query func getFeed() : async [PostTypes.Post] {
    PostLib.listPosts(posts);
  };

  public query func getPostsByUser(userId : Common.UserId) : async [PostTypes.Post] {
    PostLib.listPostsByUser(posts, userId);
  };

  public shared ({ caller }) func likePost(postId : Common.PostId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PostLib.likePost(posts, postId, caller);
  };

  public shared ({ caller }) func unlikePost(postId : Common.PostId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PostLib.unlikePost(posts, postId, caller);
  };
};
