/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ListingRow_listing = {
    readonly id: string;
    readonly title: string;
    readonly compareAtPrice: number | null;
    readonly price: number;
    readonly thumbnails: ReadonlyArray<{
        readonly url: string;
    }>;
    readonly inventory: number;
    readonly soldOut: boolean;
    readonly currency: Currency;
    readonly " $refType": "ListingRow_listing";
};
export type ListingRow_listing$data = ListingRow_listing;
export type ListingRow_listing$key = {
    readonly " $data"?: ListingRow_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingRow_listing">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "ListingRow_listing",
  "type": "Listing",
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
      "kind": "ScalarField",
      "alias": null,
      "name": "title",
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
      "name": "price",
      "args": null,
      "storageKey": null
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
      "selections": [
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "url",
          "args": null,
          "storageKey": null
        }
      ]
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
      "name": "soldOut",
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
};
(node as any).hash = '89f8d5b6669396fc798f92921aff8c51';
export default node;
