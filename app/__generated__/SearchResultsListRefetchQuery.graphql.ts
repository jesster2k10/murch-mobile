/* tslint:disable */
/* eslint-disable */
/* @relayHash f6443132b41bc0cdc3ad8453b726e34a */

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
export type SearchResultsListRefetchQueryVariables = {
    limit?: number | null;
    offset?: number | null;
    query: string;
    where?: ListingSearchInput | null;
};
export type SearchResultsListRefetchQueryResponse = {
    readonly " $fragmentRefs": FragmentRefs<"SearchResultsList_listings">;
};
export type SearchResultsListRefetchQuery = {
    readonly response: SearchResultsListRefetchQueryResponse;
    readonly variables: SearchResultsListRefetchQueryVariables;
};



/*
query SearchResultsListRefetchQuery(
  $limit: Int
  $offset: Int
  $query: String!
  $where: ListingSearchInput
) {
  ...SearchResultsList_listings_2gHc4r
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

fragment SearchResultsList_listings_2gHc4r on Query {
  listings(limit: $limit, offset: $offset, where: $where, query: $query) {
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
    "name": "limit",
    "type": "Int",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "offset",
    "type": "Int",
    "defaultValue": null
  },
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
    "name": "limit",
    "variableName": "limit"
  },
  {
    "kind": "Variable",
    "name": "offset",
    "variableName": "offset"
  },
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
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "SearchResultsListRefetchQuery",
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
    "name": "SearchResultsListRefetchQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "listings",
        "storageKey": null,
        "args": (v1/*: any*/),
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
                  (v2/*: any*/)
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
    "name": "SearchResultsListRefetchQuery",
    "id": null,
    "text": "query SearchResultsListRefetchQuery(\n  $limit: Int\n  $offset: Int\n  $query: String!\n  $where: ListingSearchInput\n) {\n  ...SearchResultsList_listings_2gHc4r\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price\n  compareAtPrice\n  priceVaries\n  currency\n  updatedAt\n  liked\n  user {\n    id\n  }\n}\n\nfragment SearchResultsList_listings_2gHc4r on Query {\n  listings(limit: $limit, offset: $offset, where: $where, query: $query) {\n    results {\n      ...ListingCard_listing\n      id\n    }\n    futureOffset\n    hasNextPage\n    totalCount\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '27ead181336099e2c889a6ddbe570a3d';
export default node;
