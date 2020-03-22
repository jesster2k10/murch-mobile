/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type CreateListing_viewer = {
    readonly id: string;
    readonly shop: {
        readonly currency: Currency | null;
        readonly country: {
            readonly code: string;
        } | null;
    } | null;
    readonly " $refType": "CreateListing_viewer";
};
export type CreateListing_viewer$data = CreateListing_viewer;
export type CreateListing_viewer$key = {
    readonly " $data"?: CreateListing_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"CreateListing_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "CreateListing_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "id",
      "args": null,
      "storageKey": null
    },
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
          "kind": "ScalarField",
          "alias": null,
          "name": "currency",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "country",
          "storageKey": null,
          "args": null,
          "concreteType": "Country",
          "plural": false,
          "selections": [
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "code",
              "args": null,
              "storageKey": null
            }
          ]
        }
      ]
    }
  ]
};
(node as any).hash = '397fd3b1b1b0e607b3719a533ccd0f3e';
export default node;
