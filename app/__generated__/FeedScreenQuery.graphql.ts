/* tslint:disable */
/* eslint-disable */
/* @relayHash 38caf0b30533e5513c5f38134c2a2f1c */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type FeedScreenQueryVariables = {};
export type FeedScreenQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"FeedList_viewer">;
    } | null;
};
export type FeedScreenQuery = {
    readonly response: FeedScreenQueryResponse;
    readonly variables: FeedScreenQueryVariables;
};



/*
query FeedScreenQuery {
  viewer {
    ...FeedList_viewer
    id
  }
}

fragment Avatar_user on User {
  avatar {
    url
    dominantColor
  }
}

fragment FeedList_viewer on User {
  id
  feed(first: 10) {
    edges {
      node {
        id
        targetType
        target {
          __typename
          ... on Listing {
            ...ListingItem_listing
          }
          ... on Node {
            id
          }
        }
        __typename
      }
      cursor
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}

fragment ListingItemActions_listing on Listing {
  id
  user {
    id
  }
  liked
  soldOut
}

fragment ListingItemDescription_listing on Listing {
  id
  title
  price {
    cents
    formatted
    free
  }
  compareAtPrice {
    cents
    formatted
    free
  }
  priceVaries
  currency
  description
  user {
    id
    username
  }
}

fragment ListingItemLikes_listing on Listing {
  id
  likesCount
  likes(first: 2) {
    nodes {
      id
      username
      ...Avatar_user
    }
  }
}

fragment ListingItemMedia_listing on Listing {
  id
  thumbs: media(variant: small) {
    url
    type
    position
  }
  media(variant: large) {
    url
    type
    position
  }
  liked
}

fragment ListingItemTopBar_listing on Listing {
  id
  user {
    id
    username
    ...Avatar_user
  }
  bookmarked
}

fragment ListingItem_listing on Listing {
  id
  media(variant: large) {
    url
    type
    position
  }
  ...ListingItemTopBar_listing
  ...ListingItemLikes_listing
  ...ListingItemMedia_listing
  ...ListingItemActions_listing
  ...ListingItemDescription_listing
}
*/

