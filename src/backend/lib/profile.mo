import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Storage "mo:caffeineai-object-storage/Storage";
import Common "../types/common";
import ProfileTypes "../types/profile";

module {
  public type State = Map.Map<Common.UserId, ProfileTypes.UserProfileInternal>;

  public func toPublic(internal : ProfileTypes.UserProfileInternal) : ProfileTypes.UserProfile {
    {
      id = internal.id;
      displayName = internal.displayName;
      bio = internal.bio;
      avatar = internal.avatar;
    };
  };

  public func getProfile(state : State, userId : Common.UserId) : ?ProfileTypes.UserProfile {
    switch (state.get(userId)) {
      case (?internal) ?toPublic(internal);
      case null null;
    };
  };

  public func saveProfile(
    state : State,
    caller : Common.UserId,
    displayName : Text,
    bio : Text,
    avatar : ?Storage.ExternalBlob,
  ) : () {
    switch (state.get(caller)) {
      case (?existing) {
        existing.displayName := displayName;
        existing.bio := bio;
        existing.avatar := avatar;
      };
      case null {
        let newProfile : ProfileTypes.UserProfileInternal = {
          id = caller;
          var displayName = displayName;
          var bio = bio;
          var avatar = avatar;
        };
        state.add(caller, newProfile);
      };
    };
  };

  public func listUsers(state : State) : [ProfileTypes.UserProfile] {
    state.values().map(func(internal : ProfileTypes.UserProfileInternal) : ProfileTypes.UserProfile { toPublic(internal) }).toArray();
  };
};
