/* tslint:disable */
/* eslint-disable */
/* @relayHash bfa1f1cee92b0049b5df95e69955482e */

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
  compareAtPrice {
    formatted
    cents
    free
  }
  price {
    formatted
    cents
    free
  }
  thumbnails: media(variant: small) {
    url
  }
  inventory
  soldOut
  currency
}

fragment ListingRow_variant on ListingVariant {
  price {
    formatted
    cents
  }
  compareAtPrice {
    formatted
    cents
    free
  }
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
  price {
    cents
    formatted
  }
  currency
  hasVariants
  defaultVariant {
    id
    title
    inventory
    price {
      cents
      formatted
    }
    compareAtPrice {
      cents
      formatted
    }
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
    price {
      cents
      formatted
    }
    compareAtPrice {
      cents
      formatted
    }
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
  primaryCost {
    cents
    formatted
  }
  secondaryCost {
    cents
    formatted
  }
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
v7 = [
  (v4/*: any*/),
  (v5/*: any*/),
  (v6/*: any*/)
],
v8 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "currency",
  "args": null,
  "storageKey": null
},
v9 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "inventory",
  "args": null,
  "storageKey": null
},
v10 = [
  (v4/*: any*/),
  (v5/*: any*/)
],
v11 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "price",
  "storageKey": null,
  "args": null,
  "concreteType": "Money",
  "plural": false,
  "selections": (v10/*: any*/)
},
v12 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option1",
  "args": null,
  "storageKey": null
},
v13 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option2",
  "args": null,
  "storageKey": null
},
v14 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option3",
  "args": null,
  "storageKey": null
},
v15 = {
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
v16 = {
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
v17 = {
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
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "price",
                "storageKey": null,
                "args": null,
                "concreteType": "Money",
                "plural": false,
                "selections": (v7/*: any*/)
              },
              (v8/*: any*/),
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
                  (v9/*: any*/),
                  (v11/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "compareAtPrice",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Money",
                    "plural": false,
                    "selections": (v10/*: any*/)
                  },
                  (v12/*: any*/),
                  (v13/*: any*/),
                  (v14/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "listing",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Listing",
                    "plural": false,
                    "selections": [
                      (v15/*: any*/),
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
                  (v9/*: any*/),
                  (v11/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "compareAtPrice",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Money",
                    "plural": false,
                    "selections": (v7/*: any*/)
                  },
                  (v12/*: any*/),
                  (v13/*: any*/),
                  (v14/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "listing",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Listing",
                    "plural": false,
                    "selections": [
                      (v15/*: any*/),
                      (v2/*: any*/),
                      (v16/*: any*/)
                    ]
                  },
                  (v8/*: any*/),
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
                  (v17/*: any*/),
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
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "primaryCost",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Money",
                    "plural": false,
                    "selections": (v10/*: any*/)
                  },
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "secondaryCost",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Money",
                    "plural": false,
                    "selections": (v10/*: any*/)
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
                  (v8/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "destinationCountry",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Country",
                    "plural": false,
                    "selections": [
                      (v17/*: any*/),
                      (v2/*: any*/)
                    ]
                  }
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
              (v16/*: any*/),
              (v9/*: any*/),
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
    "text": "query PurchaseScreenQuery(\n  $listingId: ID!\n) {\n  listing: node(id: $listingId) {\n    __typename\n    ...Purchase_listing\n    id\n  }\n}\n\nfragment ListingRow_listing on Listing {\n  id\n  title\n  compareAtPrice {\n    formatted\n    cents\n    free\n  }\n  price {\n    formatted\n    cents\n    free\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  inventory\n  soldOut\n  currency\n}\n\nfragment ListingRow_variant on ListingVariant {\n  price {\n    formatted\n    cents\n  }\n  compareAtPrice {\n    formatted\n    cents\n    free\n  }\n  inventory\n  title\n  currency\n  formattedOptions\n  listing {\n    id\n    thumbnails: media(variant: small) {\n      url\n    }\n  }\n}\n\nfragment Purchase_listing on Listing {\n  id\n  title\n  price {\n    cents\n    formatted\n  }\n  currency\n  hasVariants\n  defaultVariant {\n    id\n    title\n    inventory\n    price {\n      cents\n      formatted\n    }\n    compareAtPrice {\n      cents\n      formatted\n    }\n    option1\n    option2\n    option3\n    listing {\n      shop {\n        id\n      }\n      id\n    }\n  }\n  variants {\n    id\n    title\n    inventory\n    price {\n      cents\n      formatted\n    }\n    compareAtPrice {\n      cents\n      formatted\n    }\n    option1\n    option2\n    option3\n    listing {\n      shop {\n        id\n      }\n      id\n    }\n    ...ListingRow_variant\n  }\n  options {\n    id\n    name\n    values\n    position\n  }\n  user {\n    username\n    id\n  }\n  shippingRates(countryCodes: [\"IE\"]) {\n    ...ShippingRate_rate\n    id\n  }\n  ...ListingRow_listing\n}\n\nfragment ShippingRate_rate on ShippingRate {\n  id\n  primaryCost {\n    cents\n    formatted\n  }\n  secondaryCost {\n    cents\n    formatted\n  }\n  minimumDays\n  maximumDays\n  tracking\n  currency\n  destinationCountry {\n    name\n    id\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '7e348003e093a6db40b78536157b5505';
export default node;
