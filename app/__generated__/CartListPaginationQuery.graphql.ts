/* tslint:disable */
/* eslint-disable */
/* @relayHash 3ff36d8ee60a5938c874fe930f152bab */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CartListPaginationQueryVariables = {
    count: number;
    cursor?: string | null;
};
export type CartListPaginationQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"CartList_viewer">;
    } | null;
};
export type CartListPaginationQuery = {
    readonly response: CartListPaginationQueryResponse;
    readonly variables: CartListPaginationQueryVariables;
};



/*
query CartListPaginationQuery(
  $count: Int!
  $cursor: String
) {
  viewer {
    ...CartList_viewer_1G22uz
    id
  }
}

fragment Avatar_user on User {
  avatar {
    url
    dominantColor
  }
}

fragment CartListItem_cart on Cart {
  id
  currency
  totalPrice {
    cents
    formatted
    free
  }
  totalItems
  user {
    id
    name
    username
    ...Avatar_user
  }
  lineItems {
    ...ListingRow_lineItem
    id
  }
}

fragment CartList_viewer_1G22uz on User {
  carts(first: $count, after: $cursor) {
    edges {
      node {
        ...CartListItem_cart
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

fragment ListingRow_lineItem on LineItem {
  id
  quantity
  variant {
    id
    title
    formattedOptions
    price {
      formatted
      cents
    }
    compareAtPrice {
      formatted
      cents
      free
    }
    listing {
      id
      thumbnails: media(variant: small) {
        url
      }
      currency
      inventory
      soldOut
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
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
    "name": "after",
    "variableName": "cursor"
  },
  {
    "kind": "Variable",
    "name": "first",
    "variableName": "count"
  }
],
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "currency",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "cents",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "formatted",
  "args": null,
  "storageKey": null
},
v6 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "free",
  "args": null,
  "storageKey": null
},
v7 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CartListPaginationQuery",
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
            "kind": "FragmentSpread",
            "name": "CartList_viewer",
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
  },
  "operation": {
    "kind": "Operation",
    "name": "CartListPaginationQuery",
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
            "kind": "LinkedField",
            "alias": null,
            "name": "carts",
            "storageKey": null,
            "args": (v1/*: any*/),
            "concreteType": "CartConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "edges",
                "storageKey": null,
                "args": null,
                "concreteType": "CartEdge",
                "plural": true,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "node",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Cart",
                    "plural": false,
                    "selections": [
                      (v2/*: any*/),
                      (v3/*: any*/),
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "totalPrice",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "Money",
                        "plural": false,
                        "selections": [
                          (v4/*: any*/),
                          (v5/*: any*/),
                          (v6/*: any*/)
                        ]
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "totalItems",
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
                          (v2/*: any*/),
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
                            "name": "avatar",
                            "storageKey": null,
                            "args": null,
                            "concreteType": "Attachment",
                            "plural": false,
                            "selections": [
                              (v7/*: any*/),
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
                      },
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "lineItems",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "LineItem",
                        "plural": true,
                        "selections": [
                          (v2/*: any*/),
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "quantity",
                            "args": null,
                            "storageKey": null
                          },
                          {
                            "kind": "LinkedField",
                            "alias": null,
                            "name": "variant",
                            "storageKey": null,
                            "args": null,
                            "concreteType": "ListingVariant",
                            "plural": false,
                            "selections": [
                              (v2/*: any*/),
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
                                "name": "formattedOptions",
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
                                "selections": [
                                  (v5/*: any*/),
                                  (v4/*: any*/)
                                ]
                              },
                              {
                                "kind": "LinkedField",
                                "alias": null,
                                "name": "compareAtPrice",
                                "storageKey": null,
                                "args": null,
                                "concreteType": "Money",
                                "plural": false,
                                "selections": [
                                  (v5/*: any*/),
                                  (v4/*: any*/),
                                  (v6/*: any*/)
                                ]
                              },
                              {
                                "kind": "LinkedField",
                                "alias": null,
                                "name": "listing",
                                "storageKey": null,
                                "args": null,
                                "concreteType": "Listing",
                                "plural": false,
                                "selections": [
                                  (v2/*: any*/),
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
                                    "selections": [
                                      (v7/*: any*/)
                                    ]
                                  },
                                  (v3/*: any*/),
                                  {
                                    "kind": "ScalarField",
                                    "alias": null,
                                    "name": "inventory",
                                    "args": null,
                                    "storageKey": null
                                  },
                                  {
                                    "kind": "ScalarField",
                                    "alias": null,
                                    "name": "soldOut",
                                    "args": null,
                                    "storageKey": null
                                  }
                                ]
                              }
                            ]
                          }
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
            "name": "carts",
            "args": (v1/*: any*/),
            "handle": "connection",
            "key": "CartList_carts",
            "filters": null
          },
          (v2/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "CartListPaginationQuery",
    "id": null,
    "text": "query CartListPaginationQuery(\n  $count: Int!\n  $cursor: String\n) {\n  viewer {\n    ...CartList_viewer_1G22uz\n    id\n  }\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment CartListItem_cart on Cart {\n  id\n  currency\n  totalPrice {\n    cents\n    formatted\n    free\n  }\n  totalItems\n  user {\n    id\n    name\n    username\n    ...Avatar_user\n  }\n  lineItems {\n    ...ListingRow_lineItem\n    id\n  }\n}\n\nfragment CartList_viewer_1G22uz on User {\n  carts(first: $count, after: $cursor) {\n    edges {\n      node {\n        ...CartListItem_cart\n        id\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment ListingRow_lineItem on LineItem {\n  id\n  quantity\n  variant {\n    id\n    title\n    formattedOptions\n    price {\n      formatted\n      cents\n    }\n    compareAtPrice {\n      formatted\n      cents\n      free\n    }\n    listing {\n      id\n      thumbnails: media(variant: small) {\n        url\n      }\n      currency\n      inventory\n      soldOut\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'c793717a6b11a2498f3d1672681ab705';
export default node;
