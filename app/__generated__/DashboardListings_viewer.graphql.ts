/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DashboardListings_viewer = {
    readonly shop: {
        readonly listings: {
            readonly nodes: ReadonlyArray<{
                readonly id: string;
                readonly " $fragmentRefs": FragmentRefs<"ListingCard_listing">;
            } | null> | null;
        };
    } | null;
    readonly " $fragmentRefs": FragmentRefs<"ListingCard_viewer">;
    readonly " $refType": "DashboardListings_viewer";
};
export type DashboardListings_viewer$data = DashboardListings_viewer;
export type DashboardListings_viewer$key = {
    readonly " $data"?: DashboardListings_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"DashboardListings_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "DashboardListings_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "shop",
      "storageKey": null,
      "args": null,
      "concreteType": "Shop",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "listings",
          "storageKey": "listings(first:5)",
          "args": [
            {
              "kind": "Literal",
              "name": "first",
              "value": 5
            }
          ],
          "concreteType": "ListingConnection",
          "plural": false,
          "selections": [
            {
              "kind": "LinkedField",
              "alias": null,
              "name": "nodes",
              "storageKey": null,
              "args": null,
              "concreteType": "Listing",
              "plural": true,
              "selections": [
                {
                  "kind": "ScalarField",
                  "alias": null,
                  "name": "id",
                  "args": null,
                  "storageKey": null
                },
                {
                  "kind": "FragmentSpread",
                  "name": "ListingCard_listing",
                  "args": null
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "FragmentSpread",
      "name": "ListingCard_viewer",
      "args": null
    }
  ]
};
(node as any).hash = '9d1b1b369d5145e3fe1562e8e27fc89a';
export default node;
