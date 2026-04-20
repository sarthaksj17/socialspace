import type { backendInterface } from "../backend.d";
import { ExternalBlob, UserRole } from "../backend";

// Mock Principal-like object
const mockPrincipal = {
  toString: () => "aaaaa-aa",
  toText: () => "aaaaa-aa",
  toUint8Array: () => new Uint8Array(0),
  compareTo: () => 0,
  isAnonymous: () => false,
  _isPrincipal: true,
} as any;

const mockPrincipal2 = {
  toString: () => "bbbbb-bb",
  toText: () => "bbbbb-bb",
  toUint8Array: () => new Uint8Array(0),
  compareTo: () => 0,
  isAnonymous: () => false,
  _isPrincipal: true,
} as any;

const mockProfile1 = {
  id: mockPrincipal,
  displayName: "Alex Rivera",
  bio: "Designer & developer. Building cool things on the decentralized web.",
  avatar: undefined,
};

const mockProfile2 = {
  id: mockPrincipal2,
  displayName: "Jordan Lee",
  bio: "Coffee enthusiast & open-source contributor.",
  avatar: undefined,
};

const mockPost1 = {
  id: BigInt(1),
  author: mockPrincipal,
  content: "Just shipped a new feature! The decentralized social web is the future. Who else is building here? 🚀",
  image: undefined,
  createdAt: BigInt(Date.now() - 3_600_000) * BigInt(1_000_000),
  likedBy: [mockPrincipal2],
  likeCount: BigInt(12),
};

const mockPost2 = {
  id: BigInt(2),
  author: mockPrincipal2,
  content: "Morning coffee and some thoughts on Web3 UX. The key challenge is making complex tech feel simple. What's your take?",
  image: undefined,
  createdAt: BigInt(Date.now() - 7_200_000) * BigInt(1_000_000),
  likedBy: [],
  likeCount: BigInt(7),
};

export const mockBackend: backendInterface = {
  assignCallerUserRole: async () => undefined,
  createPost: async (content) => ({ ...mockPost1, content, id: BigInt(Date.now()) }),
  followUser: async () => undefined,
  getCallerUserProfile: async () => mockProfile1,
  getCallerUserRole: async () => UserRole.user,
  getFeed: async () => [mockPost1, mockPost2],
  getPost: async () => mockPost1,
  getPostsByUser: async () => [mockPost1],
  getSocialStats: async (userId) => ({
    userId,
    isFollowing: false,
    followerCount: BigInt(42),
    followingCount: BigInt(18),
  }),
  getUserProfile: async () => mockProfile2,
  isCallerAdmin: async () => false,
  likePost: async () => undefined,
  listUsers: async () => [mockProfile1, mockProfile2],
  saveCallerUserProfile: async () => undefined,
  unfollowUser: async () => undefined,
  unlikePost: async () => undefined,
};
