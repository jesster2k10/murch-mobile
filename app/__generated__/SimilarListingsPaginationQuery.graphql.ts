/* tslint:disable */
/* eslint-disable */
/* @relayHash ef3bed84e1a6ac02d88c18806b84df4d */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type SimilarListingsPaginationQueryVariables = {
    listingId: string;
    count: number;
    cursor?: string | null;
};
export type SimilarListingsPaginationQueryResponse = {
    readonly listing: {
        readonly " $fragmentRefs": FragmentRefs<"SimilarListings_listing">;
    } | null;
};
export type SimilarListingsPaginationQuery = {
    readonly response: SimilarListingsPaginationQueryResponse;
    readonly variables: SimilarListingsPaginationQueryVariables;
};



/*
query SimilarListingsPaginationQuery(
  $listingId: ID!
  $count: Int!
  $cursor: String
) {
  listing: node(id: $listingId) {
    __typename
    ... on Listing {
      ...SimilarListings_listing_1G22uz
    }
    id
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

fragment SimilarListings_listing_1G22uz on Listing {
  similarListings(first: $count, after: $cursor) {
    edges {
      node {
        ...ListingCard_listing
        id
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
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "listingId",
    "type": "ID!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "count",
    "type": "Int!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "cursor",
    "type": "String",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "listingId"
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
  "name": "id",
  "args": null,
  "storageKey": null
},
v4 = [
  {
    "kind": "Variable",
    "name": "after",
    "variableName": "cursor"
  },
  {
    "kind": "Variable",
    "name": "first",
    "variableName": "count"
  }
],
v5 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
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
    "name": "SimilarListingsPaginationQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "listing",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "InlineFragment",
            "type": "Listing",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "SimilarListings_listing",
                "args": [
                  {
                    "kind": "Variable",
                    "name": "count",
                    "variableName": "count"
                  },
                  {
                    "kind": "Variable",
                    "name": "cursor",
                    "variableName": "cursor"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "SimilarListingsPaginationQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "listing",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          {
            "kind": "InlineFragment",
            "type": "Listing",
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "similarListings",
                "storageKey": null,
                "args": (v4/*: any*/),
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
                          (v3/*: any*/),
                          {
                            "kind": "LinkedField",
                            "alias": null,
                            "name": "media",
                            "storageKey": null,
                            "args": null,
                            "concreteType": "Attachment",
                            "plural": true,
                            "selections": (v5/*: any*/)
                          },
                          {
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
                            "selections": (v5/*: any*/)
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
                              (v3/*: any*/)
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
                "name": "similarListings",
                "args": (v4/*: any*/),
                "handle": "connection",
                "key": "SimilarListings_similarListings",
                "filters": null
              }
            ]
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "SimilarListingsPaginationQuery",
    "id": null,
    "text": "query SimilarListingsPaginationQuery(\n  $listingId: ID!\n  $count: Int!\n  $cursor: String\n) {\n  listing: node(id: $listingId) {\n    __typename\n    ... on Listing {\n      ...SimilarListings_listing_1G22uz\n    }\n    id\n  }\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price {\n    cents\n    formatted\n    free\n  }\n  compareAtPrice {\n    cents\n    formatted\n    free\n  }\n  priceVaries\n  currency\n  updatedAt\n  liked\n  user {\n    id\n  }\n}\n\nfragment SimilarListings_listing_1G22uz on Listing {\n  similarListings(first: $count, after: $cursor) {\n    edges {\n      node {\n        ...ListingCard_listing\n        id\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '49c56762133ddd45a7fd04404bf4d6e1';
export default node;
