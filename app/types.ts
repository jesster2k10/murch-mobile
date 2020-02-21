export type Maybe<T> = T | null;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string,
  String: string,
  Boolean: boolean,
  Int: number,
  Float: number,
  Date: any,
};

export type Activity = Node & {
   __typename?: 'Activity',
  actor: User,
  createdAt?: Maybe<Scalars['Date']>,
  date: Scalars['Date'],
  id: Scalars['ID'],
  parent?: Maybe<ActivityTarget>,
  parentType?: Maybe<ActivityTargetEnum>,
  publicId: Scalars['ID'],
  target: ActivityTarget,
  targetType: ActivityTargetEnum,
  updatedAt?: Maybe<Scalars['Date']>,
  verb: ActivityVerbEnum,
};

export type ActivityConnection = {
   __typename?: 'ActivityConnection',
  edges?: Maybe<Array<Maybe<ActivityEdge>>>,
  nodes?: Maybe<Array<Maybe<Activity>>>,
  pageInfo: PageInfo,
};

export type ActivityEdge = {
   __typename?: 'ActivityEdge',
  cursor: Scalars['String'],
  node?: Maybe<Activity>,
};

export type ActivityTarget = Listing;

export enum ActivityTargetEnum {
  Listing = 'LISTING'
}

export enum ActivityVerbEnum {
  Created = 'CREATED'
}

export type Attachment = {
   __typename?: 'Attachment',
  position: Scalars['Int'],
  type: AttachmentContentTypeEnum,
  url: Scalars['String'],
};


export type AttachmentUrlArgs = {
  variant?: Maybe<AttachmentVariant>
};

export enum AttachmentContentTypeEnum {
  Image = 'IMAGE',
  Video = 'VIDEO',
  Unkown = 'UNKOWN'
}

export enum AttachmentVariant {
  Thumb = 'thumb',
  Small = 'small',
  Medium = 'medium',
  Large = 'large'
}

export type BookmarkListingInput = {
  listingId: Scalars['ID'],
  bookmarked: Scalars['Boolean'],
  clientMutationId?: Maybe<Scalars['String']>,
};

export type BookmarkListingPayload = {
   __typename?: 'BookmarkListingPayload',
  clientMutationId?: Maybe<Scalars['String']>,
  listing?: Maybe<Listing>,
};

export type Category = Node & {
   __typename?: 'Category',
  createdAt?: Maybe<Scalars['Date']>,
  handle: Scalars['String'],
  id: Scalars['ID'],
  listings?: Maybe<ListingConnection>,
  name: Scalars['String'],
  parentCategory?: Maybe<Category>,
  publicId: Scalars['ID'],
  subcategories?: Maybe<CategoryConnection>,
  updatedAt?: Maybe<Scalars['Date']>,
};


export type CategoryListingsArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type CategorySubcategoriesArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};

export type CategoryConnection = {
   __typename?: 'CategoryConnection',
  edges?: Maybe<Array<Maybe<CategoryEdge>>>,
  nodes?: Maybe<Array<Maybe<Category>>>,
  pageInfo: PageInfo,
};

export type CategoryEdge = {
   __typename?: 'CategoryEdge',
  cursor: Scalars['String'],
  node?: Maybe<Category>,
};

export type Chat = Node & {
   __typename?: 'Chat',
  createdAt?: Maybe<Scalars['Date']>,
  id: Scalars['ID'],
  lastMessage?: Maybe<ChatMessage>,
  listing: Listing,
  messages?: Maybe<ChatMessageConnection>,
  publicId: Scalars['ID'],
  receiver: User,
  sender: User,
  typing?: Maybe<Scalars['Boolean']>,
  updatedAt?: Maybe<Scalars['Date']>,
};


export type ChatMessagesArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};

export type ChatConnection = {
   __typename?: 'ChatConnection',
  edges?: Maybe<Array<Maybe<ChatEdge>>>,
  nodes?: Maybe<Array<Maybe<Chat>>>,
  pageInfo: PageInfo,
};

export type ChatEdge = {
   __typename?: 'ChatEdge',
  cursor: Scalars['String'],
  node?: Maybe<Chat>,
};

