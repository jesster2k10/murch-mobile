/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type SearchResultsList_listings = {
    readonly listings: {
        readonly results: ReadonlyArray<{
            readonly " $fragmentRefs": FragmentRefs<"ListingCard_listing">;
        } | null> | null;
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
          "name": "query",
          "variableName": "query"
        },
        {
          "kind": "Variable",
          "name": "where",
          "variableName": "where"
        }
      ],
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
          "name": "totalCount",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
(node as any).hash = '1edb9936794c334520f31253313dc458';
export default node;
