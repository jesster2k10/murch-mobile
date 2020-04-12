/* tslint:disable */
/* eslint-disable */
/* @relayHash 725cd095987ea345d8ad1201e0a33b1d */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CheckoutScreenQueryVariables = {
    cartId: string;
};
export type CheckoutScreenQueryResponse = {
    readonly checkoutCart: {
        readonly " $fragmentRefs": FragmentRefs<"Checkout_cart">;
    } | null;
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"Checkout_viewer">;
    } | null;
};
export type CheckoutScreenQuery = {
    readonly response: CheckoutScreenQueryResponse;
    readonly variables: CheckoutScreenQueryVariables;
};



/*
query CheckoutScreenQuery(
  $cartId: ID!
) {
  checkoutCart: node(id: $cartId) {
    __typename
    ... on Cart {
      ...Checkout_cart
    }
    id
  }
  viewer {
    ...Checkout_viewer
    id
  }
}

fragment AddressRow_address on Address {
  id
  line1
  line2
  firstName
  lastName
  company
  city
  postalCode
  country {
    code
    name
    id
  }
  state
}

fragment CheckoutAddress_viewer on User {
  addresses(first: 1000) {
    nodes {
      id
      ...AddressRow_address
    }
  }
}

fragment CheckoutCart_cart on Cart {
  id
  lineItems {
    id
    ...ListingRow_lineItem
  }
  shop {
    name
    username
    id
  }
}

fragment Checkout_cart on Cart {
  ...CheckoutCart_cart
}

fragment Checkout_viewer on User {
  ...CheckoutAddress_viewer
}

fragment ListingRow_lineItem on LineItem {
  id
  quantity
  variant {
    id
    title
    price
    compareAtPrice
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
    "name": "cartId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "cartId"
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
  "name": "name",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CheckoutScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "checkoutCart",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "InlineFragment",
            "type": "Cart",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "Checkout_cart",
                "args": null
              }
            ]
          }
        ]
      },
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
            "name": "Checkout_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CheckoutScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "checkoutCart",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "__typename",
            "args": null,
            "storageKey": null
          },
          (v2/*: any*/),
          {
            "kind": "InlineFragment",
            "type": "Cart",
            "selections": [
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
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "url",
                                "args": null,
                                "storageKey": null
                              }
                            ]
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
                "kind": "LinkedField",
                "alias": null,
                "name": "shop",
                "storageKey": null,
                "args": null,
                "concreteType": "Shop",
                "plural": false,
                "selections": [
                  (v3/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "username",
                    "args": null,
                    "storageKey": null
                  },
                  (v2/*: any*/)
                ]
              }
            ]
          }
        ]
      },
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
            "name": "addresses",
            "storageKey": "addresses(first:1000)",
            "args": [
              {
                "kind": "Literal",
                "name": "first",
                "value": 1000
              }
            ],
            "concreteType": "AddressConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "nodes",
                "storageKey": null,
                "args": null,
                "concreteType": "Address",
                "plural": true,
                "selections": [
                  (v2/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "line1",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "line2",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "firstName",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "lastName",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "company",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "city",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "postalCode",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "country",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Country",
                    "plural": false,
                    "selections": [
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "code",
                        "args": null,
                        "storageKey": null
                      },
                      (v3/*: any*/),
                      (v2/*: any*/)
                    ]
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "state",
                    "args": null,
                    "storageKey": null
                  }
                ]
              }
            ]
          },
          (v2/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "CheckoutScreenQuery",
    "id": null,
    "text": "query CheckoutScreenQuery(\n  $cartId: ID!\n) {\n  checkoutCart: node(id: $cartId) {\n    __typename\n    ... on Cart {\n      ...Checkout_cart\n    }\n    id\n  }\n  viewer {\n    ...Checkout_viewer\n    id\n  }\n}\n\nfragment AddressRow_address on Address {\n  id\n  line1\n  line2\n  firstName\n  lastName\n  company\n  city\n  postalCode\n  country {\n    code\n    name\n    id\n  }\n  state\n}\n\nfragment CheckoutAddress_viewer on User {\n  addresses(first: 1000) {\n    nodes {\n      id\n      ...AddressRow_address\n    }\n  }\n}\n\nfragment CheckoutCart_cart on Cart {\n  id\n  lineItems {\n    id\n    ...ListingRow_lineItem\n  }\n  shop {\n    name\n    username\n    id\n  }\n}\n\nfragment Checkout_cart on Cart {\n  ...CheckoutCart_cart\n}\n\nfragment Checkout_viewer on User {\n  ...CheckoutAddress_viewer\n}\n\nfragment ListingRow_lineItem on LineItem {\n  id\n  quantity\n  variant {\n    id\n    title\n    price\n    compareAtPrice\n    listing {\n      id\n      thumbnails: media(variant: small) {\n        url\n      }\n      currency\n      inventory\n      soldOut\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '62ab7620515696ea181209e14be495af';
export default node;