export type ChatMessage = Node & {
   __typename?: 'ChatMessage',
  chat: Chat,
  content: Scalars['String'],
  createdAt?: Maybe<Scalars['Date']>,
  id: Scalars['ID'],
  publicId: Scalars['ID'],
  read?: Maybe<Scalars['Boolean']>,
  sender: User,
  systemMessage: Scalars['Boolean'],
  updatedAt?: Maybe<Scalars['Date']>,
  uuid?: Maybe<Scalars['String']>,
};

export type ChatMessageConnection = {
   __typename?: 'ChatMessageConnection',
  edges?: Maybe<Array<Maybe<ChatMessageEdge>>>,
  nodes?: Maybe<Array<Maybe<ChatMessage>>>,
  pageInfo: PageInfo,
};

export type ChatMessageEdge = {
   __typename?: 'ChatMessageEdge',
  cursor: Scalars['String'],
  node?: Maybe<ChatMessage>,
};

export type Comment = Node & {
   __typename?: 'Comment',
  commentable?: Maybe<CommentableConnection>,
  comments?: Maybe<CommentConnection>,
  content: Scalars['String'],
  createdAt?: Maybe<Scalars['String']>,
  id: Scalars['ID'],
  publicId: Scalars['ID'],
  sender: User,
  updatedAt?: Maybe<Scalars['Date']>,
};


export type CommentCommentableArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type CommentCommentsArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};

export type Commentable = Listing | Comment;

export type CommentableConnection = {
   __typename?: 'CommentableConnection',
  edges?: Maybe<Array<Maybe<CommentableEdge>>>,
  nodes?: Maybe<Array<Maybe<Commentable>>>,
  pageInfo: PageInfo,
};

export type CommentableEdge = {
   __typename?: 'CommentableEdge',
  cursor: Scalars['String'],
  node?: Maybe<Commentable>,
};

export type CommentConnection = {
   __typename?: 'CommentConnection',
  edges?: Maybe<Array<Maybe<CommentEdge>>>,
  nodes?: Maybe<Array<Maybe<Comment>>>,
  pageInfo: PageInfo,
};

export type CommentEdge = {
   __typename?: 'CommentEdge',
  cursor: Scalars['String'],
  node?: Maybe<Comment>,
};

export type Country = Node & {
   __typename?: 'Country',
  code: Scalars['String'],
  createdAt?: Maybe<Scalars['Date']>,
  id: Scalars['ID'],
  name: Scalars['String'],
  publicId: Scalars['ID'],
  region: CountryRegion,
  updatedAt?: Maybe<Scalars['Date']>,
};

export enum CountryRegion {
  Europe = 'EUROPE',
  NorthAmerica = 'NORTH_AMERICA',
  SouthAmerica = 'SOUTH_AMERICA',
  RestOfWorld = 'REST_OF_WORLD',
  Oceania = 'OCEANIA',
  Asia = 'ASIA',
  Africa = 'AFRICA'
}

export enum Currency {
  Eur = 'EUR',
  Usd = 'USD',
  Nzd = 'NZD',
  Aud = 'AUD',
  Cad = 'CAD',
  Gbp = 'GBP'
}


export type LikeListingInput = {
  listingId: Scalars['ID'],
  liked: Scalars['Boolean'],
  clientMutationId?: Maybe<Scalars['String']>,
};

export type LikeListingPayload = {
   __typename?: 'LikeListingPayload',
  clientMutationId?: Maybe<Scalars['String']>,
  listing?: Maybe<Listing>,
};

export type Listing = Node & {
   __typename?: 'Listing',
  acceptsOffers: Scalars['Boolean'],
  bookmarked: Scalars['Boolean'],
  categories?: Maybe<Array<Category>>,
  comments?: Maybe<CommentConnection>,
  compareAtPrice?: Maybe<Scalars['Int']>,
  createdAt?: Maybe<Scalars['Date']>,
  currency: Currency,
  defaultVariant: ListingVariant,
  description: Scalars['String'],
  handle: Scalars['String'],
  id: Scalars['ID'],
  inventory: Scalars['Int'],
  liked: Scalars['Boolean'],
  likes?: Maybe<UserConnection>,
  likesCount?: Maybe<Scalars['Int']>,
  media: Array<Attachment>,
  offers?: Maybe<OfferConnection>,
  options?: Maybe<Array<ListingOption>>,
  price: Scalars['Int'],
  priceVaries: Scalars['Boolean'],
  publicId: Scalars['ID'],
  shop: Shop,
  soldOut: Scalars['Boolean'],
  tags?: Maybe<Array<Scalars['String']>>,
  title: Scalars['String'],
  updatedAt?: Maybe<Scalars['Date']>,
  user: User,
  variants: Array<ListingVariant>,
};


