import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import ProfileTypes "types/profile";
import PostLib "lib/post";
import SocialLib "lib/social";
import ProfileMixin "mixins/profile-api";
import PostMixin "mixins/post-api";
import SocialMixin "mixins/social-api";

actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage
  include MixinObjectStorage();

  // Profile state
  let profiles = Map.empty<Principal, ProfileTypes.UserProfileInternal>();

  // Post state
  let posts : PostLib.PostsState = Map.empty();

  // Social graph state
  let followers : SocialLib.FollowersState = Map.empty();
  let following : SocialLib.FollowingState = Map.empty();

  // Mixin includes
  include ProfileMixin(accessControlState, profiles);
  include PostMixin(accessControlState, posts);
  include SocialMixin(accessControlState, followers, following);
};
