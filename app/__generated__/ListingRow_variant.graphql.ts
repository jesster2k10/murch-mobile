/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ListingRow_variant = {
    readonly price: number;
    readonly compareAtPrice: number | null;
    readonly inventory: number | null;
    readonly title: string;
    readonly listing: {
        readonly id: string;
        readonly currency: Currency;
    };
    readonly " $refType": "ListingRow_variant";
};
export type ListingRow_variant$data = ListingRow_variant;
export type ListingRow_variant$key = {
    readonly " $data"?: ListingRow_variant$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingRow_variant">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "ListingRow_variant",
  "type": "ListingVariant",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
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
      "name": "inventory",
      "args": null,
      "storageKey": null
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
      "name": "listing",
      "storageKey": null,
      "args": null,
      "concreteType": "Listing",
      "plural": false,
      "selections": [
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "id",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "currency",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
(node as any).hash = 'dbd2ac627365b2c0b9638adec8031318';
export default node;