export type ListingCommentsArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type ListingLikesArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type ListingMediaArgs = {
  variant?: Maybe<AttachmentVariant>
};


export type ListingOffersArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};

export type ListingConnection = {
   __typename?: 'ListingConnection',
  edges?: Maybe<Array<Maybe<ListingEdge>>>,
  nodes?: Maybe<Array<Maybe<Listing>>>,
  pageInfo: PageInfo,
};

export type ListingEdge = {
   __typename?: 'ListingEdge',
  cursor: Scalars['String'],
  node?: Maybe<Listing>,
};

export type ListingOption = Node & {
   __typename?: 'ListingOption',
  createdAt?: Maybe<Scalars['Date']>,
  id: Scalars['ID'],
  name: Scalars['String'],
  position: Scalars['Int'],
  publicId: Scalars['ID'],
  slug: Scalars['String'],
  updatedAt?: Maybe<Scalars['Date']>,
  values: Array<Scalars['String']>,
};

export type ListingVariant = Node & {
   __typename?: 'ListingVariant',
  compareAtPrice?: Maybe<Scalars['Int']>,
  createdAt?: Maybe<Scalars['Date']>,
  grams: Scalars['Int'],
  id: Scalars['ID'],
  inventory?: Maybe<Scalars['Int']>,
  option1?: Maybe<Scalars['String']>,
  option2?: Maybe<Scalars['String']>,
  option3?: Maybe<Scalars['String']>,
  price: Scalars['Int'],
  publicId: Scalars['ID'],
  title: Scalars['String'],
  updatedAt?: Maybe<Scalars['Date']>,
};

export type Mutation = {
   __typename?: 'Mutation',
  bookmarkListing?: Maybe<BookmarkListingPayload>,
  likeListing?: Maybe<LikeListingPayload>,
};


export type MutationBookmarkListingArgs = {
  input: BookmarkListingInput
};


export type MutationLikeListingArgs = {
  input: LikeListingInput
};

export type Node = {
  id: Scalars['ID'],
};

export type Offer = Node & {
   __typename?: 'Offer',
  amount: Scalars['Int'],
  createdAt?: Maybe<Scalars['Date']>,
  expiry?: Maybe<Scalars['Date']>,
  id: Scalars['ID'],
  listing: Listing,
  publicId: Scalars['ID'],
  receiver?: Maybe<User>,
  sender: User,
  shippingRate?: Maybe<ShippingRate>,
  status: OfferStatus,
  updatedAt?: Maybe<Scalars['Date']>,
};

export type OfferConnection = {
   __typename?: 'OfferConnection',
  edges?: Maybe<Array<Maybe<OfferEdge>>>,
  nodes?: Maybe<Array<Maybe<Offer>>>,
  pageInfo: PageInfo,
};

export type OfferEdge = {
   __typename?: 'OfferEdge',
  cursor: Scalars['String'],
  node?: Maybe<Offer>,
};

export enum OfferStatus {
  Submitted = 'SUBMITTED',
  Rejected = 'REJECTED',
  Accepted = 'ACCEPTED',
  Withdrawn = 'WITHDRAWN'
}

export type PageInfo = {
   __typename?: 'PageInfo',
  endCursor?: Maybe<Scalars['String']>,
  hasNextPage: Scalars['Boolean'],
  hasPreviousPage: Scalars['Boolean'],
  startCursor?: Maybe<Scalars['String']>,
};

export type Query = {
   __typename?: 'Query',
  categories?: Maybe<CategoryConnection>,
  node?: Maybe<Node>,
  nodes: Array<Maybe<Node>>,
  viewer?: Maybe<User>,
};


export type QueryCategoriesArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type QueryNodeArgs = {
  id: Scalars['ID']
};


export type QueryNodesArgs = {
  ids: Array<Scalars['ID']>
};

export type ShippingRate = Node & {
   __typename?: 'ShippingRate',
  amount: Scalars['Int'],
  createdAt?: Maybe<Scalars['Date']>,
  currency: Currency,
  id: Scalars['ID'],
  maximumDays?: Maybe<Scalars['Int']>,
  minimumDays?: Maybe<Scalars['Int']>,
  name: Scalars['String'],
  publicId: Scalars['ID'],
  shippingZone: ShippingZone,
  tracking?: Maybe<Scalars['Int']>,
  updatedAt?: Maybe<Scalars['Date']>,
};

