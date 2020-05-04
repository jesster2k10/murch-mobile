/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ListingRow_variant = {
    readonly price: {
        readonly formatted: string;
        readonly cents: number;
    };
    readonly compareAtPrice: {
        readonly formatted: string;
        readonly cents: number;
        readonly free: boolean;
    } | null;
    readonly inventory: number | null;
    readonly title: string;
    readonly currency: Currency;
    readonly formattedOptions: string | null;
    readonly listing: {
        readonly id: string;
        readonly thumbnails: ReadonlyArray<{
            readonly url: string;
        }>;
    };
    readonly " $refType": "ListingRow_variant";
};
export type ListingRow_variant$data = ListingRow_variant;
export type ListingRow_variant$key = {
    readonly " $data"?: ListingRow_variant$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingRow_variant">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "formatted",
  "args": null,
  "storageKey": null
},
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "cents",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "ListingRow_variant",
  "type": "ListingVariant",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "price",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": [
        (v0/*: any*/),
        (v1/*: any*/)
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "compareAtPrice",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": [
        (v0/*: any*/),
        (v1/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "free",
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
      "name": "title",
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
      "name": "formattedOptions",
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
        }
      ]
    }
  ]
};
})();
(node as any).hash = 'dfe1d956bfeb9cf51f0174067300ba99';
export default node;
