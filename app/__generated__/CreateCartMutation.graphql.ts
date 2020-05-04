/* tslint:disable */
/* eslint-disable */
/* @relayHash 15f42d2073e05e5c2444bcbffb56c567 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CreateCartMutationVariables = {
    shopId: string;
};
export type CreateCartMutationResponse = {
    readonly createCart: {
        readonly cartEdge: {
            readonly node: {
                readonly id: string;
                readonly " $fragmentRefs": FragmentRefs<"CartListItem_cart">;
            } | null;
        };
    } | null;
};
export type CreateCartMutation = {
    readonly response: CreateCartMutationResponse;
    readonly variables: CreateCartMutationVariables;
};



/*
mutation CreateCartMutation(
  $shopId: ID!
) {
  createCart(input: {shopId: $shopId}) {
    cartEdge {
      node {
        id
        ...CartListItem_cart
      }
    }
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
    "name": "shopId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "ObjectValue",
    "name": "input",
    "fields": [
      {
        "kind": "Variable",
        "name": "shopId",
        "variableName": "shopId"
      }
    ]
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
    "name": "CreateCartMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createCart",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateCartPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "cartEdge",
            "storageKey": null,
            "args": null,
            "concreteType": "CartEdge",
            "plural": false,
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
                  {
                    "kind": "FragmentSpread",
                    "name": "CartListItem_cart",
                    "args": null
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
    "name": "CreateCartMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createCart",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateCartPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "cartEdge",
            "storageKey": null,
            "args": null,
            "concreteType": "CartEdge",
            "plural": false,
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
    "operationKind": "mutation",
    "name": "CreateCartMutation",
    "id": null,
    "text": "mutation CreateCartMutation(\n  $shopId: ID!\n) {\n  createCart(input: {shopId: $shopId}) {\n    cartEdge {\n      node {\n        id\n        ...CartListItem_cart\n      }\n    }\n  }\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment CartListItem_cart on Cart {\n  id\n  currency\n  totalPrice {\n    cents\n    formatted\n    free\n  }\n  totalItems\n  user {\n    id\n    name\n    username\n    ...Avatar_user\n  }\n  lineItems {\n    ...ListingRow_lineItem\n    id\n  }\n}\n\nfragment ListingRow_lineItem on LineItem {\n  id\n  quantity\n  variant {\n    id\n    title\n    formattedOptions\n    price {\n      formatted\n      cents\n    }\n    compareAtPrice {\n      formatted\n      cents\n      free\n    }\n    listing {\n      id\n      thumbnails: media(variant: small) {\n        url\n      }\n      currency\n      inventory\n      soldOut\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'bff0eee43d265f730c4fdbd504dceba8';
export default node;
