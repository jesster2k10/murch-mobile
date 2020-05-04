/* tslint:disable */
/* eslint-disable */
/* @relayHash 3a66aaa3562180009fb28bc0b035f8d8 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type EditListingScreenQueryVariables = {
    listingId: string;
};
export type EditListingScreenQueryResponse = {
    readonly listing: {
        readonly " $fragmentRefs": FragmentRefs<"EditListing_listing">;
    } | null;
};
export type EditListingScreenQuery = {
    readonly response: EditListingScreenQueryResponse;
    readonly variables: EditListingScreenQueryVariables;
};



/*
query EditListingScreenQuery(
  $listingId: ID!
) {
  listing: node(id: $listingId) {
    __typename
    ...EditListing_listing
    id
  }
}

fragment EditListing_listing on Listing {
  id
  title
  description
  acceptsOffers
  minimumOffer
  price {
    formatted
    cents
  }
  inventory
  compareAtPrice {
    formatted
    cents
  }
  options {
    id
    name
    position
    slug
  }
  hasVariants
  variants {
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
    }
    inventory
    grams
    option1
    option2
    option3
    ...ListingRow_variant
  }
  acceptDate
  withdrawDate
  state
  rejectDate
  rejectReason
  currency
  media(variant: medium) {
    type
    position
    url
  }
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
  "name": "formatted",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "cents",
  "args": null,
  "storageKey": null
},
v6 = [
  (v4/*: any*/),
  (v5/*: any*/)
],
v7 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "price",
  "storageKey": null,
  "args": null,
  "concreteType": "Money",
  "plural": false,
  "selections": (v6/*: any*/)
},
v8 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "inventory",
  "args": null,
  "storageKey": null
},
v9 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "position",
  "args": null,
  "storageKey": null
},
v10 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "currency",
  "args": null,
  "storageKey": null
},
v11 = {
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
    "name": "EditListingScreenQuery",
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
            "name": "EditListing_listing",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "EditListingScreenQuery",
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
                "kind": "ScalarField",
                "alias": null,
                "name": "description",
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
                "kind": "ScalarField",
                "alias": null,
                "name": "minimumOffer",
                "args": null,
                "storageKey": null
              },
              (v7/*: any*/),
              (v8/*: any*/),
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
                "kind": "LinkedField",
                "alias": null,
                "name": "options",
                "storageKey": null,
                "args": null,
                "concreteType": "ListingOption",
                "plural": true,
                "selections": [
                  (v2/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "name",
                    "args": null,
                    "storageKey": null
                  },
                  (v9/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "slug",
                    "args": null,
                    "storageKey": null
                  }
                ]
              },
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
                "name": "variants",
                "storageKey": null,
                "args": null,
                "concreteType": "ListingVariant",
                "plural": true,
                "selections": [
                  (v2/*: any*/),
                  (v3/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "formattedOptions",
                    "args": null,
                    "storageKey": null
                  },
                  (v7/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "compareAtPrice",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Money",
                    "plural": false,
                    "selections": [
                      (v4/*: any*/),
                      (v5/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "free",
                        "args": null,
                        "storageKey": null
                      }
                    ]
                  },
                  (v8/*: any*/),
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
                          (v11/*: any*/)
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "acceptDate",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "withdrawDate",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "state",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "rejectDate",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "rejectReason",
                "args": null,
                "storageKey": null
              },
              (v10/*: any*/),
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "media",
                "storageKey": "media(variant:\"medium\")",
                "args": [
                  {
                    "kind": "Literal",
                    "name": "variant",
                    "value": "medium"
                  }
                ],
                "concreteType": "Attachment",
                "plural": true,
                "selections": [
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "type",
                    "args": null,
                    "storageKey": null
                  },
                  (v9/*: any*/),
                  (v11/*: any*/)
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
    "name": "EditListingScreenQuery",
    "id": null,
    "text": "query EditListingScreenQuery(\n  $listingId: ID!\n) {\n  listing: node(id: $listingId) {\n    __typename\n    ...EditListing_listing\n    id\n  }\n}\n\nfragment EditListing_listing on Listing {\n  id\n  title\n  description\n  acceptsOffers\n  minimumOffer\n  price {\n    formatted\n    cents\n  }\n  inventory\n  compareAtPrice {\n    formatted\n    cents\n  }\n  options {\n    id\n    name\n    position\n    slug\n  }\n  hasVariants\n  variants {\n    id\n    title\n    formattedOptions\n    price {\n      formatted\n      cents\n    }\n    compareAtPrice {\n      formatted\n      cents\n    }\n    inventory\n    grams\n    option1\n    option2\n    option3\n    ...ListingRow_variant\n  }\n  acceptDate\n  withdrawDate\n  state\n  rejectDate\n  rejectReason\n  currency\n  media(variant: medium) {\n    type\n    position\n    url\n  }\n}\n\nfragment ListingRow_variant on ListingVariant {\n  price {\n    formatted\n    cents\n  }\n  compareAtPrice {\n    formatted\n    cents\n    free\n  }\n  inventory\n  title\n  currency\n  formattedOptions\n  listing {\n    id\n    thumbnails: media(variant: small) {\n      url\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '93872dc3a664d4c4281e34639870fa3c';
export default node;
