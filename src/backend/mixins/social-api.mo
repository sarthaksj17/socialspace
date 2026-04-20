import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import SocialTypes "../types/social";
import SocialLib "../lib/social";

mixin (
  accessControlState : AccessControl.AccessControlState,
  followers : SocialLib.FollowersState,
  following : SocialLib.FollowingState,
) {
  public shared ({ caller }) func followUser(target : Common.UserId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SocialLib.follow(followers, following, caller, target);
  };

  public shared ({ caller }) func unfollowUser(target : Common.UserId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SocialLib.unfollow(followers, following, caller, target);
  };

  public query ({ caller }) func getSocialStats(userId : Common.UserId) : async SocialTypes.UserSocialStats {
    SocialLib.getSocialStats(followers, following, caller, userId);
  };
};