const node: ConcreteRequest = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v1 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 10
  }
],
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "__typename",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
},
v4 = [
  (v3/*: any*/),
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "type",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "position",
    "args": null,
    "storageKey": null
  }
],
v5 = [
  (v0/*: any*/),
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "username",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "avatar",
    "storageKey": null,
    "args": null,
    "concreteType": "Attachment",
    "plural": false,
    "selections": [
      (v3/*: any*/),
      {
        "kind": "ScalarField",
        "alias": null,
        "name": "dominantColor",
        "args": null,
        "storageKey": null
      }
    ]
  }
],
v6 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "cents",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "formatted",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "free",
    "args": null,
    "storageKey": null
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "FeedScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "FeedList_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "FeedScreenQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
        "selections": [
          (v0/*: any*/),
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "feed",
            "storageKey": "feed(first:10)",
            "args": (v1/*: any*/),
            "concreteType": "ActivityConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "edges",
                "storageKey": null,
                "args": null,
                "concreteType": "ActivityEdge",
                "plural": true,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "node",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Activity",
                    "plural": false,
                    "selections": [
                      (v0/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "targetType",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "target",
                        "storageKey": null,
                        "args": null,
                        "concreteType": null,
                        "plural": false,
                        "selections": [
                          (v2/*: any*/),
                          (v0/*: any*/),
                          {
                            "kind": "InlineFragment",
                            "type": "Listing",
                            "selections": [
                              {
                                "kind": "LinkedField",
                                "alias": null,
                                "name": "media",
                                "storageKey": "media(variant:\"large\")",
                                "args": [
                                  {
                                    "kind": "Literal",
                                    "name": "variant",
                                    "value": "large"
                                  }
                                ],
                                "concreteType": "Attachment",
                                "plural": true,
                                "selections": (v4/*: any*/)
                              },
                              {
                                "kind": "LinkedField",
                                "alias": null,
                                "name": "user",
                                "storageKey": null,
                                "args": null,
                                "concreteType": "User",
                                "plural": false,
                                "selections": (v5/*: any*/)
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "bookmarked",
                                "args": null,
                                "storageKey": null
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "likesCount",
                                "args": null,
                                "storageKey": null
                              },
                              {
                                "kind": "LinkedField",
                                "alias": null,
                                "name": "likes",
                                "storageKey": "likes(first:2)",
                                "args": [
                                  {
                                    "kind": "Literal",
                                    "name": "first",
                                    "value": 2
                                  }
                                ],
                                "concreteType": "UserConnection",
                                "plural": false,
                                "selections": [
                                  {
                                    "kind": "LinkedField",
                                    "alias": null,
                                    "name": "nodes",
                                    "storageKey": null,
                                    "args": null,
                                    "concreteType": "User",
                                    "plural": true,
                                    "selections": (v5/*: any*/)
                                  }
                                ]
                              },
                              {
                                "kind": "LinkedField",
                                "alias": "thumbs",
                                "name": "media",
                                "storageKey": "media(variant:\"small\")",
                                "args": [
                                  {
                                    "kind": "Literal",
                                    "name": "variant",
                                    "value": "small"
                                  }
                                ],
                                "concreteType": "Attachment",
                                "plural": true,
                                "selections": (v4/*: any*/)
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "liked",
                                "args": null,
                                "storageKey": null
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "soldOut",
                                "args": null,
                                "storageKey": null
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "title",
                                "args": null,
                                "storageKey": null
                              },
                              {
                                "kind": "LinkedField",
                                "alias": null,
                                "name": "price",
                                "storageKey": null,
                                "args": null,
                                "concreteType": "Money",
                                "plural": false,
                                "selections": (v6/*: any*/)
                              },
                              {
                                "kind": "LinkedField",
                                "alias": null,
                                "name": "compareAtPrice",
                                "storageKey": null,
                                "args": null,
                                "concreteType": "Money",
                                "plural": false,
                                "selections": (v6/*: any*/)
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "priceVaries",
                                "args": null,
                                "storageKey": null
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "currency",
                                "args": null,
                                "storageKey": null
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "description",
                                "args": null,
                                "storageKey": null
                              }
                            ]
                          }
                        ]
                      },
                      (v2/*: any*/)
                    ]
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "cursor",
                    "args": null,
                    "storageKey": null
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "pageInfo",
                "storageKey": null,
                "args": null,
                "concreteType": "PageInfo",
                "plural": false,
                "selections": [
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "endCursor",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "hasNextPage",
                    "args": null,
                    "storageKey": null
                  }
                ]
              }
            ]
          },
          {
            "kind": "LinkedHandle",
            "alias": null,
            "name": "feed",
            "args": (v1/*: any*/),
            "handle": "connection",
            "key": "FeedList_feed",
            "filters": null
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "FeedScreenQuery",
    "id": null,
    "text": "query FeedScreenQuery {\n  viewer {\n    ...FeedList_viewer\n    id\n  }\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment FeedList_viewer on User {\n  id\n  feed(first: 10) {\n    edges {\n      node {\n        id\n        targetType\n        target {\n          __typename\n          ... on Listing {\n            ...ListingItem_listing\n          }\n          ... on Node {\n            id\n          }\n        }\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment ListingItemActions_listing on Listing {\n  id\n  user {\n    id\n  }\n  liked\n  soldOut\n}\n\nfragment ListingItemDescription_listing on Listing {\n  id\n  title\n  price {\n    cents\n    formatted\n    free\n  }\n  compareAtPrice {\n    cents\n    formatted\n    free\n  }\n  priceVaries\n  currency\n  description\n  user {\n    id\n    username\n  }\n}\n\nfragment ListingItemLikes_listing on Listing {\n  id\n  likesCount\n  likes(first: 2) {\n    nodes {\n      id\n      username\n      ...Avatar_user\n    }\n  }\n}\n\nfragment ListingItemMedia_listing on Listing {\n  id\n  thumbs: media(variant: small) {\n    url\n    type\n    position\n  }\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  liked\n}\n\nfragment ListingItemTopBar_listing on Listing {\n  id\n  user {\n    id\n    username\n    ...Avatar_user\n  }\n  bookmarked\n}\n\nfragment ListingItem_listing on Listing {\n  id\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  ...ListingItemTopBar_listing\n  ...ListingItemLikes_listing\n  ...ListingItemMedia_listing\n  ...ListingItemActions_listing\n  ...ListingItemDescription_listing\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '74ac9d569b7879a17a0e136e2f51caf3';
export default node;
