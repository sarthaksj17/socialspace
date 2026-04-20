import Common "common";

module {
  public type FollowRelation = {
    follower : Common.UserId;
    followee : Common.UserId;
  };

  public type UserSocialStats = {
    userId : Common.UserId;
    followerCount : Nat;
    followingCount : Nat;
    isFollowing : Bool;
  };
};
