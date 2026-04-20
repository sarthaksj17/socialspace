import Map "mo:core/Map";
import Set "mo:core/Set";
import Common "../types/common";
import SocialTypes "../types/social";

module {
  // followers: Map<followee, Set<follower>>
  public type FollowersState = Map.Map<Common.UserId, Set.Set<Common.UserId>>;
  // following: Map<follower, Set<followee>>
  public type FollowingState = Map.Map<Common.UserId, Set.Set<Common.UserId>>;

  public func follow(
    followers : FollowersState,
    following : FollowingState,
    caller : Common.UserId,
    target : Common.UserId,
  ) : () {
    // Add to followers[target]
    switch (followers.get(target)) {
      case (?followerSet) {
        followerSet.add(caller);
      };
      case null {
        let s = Set.empty<Common.UserId>();
        s.add(caller);
        followers.add(target, s);
      };
    };
    // Add to following[caller]
    switch (following.get(caller)) {
      case (?followingSet) {
        followingSet.add(target);
      };
      case null {
        let s = Set.empty<Common.UserId>();
        s.add(target);
        following.add(caller, s);
      };
    };
  };

  public func unfollow(
    followers : FollowersState,
    following : FollowingState,
    caller : Common.UserId,
    target : Common.UserId,
  ) : () {
    switch (followers.get(target)) {
      case (?followerSet) {
        followerSet.remove(caller);
      };
      case null {};
    };
    switch (following.get(caller)) {
      case (?followingSet) {
        followingSet.remove(target);
      };
      case null {};
    };
  };

  public func getFollowerCount(followers : FollowersState, userId : Common.UserId) : Nat {
    switch (followers.get(userId)) {
      case (?s) s.size();
      case null 0;
    };
  };

  public func getFollowingCount(following : FollowingState, userId : Common.UserId) : Nat {
    switch (following.get(userId)) {
      case (?s) s.size();
      case null 0;
    };
  };

  public func isFollowing(
    following : FollowingState,
    caller : Common.UserId,
    target : Common.UserId,
  ) : Bool {
    switch (following.get(caller)) {
      case (?s) s.contains(target);
      case null false;
    };
  };

  public func getSocialStats(
    followers : FollowersState,
    following : FollowingState,
    caller : Common.UserId,
    userId : Common.UserId,
  ) : SocialTypes.UserSocialStats {
    {
      userId = userId;
      followerCount = getFollowerCount(followers, userId);
      followingCount = getFollowingCount(following, userId);
      isFollowing = isFollowing(following, caller, userId);
    };
  };
};
