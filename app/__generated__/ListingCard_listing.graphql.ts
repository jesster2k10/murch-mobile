/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ListingCard_listing = {
    readonly id: string;
    readonly media: ReadonlyArray<{
        readonly url: string;
    }>;
    readonly thumbnails: ReadonlyArray<{
        readonly url: string;
    }>;
    readonly title: string;
    readonly price: number;
    readonly compareAtPrice: number | null;
    readonly priceVaries: boolean;
    readonly currency: Currency;
    readonly " $refType": "ListingCard_listing";
};
export type ListingCard_listing$data = ListingCard_listing;
export type ListingCard_listing$key = {
    readonly " $data"?: ListingCard_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingCard_listing">;
};



const node: ReaderFragment = (function(){
var v0 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
  }
];
return {
  "kind": "Fragment",
  "name": "ListingCard_listing",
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
      "kind": "LinkedField",
      "alias": null,
      "name": "media",
      "storageKey": null,
      "args": null,
      "concreteType": "Attachment",
      "plural": true,
      "selections": (v0/*: any*/)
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
      "selections": (v0/*: any*/)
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
    }
  ]
};
})();
(node as any).hash = '540e35b2de64ff5ef23900f4bbac3211';
export default node;
