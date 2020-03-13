/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type SearchResultsList_listings = {
    readonly listings: {
        readonly results: ReadonlyArray<{
            readonly " $fragmentRefs": FragmentRefs<"ListingCard_listing">;
        }>;
        readonly futureOffset: number | null;
        readonly hasNextPage: boolean | null;
        readonly totalCount: number;
    } | null;
    readonly " $refType": "SearchResultsList_listings";
};
export type SearchResultsList_listings$data = SearchResultsList_listings;
export type SearchResultsList_listings$key = {
    readonly " $data"?: SearchResultsList_listings$data;
    readonly " $fragmentRefs": FragmentRefs<"SearchResultsList_listings">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "SearchResultsList_listings",
  "type": "Query",
  "metadata": null,
  "argumentDefinitions": [
    {
      "kind": "LocalArgument",
      "name": "limit",
      "type": "Int",
      "defaultValue": 15
    },
    {
      "kind": "LocalArgument",
      "name": "offset",
      "type": "Int",
      "defaultValue": 0
    },
    {
      "kind": "LocalArgument",
      "name": "where",
      "type": "ListingSearchInput",
      "defaultValue": null
    },
    {
      "kind": "LocalArgument",
      "name": "query",
      "type": "String!",
      "defaultValue": null
    }
  ],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "listings",
      "storageKey": null,
      "args": [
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
            {
              "kind": "FragmentSpread",
              "name": "ListingCard_listing",
              "args": null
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
};
(node as any).hash = '1d581f3f4dceba4f1eb1e81748c574a9';
export default node;
