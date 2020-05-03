/* tslint:disable */
/* eslint-disable */
/* @relayHash edfb1eef62e0608b6ed1099d216359c7 */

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
  price {
    cents
    formatted
    free
  }
  compareAtPrice {
    cents
    formatted
    free
  }
  priceVaries
  currency
  updatedAt
  liked
  user {
    id
  }
}

fragment SearchResultsList_listings_sJHIJ on Query {
  listings(where: $where, query: $query) {
    results: nodes {
      ...ListingCard_listing
      id
    }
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
v1 = [
  {
    "kind": "Variable",
    "name": "query",
    "variableName": "query"
  },
  {
    "kind": "Variable",
    "name": "where",
    "variableName": "where"
  }
],
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v3 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
  }
],
v4 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "cents",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "formatted",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "free",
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
        "args": (v1/*: any*/)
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
        "args": (v1/*: any*/),
        "concreteType": "ListingConnection",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": "results",
            "name": "nodes",
            "storageKey": null,
            "args": null,
            "concreteType": "Listing",
            "plural": true,
            "selections": [
              (v2/*: any*/),
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "media",
                "storageKey": null,
                "args": null,
                "concreteType": "Attachment",
                "plural": true,
                "selections": (v3/*: any*/)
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
                "selections": (v3/*: any*/)
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "title",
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
                "selections": (v4/*: any*/)
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "compareAtPrice",
                "storageKey": null,
                "args": null,
                "concreteType": "Money",
                "plural": false,
                "selections": (v4/*: any*/)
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
                  (v2/*: any*/)
                ]
              }
            ]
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
    "text": "query SearchResultsScreenQuery(\n  $query: String!\n  $where: ListingSearchInput\n) {\n  ...SearchResultsList_listings_sJHIJ\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price {\n    cents\n    formatted\n    free\n  }\n  compareAtPrice {\n    cents\n    formatted\n    free\n  }\n  priceVaries\n  currency\n  updatedAt\n  liked\n  user {\n    id\n  }\n}\n\nfragment SearchResultsList_listings_sJHIJ on Query {\n  listings(where: $where, query: $query) {\n    results: nodes {\n      ...ListingCard_listing\n      id\n    }\n    totalCount\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'c232bf0edab1afdafc869714d7df35f9';
export default node;
