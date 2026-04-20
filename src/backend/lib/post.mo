import Map "mo:core/Map";
import Set "mo:core/Set";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Storage "mo:caffeineai-object-storage/Storage";
import Common "../types/common";
import PostTypes "../types/post";

module {
  public type PostsState = Map.Map<Common.PostId, PostInternal>;
  public type PostInternal = {
    id : Common.PostId;
    author : Common.UserId;
    content : Text;
    image : ?Storage.ExternalBlob;
    createdAt : Common.Timestamp;
    likedBy : Set.Set<Common.UserId>;
  };

  public func toPublic(internal : PostInternal) : PostTypes.Post {
    {
      id = internal.id;
      author = internal.author;
      content = internal.content;
      image = internal.image;
      createdAt = internal.createdAt;
      likedBy = internal.likedBy.toArray();
      likeCount = internal.likedBy.size();
    };
  };

  public func createPost(
    state : PostsState,
    nextId : Nat,
    caller : Common.UserId,
    content : Text,
    image : ?Storage.ExternalBlob,
  ) : PostInternal {
    let newPost : PostInternal = {
      id = nextId;
      author = caller;
      content = content;
      image = image;
      createdAt = Time.now();
      likedBy = Set.empty<Common.UserId>();
    };
    state.add(nextId, newPost);
    newPost;
  };

  public func getPost(state : PostsState, postId : Common.PostId) : ?PostTypes.Post {
    switch (state.get(postId)) {
      case (?internal) ?toPublic(internal);
      case null null;
    };
  };

  public func listPosts(state : PostsState) : [PostTypes.Post] {
    let all = state.values().map(func(p : PostInternal) : PostTypes.Post { toPublic(p) }).toArray();
    all.sort(func(a : PostTypes.Post, b : PostTypes.Post) : Order.Order {
      if (a.createdAt > b.createdAt) #less
      else if (a.createdAt < b.createdAt) #greater
      else #equal
    });
  };

  public func listPostsByUser(state : PostsState, userId : Common.UserId) : [PostTypes.Post] {
    let filtered = state.values()
      .filter(func(p : PostInternal) : Bool { p.author == userId })
      .map(func(p : PostInternal) : PostTypes.Post { toPublic(p) })
      .toArray();
    filtered.sort(func(a : PostTypes.Post, b : PostTypes.Post) : Order.Order {
      if (a.createdAt > b.createdAt) #less
      else if (a.createdAt < b.createdAt) #greater
      else #equal
    });
  };

  public func likePost(state : PostsState, postId : Common.PostId, caller : Common.UserId) : () {
    switch (state.get(postId)) {
      case (?post) {
        post.likedBy.add(caller);
      };
      case null {};
    };
  };

  public func unlikePost(state : PostsState, postId : Common.PostId, caller : Common.UserId) : () {
    switch (state.get(postId)) {
      case (?post) {
        post.likedBy.remove(caller);
      };
      case null {};
    };
  };
};