export type ShippingRateConnection = {
   __typename?: 'ShippingRateConnection',
  edges?: Maybe<Array<Maybe<ShippingRateEdge>>>,
  nodes?: Maybe<Array<Maybe<ShippingRate>>>,
  pageInfo: PageInfo,
};

export type ShippingRateEdge = {
   __typename?: 'ShippingRateEdge',
  cursor: Scalars['String'],
  node?: Maybe<ShippingRate>,
};

export type ShippingZone = Node & {
   __typename?: 'ShippingZone',
  countries?: Maybe<Array<Country>>,
  createdAt?: Maybe<Scalars['Date']>,
  id: Scalars['ID'],
  name?: Maybe<Scalars['String']>,
  publicId: Scalars['ID'],
  updatedAt?: Maybe<Scalars['Date']>,
};

export type Shop = Node & {
   __typename?: 'Shop',
  announcement?: Maybe<Scalars['String']>,
  createdAt?: Maybe<Scalars['Date']>,
  currency?: Maybe<Currency>,
  id: Scalars['ID'],
  listings: ListingConnection,
  policyAdditional?: Maybe<Scalars['String']>,
  policyRefunds?: Maybe<Scalars['String']>,
  policyShipping?: Maybe<Scalars['String']>,
  policyWelcome?: Maybe<Scalars['String']>,
  publicId: Scalars['ID'],
  updatedAt?: Maybe<Scalars['Date']>,
  user: User,
  vacationEnabled?: Maybe<Scalars['Boolean']>,
  vacationMessage?: Maybe<Scalars['String']>,
  vacationUntill?: Maybe<Scalars['Date']>,
};


export type ShopListingsArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};

export type User = Node & {
   __typename?: 'User',
  avatar?: Maybe<Scalars['String']>,
  bio?: Maybe<Scalars['String']>,
  chats?: Maybe<ChatConnection>,
  createdAt?: Maybe<Scalars['Date']>,
  dateOfBirth?: Maybe<Scalars['String']>,
  email?: Maybe<Scalars['String']>,
  exploreFeed?: Maybe<ListingConnection>,
  feed?: Maybe<ActivityConnection>,
  firstName?: Maybe<Scalars['String']>,
  followers?: Maybe<UserConnection>,
  followersCount?: Maybe<Scalars['Int']>,
  following?: Maybe<UserConnection>,
  followingCount?: Maybe<Scalars['Int']>,
  id: Scalars['ID'],
  isFollower?: Maybe<Scalars['Boolean']>,
  isFollowing?: Maybe<Scalars['Boolean']>,
  lastActive: Scalars['Date'],
  lastName?: Maybe<Scalars['String']>,
  listingBookmarks?: Maybe<ListingConnection>,
  listings?: Maybe<ListingConnection>,
  listingsCount?: Maybe<Scalars['Int']>,
  name?: Maybe<Scalars['String']>,
  publicId: Scalars['ID'],
  receivedOffers?: Maybe<OfferConnection>,
  sentOffers?: Maybe<OfferConnection>,
  shippingRates?: Maybe<ShippingRateConnection>,
  shop?: Maybe<Shop>,
  updatedAt?: Maybe<Scalars['Date']>,
  username?: Maybe<Scalars['String']>,
};


export type UserAvatarArgs = {
  variant?: Maybe<AttachmentVariant>
};


export type UserChatsArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserExploreFeedArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserFeedArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserFollowersArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserFollowingArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserListingBookmarksArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserListingsArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserReceivedOffersArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserSentOffersArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};


export type UserShippingRatesArgs = {
  after?: Maybe<Scalars['String']>,
  before?: Maybe<Scalars['String']>,
  first?: Maybe<Scalars['Int']>,
  last?: Maybe<Scalars['Int']>
};

export type UserConnection = {
   __typename?: 'UserConnection',
  edges?: Maybe<Array<Maybe<UserEdge>>>,
  nodes?: Maybe<Array<Maybe<User>>>,
  pageInfo: PageInfo,
};

export type UserEdge = {
   __typename?: 'UserEdge',
  cursor: Scalars['String'],
  node?: Maybe<User>,
};
