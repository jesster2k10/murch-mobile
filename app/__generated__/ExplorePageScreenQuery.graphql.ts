/* tslint:disable */
/* eslint-disable */
/* @relayHash e468e00c38f1cc2f6fadde0e0e32c25a */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ExplorePageScreenQueryVariables = {
    categoryId: string;
};
export type ExplorePageScreenQueryResponse = {
    readonly category: {
        readonly " $fragmentRefs": FragmentRefs<"ExplorePageList_category">;
    } | null;
};
export type ExplorePageScreenQuery = {
    readonly response: ExplorePageScreenQueryResponse;
    readonly variables: ExplorePageScreenQueryVariables;
};



/*
query ExplorePageScreenQuery(
  $categoryId: ID!
) {
  category: node(id: $categoryId) {
    __typename
    ... on Category {
      ...ExplorePageList_category
    }
    id
  }
}

fragment ExplorePageList_category on Category {
  listings(first: 20) {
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
  subcategories(first: 100) {
    nodes {
      id
      name
    }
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
  price
  compareAtPrice
  priceVaries
  currency
  updatedAt
  liked
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "categoryId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "categoryId"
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
    "kind": "Literal",
    "name": "first",
    "value": 20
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
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "ExplorePageScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "category",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "InlineFragment",
            "type": "Category",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "ExplorePageList_category",
                "args": null
              }
            ]
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "ExplorePageScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "category",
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
            "type": "Category",
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "listings",
                "storageKey": "listings(first:20)",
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
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "price",
                            "args": null,
                            "storageKey": null
                          },
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "compareAtPrice",
                            "args": null,
                            "storageKey": null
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
                "name": "listings",
                "args": (v4/*: any*/),
                "handle": "connection",
                "key": "ExplorePageList_listings",
                "filters": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "subcategories",
                "storageKey": "subcategories(first:100)",
                "args": [
                  {
                    "kind": "Literal",
                    "name": "first",
                    "value": 100
                  }
                ],
                "concreteType": "CategoryConnection",
                "plural": false,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "nodes",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Category",
                    "plural": true,
                    "selections": [
                      (v3/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "name",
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
  "params": {
    "operationKind": "query",
    "name": "ExplorePageScreenQuery",
    "id": null,
    "text": "query ExplorePageScreenQuery(\n  $categoryId: ID!\n) {\n  category: node(id: $categoryId) {\n    __typename\n    ... on Category {\n      ...ExplorePageList_category\n    }\n    id\n  }\n}\n\nfragment ExplorePageList_category on Category {\n  listings(first: 20) {\n    edges {\n      node {\n        ...ListingCard_listing\n        id\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n  subcategories(first: 100) {\n    nodes {\n      id\n      name\n    }\n  }\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price\n  compareAtPrice\n  priceVaries\n  currency\n  updatedAt\n  liked\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '00a6873763f531cd330693e8aa5233a9';
export default node;
