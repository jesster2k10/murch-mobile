/* tslint:disable */
/* eslint-disable */
/* @relayHash 8b16a8a0f33714313868766d6e0f0d95 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingScreenQueryVariables = {
    listingId: string;
};
export type ListingScreenQueryResponse = {
    readonly node: {
        readonly " $fragmentRefs": FragmentRefs<"DetailListing_listing">;
    } | null;
    readonly viewer: {
        readonly id: string;
    } | null;
};
export type ListingScreenQuery = {
    readonly response: ListingScreenQueryResponse;
    readonly variables: ListingScreenQueryVariables;
};



/*
query ListingScreenQuery(
  $listingId: ID!
) {
  node(id: $listingId) {
    __typename
    ... on Listing {
      ...DetailListing_listing
    }
    id
  }
  viewer {
    id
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
  "kind": "LinkedField",
  "alias": null,
  "name": "viewer",
  "storageKey": null,
  "args": null,
  "concreteType": "User",
  "plural": false,
  "selections": [
    (v2/*: any*/)
  ]
},
v4 = [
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
    "name": "ListingScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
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
                "name": "DetailListing_listing",
                "args": null
              }
            ]
          }
        ]
      },
      (v3/*: any*/)
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "ListingScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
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
                "name": "description",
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
                  (v2/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "name",
                    "args": null,
                    "storageKey": null
                  }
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
                "selections": (v4/*: any*/)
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
                "selections": (v4/*: any*/)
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
                    "name": "username",
                    "args": null,
                    "storageKey": null
                  }
                ]
              }
            ]
          }
        ]
      },
      (v3/*: any*/)
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "ListingScreenQuery",
    "id": null,
    "text": "query ListingScreenQuery(\n  $listingId: ID!\n) {\n  node(id: $listingId) {\n    __typename\n    ... on Listing {\n      ...DetailListing_listing\n    }\n    id\n  }\n  viewer {\n    id\n  }\n}\n\nfragment DetailListing_listing on Listing {\n  id\n  title\n  description\n  price\n  compareAtPrice\n  priceVaries\n  currency\n  bookmarked\n  liked\n  soldOut\n  acceptsOffers\n  categories {\n    id\n    name\n  }\n  thumbs: media(variant: small) {\n    url\n    type\n    position\n  }\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  user {\n    id\n    username\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'b1cc853e95dea68eecd4ff0f6abb6f30';
export default node;
