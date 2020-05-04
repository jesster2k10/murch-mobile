/* tslint:disable */
/* eslint-disable */
/* @relayHash bf83b896db14482e97d85bfd999ada68 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ExploreScreenQueryVariables = {
    signedIn: boolean;
};
export type ExploreScreenQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"RecommendedUsers_viewer">;
    } | null;
    readonly " $fragmentRefs": FragmentRefs<"PublicExplore_query">;
};
export type ExploreScreenQuery = {
    readonly response: ExploreScreenQueryResponse;
    readonly variables: ExploreScreenQueryVariables;
};



/*
query ExploreScreenQuery(
  $signedIn: Boolean!
) {
  viewer {
    ...RecommendedUsers_viewer @include(if: $signedIn)
    id
  }
  ...PublicExplore_query @skip(if: $signedIn)
}

fragment Avatar_user on User {
  avatar {
    url
    dominantColor
  }
}

fragment ListingCard_listing on Listing {
  id
  media {
    url
  }
  thumbnails: media(variant: small) {
    url
  }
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
  updatedAt
  liked
  user {
    id
  }
}

fragment ListingGridItem_listing on Listing {
  id
  media(variant: large) {
    url
  }
  thumbnails: media(variant: small) {
    url
  }
}

fragment PublicExplore_query on Query {
  listings(first: 20) {
    edges {
      node {
        id
        ...ListingCard_listing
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

fragment RecommendedUsers_viewer on User {
  id
  recommendedUsers {
    nodes {
      id
      ...UserCard_user
    }
  }
}

fragment UserCard_user on User {
  id
  name
  username
  listings(first: 6) {
    nodes {
      id
      ...ListingGridItem_listing
    }
  }
  ...Avatar_user
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "signedIn",
    "type": "Boolean!",
    "defaultValue": null
  }
],
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
},
v3 = [
  (v2/*: any*/)
],
v4 = {
  "kind": "LinkedField",
  "alias": "thumbnails",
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
  "selections": (v3/*: any*/)
},
v5 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 20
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
    "name": "ExploreScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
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
            "kind": "Condition",
            "passingValue": true,
            "condition": "signedIn",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "RecommendedUsers_viewer",
                "args": null
              }
            ]
          }
        ]
      },
      {
        "kind": "Condition",
        "passingValue": false,
        "condition": "signedIn",
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "PublicExplore_query",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "ExploreScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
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
          (v1/*: any*/),
          {
            "kind": "Condition",
            "passingValue": true,
            "condition": "signedIn",
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "recommendedUsers",
                "storageKey": null,
                "args": null,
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
                    "selections": [
                      (v1/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "name",
                        "args": null,
                        "storageKey": null
                      },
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
                        "name": "listings",
                        "storageKey": "listings(first:6)",
                        "args": [
                          {
                            "kind": "Literal",
                            "name": "first",
                            "value": 6
                          }
                        ],
                        "concreteType": "ListingConnection",
                        "plural": false,
                        "selections": [
                          {
                            "kind": "LinkedField",
                            "alias": null,
                            "name": "nodes",
                            "storageKey": null,
                            "args": null,
                            "concreteType": "Listing",
                            "plural": true,
                            "selections": [
                              (v1/*: any*/),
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
                                "selections": (v3/*: any*/)
                              },
                              (v4/*: any*/)
                            ]
                          }
                        ]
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
                          (v2/*: any*/),
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "dominantColor",
                            "args": null,
                            "storageKey": null
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "kind": "Condition",
        "passingValue": false,
        "condition": "signedIn",
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "listings",
            "storageKey": "listings(first:20)",
            "args": (v5/*: any*/),
            "concreteType": "ListingConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "edges",
                "storageKey": null,
                "args": null,
                "concreteType": "ListingEdge",
                "plural": true,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "node",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Listing",
                    "plural": false,
                    "selections": [
                      (v1/*: any*/),
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "media",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "Attachment",
                        "plural": true,
                        "selections": (v3/*: any*/)
                      },
                      (v4/*: any*/),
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
                        "name": "updatedAt",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "liked",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "user",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "User",
                        "plural": false,
                        "selections": [
                          (v1/*: any*/)
                        ]
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "__typename",
                        "args": null,
                        "storageKey": null
                      }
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
            "name": "listings",
            "args": (v5/*: any*/),
            "handle": "connection",
            "key": "PublicExplore_listings",
            "filters": null
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "ExploreScreenQuery",
    "id": null,
    "text": "query ExploreScreenQuery(\n  $signedIn: Boolean!\n) {\n  viewer {\n    ...RecommendedUsers_viewer @include(if: $signedIn)\n    id\n  }\n  ...PublicExplore_query @skip(if: $signedIn)\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price {\n    cents\n    formatted\n    free\n  }\n  compareAtPrice {\n    cents\n    formatted\n    free\n  }\n  priceVaries\n  currency\n  updatedAt\n  liked\n  user {\n    id\n  }\n}\n\nfragment ListingGridItem_listing on Listing {\n  id\n  media(variant: large) {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n}\n\nfragment PublicExplore_query on Query {\n  listings(first: 20) {\n    edges {\n      node {\n        id\n        ...ListingCard_listing\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment RecommendedUsers_viewer on User {\n  id\n  recommendedUsers {\n    nodes {\n      id\n      ...UserCard_user\n    }\n  }\n}\n\nfragment UserCard_user on User {\n  id\n  name\n  username\n  listings(first: 6) {\n    nodes {\n      id\n      ...ListingGridItem_listing\n    }\n  }\n  ...Avatar_user\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'd38f1ce384869a4c5f8c901137309930';
export default node;
