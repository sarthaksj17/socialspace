import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type UserProfileInternal = {
    id : Common.UserId;
    var displayName : Text;
    var bio : Text;
    var avatar : ?Storage.ExternalBlob;
  };

  public type UserProfile = {
    id : Common.UserId;
    displayName : Text;
    bio : Text;
    avatar : ?Storage.ExternalBlob;
  };
};
