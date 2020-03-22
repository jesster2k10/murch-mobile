/* tslint:disable */
/* eslint-disable */
/* @relayHash 1cdd2082d37d4b1c9ea088ec46e00cf3 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type PurchaseScreenQueryVariables = {
    listingId: string;
};
export type PurchaseScreenQueryResponse = {
    readonly listing: {
        readonly " $fragmentRefs": FragmentRefs<"Purchase_listing">;
    } | null;
};
export type PurchaseScreenQuery = {
    readonly response: PurchaseScreenQueryResponse;
    readonly variables: PurchaseScreenQueryVariables;
};



/*
query PurchaseScreenQuery(
  $listingId: ID!
) {
  listing: node(id: $listingId) {
    __typename
    ...Purchase_listing
    id
  }
}

fragment ListingRow_listing on Listing {
  id
  title
  compareAtPrice
  price
  thumbnails: media(variant: small) {
    url
  }
  inventory
  soldOut
  currency
}

fragment ListingRow_variant on ListingVariant {
  price
  compareAtPrice
  inventory
  title
  currency
  formattedOptions
  listing {
    id
    thumbnails: media(variant: small) {
      url
    }
  }
}

fragment Purchase_listing on Listing {
  id
  title
  price
  currency
  hasVariants
  defaultVariant {
    id
    title
    inventory
    price
    compareAtPrice
    option1
    option2
    option3
    listing {
      shop {
        id
      }
      id
    }
  }
  variants {
    id
    title
    inventory
    price
    compareAtPrice
    option1
    option2
    option3
    listing {
      shop {
        id
      }
      id
    }
    ...ListingRow_variant
  }
  options {
    id
    name
    values
    position
  }
  user {
    username
    id
  }
  shippingRates(countryCodes: ["IE"]) {
    ...ShippingRate_rate
    id
  }
  ...ListingRow_listing
}

fragment ShippingRate_rate on ShippingRate {
  id
  primaryCost
  secondaryCost
  minimumDays
  maximumDays
  tracking
  currency
  destinationCountry {
    name
    id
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
  "name": "id",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "title",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "price",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "currency",
  "args": null,
  "storageKey": null
},
v6 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "inventory",
  "args": null,
  "storageKey": null
},
v7 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "compareAtPrice",
  "args": null,
  "storageKey": null
},
v8 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option1",
  "args": null,
  "storageKey": null
},
v9 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option2",
  "args": null,
  "storageKey": null
},
v10 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option3",
  "args": null,
  "storageKey": null
},
v11 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "shop",
  "storageKey": null,
  "args": null,
  "concreteType": "Shop",
  "plural": false,
  "selections": [
    (v2/*: any*/)
  ]
},
v12 = {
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
v13 = {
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
    "name": "PurchaseScreenQuery",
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
            "kind": "FragmentSpread",
            "name": "Purchase_listing",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "PurchaseScreenQuery",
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
            "kind": "ScalarField",
            "alias": null,
            "name": "__typename",
            "args": null,
            "storageKey": null
          },
          (v2/*: any*/),
          {
            "kind": "InlineFragment",
            "type": "Listing",
            "selections": [
              (v3/*: any*/),
              (v4/*: any*/),
              (v5/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "hasVariants",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "defaultVariant",
                "storageKey": null,
                "args": null,
                "concreteType": "ListingVariant",
                "plural": false,
                "selections": [
                  (v2/*: any*/),
                  (v3/*: any*/),
                  (v6/*: any*/),
                  (v4/*: any*/),
                  (v7/*: any*/),
                  (v8/*: any*/),
                  (v9/*: any*/),
                  (v10/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "listing",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Listing",
                    "plural": false,
                    "selections": [
                      (v11/*: any*/),
                      (v2/*: any*/)
                    ]
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "variants",
                "storageKey": null,
                "args": null,
                "concreteType": "ListingVariant",
                "plural": true,
                "selections": [
                  (v2/*: any*/),
                  (v3/*: any*/),
                  (v6/*: any*/),
                  (v4/*: any*/),
                  (v7/*: any*/),
                  (v8/*: any*/),
                  (v9/*: any*/),
                  (v10/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "listing",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Listing",
                    "plural": false,
                    "selections": [
                      (v11/*: any*/),
                      (v2/*: any*/),
                      (v12/*: any*/)
                    ]
                  },
                  (v5/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "formattedOptions",
                    "args": null,
                    "storageKey": null
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "options",
                "storageKey": null,
                "args": null,
                "concreteType": "ListingOption",
                "plural": true,
                "selections": [
                  (v2/*: any*/),
                  (v13/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "values",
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
                ]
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
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "username",
                    "args": null,
                    "storageKey": null
                  },
                  (v2/*: any*/)
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "shippingRates",
                "storageKey": "shippingRates(countryCodes:[\"IE\"])",
                "args": [
                  {
                    "kind": "Literal",
                    "name": "countryCodes",
                    "value": [
                      "IE"
                    ]
                  }
                ],
                "concreteType": "ShippingRate",
                "plural": true,
                "selections": [
                  (v2/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "primaryCost",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "secondaryCost",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "minimumDays",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "maximumDays",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "tracking",
                    "args": null,
                    "storageKey": null
                  },
                  (v5/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "destinationCountry",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Country",
                    "plural": false,
                    "selections": [
                      (v13/*: any*/),
                      (v2/*: any*/)
                    ]
                  }
                ]
              },
              (v7/*: any*/),
              (v12/*: any*/),
              (v6/*: any*/),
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
  "params": {
    "operationKind": "query",
    "name": "PurchaseScreenQuery",
    "id": null,
    "text": "query PurchaseScreenQuery(\n  $listingId: ID!\n) {\n  listing: node(id: $listingId) {\n    __typename\n    ...Purchase_listing\n    id\n  }\n}\n\nfragment ListingRow_listing on Listing {\n  id\n  title\n  compareAtPrice\n  price\n  thumbnails: media(variant: small) {\n    url\n  }\n  inventory\n  soldOut\n  currency\n}\n\nfragment ListingRow_variant on ListingVariant {\n  price\n  compareAtPrice\n  inventory\n  title\n  currency\n  formattedOptions\n  listing {\n    id\n    thumbnails: media(variant: small) {\n      url\n    }\n  }\n}\n\nfragment Purchase_listing on Listing {\n  id\n  title\n  price\n  currency\n  hasVariants\n  defaultVariant {\n    id\n    title\n    inventory\n    price\n    compareAtPrice\n    option1\n    option2\n    option3\n    listing {\n      shop {\n        id\n      }\n      id\n    }\n  }\n  variants {\n    id\n    title\n    inventory\n    price\n    compareAtPrice\n    option1\n    option2\n    option3\n    listing {\n      shop {\n        id\n      }\n      id\n    }\n    ...ListingRow_variant\n  }\n  options {\n    id\n    name\n    values\n    position\n  }\n  user {\n    username\n    id\n  }\n  shippingRates(countryCodes: [\"IE\"]) {\n    ...ShippingRate_rate\n    id\n  }\n  ...ListingRow_listing\n}\n\nfragment ShippingRate_rate on ShippingRate {\n  id\n  primaryCost\n  secondaryCost\n  minimumDays\n  maximumDays\n  tracking\n  currency\n  destinationCountry {\n    name\n    id\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '7e348003e093a6db40b78536157b5505';
export default node;
