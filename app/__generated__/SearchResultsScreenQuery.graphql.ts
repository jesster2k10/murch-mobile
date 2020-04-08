/* tslint:disable */
/* eslint-disable */
/* @relayHash aceb5f2d75bb555252d54cc67a4fc923 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ShopFilterEnum = "ALL" | "FOLLOWING" | "PURCHASED_FROM" | "%future added value";
export type ListingSearchInput = {
    acceptsOffers?: boolean | null;
    acceptsPickup?: boolean | null;
    title?: StringSearchInput | null;
    currency?: Currency | null;
    price?: NumberSearchInput | null;
    compareAtPrice?: NumberSearchInput | null;
    minimumOffer?: NumberSearchInput | null;
    shop?: ShopFilterEnum | null;
    acceptedAt?: DateSearchInput | null;
    createdAt?: DateSearchInput | null;
    updatedAt?: DateSearchInput | null;
};
export type StringSearchInput = {
    not?: string | null;
    all?: Array<string> | null;
    like?: string | null;
    prefix?: string | null;
    exists?: boolean | null;
};
export type NumberSearchInput = {
    gt?: number | null;
    lt?: number | null;
    gte?: number | null;
    lte?: number | null;
    not?: number | null;
    all?: Array<number> | null;
};
export type DateSearchInput = {
    gt?: unknown | null;
    gte?: unknown | null;
    lt?: unknown | null;
    lte?: unknown | null;
};
export type SearchResultsScreenQueryVariables = {
    query: string;
    where?: ListingSearchInput | null;
};
export type SearchResultsScreenQueryResponse = {
    readonly " $fragmentRefs": FragmentRefs<"SearchResultsList_listings">;
};
export type SearchResultsScreenQuery = {
    readonly response: SearchResultsScreenQueryResponse;
    readonly variables: SearchResultsScreenQueryVariables;
};



/*
query SearchResultsScreenQuery(
  $query: String!
  $where: ListingSearchInput
) {
  ...SearchResultsList_listings_sJHIJ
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
  user {
    id
  }
}

fragment SearchResultsList_listings_sJHIJ on Query {
  listings(limit: 15, offset: 0, where: $where, query: $query) {
    results {
      ...ListingCard_listing
      id
    }
    futureOffset
    hasNextPage
    totalCount
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "query",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "where",
    "type": "ListingSearchInput",
    "defaultValue": null
  }
],
v1 = {
  "kind": "Variable",
  "name": "query",
  "variableName": "query"
},
v2 = {
  "kind": "Variable",
  "name": "where",
  "variableName": "where"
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
    "name": "SearchResultsScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "FragmentSpread",
        "name": "SearchResultsList_listings",
        "args": [
          (v1/*: any*/),
          (v2/*: any*/)
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "SearchResultsScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "listings",
        "storageKey": null,
        "args": [
          {
            "kind": "Literal",
            "name": "limit",
            "value": 15
          },
          {
            "kind": "Literal",
            "name": "offset",
            "value": 0
          },
          (v1/*: any*/),
          (v2/*: any*/)
        ],
        "concreteType": "ListingSearchResults",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "results",
            "storageKey": null,
            "args": null,
            "concreteType": "Listing",
            "plural": true,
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
                "selections": (v4/*: any*/)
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
                "selections": (v4/*: any*/)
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
              }
            ]
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "futureOffset",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "hasNextPage",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "totalCount",
            "args": null,
            "storageKey": null
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "SearchResultsScreenQuery",
    "id": null,
    "text": "query SearchResultsScreenQuery(\n  $query: String!\n  $where: ListingSearchInput\n) {\n  ...SearchResultsList_listings_sJHIJ\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price\n  compareAtPrice\n  priceVaries\n  currency\n  updatedAt\n  liked\n  user {\n    id\n  }\n}\n\nfragment SearchResultsList_listings_sJHIJ on Query {\n  listings(limit: 15, offset: 0, where: $where, query: $query) {\n    results {\n      ...ListingCard_listing\n      id\n    }\n    futureOffset\n    hasNextPage\n    totalCount\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'c232bf0edab1afdafc869714d7df35f9';
export default node;
