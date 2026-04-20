import Runtime "mo:core/Runtime";
import Storage "mo:caffeineai-object-storage/Storage";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import ProfileTypes "../types/profile";
import ProfileLib "../lib/profile";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : ProfileLib.State,
) {
  public query ({ caller }) func getCallerUserProfile() : async ?ProfileTypes.UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ProfileLib.getProfile(profiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(
    displayName : Text,
    bio : Text,
    avatar : ?Storage.ExternalBlob,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ProfileLib.saveProfile(profiles, caller, displayName, bio, avatar);
  };

  public query func getUserProfile(userId : Common.UserId) : async ?ProfileTypes.UserProfile {
    ProfileLib.getProfile(profiles, userId);
  };

  public query func listUsers() : async [ProfileTypes.UserProfile] {
    ProfileLib.listUsers(profiles);
  };
};
