/* tslint:disable */
/* eslint-disable */
/* @relayHash 6ff3710b6203a865586da81488198310 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UpdateVariantMutationVariables = {
    variantId: string;
    title?: string | null;
    option1?: string | null;
    option2?: string | null;
    option3?: string | null;
    price?: number | null;
    compareAtPrice?: number | null;
    grams?: number | null;
    inventory?: number | null;
};
export type UpdateVariantMutationResponse = {
    readonly updateVariant: {
        readonly variant: {
            readonly " $fragmentRefs": FragmentRefs<"EditVariant_variant">;
        } | null;
        readonly listing: {
            readonly " $fragmentRefs": FragmentRefs<"DetailListing_listing">;
        } | null;
        readonly errors: {
            readonly fullMessages: ReadonlyArray<string>;
        } | null;
    } | null;
};
export type UpdateVariantMutation = {
    readonly response: UpdateVariantMutationResponse;
    readonly variables: UpdateVariantMutationVariables;
};



/*
mutation UpdateVariantMutation(
  $variantId: ID!
  $title: String
  $option1: String
  $option2: String
  $option3: String
  $price: Int
  $compareAtPrice: Int
  $grams: Int
  $inventory: Int
) {
  updateVariant(input: {variantId: $variantId, title: $title, option1: $option1, option2: $option2, option3: $option3, price: $price, compareAtPrice: $compareAtPrice, grams: $grams, inventory: $inventory}) {
    variant {
      ...EditVariant_variant
      id
    }
    listing {
      ...DetailListing_listing
      id
    }
    errors {
      fullMessages
    }
  }
}

fragment DetailListing_listing on Listing {
  id
  title
  description
  price
  compareAtPrice
  priceVaries
  currency
  bookmarked
  liked
  soldOut
  acceptsOffers
  categories {
    id
    name
  }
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
  user {
    id
    username
  }
}

fragment EditVariant_variant on ListingVariant {
  id
  variantId: id
  title
  price
  compareAtPrice
  inventory
  grams
  option1
  option2
  option3
  currency
  listing {
    options {
      name
      values
      id
    }
    id
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "variantId",
    "type": "ID!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "title",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "option1",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "option2",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "option3",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "price",
    "type": "Int",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "compareAtPrice",
    "type": "Int",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "grams",
    "type": "Int",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "inventory",
    "type": "Int",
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
        "name": "compareAtPrice",
        "variableName": "compareAtPrice"
      },
      {
        "kind": "Variable",
        "name": "grams",
        "variableName": "grams"
      },
      {
        "kind": "Variable",
        "name": "inventory",
        "variableName": "inventory"
      },
      {
        "kind": "Variable",
        "name": "option1",
        "variableName": "option1"
      },
      {
        "kind": "Variable",
        "name": "option2",
        "variableName": "option2"
      },
      {
        "kind": "Variable",
        "name": "option3",
        "variableName": "option3"
      },
      {
        "kind": "Variable",
        "name": "price",
        "variableName": "price"
      },
      {
        "kind": "Variable",
        "name": "title",
        "variableName": "title"
      },
      {
        "kind": "Variable",
        "name": "variantId",
        "variableName": "variantId"
      }
    ]
  }
],
v2 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "errors",
  "storageKey": null,
  "args": null,
  "concreteType": "ValidationErrors",
  "plural": false,
  "selections": [
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "fullMessages",
      "args": null,
      "storageKey": null
    }
  ]
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "title",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "price",
  "args": null,
  "storageKey": null
},
v6 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "compareAtPrice",
  "args": null,
  "storageKey": null
},
v7 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "currency",
  "args": null,
  "storageKey": null
},
v8 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
},
v9 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
  },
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
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "UpdateVariantMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "updateVariant",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "UpdateVariantPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "variant",
            "storageKey": null,
            "args": null,
            "concreteType": "ListingVariant",
            "plural": false,
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "EditVariant_variant",
                "args": null
              }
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
              {
                "kind": "FragmentSpread",
                "name": "DetailListing_listing",
                "args": null
              }
            ]
          },
          (v2/*: any*/)
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "UpdateVariantMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "updateVariant",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "UpdateVariantPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "variant",
            "storageKey": null,
            "args": null,
            "concreteType": "ListingVariant",
            "plural": false,
            "selections": [
              (v3/*: any*/),
              {
                "kind": "ScalarField",
                "alias": "variantId",
                "name": "id",
                "args": null,
                "storageKey": null
              },
              (v4/*: any*/),
              (v5/*: any*/),
              (v6/*: any*/),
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
                "name": "grams",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "option1",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "option2",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "option3",
                "args": null,
                "storageKey": null
              },
              (v7/*: any*/),
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "listing",
                "storageKey": null,
                "args": null,
                "concreteType": "Listing",
                "plural": false,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "options",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "ListingOption",
                    "plural": true,
                    "selections": [
                      (v8/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "values",
                        "args": null,
                        "storageKey": null
                      },
                      (v3/*: any*/)
                    ]
                  },
                  (v3/*: any*/)
                ]
              }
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
              (v3/*: any*/),
              (v4/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "description",
                "args": null,
                "storageKey": null
              },
              (v5/*: any*/),
              (v6/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "priceVaries",
                "args": null,
                "storageKey": null
              },
              (v7/*: any*/),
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
                "name": "acceptsOffers",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "categories",
                "storageKey": null,
                "args": null,
                "concreteType": "Category",
                "plural": true,
                "selections": [
                  (v3/*: any*/),
                  (v8/*: any*/)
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
                "selections": (v9/*: any*/)
              },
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
                "selections": (v9/*: any*/)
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
                  (v3/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "username",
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
    "operationKind": "mutation",
    "name": "UpdateVariantMutation",
    "id": null,
    "text": "mutation UpdateVariantMutation(\n  $variantId: ID!\n  $title: String\n  $option1: String\n  $option2: String\n  $option3: String\n  $price: Int\n  $compareAtPrice: Int\n  $grams: Int\n  $inventory: Int\n) {\n  updateVariant(input: {variantId: $variantId, title: $title, option1: $option1, option2: $option2, option3: $option3, price: $price, compareAtPrice: $compareAtPrice, grams: $grams, inventory: $inventory}) {\n    variant {\n      ...EditVariant_variant\n      id\n    }\n    listing {\n      ...DetailListing_listing\n      id\n    }\n    errors {\n      fullMessages\n    }\n  }\n}\n\nfragment DetailListing_listing on Listing {\n  id\n  title\n  description\n  price\n  compareAtPrice\n  priceVaries\n  currency\n  bookmarked\n  liked\n  soldOut\n  acceptsOffers\n  categories {\n    id\n    name\n  }\n  thumbs: media(variant: small) {\n    url\n    type\n    position\n  }\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  user {\n    id\n    username\n  }\n}\n\nfragment EditVariant_variant on ListingVariant {\n  id\n  variantId: id\n  title\n  price\n  compareAtPrice\n  inventory\n  grams\n  option1\n  option2\n  option3\n  currency\n  listing {\n    options {\n      name\n      values\n      id\n    }\n    id\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'b9e999167e0aa5745c9f9e6a6fd713b9';
export default node;
